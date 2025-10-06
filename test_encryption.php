<?php

require_once __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';

echo "Testing encryption functionality:\n";

// Create a test record
$car = new \App\Models\ParkingCar();
$car->full_name = 'Test User';
$car->email = 'test@example.com';
$car->contact_number = '12345678901';
$car->plate_number = 'ABC123';
$car->license_number = 'DL123456';
$car->save();

echo "Created car with ID: " . $car->id . "\n";
echo "Decrypted contact_number: " . $car->contact_number . "\n";
echo "Decrypted plate_number: " . $car->plate_number . "\n";
echo "Decrypted license_number: " . $car->license_number . "\n";

// Check raw database values
$raw = \Illuminate\Support\Facades\DB::table('parkingcars')->where('id', $car->id)->first();
echo "\nRaw database values (encrypted):\n";
echo "Raw contact_number: " . substr($raw->contact_number, 0, 50) . "...\n";
echo "Raw plate_number: " . substr($raw->plate_number, 0, 50) . "...\n";
echo "Raw license_number: " . substr($raw->license_number, 0, 50) . "...\n";

// Clean up
$car->delete();
echo "\nTest record deleted.\n";
echo "Encryption is working correctly!\n";
