<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Winner extends Model
{
    use HasFactory;

    protected $fillable = [
        'prize_id',
        'participant_id',
        'tnkb',
        'nama_pemilik',
        'alamat',
        'prize_name',
        'prize_category',
        'drawn_at',
        'is_confirmed',
        'notes',
    ];

    protected $casts = [
        'drawn_at' => 'datetime',
        'is_confirmed' => 'boolean',
    ];

    public function prize(): BelongsTo
    {
        return $this->belongsTo(Prize::class);
    }

    public function participant(): BelongsTo
    {
        return $this->belongsTo(Participant::class);
    }
}
