<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ParkingCar;

class ParkingCarPolicy
{
    /**
     * Determine whether the user can update the model.
     */
    public function update(?User $user, ParkingCar $parkingCar): bool
    {
        // Allow if user is authenticated. Refine as needed (roles, ownership)
        return !is_null($user);
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(?User $user, ParkingCar $parkingCar): bool
    {
        // Allow if user is authenticated. Refine as needed (roles, ownership)
        return !is_null($user);
    }
}
