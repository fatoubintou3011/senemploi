import React from 'react';
import { useState, useMemo } from 'react';
import { db } from '../db';
import { useAuth } from '../context/AuthContext';
import { SENEGAL_REGIONS, SENEGAL_SECTORS } from '../senegal-data';

interface JobsListProps { onNavigate: (page: string) => void; }

export const JobsList: React.FC<JobsListProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [contractFilter, setContractFilter] = useState('');
  const [sectorFilter, setSectorFilter] = useState('');
  const [salaryMin, setSalaryMin] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = useMemo(() => {
    let jobs = db.searchJobOffers(searchQuery, {
      region: regionFilter,
      contractType: contractFilter,
      sector: sectorFilter,
    });
    if (salaryMin) {
      jobs = jobs.filter(j => typeof j.salary === 'number' && j.salary >= parseInt(salaryMin));
    }
    return jobs;
  }, [searchQuery, regionFilter, contractFilter, sectorFilter, salaryMin]);

  const allJobs = db.getAllJobOffers();
  const favorites = user ? db.getFavoritesByUserId(user.id) : [];
  const favoriteIds = new Set(favorites.map(f => f.jobOfferId));

  const toggleFavorite = (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user || user.role !== 'candidate') { onNavigate('login'); return; }
    if (db.isFavorite(user.id, jobId)) {
      db.removeFavorite(user.id, jobId);
    } else {
      db.addFavorite({ id: Date.now().toString(), candidateId: user.id, jobOfferId: jobId, createdAt: new Date() });
    }
    window.location.reload();
  };

  const formatSalary = (salary: number | string | undefined) => {
    if (!salary) return null;
    if (typeof salary === 'string') return salary;
    return new Intl.NumberFormat('fr-SN').format(salary) + ' FCFA';
  };

  const contractColors: Record<string, string> = {
    'CDI': 'badge-green', 'CDD': 'badge-blue', 'Stage': 'badge-gold', 'Freelance': 'badge-purple'
  };

  const hasActiveFilters = regionFilter || contractFilter || sectorFilter || salaryMin;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="page-header">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-black text-white mb-1">Offres d'emploi</h1>
          <p className="text-white/60">{allJobs.length} offres disponibles dans les grandes entreprises du Sénégal</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search + Filter bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex gap-3">
            <div className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200">
              <span className="text-gray-400">🔍</span>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Titre, entreprise, compétence, secteur..."
                className="flex-1 bg-transparent outline-none text-sm"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600">✕</button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${showFilters || hasActiveFilters ? 'bg-green-600 text-white' : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'}`}
            >
              ⚙️ Filtres {hasActiveFilters ? `(${[regionFilter, contractFilter, sectorFilter, salaryMin].filter(Boolean).length})` : ''}
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="form-label">Région</label>
                <select value={regionFilter} onChange={e => setRegionFilter(e.target.value)} className="input-field mt-1 text-sm">
                  <option value="">Toutes les régions</option>
                  {SENEGAL_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Type de contrat</label>
                <select value={contractFilter} onChange={e => setContractFilter(e.target.value)} className="input-field mt-1 text-sm">
                  <option value="">Tous les types</option>
                  {['CDI', 'CDD', 'Stage', 'Freelance'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Secteur</label>
                <select value={sectorFilter} onChange={e => setSectorFilter(e.target.value)} className="input-field mt-1 text-sm">
                  <option value="">Tous les secteurs</option>
                  {SENEGAL_SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Salaire min (FCFA)</label>
                <select value={salaryMin} onChange={e => setSalaryMin(e.target.value)} className="input-field mt-1 text-sm">
                  <option value="">Sans minimum</option>
                  <option value="150000">150 000+</option>
                  <option value="300000">300 000+</option>
                  <option value="500000">500 000+</option>
                  <option value="800000">800 000+</option>
                  <option value="1000000">1 000 000+</option>
                </select>
              </div>
              {hasActiveFilters && (
                <div className="flex items-end">
                  <button onClick={() => { setRegionFilter(''); setContractFilter(''); setSectorFilter(''); setSalaryMin(''); }}
                    className="text-sm text-red-500 hover:text-red-700 font-medium">
                    ✕ Effacer les filtres
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-gray-600 text-sm">
            <span className="font-bold text-gray-900">{filteredJobs.length}</span> offre{filteredJobs.length !== 1 ? 's' : ''} trouvée{filteredJobs.length !== 1 ? 's' : ''}
            {searchQuery && <span className="text-gray-500"> pour "{searchQuery}"</span>}
          </p>
          {user?.role === 'recruiter' && (
            <button onClick={() => onNavigate('create-offer')} className="btn-primary text-sm">
              + Publier une offre
            </button>
          )}
        </div>

        {/* Job cards */}
        {filteredJobs.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Aucune offre trouvée</h3>
            <p className="text-gray-500 mb-6">Essayez de modifier vos critères de recherche</p>
            <button onClick={() => { setSearchQuery(''); setRegionFilter(''); setContractFilter(''); setSectorFilter(''); setSalaryMin(''); }}
              className="btn-primary">
              Réinitialiser
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredJobs.map(offer => {
              const isFav = favoriteIds.has(offer.id);
              return (
                <div
                  key={offer.id}
                  className="card-job p-5 cursor-pointer"
                  onClick={() => onNavigate(`job-detail-${offer.id}`)}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="company-avatar">
                        {offer.company.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 leading-tight">{offer.title}</h3>
                        <p className="text-sm text-gray-500 truncate">{offer.company}</p>
                      </div>
                    </div>
                    {user?.role === 'candidate' && (
                      <button
                        onClick={(e) => toggleFavorite(offer.id, e)}
                        className="w-9 h-9 rounded-lg flex items-center justify-center transition-all flex-shrink-0 hover:scale-110"
                        style={{ background: isFav ? '#FEE2E2' : '#F3F4F6' }}
                      >
                        <span className="text-lg">{isFav ? '❤️' : '🤍'}</span>
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className={`badge ${contractColors[offer.contractType] || 'badge-gray'}`}>
                      {offer.contractType}
                    </span>
                    {offer.sector && <span className="badge badge-gray text-xs">{offer.sector}</span>}
                  </div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1.5">
                      <span>📍</span>
                      <span className="truncate">{offer.location}{offer.region && offer.region !== offer.location ? `, ${offer.region}` : ''}</span>
                    </div>
                    {offer.salary && (
                      <div className="flex items-center gap-1.5">
                        <span>💰</span>
                        <span className="salary-text text-sm font-bold">{formatSalary(offer.salary)}</span>
                      </div>
                    )}
                  </div>

                  {offer.requirements?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {offer.requirements.slice(0, 3).map((req, i) => (
                        <span key={i} className="tag">{req}</span>
                      ))}
                      {offer.requirements.length > 3 && (
                        <span className="tag">+{offer.requirements.length - 3}</span>
                      )}
                    </div>
                  )}

                  <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-xs text-gray-400">
                      🕐 {new Date(offer.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                    <button
                      className="text-sm font-bold px-4 py-1.5 rounded-xl transition-all text-white"
                      style={{ background: 'linear-gradient(135deg, #00853F, #00A851)' }}
                    >
                      Voir l'offre →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
