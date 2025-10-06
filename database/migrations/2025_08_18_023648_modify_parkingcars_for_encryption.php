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
        Schema::table('parkingcars', function (Blueprint $table) {
            // Modify columns to TEXT to accommodate encrypted data
            $table->text('contact_number')->change();
            $table->text('plate_number')->change();
            $table->text('license_number')->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('parkingcars', function (Blueprint $table) {
            // Revert back to string columns
            $table->string('contact_number')->change();
            $table->string('plate_number')->change();
            $table->string('license_number')->change();
        });
    }
};
