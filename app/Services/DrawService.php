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
     * Determine the next required draw tier and unit number for a prize.
     *
     * Rules:
     * - Hadiah Utama: 3 draws per unit ('utama', 'cadangan_1', 'cadangan_2')
     * - Hadiah Hiburan: 2 draws per unit ('utama', 'cadangan_1')
     * - Option A: Finished per unit (Unit 1: Utama -> Cadangan 1, then Unit 2: Utama -> Cadangan 1, etc.)
     *
     * @return array{unit_number: int, total_units: int, winner_type: string, winner_type_label: string, required_types: array<string>, is_last_in_unit: bool, is_last_in_prize: bool}|null
     */
    public function getNextDrawState(Prize $prize): ?array
    {
        $totalUnits = (int) $prize->total_quantity;
        $requiredTypes = $prize->category === 'utama'
            ? ['utama', 'cadangan_1', 'cadangan_2']
            : ['utama', 'cadangan_1'];

        $confirmedWinners = Winner::where('prize_id', $prize->id)
            ->where('is_confirmed', true)
            ->get();

        for ($u = 1; $u <= $totalUnits; $u++) {
            $drawnTypes = $confirmedWinners
                ->where('unit_number', $u)
                ->pluck('winner_type')
                ->all();

            foreach ($requiredTypes as $reqType) {
                if (! in_array($reqType, $drawnTypes, true)) {
                    $typeLabels = [
                        'utama' => 'PEMENANG UTAMA',
                        'cadangan_1' => 'CADANGAN 1',
                        'cadangan_2' => 'CADANGAN 2',
                    ];

                    $isLastInUnit = ($reqType === end($requiredTypes));
                    $isLastInPrize = ($u === $totalUnits) && $isLastInUnit;

                    return [
                        'unit_number' => $u,
                        'total_units' => $totalUnits,
                        'winner_type' => $reqType,
                        'winner_type_label' => $typeLabels[$reqType] ?? strtoupper($reqType),
                        'required_types' => $requiredTypes,
                        'is_last_in_unit' => $isLastInUnit,
                        'is_last_in_prize' => $isLastInPrize,
                        'is_complete' => false,
                    ];
                }
            }
        }

        return null;
    }

    /**
     * Recalculate and synchronize remaining_quantity based on fully completed units.
     */
    public function syncPrizeRemainingQuantity(Prize $prize): int
    {
        $totalUnits = (int) $prize->total_quantity;
        $requiredTypes = $prize->category === 'utama'
            ? ['utama', 'cadangan_1', 'cadangan_2']
            : ['utama', 'cadangan_1'];
        $lastReqType = end($requiredTypes);

        $completedUnits = Winner::where('prize_id', $prize->id)
            ->where('is_confirmed', true)
            ->where('winner_type', $lastReqType)
            ->count();

        $remaining = max(0, $totalUnits - $completedUnits);
        $prize->update(['remaining_quantity' => $remaining]);

        return $remaining;
    }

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

        $nextState = $this->getNextDrawState($prize);
        if (! $nextState) {
            throw new Exception("Seluruh kuota dan pemenang cadangan untuk hadiah '{$prize->name}' telah selesai diundi.");
        }

        $eligibleQuery = Participant::query()->where('is_winner', false)->orderBy('id', 'asc');
        $totalEligible = $eligibleQuery->count();

        if ($totalEligible === 0) {
            throw new Exception('Tidak ada peserta Wajib Pajak yang memenuhi syarat untuk diundi.');
        }

        // Cryptographically Secure Pseudo-Random Number Generator (CSPRNG)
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

        // Audit verification signature including winner_type & unit_number
        $timestamp = now()->toIso8601String();
        $auditSignature = hash_hmac(
            'sha256',
            "{$winner->id}:{$winner->tnkb}:{$prize->id}:{$nextState['winner_type']}:{$nextState['unit_number']}:{$randomIndex}:{$totalEligible}:{$timestamp}",
            config('app.key')
        );

        DrawLog::create([
            'action' => 'draw_attempt',
            'payload' => [
                'prize_id' => $prize->id,
                'prize_name' => $prize->name,
                'prize_category' => $prize->category,
                'winner_type' => $nextState['winner_type'],
                'unit_number' => $nextState['unit_number'],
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
            'draw_state' => $nextState,
            'winner_type' => $nextState['winner_type'],
            'unit_number' => $nextState['unit_number'],
            'total_units' => $nextState['total_units'],
            'is_complete' => $nextState['is_complete'],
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

            $nextState = $this->getNextDrawState($prize);
            if (! $nextState) {
                throw new Exception("Seluruh kuota dan pemenang cadangan untuk hadiah '{$prize->name}' telah selesai diundi.");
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

            // Mark participant as winner (both utama and cadangan to prevent duplicate draw)
            $participant->update([
                'is_winner' => true,
            ]);

            $winnerType = $payload['winner_type'] ?? $nextState['winner_type'];
            $unitNumber = (int) ($payload['unit_number'] ?? $nextState['unit_number']);

            // Record winner with winner_type and unit_number
            $winner = Winner::create([
                'prize_id' => $prize->id,
                'participant_id' => $participant->id,
                'tnkb' => $participant->tnkb,
                'nama_pemilik' => $participant->nama_pemilik,
                'alamat' => $participant->alamat,
                'prize_name' => $prize->name,
                'prize_category' => $prize->category,
                'winner_type' => $winnerType,
                'unit_number' => $unitNumber,
                'drawn_at' => now(),
                'is_confirmed' => true,
                'notes' => $notes,
            ]);

            // Sync remaining quantity for the prize
            $this->syncPrizeRemainingQuantity($prize);

            DrawLog::create([
                'action' => 'winner_locked',
                'payload' => [
                    'winner_id' => $winner->id,
                    'prize_id' => $prize->id,
                    'prize_name' => $prize->name,
                    'winner_type' => $winnerType,
                    'unit_number' => $unitNumber,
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

            DrawLog::create([
                'action' => 'winner_cancelled',
                'payload' => [
                    'winner_id' => $winner->id,
                    'tnkb' => $winner->tnkb,
                    'nama_pemilik' => $winner->nama_pemilik,
                    'prize_id' => $winner->prize_id,
                    'prize_name' => $winner->prize_name,
                    'winner_type' => $winner->winner_type,
                    'unit_number' => $winner->unit_number,
                    'reason' => $reason,
                ],
                'ip_address' => request()->ip() ?? '127.0.0.1',
                'user_agent' => request()->userAgent() ?? 'CLI/System',
            ]);

            $winner->delete();

            if ($prize) {
                $this->syncPrizeRemainingQuantity($prize);
            }
        });
    }
}
