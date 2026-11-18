<?php

namespace App\Services;

use App\Models\DrawLog;
use App\Models\Participant;
use App\Models\Prize;
use App\Models\Winner;
use Exception;
use Illuminate\Support\Facades\DB;

class DrawService
{
    /**
     * Pick a random candidate using CSPRNG (random_int) from eligible participants.
     *
     * @throws Exception
     */
    public function drawCandidate(int $prizeId): array
    {
        $prize = Prize::findOrFail($prizeId);

        if (! $prize->is_active) {
            throw new Exception("Hadiah '{$prize->name}' saat ini tidak aktif.");
        }

        if ($prize->remaining_quantity <= 0) {
            throw new Exception("Kuota hadiah '{$prize->name}' sudah habis.");
        }

        $eligibleQuery = Participant::query()->where('is_winner', false)->orderBy('id', 'asc');
        $totalEligible = $eligibleQuery->count();

        if ($totalEligible === 0) {
            throw new Exception('Tidak ada peserta Wajib Pajak yang memenuhi syarat untuk diundi.');
        }

        // Cryptographically Secure Pseudo-Random Number Generator (CSPRNG)
        // random_int generates an unbiased cryptographically random integer in range [0, totalEligible - 1]
        $randomIndex = random_int(0, $totalEligible - 1);

        /** @var Participant $winner */
        $winner = (clone $eligibleQuery)->skip($randomIndex)->first();

        if (! $winner) {
            throw new Exception('Gagal mengundi peserta secara acak. Silakan coba kembali.');
        }

        // Fetch a random sample of 25 eligible participants for the stage slot machine rolling effect
        $samplePool = (clone $eligibleQuery)
            ->where('id', '!=', $winner->id)
            ->inRandomOrder()
            ->take(25)
            ->get(['tnkb', 'nama_pemilik', 'alamat'])
            ->toArray();

        // Audit verification signature
        $timestamp = now()->toIso8601String();
        $auditSignature = hash_hmac(
            'sha256',
            "{$winner->id}:{$winner->tnkb}:{$prize->id}:{$randomIndex}:{$totalEligible}:{$timestamp}",
            config('app.key')
        );

        DrawLog::create([
            'action' => 'draw_attempt',
            'payload' => [
                'prize_id' => $prize->id,
                'prize_name' => $prize->name,
                'prize_category' => $prize->category,
                'candidate_id' => $winner->id,
                'tnkb' => $winner->tnkb,
                'nama_pemilik' => $winner->nama_pemilik,
                'total_eligible' => $totalEligible,
                'random_index' => $randomIndex,
                'audit_signature' => $auditSignature,
                'timestamp' => $timestamp,
            ],
            'ip_address' => request()->ip() ?? '127.0.0.1',
            'user_agent' => request()->userAgent() ?? 'CLI/System',
        ]);

        return [
            'candidate' => $winner,
            'prize' => $prize,
            'sample_pool' => $samplePool,
            'total_eligible' => $totalEligible,
            'random_index' => $randomIndex,
            'audit_signature' => $auditSignature,
            'timestamp' => $timestamp,
        ];
    }

    /**
     * Lock and officially confirm the winner with audit verification.
     *
     * @param  array<int, array<string, mixed>>  $witnesses
     *
     * @throws Exception
     */
    public function confirmWinner(
        int $prizeId,
        int $participantId,
        ?string $notes = null,
        ?string $auditSignature = null,
        array $witnesses = []
    ): Winner {
        return DB::transaction(function () use ($prizeId, $participantId, $notes, $auditSignature, $witnesses) {
            $prize = Prize::lockForUpdate()->findOrFail($prizeId);

            if ($prize->remaining_quantity <= 0) {
                throw new Exception("Kuota hadiah '{$prize->name}' telah habis.");
            }

            $participant = Participant::lockForUpdate()->findOrFail($participantId);

            if ($participant->is_winner) {
                throw new Exception("Peserta {$participant->tnkb} sudah pernah memenangkan undian!");
            }

            // Verify against recent draw_attempt audit log to prevent bypass or tampering
            $latestDrawAttempt = DrawLog::where('action', 'draw_attempt')
                ->latest('id')
                ->first();

            if (! $latestDrawAttempt) {
                throw new Exception('Tidak ada riwayat pengundian aktif.');
            }

            $payload = $latestDrawAttempt->payload ?? [];
            $expectedSignature = $payload['audit_signature'] ?? null;
            $expectedCandidateId = $payload['candidate_id'] ?? null;
            $expectedPrizeId = $payload['prize_id'] ?? null;

            if (! $auditSignature || ! hash_equals((string) $expectedSignature, (string) $auditSignature)) {
                throw new Exception('Signature audit pengundian tidak valid atau tidak cocok dengan pengundian aktif.');
            }

            if ((int) $expectedCandidateId !== $participantId || (int) $expectedPrizeId !== $prizeId) {
                throw new Exception('Data kandidat atau hadiah tidak sesuai dengan hasil pengundian aktif.');
            }

            // Mark participant as winner
            $participant->update([
                'is_winner' => true,
            ]);

            // Decrement remaining prize quantity
            $prize->decrement('remaining_quantity');

            // Record winner
            $winner = Winner::create([
                'prize_id' => $prize->id,
                'participant_id' => $participant->id,
                'tnkb' => $participant->tnkb,
                'nama_pemilik' => $participant->nama_pemilik,
                'alamat' => $participant->alamat,
                'prize_name' => $prize->name,
                'prize_category' => $prize->category,
                'drawn_at' => now(),
                'is_confirmed' => true,
                'notes' => $notes,
            ]);

            DrawLog::create([
                'action' => 'winner_locked',
                'payload' => [
                    'winner_id' => $winner->id,
                    'prize_id' => $prize->id,
                    'prize_name' => $prize->name,
                    'participant_id' => $participant->id,
                    'tnkb' => $participant->tnkb,
                    'nama_pemilik' => $participant->nama_pemilik,
                    'remaining_prizes' => $prize->remaining_quantity,
                    'audit_signature' => $auditSignature,
                    'notes' => $notes,
                    'witnesses' => $witnesses ?: (request()->input('witnesses', [])),
                ],
                'ip_address' => request()->ip() ?? '127.0.0.1',
                'user_agent' => request()->userAgent() ?? 'CLI/System',
            ]);

            return $winner;
        });
    }

    /**
     * Cancel an already confirmed winner (e.g. failed verification by Notary/Social Service).
     *
     * @throws Exception
     */
    public function cancelWinner(int $winnerId, string $reason): void
    {
        DB::transaction(function () use ($winnerId, $reason) {
            $winner = Winner::lockForUpdate()->findOrFail($winnerId);

            $participant = Participant::lockForUpdate()->find($winner->participant_id);
            if ($participant) {
                $participant->update(['is_winner' => false]);
            }

            $prize = Prize::lockForUpdate()->find($winner->prize_id);
            if ($prize) {
                $prize->increment('remaining_quantity');
            }

            DrawLog::create([
                'action' => 'winner_cancelled',
                'payload' => [
                    'winner_id' => $winner->id,
                    'tnkb' => $winner->tnkb,
                    'nama_pemilik' => $winner->nama_pemilik,
                    'prize_id' => $winner->prize_id,
                    'prize_name' => $winner->prize_name,
                    'reason' => $reason,
                ],
                'ip_address' => request()->ip() ?? '127.0.0.1',
                'user_agent' => request()->userAgent() ?? 'CLI/System',
            ]);

            $winner->delete();
        });
    }
}
