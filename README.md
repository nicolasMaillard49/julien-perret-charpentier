# Julien Perret Charpentier — Site Vitrine

> Site vitrine ultra-moderne pour Julien Perret, charpentier artisan à Bordeaux.  
> Stack : **Nuxt 3 · Vue 3 · TypeScript · TailwindCSS · Vercel**

---

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm run dev
# → http://localhost:3000

# 3. Build pour la production
npm run build

# 4. Générer le site statique (recommandé pour Vercel)
npm run generate
```

---

## 📁 Structure du projet

```
julien-perret-charpentier/
├── assets/
│   └── css/
│       └── main.css          # Styles globaux, tokens, animations
├── components/
│   ├── AppHeader.vue         # Navigation sticky avec backdrop blur
│   ├── AppFooter.vue         # Footer complet
│   ├── HeroSection.vue       # Hero plein écran avec parallax
│   ├── ServiceCard.vue       # Carte service avec hover 3D
│   ├── GalerieGrid.vue       # Grille masonry avec lightbox
│   └── ContactForm.vue       # Formulaire avec validation client
├── composables/
│   ├── useScrollReveal.ts    # Animations au scroll (IntersectionObserver)
│   └── useCounter.ts         # Compteurs animés
├── layouts/
│   └── default.vue           # Layout principal (header + footer)
├── pages/
│   ├── index.vue             # Accueil (/)
│   ├── services.vue          # Services (/services)
│   ├── realisations.vue      # Galerie (/realisations)
│   ├── a-propos.vue          # À propos (/a-propos)
│   └── contact.vue           # Contact (/contact)
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── nuxt.config.ts
├── tailwind.config.ts
└── vercel.json
```

---

## 🎨 Design System

### Couleurs
| Token          | Valeur      | Usage                    |
|----------------|-------------|--------------------------|
| `wood-400`     | `#D2691E`   | Couleur principale bois  |
| `wood-600`     | `#8B4513`   | Brun profond, accents    |
| `dark`         | `#0A0A0A`   | Fond principal           |
| `cream`        | `#F5F5F0`   | Texte principal          |

### Typographie
- **Titres** : Playfair Display (serif) — Google Fonts
- **Corps** : Inter (sans-serif) — Google Fonts

### Composants réutilisables
- `.btn-primary` — Bouton bois chaleureux
- `.btn-outline` — Bouton contour crème
- `.btn-wood-outline` — Bouton contour bois
- `.section-padding` — Espacement vertical sections
- `.container-site` — Container max-width centré
- `.divider-wood` — Séparateur bois
- `.reveal` / `.reveal-left` / `.reveal-right` — Classes d'animation au scroll

---

## 🚢 Déploiement Vercel

### Option 1 — Site statique (recommandé)
```bash
npm run generate
# Upload .output/public sur Vercel
```

### Option 2 — Via CLI Vercel
```bash
npm i -g vercel
vercel --prod
```

### Option 3 — GitHub Integration
1. Pusher le repo sur GitHub
2. Connecter sur vercel.com
3. Build command : `npm run generate`
4. Output directory : `.output/public`

---

## 🔍 SEO

- ✅ `useSeoMeta()` sur chaque page (title, description, OG)
- ✅ JSON-LD `LocalBusiness` avec adresse réelle
- ✅ `robots.txt` + `sitemap.xml`
- ✅ Balises sémantiques HTML5 (`<main>`, `<section>`, `<article>`, `<address>`)
- ✅ Hiérarchie H1 → H2 → H3 respectée
- ✅ Alt text sur tous les éléments visuels
- ⚠️ En production : mettre à jour les URLs dans `sitemap.xml` et JSON-LD

**Mots-clés ciblés :**
- `charpentier Bordeaux`
- `charpente bois Bordeaux`
- `menuiserie sur mesure Bordeaux`
- `Julien Perret Charpentier`

---

## 📸 Images à intégrer

Les placeholders gradient sont marqués dans le code. Remplacer par de vraies photos :

1. **Hero** (`HeroSection.vue`) — Photo de chantier/charpente en fond
2. **Galerie** (`pages/realisations.vue`) — Photos des réalisations réelles
3. **Portrait** (`pages/a-propos.vue`) — Photo de Julien Perret
4. **Services** (`pages/services.vue`) — Photos par service

### Format recommandé
- Hero : `1920×1080px` min, WebP
- Galerie : `800×600px`, WebP
- OG Image : `1200×630px`

### Intégration NuxtImage
```vue
<NuxtImg
  src="/images/hero.jpg"
  alt="Charpente traditionnelle Bordeaux — Julien Perret"
  width="1920"
  height="1080"
  loading="eager"
  format="webp"
/>
```

---

## 📝 Personnalisation

### Informations business
Rechercher et remplacer dans tout le projet :
- `05 56 00 00 00` → vrai numéro de téléphone
- `contact@julienperret-charpentier.fr` → vraie adresse email
- `julienperret-charpentier.fr` → vrai domaine

### Formulaire de contact
Le formulaire est côté client uniquement. Pour envoyer les messages, choisir :
- **Formspree** : `https://formspree.io` — gratuit pour 50 soumissions/mois
- **Netlify Forms** : Ajouter `netlify` à `<form>` et déployer sur Netlify
- **EmailJS** : Envoi direct depuis le navigateur

---

## ♿ Accessibilité

- Navigation clavier complète
- ARIA labels sur tous les boutons iconiques
- Contraste WCAG AA respecté
- Zones tactiles ≥ 44px
- Focus visible sur tous les éléments interactifs
- Roles sémantiques (`role="banner"`, `role="contentinfo"`, `role="dialog"`)

---

## 📦 Dépendances

| Package                  | Usage                  |
|--------------------------|------------------------|
| `nuxt`                   | Framework Vue SSG/SSR  |
| `@nuxtjs/tailwindcss`    | Intégration TailwindCSS|
| `@nuxt/image`            | Optimisation images    |
| `@tailwindcss/forms`     | Reset styles formulaires|

---

## 📋 Checklist avant mise en ligne

- [ ] Remplacer le numéro de téléphone fictif
- [ ] Remplacer l'email fictif
- [ ] Mettre à jour le SIRET
- [ ] Intégrer les vraies photos (hero, galerie, portrait)
- [ ] Connecter le formulaire de contact (Formspree/Netlify)
- [ ] Mettre à jour `sitemap.xml` avec le vrai domaine
- [ ] Mettre à jour les JSON-LD avec les vraies coordonnées GPS
- [ ] Configurer Google Search Console
- [ ] Créer/optimiser le profil Google Business
- [ ] Tester sur mobile (iPhone SE, Android mid-range)
- [ ] Vérifier le score Lighthouse (cible : 90+ sur tout)

---

*Développé avec ❤️ pour Julien Perret Charpentier, Bordeaux.*
