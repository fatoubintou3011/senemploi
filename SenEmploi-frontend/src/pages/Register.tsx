import React from 'react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { SENEGAL_REGIONS, SKILLS, EDUCATION_LEVELS } from '../senegal-data';
import { UserRole } from '../types';

interface RegisterProps { onNavigate: (page: string) => void; }

export const Register: React.FC<RegisterProps> = ({ onNavigate }) => {
  const { register } = useAuth();

  const [role, setRole] = useState<UserRole>('candidate');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('+221');
  const [region, setRegion] = useState('');
  const [bio, setBio] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [experience, setExperience] = useState('');
  const [education, setEducation] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) { setError('Le mot de passe doit comporter au moins 6 caractères'); return; }
    setLoading(true);
    try {
      register(email, password, name, role, company || undefined);
      onNavigate('home');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : prev.length < 8 ? [...prev, skill] : prev
    );
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#F8FAFC' }}>
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-lg">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-black text-white"
              style={{ background: 'linear-gradient(135deg, #00853F, #00A851)' }}>S</div>
            <div>
              <div className="font-black text-gray-900 text-lg leading-none">SenEmploi</div>
              <div className="text-xs leading-none" style={{ color: '#D4A017' }}>Sénégal 🇸🇳</div>
            </div>
          </button>

          <h1 className="text-3xl font-black text-gray-900 mb-2">Créer un compte</h1>
          <p className="text-gray-500 mb-6">Rejoignez la plateforme d'emploi #1 au Sénégal</p>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3 mb-6 p-1 bg-gray-100 rounded-2xl">
            {(['candidate', 'recruiter'] as UserRole[]).map(r => (
              <button key={r} type="button" onClick={() => setRole(r)}
                className="py-3 rounded-xl font-semibold text-sm transition-all"
                style={role === r ? { background: 'white', color: '#00853F', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' } : { color: '#6B7280' }}>
                {r === 'candidate' ? '👤 Je cherche un emploi' : '🏢 Je recrute'}
              </button>
            ))}
          </div>

          {error && <div className="alert-error mb-5"><span>⚠️</span> {error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Nom complet *</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)}
                  className="input-field mt-1" placeholder="Amadou Diallo" required />
              </div>
              <div className="form-group">
                <label className="form-label">Téléphone</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                  className="input-field mt-1" placeholder="+221 77 000 00 00" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email *</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="input-field mt-1" placeholder="votre@email.sn" required />
            </div>

            <div className="form-group">
              <label className="form-label">Mot de passe * <span className="text-gray-400 font-normal">(min. 6 caractères)</span></label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="input-field mt-1" placeholder="Minimum 6 caractères" minLength={6} required />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Région</label>
                <select value={region} onChange={e => setRegion(e.target.value)} className="input-field mt-1">
                  <option value="">Sélectionner...</option>
                  {SENEGAL_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              {role === 'recruiter' && (
                <div className="form-group">
                  <label className="form-label">Entreprise *</label>
                  <input type="text" value={company} onChange={e => setCompany(e.target.value)}
                    className="input-field mt-1" placeholder="Nom de votre entreprise" required />
                </div>
              )}
              {role === 'candidate' && (
                <div className="form-group">
                  <label className="form-label">Niveau d'études</label>
                  <select value={education} onChange={e => setEducation(e.target.value)} className="input-field mt-1">
                    <option value="">Sélectionner...</option>
                    {EDUCATION_LEVELS.map(e => <option key={e} value={e}>{e}</option>)}
                  </select>
                </div>
              )}
            </div>

            {role === 'candidate' && (
              <>
                <div className="form-group">
                  <label className="form-label">Années d'expérience</label>
                  <select value={experience} onChange={e => setExperience(e.target.value)} className="input-field mt-1">
                    <option value="">Sélectionner...</option>
                    <option value="0">Débutant (0-1 an)</option>
                    <option value="2">Junior (1-3 ans)</option>
                    <option value="4">Confirmé (3-5 ans)</option>
                    <option value="7">Senior (5-10 ans)</option>
                    <option value="11">Expert (10+ ans)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Compétences clés <span className="text-gray-400 font-normal">(max 8)</span></label>
                  <div className="mt-2 flex flex-wrap gap-2 max-h-36 overflow-y-auto p-1">
                    {SKILLS.map(skill => (
                      <button key={skill} type="button" onClick={() => toggleSkill(skill)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all border"
                        style={selectedSkills.includes(skill)
                          ? { background: '#00853F', color: 'white', borderColor: '#00853F' }
                          : { background: 'white', color: '#374151', borderColor: '#E5E7EB' }}>
                        {skill}
                      </button>
                    ))}
                  </div>
                  {selectedSkills.length > 0 && (
                    <p className="text-xs text-gray-500 mt-1">{selectedSkills.length}/8 compétences sélectionnées</p>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Biographie courte</label>
                  <textarea value={bio} onChange={e => setBio(e.target.value)} rows={3}
                    className="input-field mt-1 resize-none"
                    placeholder="Décrivez votre profil en quelques mots..." />
                </div>
              </>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl font-bold text-white text-base mt-2 transition-all"
              style={{ background: loading ? '#9CA3AF' : 'linear-gradient(135deg, #00853F, #00A851)' }}>
              {loading ? '⏳ Création...' : '🚀 Créer mon compte SenEmploi'}
            </button>
          </form>

          <p className="text-center text-gray-500 mt-6 text-sm">
            Déjà inscrit ?{' '}
            <button onClick={() => onNavigate('login')} className="font-bold" style={{ color: '#00853F' }}>
              Se connecter →
            </button>
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="hidden lg:flex flex-col justify-center p-12 w-96 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F1923 0%, #1A2635 100%)' }}>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(rgba(212,160,23,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
        <div className="relative">
          <div className="text-5xl mb-6">🌟</div>
          <h2 className="text-3xl font-black mb-4">Pourquoi rejoindre SenEmploi ?</h2>
          <div className="space-y-4">
            {[
              { icon: '🎯', title: 'Offres ciblées', desc: 'Les meilleures opportunités des grandes entreprises sénégalaises' },
              { icon: '⚡', title: 'Postulez vite', desc: 'Candidature en quelques clics, suivi en temps réel' },
              { icon: '🇸🇳', title: '14 régions', desc: 'Des opportunités dans toutes les régions du Sénégal' },
              { icon: '🆓', title: '100% gratuit', desc: 'Inscription et candidatures entièrement gratuites' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-white/10 flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="font-bold text-sm">{item.title}</div>
                  <div className="text-white/60 text-xs mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
