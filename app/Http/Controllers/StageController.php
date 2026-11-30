<?php

namespace App\Http\Controllers;

use App\Models\Prize;
use App\Models\StageSyncEvent;
use App\Models\Winner;
use App\Services\DrawService;
use App\Services\EventNotificationService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class StageController extends Controller
{
    public function __construct(
        protected DrawService $drawService
    ) {}

    /**
     * Display Stage LED Screen (Monitor 2).
     */
    public function index(): Response
    {
        $prizes = Prize::where('is_active', true)->orderBy('order_num')->get();
        $confirmedWinners = Winner::with('prize')->latest('drawn_at')->get();

        return Inertia::render('Stage', [
            'prizes' => $prizes,
            'confirmedWinners' => $confirmedWinners,
        ]);
    }

    /**
     * Display Public Audience Confirmed Winners List (ordered by drawn_at DESC).
     */
    public function winners(): Response
    {
        $prizes = Prize::where('is_active', true)->orderBy('order_num')->get();
        $confirmedWinners = Winner::with('prize')
            ->orderByDesc('drawn_at')
            ->orderByDesc('id')
            ->get();

        return Inertia::render('StageWinners', [
            'prizes' => $prizes,
            'confirmedWinners' => $confirmedWinners,
        ]);
    }

    /**
     * Display Public Audience Winners List for Pajak Restoran.
     */
    public function restoWinners(): Response
    {
        return Inertia::render('StageRestoHotelWinners', [
            'category' => 'PAJAK RESTORAN',
            'initialCategory' => 'PAJAK RESTORAN',
        ]);
    }

    /**
     * Display Public Audience Winners List for Pajak Hotel.
     */
    public function hotelWinners(): Response
    {
        return Inertia::render('StageRestoHotelWinners', [
            'category' => 'PAJAK HOTEL',
            'initialCategory' => 'PAJAK HOTEL',
        ]);
    }

    /**
     * Display Public Audience Winners List for Pajak Resto & Hotel.
     */
    public function restoHotelWinners(): Response
    {
        return Inertia::render('StageRestoHotelWinners', [
            'category' => 'PAJAK RESTORAN',
            'initialCategory' => 'PAJAK RESTORAN',
        ]);
    }

    /**
     * Display Public Audience Winners List for KKPD.
     */
    public function kkpdWinners(): Response
    {
        return Inertia::render('StageKkpdWinners');
    }

    /**
     * Legacy route fallback for Pajak Resto / Hotel / KKPD.
     */
    public function regionalWinners(): Response
    {
        return Inertia::render('StageRestoHotelWinners');
    }

    /**
     * Stream real-time lottery events to Stage display via Server-Sent Events (SSE).
     */
    public function stream(Request $request): StreamedResponse
    {
        $lastEventId = (int) ($request->header('Last-Event-ID', $request->query('last_id', 0)));
        if ($lastEventId <= 0) {
            $lastEventId = (int) (StageSyncEvent::max('id') ?? 0);
        }

        return response()->stream(function () use ($lastEventId) {
            $currentId = $lastEventId;
            $start = time();
            $maxExecutionSeconds = 25; // 25s loop, auto-reconnected by browser EventSource

            // Disable output buffering
            while (ob_get_level() > 0) {
                ob_end_flush();
            }

            while (time() - $start < $maxExecutionSeconds) {
                if (connection_aborted()) {
                    break;
                }

                $events = StageSyncEvent::where('id', '>', $currentId)
                    ->orderBy('id', 'asc')
                    ->take(20)
                    ->get();

                if ($events->isNotEmpty()) {
                    foreach ($events as $event) {
                        $currentId = $event->id;
                        $data = json_encode([
                            'id' => $event->id,
                            'msg_id' => $event->msg_id,
                            'type' => $event->type,
                            'payload' => $event->payload,
                            'created_at' => $event->created_at?->toIso8601String(),
                        ]);

                        echo "id: {$event->id}\n";
                        echo "event: message\n";
                        echo "data: {$data}\n\n";
                    }

                    flush();
                } else {
                    // Send periodic SSE comment heartbeat
                    echo ": ping\n\n";
                    flush();
                }

                usleep(100000); // 100ms pause between checks
            }
        }, 200, [
            'Content-Type' => 'text/event-stream',
            'Cache-Control' => 'no-cache, no-store, must-revalidate',
            'Connection' => 'keep-alive',
            'X-Accel-Buffering' => 'no',
        ]);
    }

    /**
     * Polling endpoint fallback for stage events.
     */
    public function poll(Request $request): JsonResponse
    {
        $lastId = (int) $request->query('last_id', 0);

        $events = StageSyncEvent::where('id', '>', $lastId)
            ->orderBy('id', 'asc')
            ->take(50)
            ->get();

        return response()->json([
            'success' => true,
            'events' => $events,
            'last_id' => $events->last()?->id ?? $lastId,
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

        // Keep table lightweight by purging events older than 1 hour
        StageSyncEvent::where('created_at', '<', now()->subHours(1))->delete();

        return response()->json([
            'success' => true,
            'event' => $event,
        ]);
    }

    /**
     * Perform CSPRNG Draw directly from Stage screen.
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
     * Confirm winner directly from Stage screen ("SAH" button).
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
                $validated['notes'] ?? 'Disahkan langsung melalui Layar Panggung (Stage).',
                $validated['audit_signature'],
                $validated['witnesses'] ?? []
            );
            EventNotificationService::winnerConfirmed($winner);

            return response()->json([
                'success' => true,
                'winner' => $winner->load('prize'),
                'message' => 'Pemenang berhasil disahkan!',
            ]);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }
}
