import React from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../db';

interface InterviewsProps { onNavigate: (page: string) => void; }

export const Interviews: React.FC<InterviewsProps> = ({ onNavigate }) => {
  const { user } = useAuth();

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
  const interviews = applications.filter(a => a.status === 'interview' && a.interviewDate);
  const accepted = applications.filter(a => a.status === 'accepted');
  const pending = applications.filter(a => a.status === 'pending');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="page-header">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl font-black text-white mb-1">📅 Mes Entretiens & Suivi</h1>
          <p className="text-white/60">Gérez votre parcours de recrutement</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {/* Interviews planned */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
            <span>📅</span> Entretiens planifiés
            <span className="badge badge-purple ml-auto">{interviews.length}</span>
          </h2>

          {interviews.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-3">📭</div>
              <p className="text-gray-500">Aucun entretien planifié pour le moment</p>
            </div>
          ) : (
            <div className="space-y-4">
              {interviews.map(app => {
                const offer = db.getJobOfferById(app.jobOfferId);
                if (!offer) return null;
                const interviewDate = new Date(app.interviewDate!);
                const isUpcoming = interviewDate > new Date();
                return (
                  <div key={app.id} className="p-4 rounded-2xl border-2"
                    style={{ background: '#EDE9FE', borderColor: '#C4B5FD' }}>
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-xl flex flex-col items-center justify-center text-white flex-shrink-0"
                        style={{ background: '#7C3AED' }}>
                        <div className="text-xl font-black leading-none">{interviewDate.getDate()}</div>
                        <div className="text-xs leading-none">
                          {interviewDate.toLocaleDateString('fr-FR', { month: 'short' }).toUpperCase()}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{offer.title}</h3>
                        <p className="text-gray-600 text-sm">{offer.company}</p>
                        <div className="flex items-center gap-3 mt-2 text-sm">
                          <span style={{ color: '#7C3AED' }}>
                            🕐 {interviewDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                          </span>
                        </div>
                        {isUpcoming && (
                          <div className="inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-lg text-xs font-bold text-white"
                            style={{ background: '#7C3AED' }}>
                            🔔 À venir
                          </div>
                        )}
                      </div>
                      <button onClick={() => onNavigate(`job-detail-${offer.id}`)}
                        className="text-sm px-3 py-1.5 rounded-lg font-medium"
                        style={{ background: '#7C3AED', color: 'white' }}>
                        Voir l'offre
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Accepted offers */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
            <span>🎉</span> Offres acceptées
            <span className="badge badge-green ml-auto">{accepted.length}</span>
          </h2>

          {accepted.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-3">🌟</div>
              <p className="text-gray-500">Continuez à postuler, votre succès arrive bientôt !</p>
            </div>
          ) : (
            <div className="space-y-3">
              {accepted.map(app => {
                const offer = db.getJobOfferById(app.jobOfferId);
                if (!offer) return null;
                return (
                  <div key={app.id} className="p-4 rounded-2xl"
                    style={{ background: '#DCFCE7', border: '1px solid #BBF7D0' }}>
                    <div className="flex items-center gap-4">
                      <div className="company-avatar">{offer.company.charAt(0)}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{offer.title}</h3>
                        <p className="text-gray-600 text-sm">{offer.company} · 📍 {offer.location}</p>
                        {app.salary && (
                          <p className="text-sm font-bold mt-1" style={{ color: '#059669' }}>
                            💰 {new Intl.NumberFormat('fr-SN').format(app.salary)} FCFA/mois
                          </p>
                        )}
                      </div>
                      <span className="badge badge-green">🎉 Embauché(e)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Pending offers */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
            <span>⏳</span> Candidatures en attente
            <span className="badge badge-gold ml-auto">{pending.length}</span>
          </h2>

          {pending.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-3">✅</div>
              <p className="text-gray-500">Aucune candidature en attente</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pending.map(app => {
                const offer = db.getJobOfferById(app.jobOfferId);
                if (!offer) return null;
                return (
                  <div key={app.id} className="p-4 rounded-2xl"
                    style={{ background: '#FFFBEB', border: '1px solid #FDE68A' }}>
                    <div className="flex items-center gap-4">
                      <div className="company-avatar">{offer.company.charAt(0)}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{offer.title}</h3>
                        <p className="text-gray-600 text-sm">{offer.company}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          Postulé le {new Date(app.appliedAt).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                      <span className="badge badge-gold">⏳ En attente</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="text-center pt-4">
          <button onClick={() => onNavigate('jobs')} className="btn-primary">
            🔍 Voir plus d'offres
          </button>
        </div>
      </div>
    </div>
  );
};
