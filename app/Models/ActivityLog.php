<?php

namespace App\Models;

use Spatie\Activitylog\Models\Activity;

class ActivityLog extends Activity
{
    protected $table = 'activity_log';

    protected $appends = [
        'causer_name',
    ];

    public function getCauserNameAttribute(): string
    {
        return $this->causer?->name ?? 'Sistem / Anonim';
    }
}
