<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'company',
        'phone',
        'bio',
        'region',
        'skills',
        'experience',
        'education',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'skills' => 'array',
        'experience' => 'integer',
    ];

    // Relations
    public function jobOffers()
    {
        return $this->hasMany(JobOffer::class, 'recruiter_id');
    }

    public function applications()
    {
        return $this->hasMany(Application::class, 'candidate_id');
    }

    public function favorites()
    {
        return $this->hasMany(Favorite::class, 'candidate_id');
    }

    // Scopes
    public function scopeCandidates($query)
    {
        return $query->where('role', 'candidate');
    }

    public function scopeRecruiters($query)
    {
        return $query->where('role', 'recruiter');
    }
}
