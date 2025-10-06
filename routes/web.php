<?php

use App\Http\Controllers\ParkController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [ParkController::class, 'welcome'])->name('home');

// Parking routes
Route::post('/parking/register', [ParkController::class, 'store'])->name('parking.store');
Route::get('/parking', [ParkController::class, 'index'])->name('parking.index');

// Protected routes for modifying records
Route::middleware(['auth', 'verified'])->group(function () {
    Route::put('/parking/{parkingCar}', [ParkController::class, 'update'])->name('parking.update');
    Route::delete('/parking/{parkingCar}', [ParkController::class, 'destroy'])->name('parking.destroy');
    Route::get('dashboard', [ParkController::class, 'dashboard'])->name('dashboard');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [ParkController::class, 'dashboard'])->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
