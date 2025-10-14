# Web OS - Système d'Exploitation dans le Navigateur

Un système d'exploitation complet fonctionnant entièrement dans le navigateur web, développé avec React 19 et TypeScript.

## 🎯 Vue d'ensemble

Web OS est un POC (Proof of Concept) d'un système d'exploitation moderne avec toutes les caractéristiques d'un OS traditionnel :
- Gestion complète de fenêtres (déplacement, redimensionnement, min/max/close)
- Bureau avec applications
- Barre des tâches interactive
- Menu démarrer
- Système de fichiers virtuel (à venir)
- Applications intégrées

## 🚀 Technologies

### Core
- **React 19.2.0** - Framework UI (dernière version)
- **TypeScript 5.9+** - Typage statique
- **Vite 7+** - Build tool ultra-rapide

### State Management
- **Zustand 5+** - Gestion d'état légère et performante (3KB)

### UI & Styling
- **Tailwind CSS 3+** - Styling utilitaire
- **Framer Motion 12+** - Animations fluides (60fps)

### Interactions
- **dnd-kit 6+** - Drag & drop moderne et accessible

## 📁 Structure du Projet

```
web-os/
├── src/
│   ├── applications/          # Applications de l'OS
│   │   ├── TestApp/          # Application de test
│   │   ├── Calculator/       # Calculatrice
│   │   └── registry.ts       # Registre des applications
│   │
│   ├── components/            # Composants React
│   │   ├── Desktop/          # Bureau principal
│   │   ├── Window/           # Système de fenêtres
│   │   └── Taskbar/          # Barre des tâches
│   │
│   ├── store/                 # Zustand Store
│   │   ├── slices/           # Slices modulaires
│   │   │   ├── windowsSlice.ts   # Gestion fenêtres
│   │   │   ├── appsSlice.ts      # Registre apps
│   │   │   ├── configSlice.ts    # Configuration
│   │   │   └── filesSlice.ts     # Système de fichiers
│   │   └── useOSStore.ts     # Store principal
│   │
│   ├── types/                 # Types TypeScript
│   │   ├── window.types.ts
│   │   ├── application.types.ts
│   │   └── filesystem.types.ts
│   │
│   └── hooks/                 # Custom hooks (à venir)
│
├── docs/                      # Documentation
│   └── adr/                  # Architecture Decision Records
│       ├── ADR-001-choix-framework-frontend.md
│       └── ADR-002-architecture-globale-systeme.md
│
├── DEVPLAN.md                # Plan de développement
└── PROJECT_VIBE_CONF.md      # Configuration du projet
```

## 🎮 Démarrage Rapide

### Prérequis
- Node.js 20+
- pnpm (installé automatiquement si nécessaire)

### Installation

```bash
# Installer les dépendances
pnpm install

# Lancer le serveur de développement
pnpm dev
```

Le navigateur s'ouvrira automatiquement sur `http://localhost:5173`

### Build Production

```bash
# Créer le build optimisé
pnpm build

# Prévisualiser le build
pnpm preview
```

## 🎨 Fonctionnalités Actuelles

### ✅ Phase 1 Complétée

- [x] Architecture complète avec Zustand
- [x] Système de fenêtres fonctionnel
- [x] Drag & drop des fenêtres
- [x] Minimisation / Maximisation / Restauration
- [x] Focus management (z-index)
- [x] Barre des tâches avec horloge
- [x] Menu démarrer
- [x] 2 Applications de test (TestApp, Calculator)

## 🎯 Fonctionnalités à Venir

### Phase 2 : Window Manager Avancé
- [ ] Redimensionnement des fenêtres
- [ ] Snapping automatique (Windows style)
- [ ] Animations avancées
- [ ] Multi-écrans virtuels

### Phase 3 : Bureau et Interface
- [ ] Icônes sur le bureau
- [ ] Drag & drop des icônes
- [ ] Sélection multiple
- [ ] Menu contextuel (right-click)
- [ ] Fond d'écran personnalisable

### Phase 4 : Système de Fichiers
- [ ] Explorateur de fichiers
- [ ] CRUD complet
- [ ] Navigation par dossiers
- [ ] Recherche de fichiers

### Phase 5 : Applications
- [ ] Éditeur de texte
- [ ] Visionneuse d'images
- [ ] Terminal basique
- [ ] Paramètres système

### Phase 6 : Système
- [ ] Thème clair/sombre
- [ ] Raccourcis clavier
- [ ] Persistance (localStorage)
- [ ] Multi-langue

## 🏗️ Architecture

### Store Zustand

Le state management est organisé en **slices modulaires** :

```typescript
OSStore = {
  // Windows Management
  windows: Window[],
  openWindow: (params) => windowId,
  closeWindow: (windowId) => void,
  ...
  
  // Applications Registry
  applications: Application[],
  registerApplication: (app) => void,
  ...
  
  // Configuration
  theme: 'light' | 'dark',
  setTheme: (theme) => void,
  ...
  
  // File System (Phase 4)
  fileSystem: FileSystem,
  createFile: (parentId, name) => fileId,
  ...
}
```

### Composants Principaux

1. **Desktop** - Conteneur principal
2. **Window** - Fenêtre draggable avec header
3. **Taskbar** - Barre des tâches avec StartMenu
4. **Applications** - Components isolés

### Flux de Données

```
User Action → Store Action → State Update → React Re-render
```

## 🧩 Créer une Nouvelle Application

```typescript
// 1. Créer le composant
export const MyApp = ({ windowId }: ApplicationProps) => {
  return (
    <div className="h-full p-4">
      <h1>My Application</h1>
    </div>
  );
};

// 2. L'enregistrer dans registry.ts
export const applicationRegistry: Application[] = [
  // ...
  {
    id: 'my-app',
    name: 'My App',
    icon: '/icons/myapp.svg',
    component: MyApp,
    defaultWindowConfig: {
      width: 600,
      height: 400,
      isResizable: true,
    },
    allowMultipleInstances: true,
  },
];
```

## 📚 Documentation

- [ADR-001 : Choix du Framework](./docs/adr/ADR-001-choix-framework-frontend.md)
- [ADR-002 : Architecture Globale](./docs/adr/ADR-002-architecture-globale-systeme.md)
- [DEVPLAN](./DEVPLAN.md) - Plan de développement complet

## 🤝 Contribution

Ce projet est un POC. Les contributions sont les bienvenues pour :
- Améliorer les performances
- Ajouter de nouvelles applications
- Améliorer l'UX/UI
- Corriger les bugs

## 📝 Licence

MIT

## 🎉 Crédits

Développé avec ❤️ en utilisant les meilleures technologies modernes.

---

**Status** : 🟢 Phase 1 Complétée
**Version** : 0.1.0 (POC)
**Date** : Octobre 2025
