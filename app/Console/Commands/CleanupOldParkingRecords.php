<?php

namespace App\Console\Commands;

use App\Models\ParkingCar;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class CleanupOldParkingRecords extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'parking:cleanup {--days=30 : Number of days to keep records}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Soft delete parking records older than specified days (default: 30 days)';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $days = (int) $this->option('days');

        $this->info("Starting cleanup of parking records older than {$days} days...");

        try {
            // Soft delete records older than specified days
            $cutoffDate = now()->subDays($days);

            $deletedCount = ParkingCar::where('created_at', '<', $cutoffDate)
                ->whereNull('deleted_at')
                ->get()
                ->each(function ($record) {
                    $record->delete(); // Soft delete
                })
                ->count();

            $this->info("Successfully soft deleted {$deletedCount} parking record(s).");

            Log::info("Parking records cleanup completed. Soft deleted {$deletedCount} record(s) older than {$days} days.");

            // Also permanently delete soft-deleted records older than 90 days
            $permanentCutoffDate = now()->subDays(90);
            $permanentlyDeletedCount = ParkingCar::onlyTrashed()
                ->where('deleted_at', '<', $permanentCutoffDate)
                ->forceDelete();

            if ($permanentlyDeletedCount > 0) {
                $this->info("Permanently deleted {$permanentlyDeletedCount} soft-deleted record(s) older than 90 days.");
                Log::info("Permanently deleted {$permanentlyDeletedCount} soft-deleted parking record(s) older than 90 days.");
            }

            return Command::SUCCESS;
        } catch (\Exception $e) {
            $this->error("Failed to cleanup parking records: {$e->getMessage()}");
            Log::error("Parking records cleanup failed: {$e->getMessage()}");

            return Command::FAILURE;
        }
    }
}
