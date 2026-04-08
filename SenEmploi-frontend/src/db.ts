import { User, JobOffer, Application, Favorite } from './types';
import { SAMPLE_JOB_OFFERS } from './senegal-data';

const DB_KEY = 'senemploidb_v1';

interface Database {
  users: User[];
  jobOffers: JobOffer[];
  applications: Application[];
  favorites: Favorite[];
}

function buildDefaultDB(): Database {
  const offers: JobOffer[] = SAMPLE_JOB_OFFERS.map(o => ({
    id: o.id,
    title: o.title,
    sector: o.sector,
    company: o.company,
    location: o.location,
    region: o.region,
    contractType: o.contractType as any,
    salary: o.salary,
    currency: o.currency,
    description: o.description,
    requirements: o.requirements,
    benefits: o.benefits,
    recruiterId: 'r1',
    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(),
    isActive: true,
  }));

  return {
    users: [
      {
        id: 'admin1', email: 'admin@senemploiproject.sn', password: 'admin123',
        name: 'Admin SenEmploi', role: 'admin', createdAt: new Date(),
      },
      {
        id: 'r1', email: 'recruteur@sonatel.sn', password: 'recruteur123',
        name: 'Moussa Sarr', role: 'recruiter', company: 'Sonatel (Orange Sénégal)',
        phone: '+221771234567', region: 'Dakar', createdAt: new Date(),
      },
      {
        id: 'r2', email: 'rh@cbao.sn', password: 'cbao123',
        name: 'Aïssatou Diop', role: 'recruiter', company: 'CBAO - Groupe Attijariwafa',
        phone: '+221772345678', region: 'Dakar', createdAt: new Date(),
      },
      {
        id: 'c1', email: 'amadou@gmail.com', password: 'candidat123',
        name: 'Amadou Diallo', role: 'candidate',
        phone: '+221701234567', region: 'Dakar', bio: 'Développeur Full-Stack passionné',
        skills: ['React', 'Node.js', 'Python', 'SQL'], experience: 5, education: 'Master',
        createdAt: new Date(),
      },
      {
        id: 'c2', email: 'fatou@gmail.com', password: 'candidat123',
        name: 'Fatou Ndiaye', role: 'candidate',
        phone: '+221702345678', region: 'Thiès', bio: 'Spécialiste Marketing Digital',
        skills: ['Marketing Digital', 'SEO', 'Community Management'], experience: 3, education: 'Licence',
        createdAt: new Date(),
      },
      {
        id: 'c3', email: 'ousmane@gmail.com', password: 'candidat123',
        name: 'Ousmane Seck', role: 'candidate',
        phone: '+221703456789', region: 'Saint-Louis', bio: 'Expert Comptable et Auditeur',
        skills: ['Comptabilité', 'Excel', 'Audit', 'Gestion Financière'], experience: 7, education: 'Master',
        createdAt: new Date(),
      },
    ],
    jobOffers: offers,
    applications: [
      {
        id: 'app1', jobOfferId: '3', candidateId: 'c1',
        cv: 'CV Amadou Diallo - 5 ans développement web, React Expert',
        coverLetter: 'Madame, Monsieur, Fort de mes 5 ans d\'expérience en développement Full-Stack...',
        status: 'interview', interviewDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        appliedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), updatedAt: new Date(),
      },
      {
        id: 'app2', jobOfferId: '5', candidateId: 'c2',
        cv: 'CV Fatou Ndiaye - Marketing Digital, 3 ans d\'expérience',
        coverLetter: 'Madame, Monsieur, Passionnée par le marketing digital...',
        status: 'pending',
        appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), updatedAt: new Date(),
      },
      {
        id: 'app3', jobOfferId: '13', candidateId: 'c3',
        cv: 'CV Ousmane Seck - Master Finance, 7 ans banque',
        coverLetter: 'Madame, Monsieur, Expert-comptable avec 7 ans d\'expérience bancaire...',
        status: 'accepted', salary: 550000,
        appliedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), updatedAt: new Date(),
      },
    ],
    favorites: [
      { id: 'fav1', candidateId: 'c1', jobOfferId: '6', createdAt: new Date() },
      { id: 'fav2', candidateId: 'c1', jobOfferId: '10', createdAt: new Date() },
    ],
  };
}

