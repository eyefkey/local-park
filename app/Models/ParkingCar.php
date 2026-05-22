<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ParkingCar extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'parkingcars';

    protected $fillable = [
        'user_id',
        'full_name',
        'email',
        'contact_number',
        'plate_number',
        'license_number',
        'status',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
        'contact_number' => 'encrypted',
        'plate_number' => 'encrypted',
        'license_number' => 'encrypted',
    ];

    /**
     * Get the user that created this parking record
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Check if this is a public submission (not created by any user)
     */
    public function isPublicSubmission(): bool
    {
        return is_null($this->user_id);
    }

    /**
     * Request release for this parking car
     */
    public function requestRelease(): bool
    {
        if ($this->status === 'parked') {
            $this->update(['status' => 'release_requested']);
            return true;
        }
        return false;
    }

    /**
     * Approve release for this parking car
     */
    public function approveRelease(): bool
    {
        if ($this->status === 'release_requested') {
            $this->update(['status' => 'released']);
            return true;
        }
        return false;
    }

    /**
     * Check if vehicle is parked
     */
    public function isParked(): bool
    {
        return $this->status === 'parked';
    }

    /**
     * Check if release is requested
     */
    public function isReleaseRequested(): bool
    {
        return $this->status === 'release_requested';
    }

    /**
     * Check if vehicle is released
     */
    public function isReleased(): bool
    {
        return $this->status === 'released';
    }
}
