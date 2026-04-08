import React from 'react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db, getStatistics } from '../db';

interface AdminDashboardProps { onNavigate: (page: string) => void; }

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'users' | 'offers'>('users');
  const [search, setSearch] = useState('');
  const stats = getStatistics();

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔐</div>
          <p className="text-gray-600 mb-4">Accès réservé aux administrateurs</p>
          <button onClick={() => onNavigate('login')} className="btn-primary">Se connecter</button>
        </div>
      </div>
    );
  }

  const allUsers = db.getAllUsers().filter(u => u.role !== 'admin');
  const allOffers = db.getAllJobOffersAdmin();

  const filteredUsers = allUsers.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const filteredOffers = allOffers.filter(o =>
    o.title.toLowerCase().includes(search.toLowerCase()) ||
    o.company.toLowerCase().includes(search.toLowerCase())
  );

  const formatSalary = (salary: number | string | undefined) => {
    if (!salary) return '—';
    if (typeof salary === 'string') return salary;
    return new Intl.NumberFormat('fr-SN').format(salary) + ' F';
  };

  const roleLabel: Record<string, string> = { candidate: '👤 Candidat', recruiter: '🏢 Recruteur' };
  const roleBadge: Record<string, string> = { candidate: 'badge-blue', recruiter: 'badge-green' };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="page-header">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-black text-white mb-1">⚙️ Administration SenEmploi</h1>
          <p className="text-white/60">Gestion complète de la plateforme</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { val: allUsers.filter(u => u.role === 'candidate').length, label: 'Candidats', icon: '👤', color: '#3B82F6' },
            { val: allUsers.filter(u => u.role === 'recruiter').length, label: 'Recruteurs', icon: '🏢', color: '#059669' },
            { val: allOffers.filter(o => o.isActive).length, label: 'Offres actives', icon: '💼', color: '#7C3AED' },
            { val: stats.totalApplications, label: 'Candidatures', icon: '📋', color: '#D97706' },
          ].map((s, i) => (
            <div key={i} className="card text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-3xl font-black" style={{ color: s.color }}>{s.val}</div>
              <div className="text-sm text-gray-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + Tabs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-gray-200">
            <span className="text-gray-400">🔍</span>
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher..." className="flex-1 bg-transparent outline-none text-sm" />
          </div>
          <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
            <button onClick={() => setActiveTab('users')} className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}>
              👥 Utilisateurs ({allUsers.length})
            </button>
            <button onClick={() => setActiveTab('offers')} className={`tab-btn ${activeTab === 'offers' ? 'active' : ''}`}>
              💼 Offres ({allOffers.length})
            </button>
          </div>
        </div>

        {/* USERS TABLE */}
        {activeTab === 'users' && (
          <div className="card overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: '#F8FAFC' }}>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Utilisateur</th>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Rôle</th>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Région</th>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Inscription</th>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u.id} className="table-row">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-white ${u.role === 'recruiter' ? 'bg-green-600' : 'bg-blue-500'}`}>
                            {u.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 text-sm">{u.name}</div>
                            <div className="text-xs text-gray-400">{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`badge ${roleBadge[u.role] || 'badge-gray'} text-xs`}>
                          {roleLabel[u.role] || u.role}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm text-gray-600">
                          {u.region ? `📍 ${u.region}` : '—'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm text-gray-500">
                          {new Date(u.createdAt).toLocaleDateString('fr-FR')}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <button onClick={() => { if (confirm(`Supprimer ${u.name} ?`)) { db.deleteUser(u.id); window.location.reload(); } }}
                          className="text-xs px-3 py-1.5 rounded-lg font-medium"
                          style={{ background: '#FEF2F2', color: '#DC2626' }}>
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr><td colSpan={5} className="text-center py-12 text-gray-500">Aucun utilisateur trouvé</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* OFFERS TABLE */}
        {activeTab === 'offers' && (
          <div className="card overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: '#F8FAFC' }}>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Offre</th>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Lieu</th>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Contrat</th>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Salaire</th>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Statut</th>
                    <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOffers.map(offer => (
                    <tr key={offer.id} className="table-row">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="company-avatar w-9 h-9 text-base">{offer.company.charAt(0)}</div>
                          <div>
                            <div className="font-semibold text-gray-900 text-sm">{offer.title}</div>
                            <div className="text-xs text-gray-400">{offer.company}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm text-gray-600">📍 {offer.location}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`badge text-xs ${offer.contractType === 'CDI' ? 'badge-green' : offer.contractType === 'CDD' ? 'badge-blue' : 'badge-gold'}`}>
                          {offer.contractType}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm salary-text font-semibold">{formatSalary(offer.salary)}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`badge text-xs ${offer.isActive ? 'badge-green' : 'badge-red'}`}>
                          {offer.isActive ? '✅ Active' : '⛔ Inactive'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <button onClick={() => onNavigate(`job-detail-${offer.id}`)}
                            className="text-xs px-3 py-1.5 rounded-lg font-medium"
                            style={{ background: '#F0FFF4', color: '#00853F' }}>
                            Voir
                          </button>
                          {offer.isActive && (
                            <button onClick={() => { db.deleteJobOffer(offer.id); window.location.reload(); }}
                              className="text-xs px-3 py-1.5 rounded-lg font-medium"
                              style={{ background: '#FEF2F2', color: '#DC2626' }}>
                              Désactiver
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredOffers.length === 0 && (
                    <tr><td colSpan={6} className="text-center py-12 text-gray-500">Aucune offre trouvée</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
