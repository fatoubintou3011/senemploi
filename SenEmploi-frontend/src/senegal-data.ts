// Données réalistes du Sénégal - Version améliorée

export const SENEGAL_REGIONS = [
  "Dakar", "Thiès", "Kaolack", "Kolda", "Tambacounda",
  "Saint-Louis", "Matam", "Louga", "Fatick", "Diourbel",
  "Kaffrine", "Sédhiou", "Ziguinchor", "Kédougou"
];

export const SENEGAL_CITIES: Record<string, string[]> = {
  "Dakar": ["Dakar Plateau", "Médina", "Pikine", "Guédiawaye", "Rufisque", "Bargny", "Diamniadio"],
  "Thiès": ["Thiès", "Mbour", "Tivaouane", "Joal-Fadiouth", "Saly"],
  "Kaolack": ["Kaolack", "Nioro du Rip", "Guinguinéo"],
  "Saint-Louis": ["Saint-Louis", "Richard-Toll", "Podor", "Dagana"],
  "Ziguinchor": ["Ziguinchor", "Bignona", "Oussouye"],
  "Tambacounda": ["Tambacounda", "Bakel", "Vélingara"],
  "Diourbel": ["Diourbel", "Mbacké", "Bambey", "Touba"],
  "Fatick": ["Fatick", "Foundiougne", "Gossas"],
  "Kolda": ["Kolda", "Médina Yoro Foulah"],
  "Louga": ["Louga", "Linguère", "Kébémer"],
  "Matam": ["Matam", "Kanel", "Ranerou"],
  "Kaffrine": ["Kaffrine", "Birkelane", "Koungheul"],
  "Sédhiou": ["Sédhiou", "Bounkiling", "Goudomp"],
  "Kédougou": ["Kédougou", "Salémata", "Saraya"]
};

export const SENEGAL_SECTORS = [
  "Informatique & Technologie",
  "Finance & Banque",
  "Santé & Médecine",
  "Éducation & Formation",
  "Commerce & Vente",
  "Logistique & Transport",
  "Hôtellerie & Tourisme",
  "Ressources Humaines",
  "Marketing & Communication",
  "Construction & BTP",
  "Agriculture & Agroalimentaire",
  "Énergie & Environnement",
  "Télécommunications",
  "Média & Presse",
  "Droit & Justice",
  "Mines & Pétrole",
  "ONG & Humanitaire",
  "Artisanat & Industrie"
];

export const CONTACT_EMAIL = "senemploiproject@senegal.sn";

export const SENEGAL_COMPANIES = [
  { name: "Sonatel (Orange Sénégal)", sector: "Télécommunications", location: "Dakar", logo: "🟠" },
  { name: "CBAO - Groupe Attijariwafa", sector: "Finance & Banque", location: "Dakar", logo: "🏦" },
  { name: "Ecobank Sénégal", sector: "Finance & Banque", location: "Dakar", logo: "🏦" },
  { name: "Société Générale Sénégal", sector: "Finance & Banque", location: "Dakar", logo: "🔴" },
  { name: "Compagnie Sucrière Sénégalaise (CSS)", sector: "Agriculture & Agroalimentaire", location: "Richard-Toll", logo: "🌿" },
  { name: "SAPCO Sénégal", sector: "Hôtellerie & Tourisme", location: "Saly", logo: "🏖️" },
  { name: "Dakar Dem Dikk", sector: "Logistique & Transport", location: "Dakar", logo: "🚌" },
  { name: "SENELEC", sector: "Énergie & Environnement", location: "Dakar", logo: "⚡" },
  { name: "PETROSEN", sector: "Mines & Pétrole", location: "Dakar", logo: "🛢️" },
  { name: "Air Sénégal", sector: "Logistique & Transport", location: "Dakar", logo: "✈️" },
  { name: "Expresso Sénégal", sector: "Télécommunications", location: "Dakar", logo: "📱" },
  { name: "Kirène Group", sector: "Agriculture & Agroalimentaire", location: "Thiès", logo: "💧" },
  { name: "Wari Group", sector: "Finance & Banque", location: "Dakar", logo: "💳" },
  { name: "InTouch SA", sector: "Informatique & Technologie", location: "Dakar", logo: "💻" },
  { name: "Touba Oil", sector: "Énergie & Environnement", location: "Touba", logo: "⛽" },
  { name: "Sedima", sector: "Agriculture & Agroalimentaire", location: "Thiès", logo: "🐔" },
  { name: "Bolloré Africa Logistics", sector: "Logistique & Transport", location: "Dakar", logo: "🚢" },
  { name: "MSAS", sector: "Santé & Médecine", location: "Dakar", logo: "🏥" },
  { name: "GTS Total Sénégal", sector: "Énergie & Environnement", location: "Dakar", logo: "⛽" },
  { name: "Sapiens TI", sector: "Informatique & Technologie", location: "Dakar", logo: "🖥️" }
];

