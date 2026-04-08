import { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { JobsList } from './pages/JobsList';
import { JobDetail } from './pages/JobDetail';
import { CandidateDashboard } from './pages/CandidateDashboard';
import { RecruiterDashboard } from './pages/RecruiterDashboard';
import { CreateOffer } from './pages/CreateOffer';
import { AdminDashboard } from './pages/AdminDashboard';
import { Statistics } from './pages/Statistics';
import { Interviews } from './pages/Interviews';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    if (currentPage.startsWith('job-detail-')) {
      const jobId = currentPage.replace('job-detail-', '');
      return <JobDetail jobId={jobId} onNavigate={handleNavigate} />;
    }
    if (currentPage.startsWith('edit-offer-')) {
      return <CreateOffer onNavigate={handleNavigate} />;
    }

    switch (currentPage) {
      case 'home': return <Home onNavigate={handleNavigate} />;
      case 'login': return <Login onNavigate={handleNavigate} />;
      case 'register': return <Register onNavigate={handleNavigate} />;
      case 'jobs': return <JobsList onNavigate={handleNavigate} />;
      case 'my-applications': return <CandidateDashboard onNavigate={handleNavigate} />;
      case 'favorites': return <CandidateDashboard onNavigate={handleNavigate} />;
      case 'my-offers': return <RecruiterDashboard onNavigate={handleNavigate} />;
      case 'create-offer': return <CreateOffer onNavigate={handleNavigate} />;
      case 'applications': return <RecruiterDashboard onNavigate={handleNavigate} />;
      case 'admin-users': return <AdminDashboard onNavigate={handleNavigate} />;
      case 'admin-offers': return <AdminDashboard onNavigate={handleNavigate} />;
      case 'statistics': return <Statistics onNavigate={handleNavigate} />;
      case 'interviews': return <Interviews onNavigate={handleNavigate} />;
      default: return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      <main>{renderPage()}</main>
      <footer style={{ background: '#0F1923' }} className="text-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-black text-white"
                  style={{ background: 'linear-gradient(135deg, #00853F, #00A851)' }}>S</div>
                <div>
                  <div className="font-black text-lg">SenEmploi</div>
                  <div className="text-xs" style={{ color: '#D4A017' }}>Sénégal 🇸🇳</div>
                </div>
              </div>
              <p className="text-white/60 text-sm">
                La plateforme de confiance pour l'emploi au Sénégal. Connectez talents et entreprises dans les 14 régions.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Navigation</h4>
              <div className="space-y-2 text-white/60 text-sm">
                <button onClick={() => handleNavigate('jobs')} className="block hover:text-white transition-colors">Offres d'emploi</button>
                <button onClick={() => handleNavigate('register')} className="block hover:text-white transition-colors">S'inscrire candidat</button>
                <button onClick={() => handleNavigate('register')} className="block hover:text-white transition-colors">Recruter</button>
                <button onClick={() => handleNavigate('statistics')} className="block hover:text-white transition-colors">Statistiques</button>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-white/60 text-sm">
                <p>📧 contact@senemploiproject.sn</p>
                <p>📞 +221 33 800 00 00</p>
                <p>📍 Dakar, Sénégal</p>
              </div>
            </div>
          </div>
          <div className="h-px bg-white/10 mb-6" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm">© 2025 SenEmploi Sénégal. Tous droits réservés.</p>
            <div className="h-1.5 w-24 rounded-full"
              style={{ background: 'linear-gradient(90deg, #00853F 33.33%, #FFD700 33.33%, #FFD700 66.66%, #E31E24 66.66%)' }} />
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
