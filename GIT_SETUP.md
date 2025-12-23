# 🔧 Configuration Git pour Vercel

## ⚠️ IMPORTANT - Avant de push sur GitHub

Le dossier `packages/landingpage-reveal-kit/dist/` **DOIT être commité** dans Git pour que Vercel puisse builder.

### Vérifications

```bash
# 1. Vérifier que packages/ n'est pas dans .gitignore (ou avec !packages/)
cat .gitignore | grep packages

# 2. Vérifier que les fichiers sont trackés
git status packages/

# 3. Si pas trackés, les ajouter
git add packages/
git commit -m "Add local landingpage-reveal-kit package"
```

### Structure requise dans Git

```
landingpage-reveal-vanilla/
├── packages/
│   └── landingpage-reveal-kit/
│       ├── dist/          ← DOIT être dans Git
│       │   ├── index.js
│       │   ├── animations/
│       │   ├── core/
│       │   └── ...
│       └── package.json
├── vite.config.js         ← Avec alias configuré
├── script.js              ← Import @launchwithmario/landingpage-reveal-kit
└── package.json           ← Seulement gsap en dépendance
```

### Si le build Vercel échoue encore

1. Vérifiez que `packages/landingpage-reveal-kit/dist/` est bien dans le repo GitHub
2. Vérifiez que `vite.config.js` a l'alias configuré
3. Vérifiez que `script.js` importe depuis `@launchwithmario/landingpage-reveal-kit`

