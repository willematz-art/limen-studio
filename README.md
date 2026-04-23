# LIMEN Studio — Showcase template

**Démo de référence** générée par Claude Code (2026-04-22) pour illustrer le niveau de
production attendu sur un site de studio créatif / agence digitale premium.

Inspiré directement des références Ewiii : Lusion, Fantasy, Basic Agency, Resn,
Locomotive, Immersive Garden, Wonderland, DogStudio.

---

## 🎨 Stack & aesthetic

| Item | Valeur |
|---|---|
| **Framework** | Next.js 15 (App Router, React 19, Server Components) |
| **Language** | TypeScript strict |
| **Styling** | Tailwind CSS v4 (beta) via PostCSS |
| **Motion** | Framer Motion 11 |
| **Smooth scroll** | Lenis |
| **Fonts** | Inter (body) + GT Sectra / Editorial New (display) |
| **Icons** | Unicode geometric shapes (◐ ◎ ◇ ◌ ◈ ❄︎) |
| **Color system** | Dark mode signature · ink #0a0a0a + paper #f5f3ee + accent #ff5e2b |

Aesthetic genre : **éditorial minimaliste dark + accent chromatique orange dusk**.
Se positionne entre Fantasy (sobre raffiné) et Basic Agency (moderne expressif), sans
tomber dans le maximalisme WebGL de Lusion/Resn (hors scope sans budget 3D).

---

## 📦 Installation

```bash
cd C:/Users/33623/Dev/web-workspace/templates-created/limen-studio
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

**Pré-requis :** Node.js 20+ déjà installé.

## 🏗️ Structure

```
limen-studio/
├── src/
│   ├── app/
│   │   ├── layout.tsx            Root layout (fonts, providers, JSON-LD)
│   │   ├── page.tsx              Home (hero + 6 sections)
│   │   ├── work/
│   │   │   ├── page.tsx          Work index (grille + filtres)
│   │   │   └── [slug]/page.tsx   Case study detail (scrollytelling)
│   │   ├── about/page.tsx        Studio manifesto + team + careers
│   │   ├── contact/page.tsx      Qualified contact form (budget + services)
│   │   └── not-found.tsx         404 custom
│   ├── components/
│   │   ├── Nav.tsx               Sticky nav, mobile drawer, "Start a project" CTA
│   │   ├── Footer.tsx            Contact-heavy footer, 3 groupes nav
│   │   ├── HeroScene.tsx         Animated gradient + orbiting shapes (no WebGL)
│   │   ├── ProjectCard.tsx       Grid card with gradient hero + hover
│   │   ├── SectionHeading.tsx    Reusable eyebrow + title + description
│   │   └── SmoothScroll.tsx      Lenis wrapper respecting prefers-reduced-motion
│   ├── lib/
│   │   ├── projects.ts           6 case studies data (rich, prod-ready schema)
│   │   └── cn.ts                 classnames utility
│   └── styles/
│       └── globals.css           Design tokens + base styles + utilities
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── .gitignore
```

## 🎯 Pages livrées

| Route | Contenu |
|---|---|
| `/` | Hero cinematic + featured work + clients strip + services + process + CTA final |
| `/work` | Index des 6 projets + filtres catégories |
| `/work/[slug]` | Case study template complet (hero + meta + brief + approach + deliverables + results + next) |
| `/about` | Studio positioning + values + team (8 pers) + careers |
| `/contact` | Form qualifié (budget + services multi-select + message) + 2 bureaux |
| `/404` | Not-found custom dans la ligne éditoriale |

Toutes les pages ont meta dédiée (OG, Twitter Card, description).

## 🎨 Design tokens (dans `src/styles/globals.css`)

Palette signature :
```
ink:    #0a0a0a    Black profond (base)
paper:  #f5f3ee    Blanc cassé crème (texte principal)
accent: #ff5e2b    Orange dusk (signature unique)
surface: #141414 + #1c1c1c  (élévations)
```

Typographie :
- Display — GT Sectra / Editorial New / Playfair (serif editorial)
- Body — Inter (sans-serif neutre)
- Mono — JetBrains Mono (micro-labels éyebrow)

Échelle modulaire ratio 1.333 (Perfect Fourth) — 12px à 120px display.

## 🎬 Motion language

- **Scroll entries** : fade + translate 40px up, 0.9s ease-out-quart
- **Staggered** : délai 80ms entre items grille
- **Hero scene** : gradients conic rotate 60s loop + orbiting shapes 18-30s
- **Hover links** : underline magnetic (scaleX origine right → left)
- **CTA buttons** : rotation 45° du chevron circulaire au hover
- **Nav scroll** : fond s'opacifie + blur après 40px scroll

Tous les motions respectent `prefers-reduced-motion: reduce` (accessibilité WCAG AA).

## ♿ Accessibility

- Semantic HTML (header, nav, main, section, footer, article)
- WCAG AA contrast ratios respectés
- Focus visible sur tous les éléments interactifs
- `prefers-reduced-motion` respecté (Lenis désactivé + animations statiques)
- `lang="en"` sur `<html>` (à changer si FR)
- Aria-labels sur icons buttons et liens symboliques

## 🔍 SEO

- Meta tags complets (title template, description, keywords, OG, Twitter)
- JSON-LD Organization dans `<head>` (adresses Paris + Amsterdam)
- Sitemap auto via Next.js 15 App Router (à générer avec `app/sitemap.ts`)
- robots.txt simple (à ajouter)
- URLs propres et sémantiques (`/work/aurora-rebrand`)

## 📸 À remplacer avant production

Chaque valeur avec `[brackets]` ou nom fictif est à substituer :

- `hello@limen.studio` → email réel
- `+33 1 00 00 00 00` → téléphone réel
- `[Street]`, `[Straat]`, `[PostalCode]` → adresses physiques
- Projets dans `src/lib/projects.ts` → vrais projets + vrais clients
- `/favicon.ico` + `/logo.svg` à ajouter dans `/public/`
- Team names (Louise Varga, Noah Chen, etc.) → équipe réelle
- Clients strip → vrais clients du studio

## 🚀 Deployment

Le projet est prêt pour **Vercel** (recommandé) ou tout hébergement Next.js compatible :

```bash
# Option 1 — Vercel CLI
npm install -g vercel
vercel

