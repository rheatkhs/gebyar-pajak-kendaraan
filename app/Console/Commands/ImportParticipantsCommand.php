<?php

namespace App\Console\Commands;

use App\Services\ParticipantImportService;
use Illuminate\Console\Command;

class ImportParticipantsCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'undian:import-csv
                            {file : Path to CSV or XLSX file containing participants}
                            {--truncate : Clear existing participants and winners before importing}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Import participant data in streaming mode via OpenSpout (CSV/XLSX)';

    /**
     * Execute the console command.
     */
    public function handle(ParticipantImportService $importService): int
    {
        $filePath = $this->argument('file');
        $truncate = (bool) $this->option('truncate');

        if (! file_exists($filePath)) {
            $this->error("File not found: {$filePath}");

            return self::FAILURE;
        }

        $this->info("Starting participant import from: {$filePath}");
        if ($truncate) {
            $this->warn('Option --truncate is active: Existing participant & winner data will be cleared.');
        }

        $startTime = microtime(true);

        try {
            $result = $importService->import($filePath, $truncate);
        } catch (\Throwable $e) {
            $this->error("Import failed: {$e->getMessage()}");

            return self::FAILURE;
        }

        $duration = round(microtime(true) - $startTime, 2);

        $this->newLine();
        $this->info("✓ Import completed in {$duration}s.");
        $this->table(
            ['Metric', 'Count'],
            [
                ['Total Rows Processed', number_format($result['total_processed'])],
                ['Total Inserted', number_format($result['total_inserted'])],
                ['Total Skipped / Duplicate', number_format($result['total_skipped'])],
                ['Total Participants in DB', number_format($result['total_count'])],
            ]
        );

        return self::SUCCESS;
    }
}