export const db = {
  getDB(): Database {
    const stored = localStorage.getItem(DB_KEY);
    if (!stored) {
      const def = buildDefaultDB();
      this.saveDB(def);
      return def;
    }
    try {
      return JSON.parse(stored);
    } catch {
      const def = buildDefaultDB();
      this.saveDB(def);
      return def;
    }
  },

  saveDB(data: Database): void {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
  },

  resetDB(): void {
    localStorage.removeItem(DB_KEY);
    const def = buildDefaultDB();
    this.saveDB(def);
  },

  getUserByEmail(email: string): User | undefined {
    return this.getDB().users.find(u => u.email === email);
  },

  getUserById(id: string): User | undefined {
    return this.getDB().users.find(u => u.id === id);
  },

  getAllUsers(): User[] {
    return this.getDB().users;
  },

  addUser(user: User): void {
    const db = this.getDB();
    db.users.push(user);
    this.saveDB(db);
  },

  updateUser(id: string, updates: Partial<User>): void {
    const db = this.getDB();
    const user = db.users.find(u => u.id === id);
    if (user) { Object.assign(user, updates); this.saveDB(db); }
  },

  deleteUser(id: string): void {
    const db = this.getDB();
    db.users = db.users.filter(u => u.id !== id);
    this.saveDB(db);
  },

  getAllJobOffers(): JobOffer[] {
    return this.getDB().jobOffers.filter(j => j.isActive);
  },

  getAllJobOffersAdmin(): JobOffer[] {
    return this.getDB().jobOffers;
  },

  getJobOfferById(id: string): JobOffer | undefined {
    return this.getDB().jobOffers.find(j => j.id === id);
  },

  getJobOffersByRecruiterId(recruiterId: string): JobOffer[] {
    return this.getDB().jobOffers.filter(j => j.recruiterId === recruiterId);
  },

  searchJobOffers(query: string, filters: { location?: string; contractType?: string; sector?: string; region?: string } = {}): JobOffer[] {
    let offers = this.getAllJobOffers();
    if (query) {
      const q = query.toLowerCase();
      offers = offers.filter(o =>
        o.title.toLowerCase().includes(q) ||
        o.company.toLowerCase().includes(q) ||
        o.description.toLowerCase().includes(q) ||
        o.requirements.some(r => r.toLowerCase().includes(q)) ||
        (o.sector && o.sector.toLowerCase().includes(q))
      );
    }
    if (filters.location) offers = offers.filter(o => o.location === filters.location || o.region === filters.location);
    if (filters.region) offers = offers.filter(o => o.region === filters.region);
    if (filters.contractType) offers = offers.filter(o => o.contractType === filters.contractType);
    if (filters.sector) offers = offers.filter(o => o.sector === filters.sector);
    return offers;
  },

  addJobOffer(offer: JobOffer): void {
    const db = this.getDB();
    db.jobOffers.push(offer);
    this.saveDB(db);
  },

  updateJobOffer(id: string, updates: Partial<JobOffer>): void {
    const db = this.getDB();
    const offer = db.jobOffers.find(j => j.id === id);
    if (offer) { Object.assign(offer, updates, { updatedAt: new Date() }); this.saveDB(db); }
  },

  deleteJobOffer(id: string): void {
    const db = this.getDB();
    const offer = db.jobOffers.find(j => j.id === id);
    if (offer) { offer.isActive = false; this.saveDB(db); }
  },

  getApplicationsByJobOfferId(jobOfferId: string): Application[] {
    return this.getDB().applications.filter(a => a.jobOfferId === jobOfferId);
  },

  getApplicationsByCandidateId(candidateId: string): Application[] {
    return this.getDB().applications.filter(a => a.candidateId === candidateId);
  },

  getApplicationById(id: string): Application | undefined {
    return this.getDB().applications.find(a => a.id === id);
  },

  hasApplied(candidateId: string, jobOfferId: string): boolean {
    return this.getDB().applications.some(a => a.candidateId === candidateId && a.jobOfferId === jobOfferId);
  },

  addApplication(application: Application): void {
    const db = this.getDB();
    db.applications.push(application);
    this.saveDB(db);
  },

  updateApplication(id: string, updates: Partial<Application>): void {
    const db = this.getDB();
    const app = db.applications.find(a => a.id === id);
    if (app) { Object.assign(app, updates, { updatedAt: new Date() }); this.saveDB(db); }
  },

  deleteApplication(id: string): void {
    const db = this.getDB();
    db.applications = db.applications.filter(a => a.id !== id);
    this.saveDB(db);
  },

  getFavoritesByUserId(candidateId: string): Favorite[] {
    return this.getDB().favorites.filter(f => f.candidateId === candidateId);
  },

  isFavorite(candidateId: string, jobOfferId: string): boolean {
    return this.getDB().favorites.some(f => f.candidateId === candidateId && f.jobOfferId === jobOfferId);
  },

  addFavorite(favorite: Favorite): void {
    const db = this.getDB();
    if (!this.isFavorite(favorite.candidateId, favorite.jobOfferId)) {
      db.favorites.push(favorite);
      this.saveDB(db);
    }
  },

  removeFavorite(candidateId: string, jobOfferId: string): void {
    const db = this.getDB();
    db.favorites = db.favorites.filter(f => !(f.candidateId === candidateId && f.jobOfferId === jobOfferId));
    this.saveDB(db);
  },
};

export function getStatistics() {
  const database = db.getDB();
  const totalCandidates = database.users.filter(u => u.role === 'candidate').length;
  const totalOffers = database.jobOffers.filter(j => j.isActive).length;
  const totalApplications = database.applications.length;
  const totalHired = database.applications.filter(a => a.status === 'accepted').length;
  const hireRate = totalApplications > 0 ? (totalHired / totalApplications) * 100 : 0;

  const byRegion: Record<string, number> = {};
  database.users.filter(u => u.role === 'candidate' && u.region).forEach(u => {
    byRegion[u.region!] = (byRegion[u.region!] || 0) + 1;
  });

  const bySector: Record<string, number> = {};
  database.jobOffers.forEach(offer => {
    if (offer.sector) bySector[offer.sector] = (bySector[offer.sector] || 0) + 1;
  });

  const byContract: Record<string, number> = {};
  database.jobOffers.filter(j => j.isActive).forEach(offer => {
    byContract[offer.contractType] = (byContract[offer.contractType] || 0) + 1;
  });

  return { totalCandidates, totalOffers, totalApplications, totalHired, hireRate, byRegion, bySector, byContract };
}
