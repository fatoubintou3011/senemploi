<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('applications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('job_offer_id')->constrained('job_offers')->onDelete('cascade');
            $table->foreignId('candidate_id')->constrained('users')->onDelete('cascade');
            $table->text('cv');
            $table->text('cover_letter');
            $table->enum('status', ['pending', 'interview', 'accepted', 'rejected'])->default('pending');
            $table->dateTime('interview_date')->nullable();
            $table->string('interview_result')->nullable();
            $table->integer('salary')->nullable();
            $table->timestamps();

            // Un candidat ne peut postuler qu'une fois par offre
            $table->unique(['job_offer_id', 'candidate_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('applications');
    }
};
