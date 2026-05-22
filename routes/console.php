<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Schedule parking records cleanup to run daily at 8 AM
Schedule::command('parking:cleanup')
    ->dailyAt('08:00')
    ->name('parking-cleanup')
    ->description('Clean up old parking records daily at 8 AM (Asia/Manila timezone)')
    ->onSuccess(function () {
        info('Parking cleanup completed successfully at 8 AM');
    })
    ->onFailure(function () {
        error('Parking cleanup failed at 8 AM');
    });
