<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

use App\Models\ParkingCar;

echo "Testing update functionality...\n";

$car = ParkingCar::first();
if ($car) {
    echo "Found car: " . $car->full_name . " (ID: " . $car->id . ")\n";
    
    $originalName = $car->full_name;
    $car->update(['full_name' => 'Test Updated Name']);
    
    $car->refresh();
    echo "Updated name to: " . $car->full_name . "\n";
    
    // Restore original name
    $car->update(['full_name' => $originalName]);
    echo "Restored original name: " . $car->full_name . "\n";
    echo "Update test completed successfully!\n";
} else {
    echo "No cars found in database\n";
}
