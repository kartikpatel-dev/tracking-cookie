<?php
// app/Policies/TrackingCodePolicy.php

namespace App\Policies;

use App\Models\TrackingCode;
use App\Models\User;

class TrackingCodePolicy
{
    public function view(User $user, TrackingCode $trackingCode): bool
    {
        return $user->id === $trackingCode->user_id;
    }

    public function update(User $user, TrackingCode $trackingCode): bool
    {
        return $user->id === $trackingCode->user_id;
    }

    public function delete(User $user, TrackingCode $trackingCode): bool
    {
        return $user->id === $trackingCode->user_id;
    }
}