export const SENEGAL_FIRST_NAMES = [
  "Amadou", "Fatou", "Moussa", "Aïssatou", "Ibrahima", "Mariam", "Ousmane", "Ndeye",
  "Cheikh", "Awa", "Mamadou", "Khady", "Samba", "Oumou", "Aliou", "Hawa",
  "Demba", "Aïda", "Lamine", "Binta", "Kounta", "Yacine", "Pape", "Seynabou",
  "Abdoulaye", "Miriam", "Souleymane", "Fatoumata", "Babacar", "Thierno", "Assane", "Karim"
];

export const SENEGAL_LAST_NAMES = [
  "Diallo", "Ba", "Sow", "Ndiaye", "Sarr", "Seck", "Cissé", "Diop",
  "Gueye", "Faye", "Sall", "Diouf", "Thiam", "Bah", "Sy", "Toure",
  "Kane", "Ly", "Niasse", "Sene", "Traore", "Coulibaly", "Camara"
];

export const SKILLS = [
  "Python", "JavaScript", "React", "Node.js", "SQL", "MongoDB", "PHP", "Java",
  "Leadership", "Communication", "Gestion de Projet", "Vente",
  "Comptabilité", "Anglais", "Français", "Wolof", "Excel", "PowerPoint",
  "Marketing Digital", "SEO", "Community Management", "Logistique",
  "Maintenance", "Électricité", "Plomberie", "Cuisine", "Accueil",
  "Infirmerie", "Médecine", "Pharmacie", "Enseignement", "Agronomie",
  "Gestion Financière", "Audit", "RH", "Droit", "Géologie"
];

export const EDUCATION_LEVELS = [
  "BFEM", "BAC", "BTS/DUT", "Licence", "Master", "Doctorat",
  "Formation Professionnelle", "CAP/BEP"
];

