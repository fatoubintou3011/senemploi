import React from 'react';
import { getStatistics } from '../db';
import { CONTACT_EMAIL } from '../senegal-data';

interface StatisticsProps { onNavigate?: (page: string) => void; }

export const Statistics: React.FC<StatisticsProps> = (_props) => {
  const stats = getStatistics();
  const maxRegion = Math.max(...Object.values(stats.byRegion), 1);
  const maxSector = Math.max(...Object.values(stats.bySector), 1);

  const sectorColors: Record<string, string> = {
    'Informatique & Technologie': '#3B82F6',
    'Finance & Banque': '#10B981',
    'Santé & Médecine': '#EF4444',
    'Éducation & Formation': '#F59E0B',
    'Commerce & Vente': '#8B5CF6',
    'Logistique & Transport': '#06B6D4',
    'Hôtellerie & Tourisme': '#F97316',
    'Ressources Humaines': '#EC4899',
    'Marketing & Communication': '#84CC16',
    'Construction & BTP': '#6B7280',
    'Agriculture & Agroalimentaire': '#22C55E',
    'Énergie & Environnement': '#EAB308',
    'Télécommunications': '#A855F7',
    'Mines & Pétrole': '#78716C',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="page-header">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-black text-white mb-1">📊 Statistiques du marché de l'emploi</h1>
          <p className="text-white/60">Tableau de bord SenEmploi Sénégal · Données en temps réel</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { val: stats.totalCandidates, label: 'Talents inscrits', icon: '👤', color: '#3B82F6', bg: '#EFF6FF' },
            { val: stats.totalOffers, label: 'Offres actives', icon: '💼', color: '#059669', bg: '#ECFDF5' },
            { val: stats.totalApplications, label: 'Candidatures', icon: '📋', color: '#7C3AED', bg: '#F5F3FF' },
            { val: stats.totalHired, label: 'Embauches réussies', icon: '🎉', color: '#D97706', bg: '#FFFBEB' },
          ].map((s, i) => (
            <div key={i} className="rounded-2xl p-6 border" style={{ background: s.bg, borderColor: s.bg }}>
              <div className="text-4xl mb-3">{s.icon}</div>
              <div className="text-4xl font-black" style={{ color: s.color }}>{s.val}</div>
              <div className="text-sm font-medium text-gray-600 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Hire Rate */}
        <div className="card mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">🎯 Taux de réussite des candidatures</h2>
            <span className="text-3xl font-black" style={{ color: '#059669' }}>{stats.hireRate.toFixed(1)}%</span>
          </div>
          <div className="progress-bar mb-2">
            <div className="progress-fill" style={{ width: `${Math.min(stats.hireRate, 100)}%` }} />
          </div>
          <p className="text-sm text-gray-500">
            {stats.totalHired} embauches sur {stats.totalApplications} candidatures totales
          </p>
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* By Region */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-5">📍 Candidats par région</h2>
            {Object.keys(stats.byRegion).length === 0 ? (
              <p className="text-gray-500 text-sm py-8 text-center">Aucune donnée disponible</p>
            ) : (
              <div className="space-y-3">
                {Object.entries(stats.byRegion)
                  .sort((a, b) => b[1] - a[1])
                  .map(([region, count]) => (
                    <div key={region}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-semibold text-gray-700">📍 {region}</span>
                        <span className="text-gray-500 font-medium">{count}</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${(count / maxRegion) * 100}%` }} />
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* By Sector */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-5">🏭 Offres par secteur</h2>
            {Object.keys(stats.bySector).length === 0 ? (
              <p className="text-gray-500 text-sm py-8 text-center">Aucune offre disponible</p>
            ) : (
              <div className="space-y-3">
                {Object.entries(stats.bySector)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 10)
                  .map(([sector, count]) => {
                    const color = sectorColors[sector] || '#6B7280';
                    return (
                      <div key={sector}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-semibold text-gray-700 truncate">{sector}</span>
                          <span className="font-medium ml-2 flex-shrink-0" style={{ color }}>{count} offre{count !== 1 ? 's' : ''}</span>
                        </div>
                        <div className="h-2 rounded-full overflow-hidden bg-gray-100">
                          <div className="h-full rounded-full transition-all"
                            style={{ width: `${(count / maxSector) * 100}%`, background: color }} />
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>

        {/* Contract types */}
        {stats.byContract && Object.keys(stats.byContract).length > 0 && (
          <div className="card mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-5">📋 Répartition par type de contrat</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(stats.byContract).map(([type, count]) => {
                const colors: Record<string, { bg: string; color: string }> = {
                  CDI: { bg: '#DCFCE7', color: '#166534' },
                  CDD: { bg: '#DBEAFE', color: '#1E40AF' },
                  Stage: { bg: '#FEF3C7', color: '#92400E' },
                  Freelance: { bg: '#F3E8FF', color: '#6B21A8' },
                };
                const style = colors[type] || { bg: '#F3F4F6', color: '#374151' };
                return (
                  <div key={type} className="rounded-2xl p-4 text-center" style={{ background: style.bg }}>
                    <div className="text-2xl font-black mb-1" style={{ color: style.color }}>{count}</div>
                    <div className="text-sm font-semibold" style={{ color: style.color }}>{type}</div>
                    <div className="text-xs mt-1" style={{ color: style.color, opacity: 0.7 }}>
                      {stats.totalOffers > 0 ? ((count / stats.totalOffers) * 100).toFixed(0) : 0}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Contact */}
        <div className="rounded-2xl p-6 text-white text-center"
          style={{ background: 'linear-gradient(135deg, #0F1923, #1A2635)' }}>
          <div className="text-3xl mb-3">📬</div>
          <h3 className="text-xl font-bold mb-2">Besoin d'informations ?</h3>
          <p className="text-white/60 mb-3">Contactez notre équipe SenEmploi Sénégal</p>
          <a href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white transition-all"
            style={{ background: 'linear-gradient(135deg, #00853F, #00A851)' }}>
            ✉️ {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </div>
  );
};
