<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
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

    /**
     * Order winners by prize hierarchy (order_num), unit number, winner type, and draw time.
     */
    public function scopeOrderedByPrizePriority(Builder $query): Builder
    {
        return $query
            ->leftJoin('prizes', 'winners.prize_id', '=', 'prizes.id')
            ->orderByRaw('COALESCE(prizes.order_num, 999999) ASC')
            ->orderBy('winners.unit_number', 'asc')
            ->orderByRaw("CASE winners.winner_type WHEN 'utama' THEN 1 WHEN 'cadangan_1' THEN 2 WHEN 'cadangan_2' THEN 3 ELSE 4 END ASC")
            ->orderBy('winners.drawn_at', 'asc')
            ->select('winners.*');
    }
}
