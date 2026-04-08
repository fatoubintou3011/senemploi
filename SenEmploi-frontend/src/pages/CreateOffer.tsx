import React from 'react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../db';
import { SENEGAL_REGIONS, SENEGAL_SECTORS, SENEGAL_CITIES } from '../senegal-data';

interface CreateOfferProps { onNavigate: (page: string) => void; }

export const CreateOffer: React.FC<CreateOfferProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [sector, setSector] = useState('');
  const [company, setCompany] = useState(user?.company || '');
  const [region, setRegion] = useState('');
  const [location, setLocation] = useState('');
  const [contractType, setContractType] = useState<'CDI' | 'CDD' | 'Stage' | 'Freelance'>('CDI');
  const [salary, setSalary] = useState('');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState<string[]>(['']);
  const [benefits, setBenefits] = useState<string[]>(['']);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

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

  const cities = region ? (SENEGAL_CITIES[region] || [region]) : [];

  const handleReqChange = (index: number, value: string) => {
    const newReqs = [...requirements];
    newReqs[index] = value;
    setRequirements(newReqs);
  };

  const handleBenefitChange = (index: number, value: string) => {
    const newBenefits = [...benefits];
    newBenefits[index] = value;
    setBenefits(newBenefits);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !company || !description || !region || !location) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }
    const cleanReqs = requirements.filter(r => r.trim());
    const cleanBenefits = benefits.filter(b => b.trim());
    if (cleanReqs.length === 0) { setError('Ajoutez au moins un prérequis'); return; }

    db.addJobOffer({
      id: Date.now().toString(),
      title: title.trim(),
      sector,
      company: company.trim(),
      location: location.trim(),
      region,
      contractType,
      salary: salary ? parseInt(salary) : undefined,
      currency: 'FCFA',
      description: description.trim(),
      requirements: cleanReqs,
      benefits: cleanBenefits,
      recruiterId: user.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true,
    });
    setSuccess(true);
    setTimeout(() => onNavigate('my-offers'), 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="card text-center max-w-md">
          <div className="text-7xl mb-4">🎉</div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Offre publiée avec succès !</h2>
          <p className="text-gray-500">Redirection vers vos offres...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="page-header">
        <div className="max-w-3xl mx-auto px-4">
          <button onClick={() => onNavigate('my-offers')} className="text-white/70 hover:text-white text-sm mb-4 flex items-center gap-1">
            ← Retour
          </button>
          <h1 className="text-3xl font-black text-white">Publier une offre d'emploi</h1>
          <p className="text-white/60 mt-1">Atteignez les meilleurs talents du Sénégal</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {error && <div className="alert-error mb-6"><span>⚠️</span> {error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic info */}
          <div className="card">
            <h2 className="text-lg font-bold text-gray-900 mb-5">📋 Informations générales</h2>
            <div className="space-y-4">
              <div className="form-group">
                <label className="form-label">Titre du poste *</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)}
                  className="input-field mt-1" placeholder="Ex: Développeur Full-Stack, Responsable RH..." required />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Entreprise *</label>
                  <input type="text" value={company} onChange={e => setCompany(e.target.value)}
                    className="input-field mt-1" placeholder="Nom de l'entreprise" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Secteur d'activité</label>
                  <select value={sector} onChange={e => setSector(e.target.value)} className="input-field mt-1">
                    <option value="">Sélectionner...</option>
                    {SENEGAL_SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Région *</label>
                  <select value={region} onChange={e => { setRegion(e.target.value); setLocation(''); }}
                    className="input-field mt-1" required>
                    <option value="">Sélectionner la région</option>
                    {SENEGAL_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Ville *</label>
                  {cities.length > 0 ? (
                    <select value={location} onChange={e => setLocation(e.target.value)}
                      className="input-field mt-1" required>
                      <option value="">Sélectionner la ville</option>
                      {cities.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  ) : (
                    <input type="text" value={location} onChange={e => setLocation(e.target.value)}
                      className="input-field mt-1" placeholder="Ville" required />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Type de contrat *</label>
                  <select value={contractType} onChange={e => setContractType(e.target.value as any)}
                    className="input-field mt-1">
                    {['CDI', 'CDD', 'Stage', 'Freelance'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Salaire mensuel (FCFA)</label>
                  <input type="number" value={salary} onChange={e => setSalary(e.target.value)}
                    className="input-field mt-1" placeholder="Ex: 500000" min="0" />
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="card">
            <h2 className="text-lg font-bold text-gray-900 mb-5">📄 Description du poste</h2>
            <textarea value={description} onChange={e => setDescription(e.target.value)}
              rows={6} className="input-field resize-none"
              placeholder="Décrivez le poste, les missions, le contexte de l'entreprise..." required />
          </div>

          {/* Requirements */}
          <div className="card">
            <h2 className="text-lg font-bold text-gray-900 mb-5">✅ Prérequis & Compétences</h2>
            <div className="space-y-2">
              {requirements.map((req, i) => (
                <div key={i} className="flex gap-2">
                  <input type="text" value={req} onChange={e => handleReqChange(i, e.target.value)}
                    className="input-field flex-1" placeholder={`Prérequis ${i + 1} (ex: React, 3 ans expérience, Bac+3...)`} />
                  {requirements.length > 1 && (
                    <button type="button" onClick={() => setRequirements(requirements.filter((_, j) => j !== i))}
                      className="btn-danger px-3 py-2">✕</button>
                  )}
                </div>
              ))}
              <button type="button" onClick={() => setRequirements([...requirements, ''])}
                className="text-sm font-medium mt-1" style={{ color: '#00853F' }}>
                + Ajouter un prérequis
              </button>
            </div>
          </div>

          {/* Benefits */}
          <div className="card">
            <h2 className="text-lg font-bold text-gray-900 mb-5">🎁 Avantages & Bénéfices</h2>
            <div className="space-y-2">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex gap-2">
                  <input type="text" value={benefit} onChange={e => handleBenefitChange(i, e.target.value)}
                    className="input-field flex-1" placeholder={`Avantage ${i + 1} (ex: Assurance Maladie, Véhicule...)`} />
                  {benefits.length > 1 && (
                    <button type="button" onClick={() => setBenefits(benefits.filter((_, j) => j !== i))}
                      className="btn-danger px-3 py-2">✕</button>
                  )}
                </div>
              ))}
              <button type="button" onClick={() => setBenefits([...benefits, ''])}
                className="text-sm font-medium mt-1" style={{ color: '#00853F' }}>
                + Ajouter un avantage
              </button>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-4">
            <button type="submit" className="btn-primary flex-1 py-4 justify-center text-base font-bold">
              🚀 Publier l'offre d'emploi
            </button>
            <button type="button" onClick={() => onNavigate('my-offers')} className="btn-danger px-8">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
