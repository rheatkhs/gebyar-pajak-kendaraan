<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

class Winner extends Model
{
    use HasFactory, LogsActivity;

    protected $fillable = [
        'prize_id',
        'participant_id',
        'tnkb',
        'nama_pemilik',
        'alamat',
        'prize_name',
        'prize_category',
        'winner_type',
        'unit_number',
        'drawn_at',
        'is_confirmed',
        'notes',
    ];

    protected $casts = [
        'drawn_at' => 'datetime',
        'is_confirmed' => 'boolean',
    ];

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->logOnlyDirty()
            ->dontLogEmptyChanges()
            ->useLogName('Pemenang')
            ->setDescriptionForEvent(fn (string $eventName) => "Data Pemenang '{$this->tnkb}' telah di-{$eventName}");
    }

    public function prize(): BelongsTo
    {
        return $this->belongsTo(Prize::class);
    }

    public function participant(): BelongsTo
    {
        return $this->belongsTo(Participant::class);
    }
}
