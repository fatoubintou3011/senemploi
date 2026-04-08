<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\JobOffer;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    /**
     * Postuler à une offre (candidat)
     */
    public function store(Request $request, $jobOfferId)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            return response()->json(['message' => 'Seuls les candidats peuvent postuler.'], 403);
        }

        $offer = JobOffer::active()->findOrFail($jobOfferId);

        // Vérifier si déjà postulé
        $existing = Application::where('job_offer_id', $jobOfferId)
            ->where('candidate_id', $user->id)
            ->first();

        if ($existing) {
            return response()->json(['message' => 'Vous avez déjà postulé à cette offre.'], 409);
        }

        $data = $request->validate([
            'cv'           => 'required|string',
            'cover_letter' => 'required|string',
        ]);

        $application = Application::create([
            'job_offer_id'  => $jobOfferId,
            'candidate_id'  => $user->id,
            'cv'            => $data['cv'],
            'cover_letter'  => $data['cover_letter'],
            'status'        => 'pending',
        ]);

        return response()->json(
            $application->load(['jobOffer:id,title,company,location', 'candidate:id,name,email']),
            201
        );
    }

    /**
     * Candidatures du candidat connecté
     */
    public function myApplications(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        $applications = Application::where('candidate_id', $user->id)
            ->with('jobOffer:id,title,company,location,contract_type,region,salary,currency')
            ->latest()
            ->get();

        return response()->json($applications);
    }

    /**
     * Candidatures reçues pour les offres du recruteur
     */
    public function receivedApplications(Request $request)
    {
        $user = $request->user();

        if (!in_array($user->role, ['recruiter', 'admin'])) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        if ($user->role === 'admin') {
            $applications = Application::with([
                'jobOffer:id,title,company,location',
                'candidate:id,name,email,phone,region,skills,experience,education'
            ])->latest()->get();
        } else {
            $offerIds = JobOffer::where('recruiter_id', $user->id)->pluck('id');
            $applications = Application::whereIn('job_offer_id', $offerIds)
                ->with([
                    'jobOffer:id,title,company,location',
                    'candidate:id,name,email,phone,region,skills,experience,education'
                ])
                ->latest()
                ->get();
        }

        return response()->json($applications);
    }

    /**
     * Mettre à jour le statut d'une candidature (recruteur/admin)
     */
    public function updateStatus(Request $request, $id)
    {
        $user = $request->user();

        if (!in_array($user->role, ['recruiter', 'admin'])) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        $application = Application::with('jobOffer')->findOrFail($id);

        // Vérifier que le recruteur est bien propriétaire de l'offre
        if ($user->role === 'recruiter' && $application->jobOffer->recruiter_id !== $user->id) {
            return response()->json(['message' => 'Non autorisé.'], 403);
        }

        $data = $request->validate([
            'status'           => 'required|in:pending,interview,accepted,rejected',
            'interview_date'   => 'nullable|date',
            'interview_result' => 'nullable|string|max:255',
            'salary'           => 'nullable|integer|min:0',
        ]);

        $application->update($data);

        return response()->json($application->fresh()->load([
            'jobOffer:id,title,company',
            'candidate:id,name,email'
        ]));
    }

    /**
     * Détail d'une candidature
     */
    public function show(Request $request, $id)
    {
        $user = $request->user();
        $application = Application::with([
            'jobOffer',
            'candidate:id,name,email,phone,region,skills,experience,education,bio'
        ])->findOrFail($id);

        // Autorisation
        $isOwner = $application->candidate_id === $user->id;
        $isRecruiter = $user->role === 'recruiter' &&
            $application->jobOffer->recruiter_id === $user->id;
        $isAdmin = $user->role === 'admin';

        if (!$isOwner && !$isRecruiter && !$isAdmin) {
            return response()->json(['message' => 'Non autorisé.'], 403);
        }

        return response()->json($application);
    }
}
