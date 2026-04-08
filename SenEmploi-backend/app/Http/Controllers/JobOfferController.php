<?php

namespace App\Http\Controllers;

use App\Models\JobOffer;
use Illuminate\Http\Request;

class JobOfferController extends Controller
{
    /**
     * Liste publique des offres actives (avec filtres)
     */
    public function index(Request $request)
    {
        $query = JobOffer::with('recruiter:id,name,company,region')
            ->active()
            ->latest();

        // Recherche textuelle
        if ($request->filled('search')) {
            $query->search($request->search);
        }

        // Filtre région
        if ($request->filled('region')) {
            $query->where('region', $request->region);
        }

        // Filtre type de contrat
        if ($request->filled('contract_type')) {
            $query->where('contract_type', $request->contract_type);
        }

        // Filtre secteur
        if ($request->filled('sector')) {
            $query->where('sector', $request->sector);
        }

        // Filtre salaire minimum
        if ($request->filled('salary_min')) {
            $query->where('salary', '>=', (int) $request->salary_min);
        }

        $offers = $query->paginate(12);

        return response()->json($offers);
    }

    /**
     * Détail d'une offre
     */
    public function show($id)
    {
        $offer = JobOffer::with([
            'recruiter:id,name,company,region,phone',
            'applications'
        ])->findOrFail($id);

        return response()->json($offer);
    }

    /**
     * Créer une offre (recruteur)
     */
    public function store(Request $request)
    {
        $this->authorizeRecruiter($request);

        $data = $request->validate([
            'title'         => 'required|string|max:255',
            'sector'        => 'nullable|string|max:100',
            'company'       => 'required|string|max:255',
            'location'      => 'required|string|max:255',
            'region'        => 'required|string|max:100',
            'contract_type' => 'required|in:CDI,CDD,Stage,Freelance',
            'salary'        => 'nullable|integer|min:0',
            'currency'      => 'nullable|string|max:10',
            'description'   => 'required|string',
            'requirements'  => 'required|array|min:1',
            'requirements.*'=> 'required|string',
            'benefits'      => 'nullable|array',
            'benefits.*'    => 'nullable|string',
        ]);

        $offer = JobOffer::create([
            ...$data,
            'recruiter_id' => $request->user()->id,
            'is_active'    => true,
            'currency'     => $data['currency'] ?? 'FCFA',
        ]);

        return response()->json($offer->load('recruiter:id,name,company'), 201);
    }

    /**
     * Mettre à jour une offre (recruteur propriétaire)
     */
    public function update(Request $request, $id)
    {
        $this->authorizeRecruiter($request);

        $offer = JobOffer::where('recruiter_id', $request->user()->id)
            ->findOrFail($id);

        $data = $request->validate([
            'title'         => 'sometimes|string|max:255',
            'sector'        => 'nullable|string|max:100',
            'company'       => 'sometimes|string|max:255',
            'location'      => 'sometimes|string|max:255',
            'region'        => 'sometimes|string|max:100',
            'contract_type' => 'sometimes|in:CDI,CDD,Stage,Freelance',
            'salary'        => 'nullable|integer|min:0',
            'currency'      => 'nullable|string|max:10',
            'description'   => 'sometimes|string',
            'requirements'  => 'sometimes|array|min:1',
            'benefits'      => 'nullable|array',
            'is_active'     => 'sometimes|boolean',
        ]);

        $offer->update($data);

        return response()->json($offer->fresh()->load('recruiter:id,name,company'));
    }

    /**
     * Supprimer une offre (recruteur propriétaire ou admin)
     */
    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        $offer = JobOffer::findOrFail($id);

        if ($user->role !== 'admin' && $offer->recruiter_id !== $user->id) {
            return response()->json(['message' => 'Non autorisé.'], 403);
        }

        $offer->delete();

        return response()->json(['message' => 'Offre supprimée avec succès.']);
    }

    /**
     * Offres du recruteur connecté
     */
    public function myOffers(Request $request)
    {
        $this->authorizeRecruiter($request);

        $offers = JobOffer::where('recruiter_id', $request->user()->id)
            ->withCount('applications')
            ->latest()
            ->get();

        return response()->json($offers);
    }

    /**
     * Toutes les offres (admin)
     */
    public function adminIndex(Request $request)
    {
        $this->authorizeAdmin($request);

        $offers = JobOffer::with('recruiter:id,name,company')
            ->withCount('applications')
            ->latest()
            ->get();

        return response()->json($offers);
    }

    /**
     * Toggle actif/inactif (admin)
     */
    public function toggleActive(Request $request, $id)
    {
        $this->authorizeAdmin($request);

        $offer = JobOffer::findOrFail($id);
        $offer->update(['is_active' => !$offer->is_active]);

        return response()->json($offer->fresh());
    }

    // Helpers
    private function authorizeRecruiter(Request $request)
    {
        if (!in_array($request->user()->role, ['recruiter', 'admin'])) {
            abort(403, 'Accès réservé aux recruteurs.');
        }
    }

    private function authorizeAdmin(Request $request)
    {
        if ($request->user()->role !== 'admin') {
            abort(403, 'Accès réservé aux administrateurs.');
        }
    }
}
