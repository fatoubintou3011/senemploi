<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use App\Models\JobOffer;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    /**
     * Liste des favoris du candidat connecté
     */
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        $favorites = Favorite::where('candidate_id', $user->id)
            ->with('jobOffer:id,title,company,location,contract_type,region,salary,currency,is_active,sector')
            ->latest()
            ->get();

        return response()->json($favorites);
    }

    /**
     * Ajouter aux favoris
     */
    public function store(Request $request, $jobOfferId)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            return response()->json(['message' => 'Seuls les candidats peuvent ajouter des favoris.'], 403);
        }

        JobOffer::findOrFail($jobOfferId);

        $existing = Favorite::where('candidate_id', $user->id)
            ->where('job_offer_id', $jobOfferId)
            ->first();

        if ($existing) {
            return response()->json(['message' => 'Déjà dans les favoris.'], 409);
        }

        $favorite = Favorite::create([
            'candidate_id' => $user->id,
            'job_offer_id' => $jobOfferId,
        ]);

        return response()->json($favorite->load('jobOffer:id,title,company,location'), 201);
    }

    /**
     * Supprimer des favoris
     */
    public function destroy(Request $request, $jobOfferId)
    {
        $user = $request->user();

        Favorite::where('candidate_id', $user->id)
            ->where('job_offer_id', $jobOfferId)
            ->delete();

        return response()->json(['message' => 'Retiré des favoris.']);
    }

    /**
     * Vérifier si une offre est en favori
     */
    public function check(Request $request, $jobOfferId)
    {
        $user = $request->user();

        $isFavorite = Favorite::where('candidate_id', $user->id)
            ->where('job_offer_id', $jobOfferId)
            ->exists();

        return response()->json(['is_favorite' => $isFavorite]);
    }
}
