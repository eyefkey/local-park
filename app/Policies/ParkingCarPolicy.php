<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ParkingCar;

class ParkingCarPolicy
{
    /**
     * Determine whether the user can update the model.
     *
     * Admins can update any record.
     * Park assistants can only update public records (user_id is null).
     */
    public function update(?User $user, ParkingCar $parkingCar): bool
    {
        if (!$user) {
            return false;
        }

        // Admins can update any record
        if ($user->isAdmin()) {
            return true;
        }

        // Park assistants can only update public submissions (no user_id)
        if ($user->isParkAssistant()) {
            return is_null($parkingCar->user_id);
        }

        return false;
    }

    /**
     * Determine whether the user can delete the model.
     *
     * Admins can delete any record.
     * Park assistants can only delete public records (user_id is null).
     */
    public function delete(?User $user, ParkingCar $parkingCar): bool
    {
        if (!$user) {
            return false;
        }

        // Admins can delete any record
        if ($user->isAdmin()) {
            return true;
        }

        // Park assistants can only delete public submissions (no user_id)
        if ($user->isParkAssistant()) {
            return is_null($parkingCar->user_id);
        }

        return false;
    }

    /**
     * Determine whether the user can restore a soft-deleted model.
     *
     * Only admins can restore records.
     */
    public function restore(?User $user, ParkingCar $parkingCar): bool
    {
        return $user && $user->isAdmin();
    }

    /**
     * Determine whether the user can permanently delete the model.
     *
     * Only admins can permanently delete records.
     */
    public function forceDelete(?User $user, ParkingCar $parkingCar): bool
    {
        return $user && $user->isAdmin();
    }
}
