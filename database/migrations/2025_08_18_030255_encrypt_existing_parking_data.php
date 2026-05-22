<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Encrypt existing plain text data
        $cars = \Illuminate\Support\Facades\DB::table('parkingcars')->get();

        foreach ($cars as $car) {
            try {
                \Illuminate\Support\Facades\DB::table('parkingcars')
                    ->where('id', $car->id)
                    ->update([
                        'contact_number' => encrypt($car->contact_number),
                        'plate_number' => encrypt($car->plate_number),
                        'license_number' => encrypt($car->license_number),
                    ]);
            } catch (\Exception $e) {
                // Log encryption failure and continue to prevent partial encryption
                \Illuminate\Support\Facades\Log::error(
                    'Failed to encrypt parking car data for ID: ' . $car->id . '. Error: ' . $e->getMessage()
                );
                // Rethrow to stop migration and prevent inconsistent state
                throw new \Exception(
                    'Encryption failed for parking car ID: ' . $car->id . '. Migration aborted to prevent data inconsistency. Error: ' . $e->getMessage()
                );
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Decrypt data back to plain text
        $cars = \Illuminate\Support\Facades\DB::table('parkingcars')->get();
        
        foreach ($cars as $car) {
            try {
                \Illuminate\Support\Facades\DB::table('parkingcars')
                    ->where('id', $car->id)
                    ->update([
                        'contact_number' => decrypt($car->contact_number),
                        'plate_number' => decrypt($car->plate_number),
                        'license_number' => decrypt($car->license_number),
                    ]);
            } catch (\Exception $e) {
                // If decryption fails, data is already plain text
                continue;
            }
        }
    }
};
