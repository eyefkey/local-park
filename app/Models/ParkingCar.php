<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ParkingCar extends Model
{
    use HasFactory;

    protected $table = 'parkingcars';

    protected $fillable = [
        'full_name',
        'email',
        'contact_number',
        'plate_number',
        'license_number',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'contact_number' => 'encrypted',
        'plate_number' => 'encrypted',
        'license_number' => 'encrypted',
    ];
}
