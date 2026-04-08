<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Inscription d'un nouvel utilisateur
     */
    public function register(Request $request)
    {
        $data = $request->validate([
            'name'       => 'required|string|max:255',
            'email'      => 'required|email|unique:users,email',
            'password'   => 'required|string|min:6',
            'role'       => 'required|in:candidate,recruiter',
            'company'    => 'nullable|string|max:255',
            'phone'      => 'nullable|string|max:30',
            'region'     => 'nullable|string|max:100',
            'bio'        => 'nullable|string|max:500',
            'skills'     => 'nullable|array',
            'experience' => 'nullable|integer|min:0',
            'education'  => 'nullable|string|max:100',
        ]);

        $user = User::create([
            'name'       => $data['name'],
            'email'      => $data['email'],
            'password'   => Hash::make($data['password']),
            'role'       => $data['role'],
            'company'    => $data['company'] ?? null,
            'phone'      => $data['phone'] ?? null,
            'region'     => $data['region'] ?? null,
            'bio'        => $data['bio'] ?? null,
            'skills'     => $data['skills'] ?? [],
            'experience' => $data['experience'] ?? 0,
            'education'  => $data['education'] ?? null,
        ]);

        return response()->json([
            'message' => 'Utilisateur créé avec succès',
            'user' => $user
        ], 201);
    }

    /**
     * Connexion d'un utilisateur (SANS TOKEN)
     */
    public function login(Request $request)
    {
        $data = $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        if (Auth::attempt($data)) {
            return response()->json([
                'message' => 'Login réussi',
                'user' => Auth::user()
            ]);
        }

        return response()->json([
            'message' => 'Email ou mot de passe incorrect'
        ], 401);
    }

    /**
     * Déconnexion
     */
    public function logout(Request $request)
    {
        Auth::logout();

        return response()->json([
            'message' => 'Déconnecté avec succès'
        ]);
    }

    /**
     * Retourne l'utilisateur connecté
     */
    public function me(Request $request)
    {
        return response()->json(Auth::user());
    }

    /**
     * Mise à jour du profil
     */
   public function updateProfile(Request $request)
{
    /** @var \App\Models\User $user */
    $user = Auth::user();

    $data = $request->validate([
        'name'       => 'sometimes|string|max:255',
        'phone'      => 'nullable|string|max:30',
        'region'     => 'nullable|string|max:100',
        'bio'        => 'nullable|string|max:500',
        'skills'     => 'nullable|array',
        'experience' => 'nullable|integer|min:0',
        'education'  => 'nullable|string|max:100',
        'company'    => 'nullable|string|max:255',
    ]);

    $user->update($data);

    return response()->json($user->fresh());
}
}