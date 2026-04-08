import React from 'react';
import { useState } from 'react';
import { db } from '../db';
import { useAuth } from '../context/AuthContext';

interface JobDetailProps { jobId: string; onNavigate: (page: string) => void; }

export const JobDetail: React.FC<JobDetailProps> = ({ jobId, onNavigate }) => {
  const { user } = useAuth();
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [cv, setCv] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const offer = db.getJobOfferById(jobId);
  const isFav = user ? db.isFavorite(user.id, jobId) : false;
  const hasApplied = user ? db.hasApplied(user.id, jobId) : false;

  const formatSalary = (salary: number | string | undefined) => {
    if (!salary) return null;
    if (typeof salary === 'string') return salary;
    return new Intl.NumberFormat('fr-SN').format(salary) + ' FCFA';
  };

  if (!offer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Offre non trouvée</h2>
          <button onClick={() => onNavigate('jobs')} className="btn-primary">← Retour aux offres</button>
        </div>
      </div>
    );
  }

  const toggleFavorite = () => {
    if (!user || user.role !== 'candidate') { onNavigate('login'); return; }
    if (isFav) { db.removeFavorite(user.id, jobId); }
    else { db.addFavorite({ id: Date.now().toString(), candidateId: user.id, jobOfferId: jobId, createdAt: new Date() }); }
    window.location.reload();
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cv.trim() || !coverLetter.trim()) { setError('Veuillez remplir tous les champs'); return; }
    db.addApplication({
      id: Date.now().toString(),
      jobOfferId: jobId,
      candidateId: user!.id,
      cv,
      coverLetter,
      status: 'pending',
      appliedAt: new Date(),
      updatedAt: new Date(),
    });
    setSubmitted(true);
    setShowApplyForm(false);
  };

  const contractColors: Record<string, string> = {
    'CDI': 'badge-green', 'CDD': 'badge-blue', 'Stage': 'badge-gold', 'Freelance': 'badge-purple'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header banner */}
      <div className="page-header">
        <div className="max-w-5xl mx-auto px-4">
          <button onClick={() => onNavigate('jobs')} className="flex items-center gap-2 text-white/70 hover:text-white mb-4 text-sm transition-colors">
            ← Retour aux offres
          </button>
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl bg-white/10 flex-shrink-0">
              {offer.company.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-black text-white leading-tight">{offer.title}</h1>
              <p className="text-white/70 mt-1 text-lg">{offer.company}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick info */}
            <div className="card">
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <span className={`badge ${contractColors[offer.contractType] || 'badge-gray'}`}>{offer.contractType}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>📍</span> {offer.location}{offer.region ? `, ${offer.region}` : ''}
                </div>
                {offer.sector && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>🏭</span> {offer.sector}
                  </div>
                )}
                {offer.salary && (
                  <div className="flex items-center gap-2">
                    <span>💰</span>
                    <span className="salary-text font-bold">{formatSalary(offer.salary)}</span>
                    <span className="text-gray-500 text-sm">/mois</span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">📄 Description du poste</h2>
              <p className="text-gray-600 leading-relaxed">{offer.description}</p>
            </div>

            {/* Requirements */}
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">✅ Prérequis & Compétences</h2>
              <div className="space-y-2">
                {offer.requirements.map((req, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-white flex-shrink-0"
                      style={{ background: '#00853F' }}>✓</div>
                    <span className="text-gray-700 text-sm">{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            {offer.benefits && offer.benefits.length > 0 && (
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4">🎁 Avantages</h2>
                <div className="grid grid-cols-2 gap-3">
                  {offer.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2 p-3 rounded-xl"
                      style={{ background: '#F0FFF4', border: '1px solid #BBF7D0' }}>
                      <span style={{ color: '#00853F' }}>⭐</span>
                      <span className="text-gray-700 text-sm font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Apply form */}
            {showApplyForm && (
              <div className="card border-2 border-green-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">📝 Postuler pour ce poste</h2>
                {error && <div className="alert-error mb-4">⚠️ {error}</div>}
                <form onSubmit={handleApply} className="space-y-4">
                  <div className="form-group">
                    <label className="form-label">Votre CV / Résumé de parcours *</label>
                    <textarea
                      value={cv}
                      onChange={e => setCv(e.target.value)}
                      rows={5}
                      className="input-field resize-none"
                      placeholder="Décrivez votre parcours, formations et expériences professionnelles..."
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Lettre de motivation *</label>
                    <textarea
                      value={coverLetter}
                      onChange={e => setCoverLetter(e.target.value)}
                      rows={5}
                      className="input-field resize-none"
                      placeholder="Expliquez pourquoi vous êtes le candidat idéal pour ce poste..."
                    />
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" className="btn-primary flex-1 justify-center py-3 text-base">
                      🚀 Envoyer ma candidature
                    </button>
                    <button type="button" onClick={() => setShowApplyForm(false)} className="btn-danger px-6">
                      Annuler
                    </button>
                  </div>
                </form>
              </div>
            )}

            {submitted && (
              <div className="alert-success text-lg font-semibold">
                ✅ Candidature envoyée avec succès ! Bonne chance !
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Apply CTA */}
            <div className="card text-center">
              {user?.role === 'candidate' ? (
                hasApplied || submitted ? (
                  <div>
                    <div className="text-4xl mb-3">✅</div>
                    <p className="font-bold text-green-700 mb-2">Candidature envoyée!</p>
                    <p className="text-gray-500 text-sm">Suivez l'état dans votre tableau de bord</p>
                    <button onClick={() => onNavigate('my-applications')} className="btn-secondary w-full mt-4 justify-center">
                      Voir mes candidatures
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="text-4xl mb-3">🚀</div>
                    <h3 className="font-bold text-gray-900 mb-2">Postuler maintenant</h3>
                    <p className="text-gray-500 text-sm mb-4">Rejoignez l'équipe de {offer.company}</p>
                    <button onClick={() => setShowApplyForm(true)} className="btn-primary w-full justify-center py-3 text-base">
                      Postuler à ce poste
                    </button>
                    <button
                      onClick={toggleFavorite}
                      className="w-full mt-3 py-2.5 px-4 rounded-xl text-sm font-medium transition-all"
                      style={{ background: isFav ? '#FEE2E2' : '#F3F4F6', color: isFav ? '#DC2626' : '#374151' }}
                    >
                      {isFav ? '❤️ Retirer des favoris' : '🤍 Ajouter aux favoris'}
                    </button>
                  </>
                )
              ) : !user ? (
                <>
                  <div className="text-4xl mb-3">🔐</div>
                  <h3 className="font-bold text-gray-900 mb-2">Connectez-vous</h3>
                  <p className="text-gray-500 text-sm mb-4">Pour postuler à cette offre</p>
                  <button onClick={() => onNavigate('login')} className="btn-primary w-full justify-center">
                    Se connecter
                  </button>
                  <button onClick={() => onNavigate('register')} className="btn-outline w-full justify-center mt-2">
                    S'inscrire gratuitement
                  </button>
                </>
              ) : null}
            </div>

            {/* Company info */}
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">🏢 À propos de l'entreprise</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span>🏭</span>
                  <span>{offer.company}</span>
                </div>
                {offer.sector && (
                  <div className="flex items-center gap-2">
                    <span>📊</span>
                    <span>{offer.sector}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span>📍</span>
                  <span>{offer.location}</span>
                </div>
              </div>
            </div>

            {/* Offer info */}
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">ℹ️ Informations</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Publié le</span>
                  <span className="font-medium">{new Date(offer.createdAt).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Contrat</span>
                  <span className={`badge ${contractColors[offer.contractType] || 'badge-gray'} text-xs`}>{offer.contractType}</span>
                </div>
                {offer.salary && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Salaire</span>
                    <span className="salary-text font-bold">{formatSalary(offer.salary)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
