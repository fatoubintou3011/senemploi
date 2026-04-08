<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Application extends Model
{
    use HasFactory;

    protected $fillable = [
        'job_offer_id',
        'candidate_id',
        'cv',
        'cover_letter',
        'status',
        'interview_date',
        'interview_result',
        'salary',
    ];

    protected $casts = [
        'interview_date' => 'datetime',
        'salary' => 'integer',
    ];

    // Relations
    public function jobOffer()
    {
        return $this->belongsTo(JobOffer::class);
    }

    public function candidate()
    {
        return $this->belongsTo(User::class, 'candidate_id');
    }
}
