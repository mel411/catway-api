# Catway API

Petit projet Node.js réalisé dans le cadre de la formation Développeur Web et Web Mobile.

L’objectif est de créer une application permettant de gérer un port de plaisance avec :
- les utilisateurs
- les catways
- les réservations

L’application utilise Express, MongoDB et des vues EJS.

---

## Installation

Cloner le projet puis installer les dépendances :

npm install

Créer ensuite un fichier `.env` avec les variables suivantes :

PORT=3000  
MONGO_URI=mongodb://localhost:27017/catway  
JWT_SECRET=secret  
SESSION_SECRET=secret  

---

## Lancer l’application

Pour démarrer le serveur :

npm start

ou en mode développement :

npm run dev

Ensuite ouvrir dans le navigateur :

http://localhost:3000

---

## Tests

Les tests sont réalisés avec Mocha et Chai.

Pour lancer les tests :

npm test

Les résultats s’affichent directement dans le terminal.

---

## Fonctionnalités principales

Authentification :
- connexion
- déconnexion
- accès protégé au dashboard

Gestion des catways :
- liste
- détail
- création
- modification de l’état
- suppression

Gestion des réservations :
- liste
- détail
- création
- suppression

Gestion des utilisateurs :
- création
- modification
- suppression

---

## Structure du projet

controllers  
middlewares  
models  
routes  
services  
views  
tests  
config  