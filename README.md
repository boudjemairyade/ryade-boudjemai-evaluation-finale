# Application de Gestion de Tâches - RYADE BOUDJEMAI

Application web de gestion de tâches avec authentification utilisateur, développée avec React (frontend) et Node.js/Express (backend).

## 📋 Description

Cette application permet aux utilisateurs de :
- Se connecter avec un email et un mot de passe
- Consulter leurs tâches personnelles
- Ajouter de nouvelles tâches

## 🛠️ Technologies utilisées

### Frontend
- React 19.2.0
- React Router DOM 7.12.0
- Axios 1.13.2
- Vite 7.2.4

### Backend
- Node.js
- Express 5.2.1
- MySQL2 3.16.1
- CORS 2.8.5

### Base de données
- MySQL/MariaDB
- Base de données : `testdb2`

## 📦 Installation

### Prérequis
- Node.js (v14 ou supérieur)
- MySQL/MariaDB
- npm ou yarn

### Étapes d'installation

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/VOTRE-USERNAME/ryade-boudjemai-evaluation-finale.git
   cd ryade-boudjemai-evaluation-finale
   ```

2. **Installer les dépendances du backend**
   ```bash
   cd projetef/server
   npm install
   ```

3. **Installer les dépendances du frontend**
   ```bash
   cd ../client
   npm install
   ```

4. **Configurer la base de données**
   - Importer le fichier `testdb2_complete.sql` dans MySQL Workbench ou phpMyAdmin
   - Créer un fichier `.env` dans `projetef/server/` avec :
     ```
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=votre_mot_de_passe
     DB_NAME=testdb2
     PORT=5000
     ```

## 🚀 Lancement de l'application

### Backend
```bash
cd projetef/server
node server.js
```
Le serveur sera accessible sur `http://localhost:5000`

### Frontend
```bash
cd projetef/client
npm run dev
```
L'application sera accessible sur `http://localhost:5173`

## 👤 Comptes de test

- Email: `test@example.com` / Mot de passe: `1234`
- Email: `alice@gmail.com` / Mot de passe: `alice123`
- Email: `bob@gmail.com` / Mot de passe: `bob456`
- Email: `charlie@hotmail.com` / Mot de passe: `charlie789`
- Email: `emma@yahoo.com` / Mot de passe: `emma2024`

## 📁 Structure du projet

```
projetfinal/
├── projetef/
│   ├── client/          # Application React (frontend)
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Tasks.jsx
│   │   │   ├── api.js
│   │   │   └── App.jsx
│   │   └── package.json
│   └── server/           # API Express (backend)
│       ├── routes/
│       │   ├── auth.js
│       │   └── tasks.js
│       ├── db.js
│       ├── server.js
│       └── package.json
├── testdb2.sql          # Script SQL original
├── testdb2_complete.sql # Script SQL complet (avec création de la base)
└── README.md
```

## 🔧 Fonctionnalités

- ✅ Authentification utilisateur
- ✅ Affichage des tâches par utilisateur
- ✅ Ajout de nouvelles tâches
- ✅ Interface utilisateur responsive

## 👨‍💻 Auteur

**RYADE BOUDJEMAI**

## 📝 Licence

Ce projet est réalisé dans le cadre d'une évaluation académique.
