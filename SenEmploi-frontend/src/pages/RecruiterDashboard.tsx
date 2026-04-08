import React from 'react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../db';

interface RecruiterDashboardProps { onNavigate: (page: string) => void; }

const STATUS_MAP: Record<string, { label: string; className: string }> = {
  pending: { label: 'En attente', className: 'status-pending' },
  accepted: { label: 'Acceptée', className: 'status-accepted' },
  rejected: { label: 'Refusée', className: 'status-rejected' },
  interview: { label: 'Entretien', className: 'status-interview' },
};

export const RecruiterDashboard: React.FC<RecruiterDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'offers' | 'applications'>('offers');
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
  const [expandedApp, setExpandedApp] = useState<string | null>(null);

  if (!user || user.role !== 'recruiter') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔐</div>
          <p className="text-gray-600 mb-4">Accès réservé aux recruteurs</p>
          <button onClick={() => onNavigate('login')} className="btn-primary">Se connecter</button>
        </div>
      </div>
    );
  }

  const offers = db.getJobOffersByRecruiterId(user.id);
  const allApplications = offers.flatMap(offer =>
    db.getApplicationsByJobOfferId(offer.id).map(app => ({ ...app, offer }))
  );

  const displayedApps = selectedOffer
    ? allApplications.filter(a => a.jobOfferId === selectedOffer)
    : allApplications;

  const stats = {
    totalOffers: offers.length,
    activeOffers: offers.filter(o => o.isActive).length,
    totalApplications: allApplications.length,
    pending: allApplications.filter(a => a.status === 'pending').length,
    accepted: allApplications.filter(a => a.status === 'accepted').length,
    interview: allApplications.filter(a => a.status === 'interview').length,
  };

  const handleUpdateStatus = (appId: string, status: 'accepted' | 'rejected' | 'interview') => {
    const updates: any = { status };
    if (status === 'interview') {
      updates.interviewDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    }
    db.updateApplication(appId, updates);
    window.location.reload();
  };

  const handleDeleteOffer = (offerId: string) => {
    if (confirm('Supprimer définitivement cette offre ?')) {
      db.deleteJobOffer(offerId);
      window.location.reload();
    }
  };

  const formatSalary = (salary: number | string | undefined) => {
    if (!salary) return null;
    if (typeof salary === 'string') return salary;
    return new Intl.NumberFormat('fr-SN').format(salary) + ' FCFA';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="page-header">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black text-white"
                style={{ background: '#00853F' }}>
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-3xl font-black text-white">Tableau de Bord Recruteur</h1>
                <p className="text-white/60">{user.company} · {user.email}</p>
              </div>
            </div>
            <button onClick={() => onNavigate('create-offer')} className="btn-primary hidden md:flex">
              + Nouvelle offre
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { val: stats.totalOffers, label: 'Offres publiées', icon: '📂', color: '#3B82F6' },
            { val: stats.activeOffers, label: 'Offres actives', icon: '✅', color: '#059669' },
            { val: stats.totalApplications, label: 'Candidatures', icon: '📋', color: '#7C3AED' },
            { val: stats.pending, label: 'En attente', icon: '⏳', color: '#D97706' },
            { val: stats.interview, label: 'Entretiens', icon: '📅', color: '#0891B2' },
            { val: stats.accepted, label: 'Acceptés', icon: '🎉', color: '#059669' },
          ].map((s, i) => (
            <div key={i} className="card text-center">
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-2xl font-black" style={{ color: s.color }}>{s.val}</div>
              <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl w-fit">
          <button onClick={() => setActiveTab('offers')} className={`tab-btn ${activeTab === 'offers' ? 'active' : ''}`}>
            📂 Mes offres ({stats.totalOffers})
          </button>
          <button onClick={() => setActiveTab('applications')} className={`tab-btn ${activeTab === 'applications' ? 'active' : ''}`}>
            👥 Candidatures ({stats.totalApplications})
          </button>
        </div>

        {/* OFFERS TAB */}
        {activeTab === 'offers' && (
          <div>
            {offers.length === 0 ? (
              <div className="card text-center py-16">
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Aucune offre publiée</h3>
                <p className="text-gray-500 mb-6">Commencez à recruter en publiant votre première offre</p>
                <button onClick={() => onNavigate('create-offer')} className="btn-primary">
                  + Créer une offre
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {offers.map(offer => {
                  const appCount = db.getApplicationsByJobOfferId(offer.id).length;
                  return (
                    <div key={offer.id} className="card">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1 min-w-0">
                          <div className="company-avatar">{offer.company.charAt(0)}</div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-gray-900">{offer.title}</h3>
                            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-gray-500">
                              <span>📍 {offer.location}</span>
                              <span className={`badge ${offer.contractType === 'CDI' ? 'badge-green' : offer.contractType === 'CDD' ? 'badge-blue' : 'badge-gold'}`}>
                                {offer.contractType}
                              </span>
                              {offer.salary && <span className="salary-text font-semibold">{formatSalary(offer.salary)}</span>}
                              <span style={{ background: '#EDE9FE', color: '#6D28D9' }} className="badge">
                                👥 {appCount} candidature{appCount !== 1 ? 's' : ''}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button onClick={() => { setSelectedOffer(offer.id); setActiveTab('applications'); }}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium"
                            style={{ background: '#EDE9FE', color: '#6D28D9' }}>
                            Voir candidatures
                          </button>
                          <button onClick={() => onNavigate(`job-detail-${offer.id}`)}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium"
                            style={{ background: '#F0FFF4', color: '#00853F' }}>
                            Voir
                          </button>
                          <button onClick={() => handleDeleteOffer(offer.id)}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium"
                            style={{ background: '#FEF2F2', color: '#DC2626' }}>
                            Supprimer
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* APPLICATIONS TAB */}
        {activeTab === 'applications' && (
          <div>
            {/* Filter by offer */}
            {offers.length > 1 && (
              <div className="mb-4">
                <select value={selectedOffer || ''} onChange={e => setSelectedOffer(e.target.value || null)}
                  className="input-field w-auto">
                  <option value="">Toutes les offres</option>
                  {offers.map(o => <option key={o.id} value={o.id}>{o.title}</option>)}
                </select>
              </div>
            )}

            {displayedApps.length === 0 ? (
              <div className="card text-center py-16">
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Aucune candidature</h3>
                <p className="text-gray-500">Aucun candidat n'a encore postulé à vos offres</p>
              </div>
            ) : (
              <div className="space-y-4">
                {displayedApps.map(app => {
                  const candidate = db.getUserById(app.candidateId);
                  const statusInfo = STATUS_MAP[app.status] || STATUS_MAP.pending;
                  return (
                    <div key={app.id} className="card">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <div className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-white text-lg bg-blue-500 flex-shrink-0">
                            {candidate ? candidate.name.charAt(0).toUpperCase() : '?'}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-gray-900">{candidate?.name || 'Candidat anonyme'}</div>
                            <div className="text-sm text-gray-500">{app.offer.title}</div>
                            <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                              {candidate?.region && <span>📍 {candidate.region}</span>}
                              {candidate?.experience && <span>⭐ {candidate.experience} ans exp.</span>}
                              {candidate?.education && <span>🎓 {candidate.education}</span>}
                              <span>🕐 {new Date(app.appliedAt).toLocaleDateString('fr-FR')}</span>
                            </div>
                          </div>
                        </div>
                        <span className={statusInfo.className}>{statusInfo.label}</span>
                      </div>

                      {candidate?.skills && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {(candidate.skills as string[]).map((skill: string) => (
                            <span key={skill} className="badge badge-green text-xs">{skill}</span>
                          ))}
                        </div>
                      )}

                      {/* Expanded content */}
                      {expandedApp === app.id && (
                        <div className="mt-3 space-y-3 pt-3 border-t border-gray-100">
                          <div>
                            <div className="text-xs font-bold text-gray-500 uppercase mb-2">CV / Parcours</div>
                            <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-xl">{app.cv}</p>
                          </div>
                          <div>
                            <div className="text-xs font-bold text-gray-500 uppercase mb-2">Lettre de motivation</div>
                            <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-xl">{app.coverLetter}</p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                        <button onClick={() => setExpandedApp(expandedApp === app.id ? null : app.id)}
                          className="text-xs font-medium text-gray-500 hover:text-gray-700">
                          {expandedApp === app.id ? '▲ Masquer' : '▼ Voir CV & Motivation'}
                        </button>
                        {app.status === 'pending' && (
                          <div className="flex gap-2">
                            <button onClick={() => handleUpdateStatus(app.id, 'interview')}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                              style={{ background: '#7C3AED' }}>
                              📅 Entretien
                            </button>
                            <button onClick={() => handleUpdateStatus(app.id, 'accepted')}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                              style={{ background: '#059669' }}>
                              ✅ Accepter
                            </button>
                            <button onClick={() => handleUpdateStatus(app.id, 'rejected')}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                              style={{ background: '#DC2626' }}>
                              ❌ Refuser
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