export const SAMPLE_JOB_OFFERS = [
  {
    id: "1", title: "Ingénieur Réseau & Télécoms",
    sector: "Télécommunications", company: "Sonatel (Orange Sénégal)",
    region: "Dakar", location: "Dakar Plateau",
    contractType: "CDI", salary: 850000, currency: "FCFA",
    description: "Sonatel, leader des télécommunications au Sénégal, recrute un Ingénieur Réseau pour renforcer son équipe technique. Vous serez responsable de la maintenance et de l'optimisation des infrastructures réseau 4G/5G.",
    requirements: ["Réseaux IP/MPLS", "Cisco/Huawei", "Fibre optique", "Bac+4/5 Télécoms", "3+ ans expérience"],
    benefits: ["Assurance Maladie Premium", "Véhicule de Fonction", "Bonus Performance", "Formation Internationale"]
  },
  {
    id: "2", title: "Chargé de Clientèle Senior",
    sector: "Finance & Banque", company: "CBAO - Groupe Attijariwafa",
    region: "Dakar", location: "Dakar",
    contractType: "CDI", salary: 600000, currency: "FCFA",
    description: "La CBAO recrute un Chargé de Clientèle Senior pour son réseau d'agences. Vous gérerez un portefeuille de clients entreprises et assurerez le développement commercial.",
    requirements: ["Finance/Banque Bac+4", "Expérience bancaire 3 ans", "Relation client", "Français/Anglais"],
    benefits: ["Assurance Vie", "Prime Annuelle", "Tickets Restaurant", "Mutuelle Familiale"]
  },
  {
    id: "3", title: "Développeur Full-Stack",
    sector: "Informatique & Technologie", company: "InTouch SA",
    region: "Dakar", location: "Dakar",
    contractType: "CDI", salary: 700000, currency: "FCFA",
    description: "InTouch, fintech sénégalaise en plein essor, cherche un développeur Full-Stack passionné pour contribuer à la révolution des paiements mobiles en Afrique.",
    requirements: ["React/Vue.js", "Node.js/Python", "PostgreSQL", "API REST", "2+ ans expérience"],
    benefits: ["Stock Options", "Télétravail flexible", "MacBook Pro", "Formation Continue"]
  },
  {
    id: "4", title: "Technicien de Maintenance Industrielle",
    sector: "Agriculture & Agroalimentaire", company: "Compagnie Sucrière Sénégalaise (CSS)",
    region: "Saint-Louis", location: "Richard-Toll",
    contractType: "CDI", salary: 450000, currency: "FCFA",
    description: "La CSS recrute un Technicien de Maintenance pour ses installations industrielles de production sucrière.",
    requirements: ["BTS Maintenance Industrielle", "Hydraulique/Pneumatique", "Électricité Industrielle", "2+ ans industrie"],
    benefits: ["Logement de Fonction", "Assurance Maladie", "Transport", "Prime Production"]
  },
  {
    id: "5", title: "Responsable Marketing Digital",
    sector: "Marketing & Communication", company: "Wari Group",
    region: "Dakar", location: "Dakar",
    contractType: "CDI", salary: 750000, currency: "FCFA",
    description: "Wari Group recrute un Responsable Marketing Digital pour piloter sa stratégie digitale sur 14 pays africains.",
    requirements: ["Marketing Digital", "Google Ads/Meta Ads", "Analytics", "Management équipe", "5+ ans expérience"],
    benefits: ["Voiture de Fonction", "Bonus 15%", "Assurance Premium", "Voyages Afrique"]
  },
  {
    id: "6", title: "Ingénieur Géologue Pétrolier",
    sector: "Mines & Pétrole", company: "PETROSEN",
    region: "Dakar", location: "Dakar",
    contractType: "CDI", salary: 1200000, currency: "FCFA",
    description: "PETROSEN recrute dans le cadre du développement des nouveaux gisements pétroliers et gaziers du Sénégal.",
    requirements: ["Master Géologie/Pétrole", "Pétrophysique", "Anglais courant", "3+ ans offshore"],
    benefits: ["Salaire Compétitif", "Per Diem offshore", "Assurance Internationale", "Retraite Complémentaire"]
  },
  {
    id: "7", title: "Pilote Commercial",
    sector: "Logistique & Transport", company: "Air Sénégal",
    region: "Dakar", location: "Aéroport AIBD",
    contractType: "CDI", salary: 2500000, currency: "FCFA",
    description: "Air Sénégal recrute des Pilotes Commerciaux pour sa flotte en expansion. Destinations africaines et européennes.",
    requirements: ["ATPL Avion", "3000h vol minimum", "Qualification A220/A320", "Anglais OACI niveau 4+"],
    benefits: ["Salaire Top", "Per Diem international", "Assurance Vie Premium", "Billets Famille"]
  },
  {
    id: "8", title: "Infirmier(ère) Diplômé(e)",
    sector: "Santé & Médecine", company: "MSAS",
    region: "Thiès", location: "Thiès",
    contractType: "CDD", salary: 380000, currency: "FCFA",
    description: "Recrutement d'infirmiers diplômés pour renforcer l'équipe médicale dans les districts sanitaires de la région de Thiès.",
    requirements: ["Diplôme d'État Infirmier", "Permis conduire", "Disponibilité zones rurales"],
    benefits: ["Logement Possible", "Assurance Maladie", "Formation Continue", "Évolution Possible"]
  },
  {
    id: "9", title: "Responsable Logistique Portuaire",
    sector: "Logistique & Transport", company: "Bolloré Africa Logistics",
    region: "Dakar", location: "Port de Dakar",
    contractType: "CDI", salary: 800000, currency: "FCFA",
    description: "Bolloré Africa Logistics recrute un Responsable Logistique pour superviser les opérations portuaires au Port de Dakar.",
    requirements: ["Licence Logistique/Commerce", "Douane/Transit", "WMS/SAP", "Anglais professionnel"],
    benefits: ["Prime Annuelle", "Voiture Fonction", "Assurance Groupe", "Tickets Restaurant"]
  },
  {
    id: "10", title: "Chef de Projet Énergie Solaire",
    sector: "Énergie & Environnement", company: "SENELEC",
    region: "Dakar", location: "Dakar",
    contractType: "CDI", salary: 950000, currency: "FCFA",
    description: "SENELEC lance son plan solaire national et recrute des Chefs de Projet pour déployer 1000MW d'énergie renouvelable d'ici 2030.",
    requirements: ["Ingénieur Énergie/Génie Civil", "Projets EnR 3 ans", "PMP/Prince2 souhaité"],
    benefits: ["Véhicule Terrain", "Assurance Premium", "Prime Résultats", "Logement Possible"]
  },
  {
    id: "11", title: "Technicien Avicole",
    sector: "Agriculture & Agroalimentaire", company: "Sedima",
    region: "Thiès", location: "Thiès",
    contractType: "CDI", salary: 320000, currency: "FCFA",
    description: "Sedima, leader de l'aviculture sénégalaise, recrute des Techniciens Avicoles pour ses fermes d'élevage.",
    requirements: ["BTS/Licence Élevage/Vétérinaire", "Aviculture 1+ an", "Permis conduire"],
    benefits: ["Logement de Fonction", "Nourriture", "Assurance Maladie", "Formation"]
  },
  {
    id: "12", title: "Guide Touristique Polyglotte",
    sector: "Hôtellerie & Tourisme", company: "SAPCO Sénégal",
    region: "Thiès", location: "Saly",
    contractType: "CDD", salary: 350000, currency: "FCFA",
    description: "SAPCO recrute des Guides Touristiques pour la saison haute dans les stations balnéaires de la Petite Côte.",
    requirements: ["Français + Anglais + Allemand ou Espagnol", "Culture sénégalaise", "Permis B"],
    benefits: ["Commission sur groupes", "Hébergement Possible", "Formation Tourisme"]
  },
  {
    id: "13", title: "Auditeur Interne Junior",
    sector: "Finance & Banque", company: "Société Générale Sénégal",
    region: "Dakar", location: "Dakar Plateau",
    contractType: "CDI", salary: 550000, currency: "FCFA",
    description: "Société Générale Sénégal recrute un Auditeur Interne pour son département Audit & Conformité.",
    requirements: ["Master Finance/Audit/Comptabilité", "ACCA/DSCG souhaité", "Excel avancé", "0-3 ans"],
    benefits: ["Mutuelle Familiale", "Tickets Restaurant", "Formation internationale", "Évolution rapide"]
  },
  {
    id: "14", title: "Agent Commercial Station-Service",
    sector: "Énergie & Environnement", company: "Touba Oil",
    region: "Diourbel", location: "Touba",
    contractType: "CDD", salary: 200000, currency: "FCFA",
    description: "Touba Oil recrute des Agents Commerciaux pour ses stations-service dans la région de Diourbel.",
    requirements: ["BAC minimum", "Sérieux et ponctuel", "Wolof et Français"],
    benefits: ["Uniforme Fourni", "Assurance Maladie", "Prime Mensuelle"]
  },
  {
    id: "15", title: "Responsable Ressources Humaines",
    sector: "Ressources Humaines", company: "Ecobank Sénégal",
    region: "Dakar", location: "Dakar",
    contractType: "CDI", salary: 900000, currency: "FCFA",
    description: "Ecobank Sénégal recrute un Responsable RH pour piloter la politique RH du groupe (700+ collaborateurs).",
    requirements: ["Master RH/Droit Social", "DRH/RRH 5+ ans", "Droit du travail sénégalais", "Anglais professionnel"],
    benefits: ["Voiture Fonction", "Assurance VIP", "Bonus Annuel", "Avantages Bancaires"]
  }
];

export const SAMPLE_CANDIDATES = [
  {
    id: "c1", name: "Amadou Diallo", email: "amadou.diallo@senegal.sn",
    phone: "+221701234567", region: "Dakar",
    skills: ["Python", "JavaScript", "React", "Node.js"], experience: 5, education: "Master",
    bio: "Développeur passionné avec 5 ans d'expérience en développement web"
  },
  {
    id: "c2", name: "Fatou Ndiaye", email: "fatou.ndiaye@senegal.sn",
    phone: "+221702345678", region: "Thiès",
    skills: ["Marketing Digital", "Communication", "SEO"], experience: 3, education: "Licence",
    bio: "Spécialiste marketing digital avec expertise en stratégie de contenu"
  },
  {
    id: "c3", name: "Ousmane Seck", email: "ousmane.seck@senegal.sn",
    phone: "+221703456789", region: "Saint-Louis",
    skills: ["Comptabilité", "Excel", "Audit", "Gestion Financière"], experience: 7, education: "Master",
    bio: "Expert-comptable certifié avec expérience dans les grandes banques"
  }
];
