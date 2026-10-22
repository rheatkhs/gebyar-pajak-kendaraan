<?php

namespace App\Services;

use App\Models\Participant;
use App\Models\DrawLog;
use Illuminate\Support\Facades\DB;
use OpenSpout\Reader\XLSX\Reader as XLSXReader;
use OpenSpout\Reader\CSV\Reader as CSVReader;

class ParticipantImportService
{
    /**
     * Import participants from an uploaded file (XLSX, XLS, CSV).
     *
     * @param string $filePath
     * @param bool $truncateExisting
     * @return array
     */
    public function import(string $filePath, bool $truncateExisting = false): array
    {
        ini_set('memory_limit', '1024M');
        set_time_limit(300);

        if ($truncateExisting) {
            DB::statement('SET FOREIGN_KEY_CHECKS=0;');
            DB::table('winners')->truncate();
            DB::table('participants')->truncate();
            DB::statement('SET FOREIGN_KEY_CHECKS=1;');

            // Reset prize remaining quantities
            DB::table('prizes')->update([
                'remaining_quantity' => DB::raw('total_quantity'),
            ]);
        }

        $extension = strtolower(pathinfo($filePath, PATHINFO_EXTENSION));
        $reader = ($extension === 'csv') ? new CSVReader() : new XLSXReader();

        $reader->open($filePath);

        $headerFound = false;
        $tnkbCol = null;
        $namaCol = null;
        $alamatCol = null;

        $batch = [];
        $batchSize = 500;
        $totalProcessed = 0;
        $totalInserted = 0;
        $totalSkipped = 0;
        $seenTnkb = [];

        foreach ($reader->getSheetIterator() as $sheet) {
            foreach ($sheet->getRowIterator() as $row) {
                $cells = $row->toArray();

                // If header hasn't been identified yet, search for it
                if (! $headerFound) {
                    foreach ($cells as $idx => $cellValue) {
                        $val = strtoupper(trim((string) $cellValue));
                        if (str_contains($val, 'TNKB') || str_contains($val, 'PLAT') || str_contains($val, 'NO POLISI')) {
                            $tnkbCol = $idx;
                        } elseif (str_contains($val, 'NAMA') || str_contains($val, 'PEMILIK')) {
                            $namaCol = $idx;
                        } elseif (str_contains($val, 'ALAMAT')) {
                            $alamatCol = $idx;
                        }
                    }

                    if ($tnkbCol !== null && $namaCol !== null) {
                        $headerFound = true;
                    }
                    continue;
                }

                // Header is found, process data row
                $rawTnkb = isset($cells[$tnkbCol]) ? (string) $cells[$tnkbCol] : '';
                $rawNama = isset($cells[$namaCol]) ? (string) $cells[$namaCol] : '';
                $rawAlamat = ($alamatCol !== null && isset($cells[$alamatCol])) ? (string) $cells[$alamatCol] : '-';

                // Clean TNKB (remove non-alphanumeric except spaces, trim, uppercase)
                $cleanTnkb = strtoupper(trim(preg_replace('/\s+/', ' ', $rawTnkb)));
                // Standardize plat (e.g. "G 1234 AB" or "G1234AB" -> keep uppercase alphanumeric without weird symbols)
                $cleanTnkb = preg_replace('/[^A-Z0-9\s]/', '', $cleanTnkb);
                $cleanNama = trim(preg_replace('/\s+/', ' ', $rawNama));
                $cleanAlamat = trim(preg_replace('/\s+/', ' ', $rawAlamat));

                // Validation: TNKB must have length >= 3 and Nama not empty
                if (strlen($cleanTnkb) < 3 || empty($cleanNama)) {
                    $totalSkipped++;
                    continue;
                }

                // In-memory batch duplicate suppression
                $compactKey = str_replace(' ', '', $cleanTnkb);
                if (isset($seenTnkb[$compactKey])) {
                    $totalSkipped++;
                    continue;
                }
                $seenTnkb[$compactKey] = true;

                $batch[] = [
                    'tnkb' => $cleanTnkb,
                    'nama_pemilik' => $cleanNama,
                    'alamat' => $cleanAlamat ?: '-',
                    'is_winner' => false,
                    'created_at' => now(),
                    'updated_at' => now(),
                ];

                $totalProcessed++;

                if (count($batch) >= $batchSize) {
                    $inserted = DB::table('participants')->insertOrIgnore($batch);
                    $totalInserted += $inserted;
                    $batch = [];
                }
            }

            // Only read first sheet
            break;
        }

        if (count($batch) > 0) {
            $inserted = DB::table('participants')->insertOrIgnore($batch);
            $totalInserted += $inserted;
        }

        $reader->close();

        DrawLog::create([
            'action' => 'import_excel',
            'payload' => [
                'file_name' => basename($filePath),
                'total_processed' => $totalProcessed,
                'total_inserted' => $totalInserted,
                'total_skipped' => $totalSkipped,
                'truncated' => $truncateExisting,
            ],
            'ip_address' => request()->ip() ?? '127.0.0.1',
            'user_agent' => request()->userAgent() ?? 'CLI/System',
        ]);

        return [
            'total_processed' => $totalProcessed,
            'total_inserted' => $totalInserted,
            'total_skipped' => $totalSkipped,
            'total_count' => Participant::count(),
        ];
    }
}
