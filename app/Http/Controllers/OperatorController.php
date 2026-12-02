<?php

namespace App\Http\Controllers;

use App\Models\DrawLog;
use App\Models\Participant;
use App\Models\Prize;
use App\Models\StageSyncEvent;
use App\Models\Winner;
use App\Services\DrawService;
use App\Services\EventNotificationService;
use App\Services\ParticipantImportService;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class OperatorController extends Controller
{
    public function __construct(
        protected DrawService $drawService,
        protected ParticipantImportService $importService
    ) {}

    /**
     * Display Operator Dashboard (Monitor 1).
     */
    public function index(): Response
    {
        $prizes = Prize::orderBy('order_num')->get();
        $totalParticipants = Participant::count();
        $eligibleCount = Participant::where('is_winner', false)->count();
        $winnerCount = Participant::where('is_winner', true)->count();
        $recentWinners = Winner::with('prize')->latest('drawn_at')->get();
        $recentLogs = DrawLog::latest('created_at')->take(15)->get();

        return Inertia::render('Operator', [
            'prizes' => $prizes,
            'stats' => [
                'total_participants' => $totalParticipants,
                'eligible_count' => $eligibleCount,
                'winner_count' => $winnerCount,
            ],
            'recentWinners' => $recentWinners,
            'recentLogs' => $recentLogs,
        ]);
    }

    /**
     * Perform CSPRNG Draw for a Prize.
     */
    public function draw(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'prize_id' => 'required|exists:prizes,id',
        ]);

        try {
            $result = $this->drawService->drawCandidate((int) $validated['prize_id']);

            return response()->json([
                'success' => true,
                'data' => $result,
            ]);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    /**
     * Officially confirm and lock a winner.
     */
    public function confirm(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'prize_id' => 'required|exists:prizes,id',
            'participant_id' => 'required|exists:participants,id',
            'audit_signature' => 'required|string',
            'notes' => 'nullable|string|max:1000',
            'witnesses' => 'nullable|array',
        ]);

        try {
            $winner = $this->drawService->confirmWinner(
                (int) $validated['prize_id'],
                (int) $validated['participant_id'],
                $validated['notes'] ?? null,
                $validated['audit_signature'] ?? null,
                $validated['witnesses'] ?? []
            );
            EventNotificationService::winnerConfirmed($winner);

            return response()->json([
                'success' => true,
                'winner' => $winner->load('prize'),
                'message' => 'Pemenang berhasil disahkan dan dikunci!',
            ]);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    /**
     * Cancel an already confirmed winner.
     */
    public function cancelWinner(Request $request, Winner $winner): JsonResponse
    {
        $validated = $request->validate([
            'reason' => 'required|string|max:500',
        ]);

        try {
            EventNotificationService::winnerCanceled($winner, $validated['reason']);
            $this->drawService->cancelWinner($winner->id, $validated['reason']);

            return response()->json([
                'success' => true,
                'message' => 'Pemenang berhasil dibatalkan dan status peserta dikembalikan.',
            ]);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    /**
     * Upload & import Excel participants.
     */
    public function import(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:xlsx,xls,csv,txt|max:102400', // up to 100MB
            'truncate' => 'nullable|boolean',
        ]);

        $file = $request->file('file');
        $truncate = filter_var($request->input('truncate', false), FILTER_VALIDATE_BOOLEAN);
        $originalExtension = strtolower($file->getClientOriginalExtension() ?: 'csv');

        [$fullPath, $tempPath, $isFallback] = $this->storeTempUpload($file, 'import');

        try {
            $stats = $this->importService->import($fullPath, $truncate, $originalExtension);

            EventNotificationService::importCompleted(
                $stats['total_processed'],
                $stats['total_inserted'],
                $stats['total_skipped'],
                $file->getClientOriginalName()
            );

            return response()->json([
                'success' => true,
                'message' => 'Data Wajib Pajak berhasil diimpor!',
                'stats' => $stats,
            ]);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengimpor file: '.$e->getMessage(),
            ], 500);
        } finally {
            $this->cleanupTempUpload($fullPath, $tempPath, $isFallback);
        }
    }

    /**
     * Preview Excel/CSV participants before import.
     */
    public function previewImport(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:xlsx,xls,csv,txt|max:102400',
        ]);

        $file = $request->file('file');
        $originalExtension = strtolower($file->getClientOriginalExtension() ?: 'csv');

        [$fullPath, $tempPath, $isFallback] = $this->storeTempUpload($file, 'preview');

        try {
            $preview = $this->importService->preview($fullPath, $originalExtension);

            return response()->json([
                'success' => true,
                'preview' => $preview,
            ]);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal membaca pratinjau file: '.$e->getMessage(),
            ], 500);
        } finally {
            $this->cleanupTempUpload($fullPath, $tempPath, $isFallback);
        }
    }

    /**
     * Store uploaded file temporarily, falling back to sys_get_temp_dir() if storage is unwritable.
     *
     * @return array{0: string, 1: ?string, 2: bool} [fullPath, tempPath, isFallback]
     */
    protected function storeTempUpload($file, string $prefix): array
    {
        $extension = strtolower($file->getClientOriginalExtension() ?: 'csv');
        $filename = $prefix.'_'.time().'_'.uniqid().'.'.$extension;

        $tempPath = false;
        try {
            $tempPath = $file->storeAs('imports', $filename);
        } catch (\Throwable $e) {
            $tempPath = false;
        }

        if ($tempPath && Storage::exists($tempPath)) {
            return [Storage::path($tempPath), $tempPath, false];
        }

        // Fallback to sys_get_temp_dir() if storage is not writable or storeAs returned false
        $fallbackPath = sys_get_temp_dir().DIRECTORY_SEPARATOR.$filename;
        if (! copy($file->getRealPath(), $fallbackPath)) {
            throw new Exception('Gagal menyimpan file unggahan sementara pada server.');
        }

        return [$fallbackPath, null, true];
    }

    /**
     * Clean up temporary uploaded file safely.
     */
    protected function cleanupTempUpload(string $fullPath, ?string $tempPath, bool $isFallback): void
    {
        if ($tempPath) {
            Storage::delete($tempPath);
        }
        if ($isFallback && file_exists($fullPath)) {
            @unlink($fullPath);
        }
    }

    /**
     * Import a batch of rows streamed from frontend.
     */
    public function importBatch(Request $request): JsonResponse
    {
        $request->validate([
            'rows' => 'required|array',
            'is_first_batch' => 'nullable|boolean',
            'is_last_batch' => 'nullable|boolean',
            'truncate' => 'nullable|boolean',
            'file_name' => 'nullable|string',
        ]);

        $rows = $request->input('rows', []);
        $isFirst = filter_var($request->input('is_first_batch', false), FILTER_VALIDATE_BOOLEAN);
        $isLast = filter_var($request->input('is_last_batch', false), FILTER_VALIDATE_BOOLEAN);
        $truncate = filter_var($request->input('truncate', false), FILTER_VALIDATE_BOOLEAN);
        $fileName = (string) $request->input('file_name', 'upload.csv');

        try {
            $result = $this->importService->importBatch($rows, $isFirst, $isLast, $truncate, $fileName);

            return response()->json([
                'success' => true,
                'result' => $result,
            ]);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengimpor batch: '.$e->getMessage(),
            ], 500);
        }
    }

    /**
     * Update prize configuration (toggle active, change quantity).
     */
    public function updatePrize(Request $request, Prize $prize): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'unit' => 'sometimes|required|string|max:50',
            'total_quantity' => 'sometimes|required|integer|min:1',
            'is_active' => 'sometimes|required|boolean',
        ]);

        if (isset($validated['total_quantity'])) {
            $existingWon = $prize->winners()->count();
            if ($validated['total_quantity'] < $existingWon) {
                return response()->json([
                    'success' => false,
                    'message' => "Jumlah total tidak boleh lebih kecil dari pemenang yang sudah sah ({$existingWon}).",
                ], 422);
            }
            $validated['remaining_quantity'] = $validated['total_quantity'] - $existingWon;
        }

        $prize->update($validated);

        return response()->json([
            'success' => true,
            'prize' => $prize,
            'message' => 'Pengaturan hadiah berhasil diperbarui.',
        ]);
    }

    /**
     * Reset all winners and restore prize quantities without deleting participants.
     */
    public function resetWinners(Request $request): JsonResponse
    {
        Schema::disableForeignKeyConstraints();
        Winner::truncate();
        Schema::enableForeignKeyConstraints();
        Participant::query()->update(['is_winner' => false]);

        $prizes = Prize::all();
        foreach ($prizes as $prize) {
            $prize->update(['remaining_quantity' => $prize->total_quantity]);
        }

        DrawLog::create([
            'action' => 'reset_all_winners',
            'payload' => ['triggered_by' => 'operator'],
            'ip_address' => $request->ip() ?? '127.0.0.1',
            'user_agent' => $request->userAgent() ?? 'CLI/System',
        ]);

        EventNotificationService::winnersReset();

        return response()->json([
            'success' => true,
            'message' => 'Semua data pemenang telah direset. Kuota hadiah dikembalikan penuh.',
        ]);
    }

    /**
     * Broadcast a synchronization event across LAN for stage displays.
     */
    public function sync(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'msg_id' => 'nullable|string|max:64',
            'type' => 'required|string|max:64',
            'payload' => 'nullable|array',
        ]);

        $event = StageSyncEvent::create([
            'msg_id' => $validated['msg_id'] ?? (string) Str::uuid(),
            'type' => $validated['type'],
            'payload' => $validated['payload'] ?? null,
        ]);

        // Keep table lightweight by purging events older than 6 hours
        StageSyncEvent::where('created_at', '<', now()->subHours(6))->delete();

        return response()->json([
            'success' => true,
            'event' => $event,
        ]);
    }

    /**
     * Print Berita Acara Penyerahan Hadiah (BAST) for a specific winner.
     */
    public function printBast(Request $request, Winner $winner)
    {
        $winner->load(['prize', 'participant']);

        Carbon::setLocale('id');
        $eventCarbon = Carbon::create(2026, 12, 3);
        $dateString = $eventCarbon->translatedFormat('l, j F Y');
        $eventDateShort = $eventCarbon->translatedFormat('j F Y');

        $pdf = Pdf::loadView('berita-acara-penyerahan-pdf', [
            'winner' => $winner,
            'dateString' => $dateString,
            'eventDateShort' => $eventDateShort,
            'eventYear' => '2026',
            'eventMonth' => '12',
        ]);

        return $pdf->stream('BAST-Hadiah-'.$winner->tnkb.'.pdf');
    }

    /**
     * Print Global Berita Acara Pengundian for all confirmed winners.
     */
    public function printGlobalBast(Request $request)
    {
        $winners = Winner::with(['prize', 'participant'])
            ->where('winners.is_confirmed', true)
            ->orderedByPrizePriority()
            ->get();

        Carbon::setLocale('id');
        $eventCarbon = Carbon::create(2026, 12, 3);
        $dateString = $eventCarbon->translatedFormat('l, j F Y');
        $eventDateShort = $eventCarbon->translatedFormat('j F Y');

        $pdf = Pdf::loadView('berita-acara-global-pdf', [
            'winners' => $winners,
            'dateString' => $dateString,
            'eventDateShort' => $eventDateShort,
            'eventYear' => '2026',
            'eventMonth' => '12',
        ]);

        return $pdf->stream('Berita-Acara-Pengundian-Global.pdf');
    }
}
