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
        // This migration is now redundant since the table creation already includes unique constraints
        // No action needed - unique constraints already exist from table creation
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('parkingcars', function (Blueprint $table) {
            if (Schema::hasColumn('parkingcars', 'plate_number')) {
                $table->dropUnique(['plate_number']);
            }
            if (Schema::hasColumn('parkingcars', 'license_number')) {
                $table->dropUnique(['license_number']);
            }
        });
    }
};
