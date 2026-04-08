import React from 'react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db, getStatistics } from '../db';

interface HomeProps { onNavigate: (page: string) => void; }

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState('');
  const stats = getStatistics();
  const recentOffers = db.getAllJobOffers().slice(0, 6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('jobs');
  };

  const formatSalary = (salary: number | string | undefined) => {
    if (!salary) return null;
    if (typeof salary === 'string') return salary;
    return new Intl.NumberFormat('fr-SN').format(salary) + ' FCFA';
  };

  const contractColors: Record<string, string> = {
    'CDI': 'badge-green', 'CDD': 'badge-blue', 'Stage': 'badge-gold', 'Freelance': 'badge-purple'
  };

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="hero-pattern relative overflow-hidden" style={{ minHeight: '580px' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #00853F, transparent)' }} />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #D4A017, transparent)' }} />
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.9)' }}>
            🇸🇳 Plateforme d'emploi #1 au Sénégal
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-white mb-5 leading-tight">
            Trouvez votre
            <span style={{ background: 'linear-gradient(135deg, #FFD700, #D4A017)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'block' }}>
              Emploi de Rêve
            </span>
          </h1>

          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Connectez-vous avec les <strong className="text-white">grandes entreprises sénégalaises</strong> dans les 14 régions du pays
          </p>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
            <div className="flex gap-2 p-2 rounded-2xl shadow-2xl"
              style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)' }}>
              <div className="flex-1 flex items-center gap-3 px-4">
                <span className="text-gray-400 text-xl">🔍</span>
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Développeur, Marketing, Banque, Dakar..."
                  className="flex-1 py-3 bg-transparent outline-none text-gray-800 font-medium"
                />
              </div>
              <button type="submit" className="btn-primary px-8 text-base">
                Rechercher
              </button>
            </div>
          </form>

          <div className="flex flex-wrap gap-6 justify-center">
            {[
              { emoji: '💼', value: stats.totalOffers + '+', label: 'Offres actives' },
              { emoji: '🏢', value: '20+', label: 'Grandes entreprises' },
              { emoji: '👤', value: stats.totalCandidates + '+', label: 'Candidats inscrits' },
              { emoji: '✅', value: stats.totalHired + '+', label: 'Embauches réussies' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-black text-white">{s.emoji} {s.value}</div>
                <div className="text-white/60 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      {!isAuthenticated && (
        <section className="py-6" style={{ background: 'linear-gradient(135deg, #00853F, #00A851)' }}>
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white font-semibold text-lg text-center md:text-left">
              🚀 Rejoignez des milliers de professionnels sénégalais sur SenEmploi
            </p>
            <div className="flex gap-3">
              <button onClick={() => onNavigate('register')}
                className="px-6 py-3 rounded-xl bg-white font-bold text-green-700 hover:bg-gray-100 transition-all">
                S'inscrire gratuitement
              </button>
              <button onClick={() => onNavigate('login')}
                className="px-6 py-3 rounded-xl font-bold text-white border-2 border-white/50 hover:border-white transition-all">
                Se connecter
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Entreprises partenaires */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">
            Grandes entreprises qui recrutent sur SenEmploi
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              'Sonatel 🟠', 'CBAO 🏦', 'SENELEC ⚡', 'PETROSEN 🛢️',
              'Air Sénégal ✈️', 'Wari Group 💳', 'InTouch 💻', 'Bolloré 🚢',
              'Sedima 🐔', 'CSS 🌿', 'Ecobank 🏦', 'Soc. Générale 🔴'
            ].map((company, i) => (
              <div key={i} className="px-4 py-2 rounded-full bg-gray-50 border border-gray-200 text-sm text-gray-600 font-medium">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Comment ça marche ?</h2>
            <p className="text-gray-500">Simple, rapide et efficace en 3 étapes</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: '📝', title: 'Créez votre profil', desc: 'Inscrivez-vous gratuitement et remplissez votre profil avec vos compétences et expériences' },
              { step: '02', icon: '🔍', title: 'Explorez les offres', desc: 'Parcourez les offres des grandes entreprises sénégalaises dans toutes les régions' },
              { step: '03', icon: '🚀', title: 'Postulez en un clic', desc: 'Envoyez votre candidature avec votre CV et lettre de motivation directement sur la plateforme' },
            ].map((step, i) => (
              <div key={i} className="card text-center relative overflow-hidden group">
                <div className="absolute -top-4 -right-4 text-8xl font-black text-gray-50 leading-none select-none transition-transform group-hover:scale-110">{step.step}</div>
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
                    style={{ background: 'linear-gradient(135deg, #F0FFF4, #DCFCE7)' }}>
                    {step.icon}
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFRES RÉCENTES */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="section-title">Offres récentes</h2>
              <p className="text-gray-500">Les meilleures opportunités du moment</p>
            </div>
            <button onClick={() => onNavigate('jobs')} className="btn-outline text-sm">
              Voir tout →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentOffers.map(offer => (
              <div key={offer.id} className="card-job p-5 cursor-pointer"
                onClick={() => onNavigate(`job-detail-${offer.id}`)}>
                <div className="flex items-start gap-3 mb-4">
                  <div className="company-avatar">{offer.company.charAt(0)}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 leading-tight truncate">{offer.title}</h3>
                    <p className="text-sm text-gray-500 truncate">{offer.company}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`badge ${contractColors[offer.contractType] || 'badge-gray'}`}>{offer.contractType}</span>
                  {offer.sector && <span className="badge badge-gray">{offer.sector.split(' ')[0]}</span>}
                </div>
                <div className="space-y-1.5 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-2">
                    <span>📍</span>
                    <span>{offer.location}{offer.region && offer.region !== offer.location ? `, ${offer.region}` : ''}</span>
                  </div>
                  {offer.salary && (
                    <div className="flex items-center gap-2">
                      <span>💰</span>
                      <span className="salary-text font-semibold">{formatSalary(offer.salary)}</span>
                    </div>
                  )}
                </div>
                <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-xs text-gray-400">
                    {new Date(offer.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                  </span>
                  <button className="text-sm font-semibold px-3 py-1.5 rounded-lg transition-all"
                    style={{ color: '#00853F', background: '#F0FFF4' }}>
                    Voir →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg, #0F1923, #1A2635)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-white text-center mb-2">SenEmploi en chiffres</h2>
          <p className="text-center text-white/60 mb-12">La plateforme de confiance des professionnels sénégalais</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: stats.totalOffers, label: 'Offres disponibles', icon: '💼', color: '#00853F' },
              { val: stats.totalCandidates, label: 'Talents inscrits', icon: '👤', color: '#D4A017' },
              { val: stats.totalApplications, label: 'Candidatures', icon: '📋', color: '#3B82F6' },
              { val: `${stats.hireRate.toFixed(0)}%`, label: 'Taux d\'embauche', icon: '🎯', color: '#8B5CF6' },
            ].map((s, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-4xl mb-2">{s.icon}</div>
                <div className="text-4xl font-black text-white mb-1" style={{ color: s.color }}>{s.val}</div>
                <div className="text-white/60 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RÉGIONS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Emploi dans toutes les régions</h2>
            <p className="text-gray-500">SenEmploi couvre les 14 régions du Sénégal</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {['Dakar', 'Thiès', 'Kaolack', 'Saint-Louis', 'Ziguinchor', 'Tambacounda', 'Diourbel',
              'Fatick', 'Kolda', 'Louga', 'Matam', 'Kaffrine', 'Sédhiou', 'Kédougou'].map(region => (
              <button key={region} onClick={() => onNavigate('jobs')}
                className="py-3 px-4 rounded-xl text-sm font-medium text-center transition-all hover:shadow-md"
                style={{ background: 'linear-gradient(135deg, #F0FFF4, #DCFCE7)', color: '#166534', border: '1px solid #BBF7D0' }}>
                📍 {region}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* POURQUOI SENEMPLOIPROJECT */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Pourquoi choisir SenEmploi ?</h2>
            <p className="text-gray-500">Des fonctionnalités pensées pour le marché sénégalais</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🎯', title: 'Offres ciblées', desc: 'Des offres sélectionnées pour correspondre exactement à votre profil et région', color: '#00853F' },
              { icon: '⚡', title: 'Réponse rapide', desc: 'Suivez vos candidatures en temps réel et recevez des retours rapidement', color: '#3B82F6' },
              { icon: '🔒', title: '100% Sécurisé', desc: 'Vos données personnelles sont protégées et confidentielles', color: '#8B5CF6' },
              { icon: '🆓', title: 'Totalement gratuit', desc: 'Inscription, candidatures et accès aux offres entièrement gratuits', color: '#D4A017' },
            ].map((item, i) => (
              <div key={i} className="card text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
