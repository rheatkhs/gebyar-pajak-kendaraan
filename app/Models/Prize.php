<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Prize extends Model
{
    use HasFactory;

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

    public function winners(): HasMany
    {
        return $this->hasMany(Winner::class)->orderBy('drawn_at', 'desc');
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
