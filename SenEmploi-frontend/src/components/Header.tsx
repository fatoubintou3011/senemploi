import React from 'react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => { logout(); onNavigate('home'); setMenuOpen(false); };

  const roleColor: Record<string, string> = {
    candidate: 'bg-blue-500',
    recruiter: 'bg-green-600',
    admin: 'bg-red-600',
  };

  const roleLabel: Record<string, string> = {
    candidate: 'Candidat',
    recruiter: 'Recruteur',
    admin: 'Administrateur',
  };

  const navLink = (page: string, label: string) => (
    <button onClick={() => { onNavigate(page); setMobileMenuOpen(false); }}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
        currentPage === page ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white hover:bg-white/5'
      }`}>
      {label}
    </button>
  );

  return (
    <header style={{ background: 'linear-gradient(135deg, #0F1923 0%, #1A2635 100%)' }} className="sticky top-0 z-50 shadow-2xl">
      {/* Bande couleurs Sénégal */}
      <div className="h-1" style={{ background: 'linear-gradient(90deg, #00853F 33.33%, #FFD700 33.33%, #FFD700 66.66%, #E31E24 66.66%)' }} />

      <div className="max-w-7xl mx-auto px-4 py-3.5">
        <div className="flex items-center justify-between">
          {/* Logo SenEmploi */}
          <button onClick={() => onNavigate('home')} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-black text-white"
              style={{ background: 'linear-gradient(135deg, #00853F, #00A851)' }}>
              S
            </div>
            <div className="text-left">
              <div className="font-black text-white text-lg leading-none tracking-tight">SenEmploi</div>
              <div className="text-xs leading-none" style={{ color: '#D4A017' }}>Sénégal 🇸🇳</div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLink('jobs', '🔍 Offres')}
            {navLink('statistics', '📊 Statistiques')}

            {user?.role === 'candidate' && (
              <>
                {navLink('my-applications', '📋 Candidatures')}
                {navLink('favorites', '❤️ Favoris')}
                {navLink('interviews', '📅 Entretiens')}
              </>
            )}

            {user?.role === 'recruiter' && (
              <>
                {navLink('my-offers', '📂 Mes offres')}
                <button onClick={() => onNavigate('create-offer')}
                  className="px-4 py-2 rounded-lg text-sm font-semibold transition-all text-white"
                  style={{ background: 'linear-gradient(135deg, #00853F, #00A851)' }}>
                  + Créer offre
                </button>
                {navLink('applications', '👥 Candidatures')}
              </>
            )}

            {user?.role === 'admin' && (
              <>
                {navLink('admin-users', '👥 Utilisateurs')}
                {navLink('admin-offers', '📋 Offres')}
              </>
            )}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Mobile burger */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-white/10 text-white">
              {mobileMenuOpen ? '✕' : '☰'}
            </button>

            {user ? (
              <div className="relative">
                <button onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 transition-all">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold ${roleColor[user.role]}`}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="text-white text-sm font-semibold leading-none">{user.name.split(' ')[0]}</div>
                    <div className="text-white/50 text-xs leading-none mt-0.5">{roleLabel[user.role]}</div>
                  </div>
                  <svg className="w-4 h-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {menuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                    <div className="px-4 py-3 bg-gray-50 border-b">
                      <div className="font-semibold text-gray-800 text-sm">{user.name}</div>
                      <div className="text-gray-500 text-xs">{user.email}</div>
                      <div className="text-xs mt-1 font-medium" style={{ color: '#00853F' }}>{roleLabel[user.role]}</div>
                    </div>
                    <div className="p-1">
                      {user.role === 'candidate' && (
                        <>
                          <button onClick={() => { onNavigate('my-applications'); setMenuOpen(false); }}
                            className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-gray-50 text-gray-700">
                            📋 Mes candidatures
                          </button>
                          <button onClick={() => { onNavigate('favorites'); setMenuOpen(false); }}
                            className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-gray-50 text-gray-700">
                            ❤️ Mes favoris
                          </button>
                          <button onClick={() => { onNavigate('interviews'); setMenuOpen(false); }}
                            className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-gray-50 text-gray-700">
                            📅 Mes entretiens
                          </button>
                        </>
                      )}
                      {user.role === 'recruiter' && (
                        <>
                          <button onClick={() => { onNavigate('my-offers'); setMenuOpen(false); }}
                            className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-gray-50 text-gray-700">
                            📂 Mes offres
                          </button>
                          <button onClick={() => { onNavigate('create-offer'); setMenuOpen(false); }}
                            className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-gray-50 text-gray-700">
                            ➕ Créer une offre
                          </button>
                        </>
                      )}
                      <div className="h-px bg-gray-100 my-1" />
                      <button onClick={handleLogout}
                        className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-red-50 text-red-600 font-medium">
                        🚪 Déconnexion
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <button onClick={() => onNavigate('login')}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all">
                  Connexion
                </button>
                <button onClick={() => onNavigate('register')}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all"
                  style={{ background: 'linear-gradient(135deg, #00853F, #00A851)' }}>
                  S'inscrire
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-gray-900 p-4 space-y-2">
          <button onClick={() => { onNavigate('jobs'); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-all text-sm font-medium">🔍 Offres d'emploi</button>
          <button onClick={() => { onNavigate('statistics'); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-all text-sm font-medium">📊 Statistiques</button>
          {!user && (
            <div className="flex gap-2 pt-2">
              <button onClick={() => { onNavigate('login'); setMobileMenuOpen(false); }} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white border border-white/30">Connexion</button>
              <button onClick={() => { onNavigate('register'); setMobileMenuOpen(false); }} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: 'linear-gradient(135deg, #00853F, #00A851)' }}>S'inscrire</button>
            </div>
          )}
          {user && (
            <>
              {user.role === 'candidate' && (
                <>
                  <button onClick={() => { onNavigate('my-applications'); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 text-sm">📋 Mes candidatures</button>
                  <button onClick={() => { onNavigate('favorites'); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 text-sm">❤️ Mes favoris</button>
                </>
              )}
              {user.role === 'recruiter' && (
                <button onClick={() => { onNavigate('my-offers'); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 text-sm">📂 Mes offres</button>
              )}
              <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl text-red-400 hover:bg-red-900/20 text-sm font-medium">🚪 Déconnexion</button>
            </>
          )}
        </div>
      )}
    </header>
  );
};
