<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\Favorite;
use App\Models\JobOffer;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Administrateur ────────────────────────────────────────────────────
        $admin = User::create([
            'name'     => 'Admin SenEmploi',
            'email'    => 'admin@senemploi.sn',
            'password' => Hash::make('admin123'),
            'role'     => 'admin',
            'region'   => 'Dakar',
        ]);

        // ── Recruteurs ────────────────────────────────────────────────────────
        $r1 = User::create([
            'name'    => 'Moussa Sarr',
            'email'   => 'recruteur@sonatel.sn',
            'password'=> Hash::make('recruteur123'),
            'role'    => 'recruiter',
            'company' => 'Sonatel (Orange Sénégal)',
            'phone'   => '+221771234567',
            'region'  => 'Dakar',
        ]);

        $r2 = User::create([
            'name'    => 'Aïssatou Diop',
            'email'   => 'rh@cbao.sn',
            'password'=> Hash::make('cbao123'),
            'role'    => 'recruiter',
            'company' => 'CBAO - Groupe Attijariwafa',
            'phone'   => '+221772345678',
            'region'  => 'Dakar',
        ]);

        $r3 = User::create([
            'name'    => 'Ibrahima Fall',
            'email'   => 'rh@bhs.sn',
            'password'=> Hash::make('bhs123'),
            'role'    => 'recruiter',
            'company' => 'Banque de l\'Habitat du Sénégal',
            'phone'   => '+221773456789',
            'region'  => 'Dakar',
        ]);

        // ── Candidats ─────────────────────────────────────────────────────────
        $c1 = User::create([
            'name'      => 'Amadou Diallo',
            'email'     => 'amadou@gmail.com',
            'password'  => Hash::make('candidat123'),
            'role'      => 'candidate',
            'phone'     => '+221701234567',
            'region'    => 'Dakar',
            'bio'       => 'Développeur Full-Stack passionné avec 5 ans d\'expérience',
            'skills'    => ['React', 'Node.js', 'Python', 'SQL', 'TypeScript'],
            'experience'=> 5,
            'education' => 'Master',
        ]);

        $c2 = User::create([
            'name'      => 'Fatou Ndiaye',
            'email'     => 'fatou@gmail.com',
            'password'  => Hash::make('candidat123'),
            'role'      => 'candidate',
            'phone'     => '+221702345678',
            'region'    => 'Thiès',
            'bio'       => 'Spécialiste Marketing Digital avec 3 ans d\'expérience',
            'skills'    => ['Marketing Digital', 'SEO', 'Community Management', 'Adobe Creative'],
            'experience'=> 3,
            'education' => 'Licence',
        ]);

        $c3 = User::create([
            'name'      => 'Ousmane Seck',
            'email'     => 'ousmane@gmail.com',
            'password'  => Hash::make('candidat123'),
            'role'      => 'candidate',
            'phone'     => '+221703456789',
            'region'    => 'Saint-Louis',
            'bio'       => 'Expert Comptable et Auditeur financier',
            'skills'    => ['Comptabilité', 'Excel', 'Audit', 'Gestion Financière', 'OHADA'],
            'experience'=> 7,
            'education' => 'Master',
        ]);

        // ── Offres d'emploi ───────────────────────────────────────────────────
        $offers = [
            [
                'title'        => 'Développeur Full-Stack React/Node.js',
                'sector'       => 'Informatique & Technologie',
                'company'      => 'Sonatel (Orange Sénégal)',
                'location'     => 'Dakar Plateau',
                'region'       => 'Dakar',
                'contract_type'=> 'CDI',
                'salary'       => 850000,
                'currency'     => 'FCFA',
                'description'  => 'Nous recherchons un développeur Full-Stack passionné pour rejoindre notre équipe Digital Factory. Vous travaillerez sur des projets innovants pour des millions d\'utilisateurs en Afrique de l\'Ouest.',
                'requirements' => ['React.js avancé', 'Node.js / Express', 'Base de données SQL et NoSQL', 'Git & CI/CD', 'Anglais professionnel', 'Bac+4/5 en Informatique'],
                'benefits'     => ['Assurance maladie complète', 'Téléphone de service', 'Formation continue', 'Tickets restaurant', '13ème mois'],
                'recruiter_id' => $r1->id,
            ],
            [
                'title'        => 'Ingénieur Réseau & Télécoms',
                'sector'       => 'Télécommunications',
                'company'      => 'Sonatel (Orange Sénégal)',
                'location'     => 'Dakar',
                'region'       => 'Dakar',
                'contract_type'=> 'CDI',
                'salary'       => 900000,
                'currency'     => 'FCFA',
                'description'  => 'Mission : conception, déploiement et maintenance des infrastructures réseau 4G/5G sur toute la zone couverte par Sonatel.',
                'requirements' => ['Cisco CCNP ou équivalent', 'Expérience LTE/5G', 'Protocoles BGP, OSPF', 'Minimum 3 ans d\'expérience', 'Bac+5 Télécoms'],
                'benefits'     => ['Voiture de service', 'Logement ou indemnité de logement', 'Prime d\'expatriation', 'Billet annuel'],
                'recruiter_id' => $r1->id,
            ],
            [
                'title'        => 'Chargé de Clientèle Corporate',
                'sector'       => 'Finance & Banque',
                'company'      => 'CBAO - Groupe Attijariwafa',
                'location'     => 'Dakar',
                'region'       => 'Dakar',
                'contract_type'=> 'CDI',
                'salary'       => 650000,
                'currency'     => 'FCFA',
                'description'  => 'Développer et fidéliser un portefeuille de clients entreprises, proposer des solutions financières adaptées et assurer le suivi des engagements.',
                'requirements' => ['Bac+4/5 Commerce, Finance ou Économie', 'Expérience bancaire souhaitée', 'Excellent relationnel', 'Maîtrise des produits bancaires', 'Permis de conduire'],
                'benefits'     => ['Prime sur objectifs', 'Voiture de fonction', 'Assurance groupe', 'Plan d\'épargne entreprise'],
                'recruiter_id' => $r2->id,
            ],
            [
                'title'        => 'Analyste Financier Junior',
                'sector'       => 'Finance & Banque',
                'company'      => 'CBAO - Groupe Attijariwafa',
                'location'     => 'Dakar',
                'region'       => 'Dakar',
                'contract_type'=> 'CDI',
                'salary'       => 500000,
                'currency'     => 'FCFA',
                'description'  => 'Participer à l\'analyse des dossiers de crédit, à l\'évaluation des risques et à la production des reportings financiers.',
                'requirements' => ['Master Finance / Comptabilité', 'Maîtrise Excel avancé', 'Connaissance normes OHADA', 'Rigueur et sens de l\'analyse'],
                'benefits'     => ['Formation CFA prise en charge', 'Tickets restaurant', 'Assurance santé'],
                'recruiter_id' => $r2->id,
            ],
            [
                'title'        => 'Responsable Marketing Digital',
                'sector'       => 'Marketing & Communication',
                'company'      => 'Wave Mobile Money',
                'location'     => 'Dakar',
                'region'       => 'Dakar',
                'contract_type'=> 'CDI',
                'salary'       => 750000,
                'currency'     => 'FCFA',
                'description'  => 'Piloter la stratégie marketing digital de Wave Sénégal : gestion des réseaux sociaux, SEA/SEO, campagnes d\'acquisition, et analyse de données.',
                'requirements' => ['3 ans minimum en marketing digital', 'Maîtrise Google Ads & Meta Ads', 'Analytics et data-driven', 'Créativité et curiosité'],
                'benefits'     => ['Stock options', 'Flex office', 'Budget formation', 'Santé premium'],
                'recruiter_id' => $r1->id,
            ],
            [
                'title'        => 'Comptable Senior',
                'sector'       => 'Finance & Banque',
                'company'      => 'PricewaterhouseCoopers Sénégal',
                'location'     => 'Dakar',
                'region'       => 'Dakar',
                'contract_type'=> 'CDI',
                'salary'       => 600000,
                'currency'     => 'FCFA',
                'description'  => 'Gérer la comptabilité générale d\'un portefeuille de clients, préparer les états financiers et assurer la conformité aux normes SYSCOHADA.',
                'requirements' => ['DESS Comptabilité ou DESCF', 'Maîtrise SYSCOHADA', '5 ans d\'expérience minimum', 'Sage ou equivalent'],
                'benefits'     => ['Prime annuelle', 'Mobilité internationale', 'Formation continue IFACI'],
                'recruiter_id' => $r3->id,
            ],
            [
                'title'        => 'Stage – Data Analyst',
                'sector'       => 'Informatique & Technologie',
                'company'      => 'Expresso Sénégal',
                'location'     => 'Dakar',
                'region'       => 'Dakar',
                'contract_type'=> 'Stage',
                'salary'       => 150000,
                'currency'     => 'FCFA',
                'description'  => 'Stage de 6 mois au sein de la direction Data & Innovation. Vous participerez à des projets d\'analyse des données clients et de reporting.',
                'requirements' => ['Bac+3 minimum Statistiques / Informatique', 'Python ou R', 'SQL', 'Power BI ou Tableau'],
                'benefits'     => ['Indemnité de stage 150 000 FCFA', 'Possibilité d\'embauche', 'Encadrement senior'],
                'recruiter_id' => $r1->id,
            ],
            [
                'title'        => 'Ingénieur Civil – Chef de Chantier',
                'sector'       => 'Construction & BTP',
                'company'      => 'Eiffage Sénégal',
                'location'     => 'Diamniadio',
                'region'       => 'Dakar',
                'contract_type'=> 'CDI',
                'salary'       => 1000000,
                'currency'     => 'FCFA',
                'description'  => 'Diriger les chantiers de construction dans le cadre du projet Ville de Diamniadio : supervision des équipes, suivi planning, contrôle qualité.',
                'requirements' => ['Ingénieur Génie Civil Bac+5', '5 ans d\'expérience chantier', 'Maîtrise AutoCAD', 'Leadership et rigueur'],
                'benefits'     => ['Véhicule de fonction', 'Logement de chantier', 'Prime de résultat', 'Mutuelle'],
                'recruiter_id' => $r2->id,
            ],
            [
                'title'        => 'Médecin Généraliste',
                'sector'       => 'Santé & Médecine',
                'company'      => 'Clinique du Cap',
                'location'     => 'Dakar',
                'region'       => 'Dakar',
                'contract_type'=> 'CDI',
                'salary'       => 1200000,
                'currency'     => 'FCFA',
                'description'  => 'Assurer les consultations de médecine générale, le suivi des patients hospitalisés et la coordination avec les spécialistes.',
                'requirements' => ['Doctorat en Médecine', 'Inscription Ordre des Médecins du Sénégal', '2 ans d\'expérience', 'Sens de l\'écoute'],
                'benefits'     => ['Logement ou indemnité', 'Couverture maladie famille', 'Formation DPC', 'Garde payée'],
                'recruiter_id' => $r3->id,
            ],
            [
                'title'        => 'Enseignant(e) Mathématiques – Lycée',
                'sector'       => 'Éducation & Formation',
                'company'      => 'Groupe Scolaire Mariama Bâ',
                'location'     => 'Thiès',
                'region'       => 'Thiès',
                'contract_type'=> 'CDI',
                'salary'       => 350000,
                'currency'     => 'FCFA',
                'description'  => 'Enseigner les mathématiques en classes de lycée (Seconde, Première, Terminale), préparer les élèves au Bac S.',
                'requirements' => ['Licence ou Master Mathématiques', 'CAPES ou CAEP', 'Pédagogie et patience', 'Expérience enseignement lycée'],
                'benefits'     => ['Logement de fonction', 'Repas à la cantine', 'Assurance santé', 'Prime de résultats aux examens'],
                'recruiter_id' => $r1->id,
            ],
            [
                'title'        => 'Freelance – Développeur Mobile Flutter',
                'sector'       => 'Informatique & Technologie',
                'company'      => 'InnoTech Dakar',
                'location'     => 'Télétravail',
                'region'       => 'Dakar',
                'contract_type'=> 'Freelance',
                'salary'       => 1500000,
                'currency'     => 'FCFA',
                'description'  => 'Mission de 3 mois : développement d\'une application mobile de livraison à domicile sur Flutter (iOS & Android). Remote possible.',
                'requirements' => ['Flutter avancé (Dart)', 'Firebase', 'RESTful APIs', 'Publication App Store & Play Store'],
                'benefits'     => ['Paiement mensuel', 'Télétravail 100%', 'Option prolongation'],
                'recruiter_id' => $r2->id,
            ],
            [
                'title'        => 'Responsable Logistique & Supply Chain',
                'sector'       => 'Logistique & Transport',
                'company'      => 'CFAO Motors Sénégal',
                'location'     => 'Mbour',
                'region'       => 'Thiès',
                'contract_type'=> 'CDI',
                'salary'       => 700000,
                'currency'     => 'FCFA',
                'description'  => 'Optimiser les flux logistiques, gérer les relations fournisseurs, piloter les stocks et garantir la livraison dans les délais.',
                'requirements' => ['Master Logistique / Supply Chain', '4 ans d\'expérience', 'Maîtrise ERP SAP', 'Permis poids lourds souhaité'],
                'benefits'     => ['Voiture de service', 'Prime de performance trimestrielle', 'Assurance santé famille'],
                'recruiter_id' => $r3->id,
            ],
            [
                'title'        => 'Chargé(e) RH & Recrutement',
                'sector'       => 'Ressources Humaines',
                'company'      => 'Banque de l\'Habitat du Sénégal',
                'location'     => 'Dakar',
                'region'       => 'Dakar',
                'contract_type'=> 'CDD',
                'salary'       => 450000,
                'currency'     => 'FCFA',
                'description'  => 'CDD de 12 mois renouvelable. Gérer le processus de recrutement, l\'intégration des nouveaux collaborateurs et le suivi des dossiers RH.',
                'requirements' => ['Master RH / Droit Social', '2 ans minimum en recrutement', 'Maîtrise SIRH', 'Excellent sens relationnel'],
                'benefits'     => ['Prime annuelle', 'Assurance santé', 'Participation formation'],
                'recruiter_id' => $r3->id,
            ],
            [
                'title'        => 'Technicien Solaire & Énergie Renouvelable',
                'sector'       => 'Énergie & Environnement',
                'company'      => 'GreenTech Sénégal',
                'location'     => 'Kaolack',
                'region'       => 'Kaolack',
                'contract_type'=> 'CDI',
                'salary'       => 400000,
                'currency'     => 'FCFA',
                'description'  => 'Installation, maintenance et diagnostic des systèmes solaires photovoltaïques pour les zones rurales et semi-urbaines du Sénégal central.',
                'requirements' => ['BTS Électrotechnique ou équivalent', 'Expérience photovoltaïque', 'Mobilité nationale requise', 'Habilitation électrique B2V'],
                'benefits'     => ['Prime de déplacement', 'Logement en mission', 'Formation technique continue'],
                'recruiter_id' => $r2->id,
            ],
            [
                'title'        => 'Guide Touristique – Casamance',
                'sector'       => 'Hôtellerie & Tourisme',
                'company'      => 'Terrou-Bi Resort',
                'location'     => 'Ziguinchor',
                'region'       => 'Ziguinchor',
                'contract_type'=> 'CDD',
                'salary'       => 280000,
                'currency'     => 'FCFA',
                'description'  => 'Accueillir et accompagner les touristes en Casamance, organiser les excursions, présenter la culture et les traditions de la région.',
                'requirements' => ['Diplôme guide touristique', 'Français + Anglais courant', 'Connaissance approfondie Casamance', 'Permis de conduire'],
                'benefits'     => ['Logement fourni', 'Pourboires', 'Commission groupes'],
                'recruiter_id' => $r1->id,
            ],
        ];

        $createdOffers = [];
        foreach ($offers as $offerData) {
            $createdOffers[] = JobOffer::create($offerData);
        }

        // ── Candidatures ──────────────────────────────────────────────────────
        Application::create([
            'job_offer_id'   => $createdOffers[0]->id,
            'candidate_id'   => $c1->id,
            'cv'             => 'CV Amadou Diallo – 5 ans développement Full-Stack, Expert React & Node.js. Formation : Master Informatique UCAD 2019. Expériences : Développeur senior chez Gainde 2000 (3 ans), Freelance (2 ans).',
            'cover_letter'   => 'Madame, Monsieur, Fort de mes 5 ans d\'expérience en développement Full-Stack, je suis convaincu de pouvoir apporter une réelle valeur ajoutée à l\'équipe Digital Factory de Sonatel...',
            'status'         => 'interview',
            'interview_date' => now()->addDays(7),
        ]);

        Application::create([
            'job_offer_id' => $createdOffers[4]->id,
            'candidate_id' => $c2->id,
            'cv'           => 'CV Fatou Ndiaye – Spécialiste Marketing Digital, 3 ans d\'expérience. Google Ads certifiée, Meta Blueprint. Formation : Licence Marketing CESAG 2021.',
            'cover_letter' => 'Madame, Monsieur, Passionnée par le marketing digital et forte de 3 ans d\'expérience en gestion de campagnes numériques...',
            'status'       => 'pending',
        ]);

        Application::create([
            'job_offer_id' => $createdOffers[5]->id,
            'candidate_id' => $c3->id,
            'cv'           => 'CV Ousmane Seck – Expert-Comptable, 7 ans d\'expérience bancaire. DESCF 2017. Expériences : Auditeur KPMG Dakar (4 ans), Contrôleur de gestion BHS (3 ans).',
            'cover_letter' => 'Madame, Monsieur, Expert-comptable avec 7 ans d\'expérience, dont 4 ans en cabinet d\'audit international...',
            'status'       => 'accepted',
            'salary'       => 600000,
        ]);

        Application::create([
            'job_offer_id' => $createdOffers[2]->id,
            'candidate_id' => $c1->id,
            'cv'           => 'CV Amadou Diallo – Reconversion vers le domaine bancaire, compétences en systèmes informatiques bancaires.',
            'cover_letter' => 'Je souhaite intégrer le secteur bancaire en apportant mon expertise technique...',
            'status'       => 'rejected',
        ]);

        // ── Favoris ────────────────────────────────────────────────────────────
        Favorite::create(['candidate_id' => $c1->id, 'job_offer_id' => $createdOffers[10]->id]);
        Favorite::create(['candidate_id' => $c1->id, 'job_offer_id' => $createdOffers[7]->id]);
        Favorite::create(['candidate_id' => $c2->id, 'job_offer_id' => $createdOffers[4]->id]);
        Favorite::create(['candidate_id' => $c3->id, 'job_offer_id' => $createdOffers[5]->id]);
    }
}