# Option 2 — Git-based auto deploy
# Push sur GitHub, connecter le repo depuis vercel.com
```

Voir `web-workspace/PHASE_5_DEPLOYMENT_SETUP.md` pour le guide complet (Vercel, Netlify,
Cloudflare, GitHub Actions).

## 🎓 Points à étudier / apprentissages

Cette démo illustre ce qu'on peut atteindre en **~4 heures** avec Claude Code + subagent
`template-author` :

1. **Design system cohérent** (tokens en un seul fichier, réutilisés partout)
2. **Motion orchestrée** (pas gratuite, chaque animation sert un propos)
3. **Case study scrollytelling** (template réutilisable, data-driven)
4. **Contact qualifié** (form qui pré-qualifie le lead avant de t'envoyer un email)
5. **Typography work** (serif display + sans body + mono labels = hiérarchie claire)
6. **Accessibility par défaut** (reduced-motion, focus, semantic HTML)
7. **Performance** (zéro image lourde, gradients + emojis pour visuels démo)

## 🔄 Utiliser comme starter

```bash
# Copier le template pour un nouveau projet
cp -r templates-created/limen-studio projects/mon-client-studio
cd projects/mon-client-studio

# Puis customiser :
# 1. Rename dans package.json
# 2. Remplacer src/lib/projects.ts par vraies données
# 3. Ajuster couleurs dans src/styles/globals.css
# 4. Swapper typos dans layout (Google Fonts ou self-hosted)
# 5. Remplacer placeholders par vraies infos client
```

Ou plus simple : utiliser le subagent `template-author` avec un brief customisé :

```
/new-creative-studio mon-studio-x experience
```

---

**Ce template est ta référence de qualité minimum.** Si un autre projet ne tient pas ce
niveau d'exécution, on le refactorise.
