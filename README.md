# AI Video Forge - Landing Page

Page d'accueil de présentation pour AI Video Forge, une plateforme de création de vidéos alimentée par l'intelligence artificielle.

## 🎬 À propos

Cette landing page présente les fonctionnalités, tarifs et avantages de la plateforme AI Video Forge. Elle est conçue pour convertir les visiteurs en utilisateurs de la plateforme.

## 📄 Sections

- **Hero** - Titre accrocheur et call-to-action principal
- **Features** - Présentation des principales fonctionnalités
- **Demo Video** - Vidéo de démonstration du produit
- **Pricing** - Plans d'abonnement disponibles
- **Testimonials** - Avis et témoignages des utilisateurs
- **FAQ** - Questions fréquemment posées
- **Footer** - Informations de contact et liens

## 🚀 Démarrage rapide

### Prérequis

- Node.js 18+ ou Bun

### Installation

```bash
# Cloner le repositoire
git clone https://github.com/username/ai-video-forge.git
cd ai-video-forge

# Installer les dépendances
bun install
# ou
npm install
```

### Développement

```bash
# Démarrer le serveur de développement
bun run dev
# ou
npm run dev
```

Ouvrez [http://localhost:5173](http://localhost:5173) dans votre navigateur.

### Build de production

```bash
bun run build
# ou
npm run build
```

## 🛠️ Stack technique

- **Frontend Framework** - React 18
- **Build Tool** - Vite
- **Styling** - Tailwind CSS
- **UI Components** - shadcn/ui
- **Language** - TypeScript
- **Package Manager** - Bun

## 📁 Structure du projet

```
src/
├── components/
│   ├── landing/        # Composants de la landing page
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── Pricing.tsx
│   │   ├── FAQ.tsx
│   │   ├── Testimonials.tsx
│   │   ├── DemoVideo.tsx
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── ...
│   └── ui/             # Composants UI réutilisables
├── pages/              # Pages principales
├── lib/                # Utilitaires et helpers
└── assets/             # Images et ressources
```

## 📝 Scripts disponibles

- `bun run dev` - Démarrer le serveur de développement
- `bun run build` - Buildez pour la production
- `bun run preview` - Prévisualisez le build de production
- `bun run lint` - Vérifiez le linting du code

## 🎨 Customisation

### Modifier le contenu

Éditez les fichiers dans `src/components/landing/` pour modifier le contenu de chaque section.

### Thème et couleurs

Modifiez `tailwind.config.ts` pour personnaliser les couleurs et le design de la page.

## 🌐 Déploiement

La landing page peut être déployée sur Vercel, Netlify ou tout autre service d'hébergement statique.

### Déploiement sur Vercel

```bash
npm i -g vercel
vercel
```

## 📧 Contact

Pour toute question, contactez: support@aivideoforge.com