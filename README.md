# Factory Eats - Site Web Officiel

## Aperçu du Projet
- **Nom** : Factory Eats
- **Concept** : Restaurant virtuel (cloud kitchen) spécialisé dans la livraison via Uber Eats & Deliveroo
- **Objectif** : Attirer des restaurants/food trucks partenaires pour étendre le réseau dans chaque ville française
- **Modèle** : Partage 50/50 des marges nettes, 0€ d'investissement initial pour les partenaires

## URLs
- **Preview** : [Factory Eats Live](https://3000-i7mee1i40f5qs9ly22vne-b9b802c4.sandbox.novita.ai)

## Pages du Site

| Page | URL | Description |
|------|-----|-------------|
| **Accueil** | `/` | Hero section, comment ça marche, avantages, simulation économique, témoignages, carte teaser |
| **À Propos** | `/about` | Histoire, timeline, équipe, valeurs, chiffres clés |
| **Partenaires** | `/partners` | Carte interactive Leaflet avec 12 partenaires, filtres par région/type |
| **Menu** | `/menu` | 10 produits (burgers, sides, menus, desserts, boissons), filtres par catégorie |
| **Contact** | `/contact` | Formulaire de candidature avec validation JS, FAQ, modals succès/erreur |
| **Mentions Légales** | `/legal` | Informations légales, RGPD, cookies, CGU |

## API Endpoints

| Route | Méthode | Description |
|-------|---------|-------------|
| `/api/contact` | POST | Soumet une candidature partenaire (validation côté serveur) |
| `/api/partners` | GET | Retourne la liste des 12 partenaires avec coordonnées GPS |

## Fonctionnalités Implémentées

### Design & UX
- Palette : Orange #FF6B35, Gris #2E3440, Vert #28A745, Fond #FAFAFA
- Typographie : Poppins (titres) + Open Sans (corps)
- Responsive mobile-first (hamburger menu < 768px)
- Mode sombre (toggle dans le header, persisté en localStorage)
- Animations fade-in au scroll (Intersection Observer)
- Compteurs animés (chiffres clés)

### Carte Interactive
- Leaflet.js (alternative gratuite à Google Maps)
- 12 marqueurs avec popup interactif (nom, ville, capacité, lien WhatsApp)
- Filtres par région et par type (Food Truck, Restaurant, Dark Kitchen)
- Click sur un partenaire dans la grille = fly to sur la carte

### Formulaire de Contact
- Validation JS (email, téléphone, champs requis)
- Soumission AJAX vers `/api/contact`
- Modals de succès et d'erreur
- Conformité RGPD (case à cocher)

### SEO & Performance
- Schema.org (Organization)
- Open Graph tags
- Meta descriptions
- Lazy loading des images
- Favicon SVG personnalisé

### PWA
- manifest.json configuré
- Theme color #FF6B35

### Navigation
- Header sticky avec blur
- Menu mobile avec hamburger
- Lien actif surligné
- CTA "Devenir partenaire" omniprésent

## Stack Technique
- **Backend** : Hono (TypeScript)
- **Frontend** : Tailwind CSS (CDN), Vanilla JS, Leaflet.js
- **Build** : Vite
- **Runtime** : Cloudflare Pages / Workers
- **Carte** : Leaflet + CartoDB tiles (gratuit, pas de clé API nécessaire)

## Structure du Projet
```
webapp/
├── src/
│   ├── index.tsx          # Routes principales + API
│   ├── renderer.tsx       # Layout HTML commun (head, fonts, scripts)
│   ├── style.css          # Styles compilés par Vite
│   ├── components/
│   │   ├── header.tsx     # Navigation + logo + dark mode
│   │   └── footer.tsx     # Footer + CTA + réseaux sociaux
│   └── pages/
│       ├── home.tsx       # Page d'accueil complète
│       ├── about.tsx      # À propos + histoire + équipe
│       ├── partners.tsx   # Carte + grille partenaires
│       ├── menu.tsx       # Galerie produits avec filtres
│       ├── contact.tsx    # Formulaire + FAQ + modals
│       └── legal.tsx      # Mentions légales RGPD
├── public/
│   └── static/
│       ├── app.js         # JavaScript principal
│       ├── style.css      # CSS statique (backup)
│       ├── favicon.svg    # Favicon Factory Eats
│       └── manifest.json  # PWA manifest
├── ecosystem.config.cjs   # PM2 configuration
├── wrangler.jsonc         # Cloudflare configuration
├── vite.config.ts         # Vite build config
├── package.json           # Dépendances
└── tsconfig.json          # TypeScript config
```

## Déploiement
- **Plateforme** : Cloudflare Pages
- **Status** : En développement local
- **Build** : `npm run build` → `dist/`
- **Dernière mise à jour** : Février 2026

## Données Économiques (basées sur les documents)
- **Prix moyen burger** : 12€
- **Commission Uber Eats** : 30%
- **Coût matière** : 3,80€
- **Marge nette/burger** : 4,60€
- **Part partenaire** : 2,30€/burger (50%)
- **Scénario réaliste** : 30 burgers/jour = 1 518€/mois
