<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Participant extends Model
{
    use HasFactory;

    protected $fillable = [
        'tnkb',
        'nama_pemilik',
        'alamat',
        'is_winner',
    ];

    protected $casts = [
        'is_winner' => 'boolean',
    ];

    public function winners(): HasMany
    {
        return $this->hasMany(Winner::class);
    }

    public function scopeEligible($query)
    {
        return $query->where('is_winner', false);
    }
}
