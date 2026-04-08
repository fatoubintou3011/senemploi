<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Favorite extends Model
{
    use HasFactory;

    protected $fillable = [
        'candidate_id',
        'job_offer_id',
    ];

    // Relations
    public function candidate()
    {
        return $this->belongsTo(User::class, 'candidate_id');
    }

    public function jobOffer()
    {
        return $this->belongsTo(JobOffer::class);
    }
}
