<?php

namespace App\Services;

use App\Models\Prize;
use App\Models\User;
use App\Models\Winner;
use Laravilt\Notifications\DatabaseNotification;
use Laravilt\Notifications\Notification;

class EventNotificationService
{
    /**
     * Send notification to all admin users immediately.
     */
    protected static function broadcast(Notification $notification): void
    {
        $users = User::all();
        foreach ($users as $user) {
            $user->notifyNow(new DatabaseNotification($notification));
        }
    }

    /**
     * Notify when a winner is confirmed.
     */
    public static function winnerConfirmed(Winner $winner): void
    {
        $winner->loadMissing(['prize', 'participant']);
        $tnkb = $winner->participant?->tnkb ?? '-';
        $nama = $winner->participant?->nama_pemilik ?? '-';
        $prizeName = $winner->prize?->name ?? 'Hadiah';

        $notif = Notification::make()
            ->success()
            ->title('Pemenang Disahkan')
            ->body("{$tnkb} ({$nama}) sah memenangkan {$prizeName}.");

        static::broadcast($notif);

        // Check if prize quantity is depleted
        if ($winner->prize && $winner->prize->remaining_quantity <= 0) {
            static::prizeDepleted($winner->prize);
        }
    }

    /**
     * Notify when a winner is canceled.
     */
    public static function winnerCanceled(Winner $winner, string $reason): void
    {
        $winner->loadMissing(['prize', 'participant']);
        $tnkb = $winner->participant?->tnkb ?? '-';
        $nama = $winner->participant?->nama_pemilik ?? '-';
        $prizeName = $winner->prize?->name ?? 'Hadiah';

        $notif = Notification::make()
            ->warning()
            ->title('Pemenang Dibatalkan')
            ->body("Pemenang {$tnkb} ({$nama}) untuk hadiah {$prizeName} dibatalkan: {$reason}. Kuota hadiah dikembalikan.");

        static::broadcast($notif);
    }

    /**
     * Notify when a prize is completely depleted.
     */
    public static function prizeDepleted(Prize $prize): void
    {
        $notif = Notification::make()
            ->info()
            ->title('Kuota Hadiah Habis')
            ->body("Seluruh kuota hadiah {$prize->name} ({$prize->total_quantity} {$prize->unit}) telah selesai diundi.");

        static::broadcast($notif);
    }

    /**
     * Notify when data import is completed.
     */
    public static function importCompleted(int $totalProcessed, int $totalInserted, int $totalSkipped, string $fileName = 'upload.csv'): void
    {
        $formattedInserted = number_format($totalInserted, 0, ',', '.');
        $body = "Sebanyak {$formattedInserted} data Wajib Pajak berhasil diimpor dari berkas {$fileName}.";

        if ($totalSkipped > 0) {
            $formattedSkipped = number_format($totalSkipped, 0, ',', '.');
            $body .= " ({$formattedSkipped} duplikat dilewati).";
        }

        $notif = Notification::make()
            ->success()
            ->title('Impor Wajib Pajak Selesai')
            ->body($body);

        static::broadcast($notif);
    }

    /**
     * Notify when all winners are reset.
     */
    public static function winnersReset(): void
    {
        $notif = Notification::make()
            ->danger()
            ->title('Data Pemenang Direset')
            ->body('Seluruh data pemenang undian telah direset ulang oleh Operator.');

        static::broadcast($notif);
    }
}
