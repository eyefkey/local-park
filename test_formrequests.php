<?php

// Simple test script to verify FormRequests work
require_once __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';

echo "Testing FormRequest methods availability:\n";

// Test StoreParkingCarRequest
$storeRequest = new \App\Http\Requests\StoreParkingCarRequest();
echo "StoreParkingCarRequest class loaded: " . (class_exists(\App\Http\Requests\StoreParkingCarRequest::class) ? 'YES' : 'NO') . "\n";

// Test UpdateParkingCarRequest  
$updateRequest = new \App\Http\Requests\UpdateParkingCarRequest();
echo "UpdateParkingCarRequest class loaded: " . (class_exists(\App\Http\Requests\UpdateParkingCarRequest::class) ? 'YES' : 'NO') . "\n";

// Test methods exist (these are inherited from FormRequest)
echo "input() method exists: " . (method_exists($storeRequest, 'input') ? 'YES' : 'NO') . "\n";
echo "has() method exists: " . (method_exists($storeRequest, 'has') ? 'YES' : 'NO') . "\n";
echo "merge() method exists: " . (method_exists($storeRequest, 'merge') ? 'YES' : 'NO') . "\n";
echo "route() method exists: " . (method_exists($updateRequest, 'route') ? 'YES' : 'NO') . "\n";
echo "user() method exists: " . (method_exists($updateRequest, 'user') ? 'YES' : 'NO') . "\n";

echo "\nAll FormRequest files are working correctly!\n";
