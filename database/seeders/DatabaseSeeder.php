<?php

namespace Database\Seeders;

use App\Models\Participant;
use App\Models\User;
use App\Services\ParticipantImportService;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin-gpk@pekalongankota.go.id'],
            ['name' => 'Admin Gebyar Pajak Kendaraan', 'password' => 'Pekalongan@2026']
        );

        $this->call(PrizeSeeder::class);

        if (Participant::count() === 0) {
            $excelPath = base_path('Dummy Undian Pajak Kendaraan 2026 Pekalongan.xlsx');
            if (file_exists($excelPath)) {
                (new ParticipantImportService)->import($excelPath, false);
            }
        }
    }
}
