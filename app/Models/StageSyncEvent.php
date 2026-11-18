<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StageSyncEvent extends Model
{
    /**
     * @var list<string>
     */
    protected $fillable = [
        'msg_id',
        'type',
        'payload',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'payload' => 'array',
    ];
}
