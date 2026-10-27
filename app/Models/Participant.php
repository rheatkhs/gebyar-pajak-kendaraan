<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

class Participant extends Model
{
    use HasFactory, LogsActivity;

    protected $fillable = [
        'tnkb',
        'nama_pemilik',
        'alamat',
        'is_winner',
    ];

    protected $casts = [
        'is_winner' => 'boolean',
    ];

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->logOnlyDirty()
            ->dontLogEmptyChanges()
            ->useLogName('Wajib Pajak')
            ->setDescriptionForEvent(fn (string $eventName) => "Data Wajib Pajak '{$this->tnkb}' telah di-{$eventName}");
    }

    public function winners(): HasMany
    {
        return $this->hasMany(Winner::class);
    }

    public function scopeEligible($query)
    {
        return $query->where('is_winner', false);
    }
}
