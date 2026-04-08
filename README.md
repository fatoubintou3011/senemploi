
    Option 1 : Déploiement avec Docker 

  1.Lancer les conteneurs :
    docker-compose up -d --build
 Accès
Frontend : http://localhost:5173
Backend : http://localhost:8000

 Option 2 : Installation Manuelle

    1. Backend (Laravel)
cd SenEmploi-backend
composer install
cp .env.example .env
php artisan key:generate
.env
php artisan migrate --seed
php artisan serve

    
   
   2.Frontend(React)
npm install
npm run dev

 Comptes de Démonstration
Pour tester l'application immédiatement, utilisez les identifiants suivants :
 Rôle         Email                     Mot de passe 
Candidat    amadou@gmail.com             candidat123
Recruteur   recruteur@sonatel.sn         recruteur123
Admin       admin@senemploiproject.sn    admin123




