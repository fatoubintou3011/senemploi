import React from 'react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface LoginProps { onNavigate: (page: string) => void; }

export const Login: React.FC<LoginProps> = ({ onNavigate }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      login(email, password);
      onNavigate('home');
    } catch (err: any) {
      setError(err.message || 'Identifiants incorrects');
    } finally {
      setLoading(false);
    }
  };

  const demoAccounts = [
    { label: '👤 Candidat', email: 'amadou@gmail.com', pass: 'candidat123', color: '#3B82F6', desc: 'Amadou Diallo' },
    { label: '🏢 Recruteur', email: 'recruteur@sonatel.sn', pass: 'recruteur123', color: '#00853F', desc: 'Moussa Sarr - Sonatel' },
    { label: '⚙️ Admin', email: 'admin@senemploiproject.sn', pass: 'admin123', color: '#E31E24', desc: 'Administrateur' },
  ];

  return (
    <div className="min-h-screen flex" style={{ background: '#F8FAFC' }}>
      {/* Left - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2 mb-8 group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-black text-white"
              style={{ background: 'linear-gradient(135deg, #00853F, #00A851)' }}>S</div>
            <div>
              <div className="font-black text-gray-900 text-lg leading-none">SenEmploi</div>
              <div className="text-xs leading-none" style={{ color: '#D4A017' }}>Sénégal 🇸🇳</div>
            </div>
          </button>

          <h1 className="text-3xl font-black text-gray-900 mb-2">Bon retour !</h1>
          <p className="text-gray-500 mb-8">Connectez-vous pour accéder à votre espace SenEmploi</p>

          {error && (
            <div className="alert-error mb-6">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-group">
              <label className="form-label">Adresse email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="input-field mt-1" placeholder="votre@email.sn" required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Mot de passe</label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input-field pr-12" placeholder="••••••••" required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl font-bold text-white text-base transition-all"
              style={{ background: loading ? '#9CA3AF' : 'linear-gradient(135deg, #00853F, #00A851)' }}>
              {loading ? '⏳ Connexion...' : '🔐 Se connecter'}
            </button>
          </form>

          <p className="text-center text-gray-500 mt-6 text-sm">
            Pas encore de compte ?{' '}
            <button onClick={() => onNavigate('register')} className="font-bold" style={{ color: '#00853F' }}>
              S'inscrire gratuitement →
            </button>
          </p>

          {/* Demo accounts */}
          <div className="mt-8 p-4 rounded-2xl bg-gray-50 border border-gray-200">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">🎓 Comptes de démonstration</p>
            <div className="space-y-2">
              {demoAccounts.map((acc, i) => (
                <button key={i} onClick={() => { setEmail(acc.email); setPassword(acc.pass); }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all text-sm">
                  <div className="text-left">
                    <div className="font-semibold text-gray-700">{acc.label}</div>
                    <div className="text-gray-400 text-xs">{acc.desc}</div>
                  </div>
                  <span className="text-gray-400 text-xs font-mono truncate ml-2">{acc.email}</span>
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">Cliquez sur un compte pour remplir automatiquement</p>
          </div>
        </div>
      </div>

      {/* Right - Banner */}
      <div className="hidden lg:flex flex-1 flex-col items-center justify-center p-12 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F1923 0%, #1A2635 100%)' }}>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(rgba(0,133,63,0.15) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
        <div className="relative text-center max-w-sm">
          <div className="text-8xl mb-6">🇸🇳</div>
          <h2 className="text-4xl font-black mb-4 leading-tight">
            L'emploi au cœur du Sénégal
          </h2>
          <p className="text-white/60 text-lg mb-8">
            Rejoignez des milliers de professionnels qui font confiance à SenEmploi
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '💼', val: '15+', label: 'Offres actives' },
              { icon: '🏢', val: '20+', label: 'Entreprises' },
              { icon: '👤', val: '3+', label: 'Candidats' },
              { icon: '🎯', val: '100%', label: 'Gratuit' },
            ].map((s, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="font-black text-2xl" style={{ color: '#D4A017' }}>{s.val}</div>
                <div className="text-white/60 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
