<?php

namespace App\Services;

use App\Models\DrawLog;
use App\Models\Participant;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use OpenSpout\Reader\CSV\Reader as CSVReader;
use OpenSpout\Reader\XLSX\Reader as XLSXReader;

class ParticipantImportService
{
    /**
     * Import participants from an uploaded file (XLSX, XLS, CSV).
     */
    public function import(string $filePath, bool $truncateExisting = false, ?string $originalExtension = null): array
    {
        ini_set('memory_limit', '1024M');
        set_time_limit(300);

        if ($truncateExisting) {
            Schema::disableForeignKeyConstraints();
            DB::table('winners')->truncate();
            DB::table('participants')->truncate();
            Schema::enableForeignKeyConstraints();

            // Reset prize remaining quantities
            DB::table('prizes')->update([
                'remaining_quantity' => DB::raw('total_quantity'),
            ]);
        }

        $extension = strtolower($originalExtension ?: pathinfo($filePath, PATHINFO_EXTENSION));
        $reader = ($extension === 'csv' || $extension === 'txt') ? new CSVReader : new XLSXReader;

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
                        if (str_contains($val, 'NO_POLISI') || str_contains($val, 'NO POLISI') || str_contains($val, 'PLAT')) {
                            $tnkbCol = $idx;
                        } elseif ($tnkbCol === null && str_contains($val, 'TNKB')) {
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

    /**
     * Preview participants from an uploaded file (XLSX, XLS, CSV).
     */
    public function preview(string $filePath, ?string $originalExtension = null, int $previewLimit = 100, int $skippedLimit = 200): array
    {
        ini_set('memory_limit', '1024M');
        set_time_limit(300);

        $extension = strtolower($originalExtension ?: pathinfo($filePath, PATHINFO_EXTENSION));
        $reader = ($extension === 'csv' || $extension === 'txt') ? new CSVReader : new XLSXReader;

        $reader->open($filePath);

        $headerFound = false;
        $tnkbCol = null;
        $namaCol = null;
        $alamatCol = null;

        $totalRows = 0;
        $validRows = 0;
        $skippedRows = 0;
        $previewData = [];
        $skippedData = [];
        $seenTnkb = [];

        foreach ($reader->getSheetIterator() as $sheet) {
            foreach ($sheet->getRowIterator() as $row) {
                $cells = $row->toArray();

                if (! $headerFound) {
                    foreach ($cells as $idx => $cellValue) {
                        $val = strtoupper(trim((string) $cellValue));
                        if (str_contains($val, 'NO_POLISI') || str_contains($val, 'NO POLISI') || str_contains($val, 'PLAT')) {
                            $tnkbCol = $idx;
                        } elseif ($tnkbCol === null && str_contains($val, 'TNKB')) {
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

                $totalRows++;
                $csvLineNumber = $totalRows + 1;

                $rawTnkb = isset($cells[$tnkbCol]) ? (string) $cells[$tnkbCol] : '';
                $rawNama = isset($cells[$namaCol]) ? (string) $cells[$namaCol] : '';
                $rawAlamat = ($alamatCol !== null && isset($cells[$alamatCol])) ? (string) $cells[$alamatCol] : '-';

                $cleanTnkb = strtoupper(trim(preg_replace('/\s+/', ' ', $rawTnkb)));
                $cleanTnkb = preg_replace('/[^A-Z0-9\s]/', '', $cleanTnkb);
                $cleanNama = trim(preg_replace('/\s+/', ' ', $rawNama));
                $cleanAlamat = trim(preg_replace('/\s+/', ' ', $rawAlamat));

                if (strlen($cleanTnkb) < 3 || empty($cleanNama)) {
                    $skippedRows++;
                    if (count($skippedData) < $skippedLimit) {
                        $skippedData[] = [
                            'row' => $csvLineNumber,
                            'tnkb' => $cleanTnkb ?: ($rawTnkb ?: '-'),
                            'nama_pemilik' => $cleanNama ?: ($rawNama ?: '-'),
                            'alamat' => $cleanAlamat ?: '-',
                            'reason' => strlen($cleanTnkb) < 3 ? 'Plat tidak valid (< 3 karakter)' : 'Nama pemilik kosong',
                        ];
                    }

                    continue;
                }

                $compactKey = str_replace(' ', '', $cleanTnkb);
                if (isset($seenTnkb[$compactKey])) {
                    $skippedRows++;
                    if (count($skippedData) < $skippedLimit) {
                        $skippedData[] = [
                            'row' => $csvLineNumber,
                            'tnkb' => $cleanTnkb,
                            'nama_pemilik' => $cleanNama,
                            'alamat' => $cleanAlamat ?: '-',
                            'reason' => 'Duplikat (pertama muncul di baris '.$seenTnkb[$compactKey].')',
                        ];
                    }

                    continue;
                }
                $seenTnkb[$compactKey] = $csvLineNumber;

                $validRows++;

                if (count($previewData) < $previewLimit) {
                    $previewData[] = [
                        'row' => $csvLineNumber,
                        'tnkb' => $cleanTnkb,
                        'nama_pemilik' => $cleanNama,
                        'alamat' => $cleanAlamat ?: '-',
                    ];
                }
            }
            break;
        }

        $reader->close();

        return [
            'total_rows' => $totalRows,
            'valid_rows' => $validRows,
            'skipped_rows' => $skippedRows,
            'preview_data' => $previewData,
            'skipped_data' => $skippedData,
        ];
    }

    /**
     * Import a chunk/batch of rows streamed from frontend.
     */
    public function importBatch(array $rows, bool $isFirstBatch = false, bool $isLastBatch = false, bool $truncate = false, string $fileName = 'upload.csv'): array
    {
        ini_set('memory_limit', '1024M');

        if ($isFirstBatch && $truncate) {
            Schema::disableForeignKeyConstraints();
            DB::table('winners')->truncate();
            DB::table('participants')->truncate();
            Schema::enableForeignKeyConstraints();

            DB::table('prizes')->update([
                'remaining_quantity' => DB::raw('total_quantity'),
            ]);
        }

        $batch = [];
        $now = now();
        $totalSkipped = 0;

        foreach ($rows as $item) {
            $rawTnkb = is_array($item) ? ($item[0] ?? '') : ($item['tnkb'] ?? '');
            $rawNama = is_array($item) ? ($item[1] ?? '') : ($item['nama_pemilik'] ?? '');
            $rawAlamat = is_array($item) ? ($item[2] ?? '-') : ($item['alamat'] ?? '-');

            $cleanTnkb = strtoupper(trim(preg_replace('/\s+/', ' ', (string) $rawTnkb)));
            $cleanTnkb = preg_replace('/[^A-Z0-9\s]/', '', $cleanTnkb);
            $cleanNama = trim(preg_replace('/\s+/', ' ', (string) $rawNama));
            $cleanAlamat = trim(preg_replace('/\s+/', ' ', (string) $rawAlamat));

            if (strlen($cleanTnkb) < 3 || empty($cleanNama)) {
                $totalSkipped++;

                continue;
            }

            $batch[] = [
                'tnkb' => $cleanTnkb,
                'nama_pemilik' => $cleanNama,
                'alamat' => $cleanAlamat ?: '-',
                'is_winner' => false,
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        $inserted = 0;
        if (count($batch) > 0) {
            $inserted = DB::table('participants')->insertOrIgnore($batch);
        }

        if ($isLastBatch) {
            DrawLog::create([
                'action' => 'import_batch_stream',
                'payload' => [
                    'file_name' => $fileName,
                    'truncated' => $truncate,
                    'total_count' => Participant::count(),
                ],
                'ip_address' => request()->ip() ?? '127.0.0.1',
                'user_agent' => request()->userAgent() ?? 'CLI/System',
            ]);

            EventNotificationService::importCompleted(Participant::count(), Participant::count(), 0, $fileName);
        }

        return [
            'inserted' => $inserted,
            'skipped' => $totalSkipped,
            'total_current' => Participant::count(),
        ];
    }
}
