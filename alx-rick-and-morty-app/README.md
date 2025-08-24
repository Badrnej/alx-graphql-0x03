# ReactGuard: Mastering Error Handling

## Vue d'ensemble

Ce projet implémente un composant Error Boundary dans une application Next.js pour gérer gracieusement les erreurs JavaScript qui surviennent pendant le rendu. La solution inclut la création d'un composant ErrorBoundary en classe, son intégration avec l'application, les tests avec un composant générant des erreurs, et l'ajout d'une surveillance d'erreurs avec Sentry.

## Objectifs d'apprentissage

- Comprendre le fonctionnement des Error Boundaries de React
- Implémenter un composant de classe en TypeScript
- Gérer les erreurs d'exécution gracieusement dans une application Next.js
- Intégrer des services de surveillance d'erreurs tiers
- Tester efficacement les composants de gestion d'erreurs

## Structure du projet

```
alx-rick-and-morty-app/
├── components/
│   ├── ErrorBoundary.tsx       # Composant Error Boundary principal
│   └── ErrorProneComponent.tsx # Composant de test qui génère des erreurs
├── pages/
│   ├── _app.tsx               # Configuration de l'application avec ErrorBoundary
│   └── index.tsx              # Page d'accueil avec test d'erreur
├── sentry.client.config.js    # Configuration Sentry côté client
├── sentry.server.config.js    # Configuration Sentry côté serveur
├── sentry.edge.config.js      # Configuration Sentry pour edge runtime
├── next.config.js             # Configuration Next.js avec Sentry
├── package.json               # Dépendances et scripts
└── README.md                  # Documentation du projet
```

## Fonctionnalités implémentées

### 1. ErrorBoundary Component
- Composant de classe React avec TypeScript
- Gestion des erreurs avec `getDerivedStateFromError` et `componentDidCatch`
- Interface utilisateur de fallback avec bouton "Try again"
- Intégration Sentry pour la surveillance des erreurs

### 2. Intégration dans l'application
- Wrapping de l'application principale dans `_app.tsx`
- Configuration Next.js pour Sentry

### 3. Tests d'erreurs
- Composant de test `ErrorProneComponent` qui génère intentionnellement des erreurs
- Démonstration du fonctionnement de l'ErrorBoundary

### 4. Surveillance des erreurs
- Intégration complète de Sentry
- Configuration pour client, serveur et edge runtime
- Capture et logging automatique des erreurs

## Installation et utilisation

1. Installer les dépendances :
```bash
npm install
```

2. Lancer le serveur de développement :
```bash
npm run dev
```

3. Ouvrir [http://localhost:3000](http://localhost:3000) (ou le port indiqué) dans votre navigateur

4. L'ErrorBoundary se déclenchera automatiquement et affichera le message d'erreur avec le bouton "Try again?"

## Configuration Sentry

Pour utiliser Sentry en production :

1. Créer un compte sur [sentry.io](https://sentry.io)
2. Créer un nouveau projet
3. Remplacer `"https://example@sentry.io/project-id"` par votre DSN Sentry dans les fichiers de configuration
4. Ajouter la variable d'environnement `SENTRY_DSN` avec votre vraie DSN

## Technologies utilisées

- **React** : Bibliothèque JavaScript pour construire des interfaces utilisateur
- **TypeScript** : Superset typé de JavaScript
- **Next.js** : Framework React pour les applications server-rendered
- **Sentry** : Service de surveillance et tracking d'erreurs
- **Node.js/npm** : Runtime JavaScript et gestionnaire de packages

## Cas d'usage réel

Les Error Boundaries sont essentiels dans les applications de production pour :

1. Prévenir les crashes complets de l'application dus à des échecs de composants isolés
2. Fournir des messages d'erreur significatifs aux utilisateurs au lieu d'écrans blancs
3. Tracker et surveiller les erreurs dans les environnements de production
4. Permettre aux utilisateurs de récupérer d'erreurs non critiques
5. Maintenir la stabilité de l'application et améliorer l'expérience utilisateur

Cette implémentation suit les meilleures pratiques React pour la gestion d'erreurs tout en démontrant des techniques modernes de développement web avec TypeScript et Next.js.
