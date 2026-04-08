export type UserRole = 'candidate' | 'recruiter' | 'admin';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  company?: string;
  phone?: string;
  bio?: string;
  region?: string;
  skills?: string[];
  experience?: number;
  education?: string;
  createdAt: Date;
}

export interface JobOffer {
  id: string;
  title: string;
  sector?: string;
  company: string;
  location: string;
  region?: string;
  contractType: 'CDI' | 'CDD' | 'Stage' | 'Freelance';
  salary?: number | string;
  currency?: string;
  description: string;
  requirements: string[];
  benefits?: string[];
  recruiterId: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export interface Interview {
  id: string;
  applicationId: string;
  date: Date;
  result: 'Succès - Embauche' | 'Rejeté' | 'En attente';
  notes?: string;
  salary?: number;
  startDate?: Date;
}

export interface Application {
  id: string;
  jobOfferId: string;
  candidateId: string;
  cv: string;
  coverLetter: string;
  status: 'pending' | 'accepted' | 'rejected' | 'interview';
  interviewDate?: string;
  interviewResult?: string;
  salary?: number;
  appliedAt: Date;
  updatedAt: Date;
}

export interface Favorite {
  id: string;
  candidateId: string;
  jobOfferId: string;
  createdAt: Date;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  register: (email: string, password: string, name: string, role: UserRole, company?: string) => void;
}

export interface Statistics {
  totalCandidates: number;
  totalOffers: number;
  totalApplications: number;
  totalHired: number;
  hireRate: number;
  byRegion: Record<string, number>;
  bySector: Record<string, number>;
}
