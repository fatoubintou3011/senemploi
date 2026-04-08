<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\JobOffer;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function __construct()
    {
        // Toutes les méthodes de ce controller nécessitent le rôle admin
    }

    private function checkAdmin(Request $request)
    {
        if ($request->user()->role !== 'admin') {
            abort(403, 'Accès réservé aux administrateurs.');
        }
    }

    /**
     * Statistiques globales de la plateforme
     */
    public function statistics(Request $request)
    {
        $this->checkAdmin($request);

        $totalCandidates  = User::where('role', 'candidate')->count();
        $totalRecruiters  = User::where('role', 'recruiter')->count();
        $totalOffers      = JobOffer::count();
        $activeOffers     = JobOffer::active()->count();
        $totalApplications = Application::count();
        $accepted         = Application::where('status', 'accepted')->count();
        $hireRate         = $totalApplications > 0
            ? round(($accepted / $totalApplications) * 100, 1)
            : 0;

        // Par région
        $byRegion = JobOffer::active()
            ->selectRaw('region, count(*) as count')
            ->whereNotNull('region')
            ->groupBy('region')
            ->orderByDesc('count')
            ->pluck('count', 'region');

        // Par secteur
        $bySector = JobOffer::active()
            ->selectRaw('sector, count(*) as count')
            ->whereNotNull('sector')
            ->groupBy('sector')
            ->orderByDesc('count')
            ->pluck('count', 'sector');

        // Par type de contrat
        $byContract = Application::join('job_offers', 'applications.job_offer_id', '=', 'job_offers.id')
            ->selectRaw('job_offers.contract_type, count(*) as count')
            ->groupBy('job_offers.contract_type')
            ->pluck('count', 'contract_type');

        // Dernières inscriptions (30 jours)
        $recentUsers = User::where('created_at', '>=', now()->subDays(30))
            ->count();

        return response()->json([
            'total_candidates'   => $totalCandidates,
            'total_recruiters'   => $totalRecruiters,
            'total_offers'       => $totalOffers,
            'active_offers'      => $activeOffers,
            'total_applications' => $totalApplications,
            'total_hired'        => $accepted,
            'hire_rate'          => $hireRate,
            'by_region'          => $byRegion,
            'by_sector'          => $bySector,
            'by_contract'        => $byContract,
            'recent_users'       => $recentUsers,
        ]);
    }

    /**
     * Liste de tous les utilisateurs
     */
    public function users(Request $request)
    {
        $this->checkAdmin($request);

        $users = User::where('role', '!=', 'admin')
            ->withCount([
                'applications',
                'jobOffers',
                'favorites',
            ])
            ->latest()
            ->get();

        return response()->json($users);
    }

    /**
     * Supprimer un utilisateur
     */
    public function deleteUser(Request $request, $id)
    {
        $this->checkAdmin($request);

        $user = User::findOrFail($id);

        if ($user->role === 'admin') {
            return response()->json(['message' => 'Impossible de supprimer un administrateur.'], 403);
        }

        $user->delete();

        return response()->json(['message' => 'Utilisateur supprimé avec succès.']);
    }

    /**
     * Changer le rôle d'un utilisateur
     */
    public function updateUserRole(Request $request, $id)
    {
        $this->checkAdmin($request);

        $data = $request->validate([
            'role' => 'required|in:candidate,recruiter',
        ]);

        $user = User::findOrFail($id);
        $user->update(['role' => $data['role']]);

        return response()->json($user->fresh());
    }
}
