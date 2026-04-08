<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobOffer extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'sector',
        'company',
        'location',
        'region',
        'contract_type',
        'salary',
        'currency',
        'description',
        'requirements',
        'benefits',
        'recruiter_id',
        'is_active',
    ];

    protected $casts = [
        'requirements' => 'array',
        'benefits' => 'array',
        'is_active' => 'boolean',
        'salary' => 'integer',
    ];

    // Relations
    public function recruiter()
    {
        return $this->belongsTo(User::class, 'recruiter_id');
    }

    public function applications()
    {
        return $this->hasMany(Application::class);
    }

    public function favoritedBy()
    {
        return $this->hasMany(Favorite::class);
    }

    // Scopes
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeSearch($query, $search)
    {
        return $query->where(function ($q) use ($search) {
            $q->where('title', 'like', "%$search%")
              ->orWhere('company', 'like', "%$search%")
              ->orWhere('description', 'like', "%$search%")
              ->orWhere('sector', 'like', "%$search%");
        });
    }
}
