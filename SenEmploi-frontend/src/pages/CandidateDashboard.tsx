import React from 'react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../db';

interface CandidateDashboardProps { onNavigate: (page: string) => void; }

const STATUS_MAP: Record<string, { label: string; className: string; icon: string }> = {
  pending: { label: 'En attente', className: 'status-pending', icon: '⏳' },
  accepted: { label: 'Acceptée', className: 'status-accepted', icon: '✅' },
  rejected: { label: 'Refusée', className: 'status-rejected', icon: '❌' },
  interview: { label: 'Entretien', className: 'status-interview', icon: '📅' },
};

export const CandidateDashboard: React.FC<CandidateDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'applications' | 'favorites'>('applications');

  if (!user || user.role !== 'candidate') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔐</div>
          <p className="text-gray-600 mb-4">Accès réservé aux candidats</p>
          <button onClick={() => onNavigate('login')} className="btn-primary">Se connecter</button>
        </div>
      </div>
    );
  }

  const applications = db.getApplicationsByCandidateId(user.id);
  const favorites = db.getFavoritesByUserId(user.id);
  const favoriteOffers = favorites.map(f => db.getJobOfferById(f.jobOfferId)).filter(Boolean);

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === 'pending').length,
    accepted: applications.filter(a => a.status === 'accepted').length,
    rejected: applications.filter(a => a.status === 'rejected').length,
    interview: applications.filter(a => a.status === 'interview').length,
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
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black text-white bg-blue-500">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-black text-white">Bonjour, {user.name.split(' ')[0]} 👋</h1>
              <p className="text-white/60">{user.region && `📍 ${user.region} · `}Candidat · {user.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { val: stats.total, label: 'Candidatures', icon: '📋', color: '#3B82F6', bg: '#EFF6FF' },
            { val: stats.pending, label: 'En attente', icon: '⏳', color: '#D97706', bg: '#FFFBEB' },
            { val: stats.interview, label: 'Entretiens', icon: '📅', color: '#7C3AED', bg: '#F5F3FF' },
            { val: stats.accepted, label: 'Acceptées', icon: '✅', color: '#059669', bg: '#ECFDF5' },
          ].map((s, i) => (
            <div key={i} className="rounded-2xl p-5 border" style={{ background: s.bg, borderColor: s.bg }}>
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-3xl font-black" style={{ color: s.color }}>{s.val}</div>
              <div className="text-sm font-medium text-gray-600 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Profile card */}
        {user.skills && user.skills.length > 0 && (
          <div className="card mb-6">
            <h3 className="font-bold text-gray-900 mb-3">🎯 Mon profil</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {user.skills.map((skill: string) => (
                <span key={skill} className="badge badge-green">{skill}</span>
              ))}
            </div>
            {user.bio && <p className="text-gray-500 text-sm">{user.bio}</p>}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl w-fit">
          <button onClick={() => setActiveTab('applications')}
            className={`tab-btn ${activeTab === 'applications' ? 'active' : ''}`}>
            📋 Candidatures ({stats.total})
          </button>
          <button onClick={() => setActiveTab('favorites')}
            className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}>
            ❤️ Favoris ({favorites.length})
          </button>
        </div>

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div>
            {applications.length === 0 ? (
              <div className="card text-center py-16">
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Aucune candidature</h3>
                <p className="text-gray-500 mb-6">Vous n'avez pas encore postulé à une offre</p>
                <button onClick={() => onNavigate('jobs')} className="btn-primary">
                  🔍 Parcourir les offres
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map(app => {
                  const offer = db.getJobOfferById(app.jobOfferId);
                  const statusInfo = STATUS_MAP[app.status] || STATUS_MAP.pending;
                  if (!offer) return null;
                  return (
                    <div key={app.id} className="card hover:shadow-md transition-all">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1 min-w-0">
                          <div className="company-avatar flex-shrink-0">{offer.company.charAt(0)}</div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-gray-900 leading-tight">{offer.title}</h3>
                            <p className="text-gray-500 text-sm">{offer.company}</p>
                            <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                              <span>📍 {offer.location}</span>
                              <span>🕐 {new Date(app.appliedAt).toLocaleDateString('fr-FR')}</span>
                              {offer.salary && <span className="salary-text font-semibold">{formatSalary(offer.salary)}</span>}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <span className={statusInfo.className}>
                            {statusInfo.icon} {statusInfo.label}
                          </span>
                          <button onClick={() => onNavigate(`job-detail-${offer.id}`)}
                            className="text-sm px-3 py-1.5 rounded-lg font-medium transition-all"
                            style={{ background: '#F0FFF4', color: '#00853F' }}>
                            Voir →
                          </button>
                        </div>
                      </div>
                      {app.status === 'interview' && app.interviewDate && (
                        <div className="mt-3 p-3 rounded-xl text-sm font-medium"
                          style={{ background: '#EDE9FE', color: '#6D28D9' }}>
                          📅 Entretien prévu le {new Date(app.interviewDate).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                        </div>
                      )}
                      {app.status === 'accepted' && app.salary && (
                        <div className="mt-3 p-3 rounded-xl text-sm font-semibold"
                          style={{ background: '#DCFCE7', color: '#166534' }}>
                          🎉 Félicitations ! Salaire proposé : {formatSalary(app.salary)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Favorites Tab */}
        {activeTab === 'favorites' && (
          <div>
            {favoriteOffers.length === 0 ? (
              <div className="card text-center py-16">
                <div className="text-6xl mb-4">💔</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Aucun favori</h3>
                <p className="text-gray-500 mb-6">Ajoutez des offres à vos favoris pour les retrouver facilement</p>
                <button onClick={() => onNavigate('jobs')} className="btn-primary">
                  🔍 Parcourir les offres
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {favoriteOffers.map(offer => {
                  if (!offer) return null;
                  return (
                    <div key={offer.id} className="card-job p-5 cursor-pointer" onClick={() => onNavigate(`job-detail-${offer.id}`)}>
                      <div className="flex items-start gap-3 mb-3">
                        <div className="company-avatar">{offer.company.charAt(0)}</div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-900">{offer.title}</h3>
                          <p className="text-sm text-gray-500">{offer.company}</p>
                        </div>
                        <button onClick={e => { e.stopPropagation(); db.removeFavorite(user.id, offer.id); window.location.reload(); }}
                          className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center hover:bg-red-100 transition-all">
                          ❤️
                        </button>
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-2">
                        <span>📍</span> {offer.location}
                        {offer.salary && <><span>·</span><span className="salary-text font-semibold">{formatSalary(offer.salary)}</span></>}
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
