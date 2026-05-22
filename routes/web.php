<?php

use App\Http\Controllers\ParkController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [ParkController::class, 'welcome'])->name('home');

// Public parking registration (no auth required)
Route::post('/parking/register', [ParkController::class, 'store'])->name('parking.store');

// Public release request (no auth required)
Route::post('/parking/{parkingCar}/request-release', [ParkController::class, 'requestRelease'])->name('parking.requestRelease');

// Protected routes - require authentication
Route::middleware(['auth', 'verified'])->group(function () {
    // Parking data access (for authenticated users)
    Route::get('/parking', [ParkController::class, 'index'])->name('parking.index');

    // Parking record management (admin/assistant only)
    Route::put('/parking/{parkingCar}', [ParkController::class, 'update'])->name('parking.update');
    Route::delete('/parking/{parkingCar}', [ParkController::class, 'destroy'])->name('parking.destroy');

    // Release approval (admin/assistant only)
    Route::post('/parking/{parkingCar}/approve-release', [ParkController::class, 'approveRelease'])->name('parking.approveRelease');

    // Dashboard (admin only)
    Route::get('dashboard', [ParkController::class, 'dashboard'])->name('dashboard')->middleware('admin.dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
