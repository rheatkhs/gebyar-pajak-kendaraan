<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

class Prize extends Model
{
    use HasFactory, LogsActivity;

    protected $fillable = [
        'category',
        'name',
        'unit',
        'total_quantity',
        'remaining_quantity',
        'order_num',
        'is_active',
    ];

    protected $casts = [
        'total_quantity' => 'integer',
        'remaining_quantity' => 'integer',
        'order_num' => 'integer',
        'is_active' => 'boolean',
    ];

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->logOnlyDirty()
            ->dontLogEmptyChanges()
            ->useLogName('Hadiah')
            ->setDescriptionForEvent(fn (string $eventName) => "Data Hadiah '{$this->name}' telah di-{$eventName}");
    }

    public function winners(): HasMany
    {
        return $this->hasMany(Winner::class)->orderBy('drawn_at', 'desc');
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
