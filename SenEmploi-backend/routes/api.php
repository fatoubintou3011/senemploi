<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\FavoriteController;
use App\Http\Controllers\JobOfferController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - SenEmploi
|--------------------------------------------------------------------------
*/

// ─── Routes publiques ────────────────────────────────────────────────────────
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

// Offres publiques (lecture seule)
Route::get('/jobs',      [JobOfferController::class, 'index']);
Route::get('/jobs/{id}', [JobOfferController::class, 'show']);

// ─── Routes authentifiées (Sanctum) ─────────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout',          [AuthController::class, 'logout']);
    Route::get('/me',               [AuthController::class, 'me']);
    Route::put('/profile',          [AuthController::class, 'updateProfile']);

    // ── Offres d'emploi ──────────────────────────────────────────────────────
    Route::post('/jobs',               [JobOfferController::class, 'store']);
    Route::put('/jobs/{id}',           [JobOfferController::class, 'update']);
    Route::delete('/jobs/{id}',        [JobOfferController::class, 'destroy']);
    Route::get('/my-offers',           [JobOfferController::class, 'myOffers']);

    // ── Candidatures ─────────────────────────────────────────────────────────
    Route::post('/jobs/{jobOfferId}/apply',           [ApplicationController::class, 'store']);
    Route::get('/my-applications',                    [ApplicationController::class, 'myApplications']);
    Route::get('/received-applications',              [ApplicationController::class, 'receivedApplications']);
    Route::put('/applications/{id}/status',           [ApplicationController::class, 'updateStatus']);
    Route::get('/applications/{id}',                  [ApplicationController::class, 'show']);

    // ── Favoris ───────────────────────────────────────────────────────────────
    Route::get('/favorites',                          [FavoriteController::class, 'index']);
    Route::post('/favorites/{jobOfferId}',             [FavoriteController::class, 'store']);
    Route::delete('/favorites/{jobOfferId}',           [FavoriteController::class, 'destroy']);
    Route::get('/favorites/{jobOfferId}/check',        [FavoriteController::class, 'check']);

    // ── Administration ────────────────────────────────────────────────────────
    Route::prefix('admin')->group(function () {
        Route::get('/statistics',          [AdminController::class, 'statistics']);
        Route::get('/users',               [AdminController::class, 'users']);
        Route::delete('/users/{id}',       [AdminController::class, 'deleteUser']);
        Route::put('/users/{id}/role',     [AdminController::class, 'updateUserRole']);
        Route::get('/offers',              [JobOfferController::class, 'adminIndex']);
        Route::put('/offers/{id}/toggle',  [JobOfferController::class, 'toggleActive']);
    });
});
