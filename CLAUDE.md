# LIMEN Studio — contexte projet

Template créatif haut de gamme (style studio digital premium, inspiré Active Theory).

## État (2026-04-25)

- **Déployé sur Vercel** : `https://limen-studio-ckxa6ot2f-willematz-arts-projects.vercel.app`
- **Scope Vercel** : team `willematz-arts-projects` (accès via auth OAuth Vercel)
- **GitHub** : `https://github.com/willematz-art/limen-studio` (PUBLIC, branch `main`)
- **3 commits** : `7dad2fc` initial → `59a0404` docs → `439367f` ESLint flat config + React Hooks fix
- **Production alias** : pas encore promu (TODO : `vercel alias set <deploy-url> limen-studio.vercel.app`)
- **Quality** : ✅ TypeCheck 0 erreur ✅ ESLint 0 erreur 0 warning

## Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS v4 (via `@tailwindcss/postcss`)
- Framer Motion 12
- Lenis 1.1 (smooth scroll)
- TypeScript strict
- ESLint 9 flat config (typescript-eslint + @next/eslint-plugin-next + react + react-hooks)

## Commandes

```bash
npm run dev        # http://localhost:3000
npm run build      # build prod
npm run typecheck  # tsc --noEmit
npm run lint       # eslint . --max-warnings 50
npm run lint:fix   # eslint . --fix
```

## Config spéciale

- `.npmrc` → `legacy-peer-deps=true` (React 19 + peers pas encore tous alignés)
- `next.config.ts` → headers sécurité (X-Frame, nosniff, Referrer-Policy) + formats AVIF/WebP
- `eslint.config.mjs` → flat config moderne (Next 16 a déprécié `next lint`)
- **Pas** de `experimental.reactCompiler` (causait des échecs de build sans `babel-plugin-react-compiler`)

## Patterns à retenir

- **`useSyncExternalStore` pour `prefers-reduced-motion`** dans `HeroScene.tsx` — SSR-safe, zéro cascading render. À réutiliser pour tout media query / source externe.

## TODO reprise

1. Promouvoir vers URL propre : `vercel alias set <current-deploy> limen-studio.vercel.app`
2. Run `/ship-ready` pour audit complet (design + SEO + a11y + perf)
3. Documenter les variantes de couleur/mode sombre dans `src/styles/globals.css`
4. Ajouter Storybook ou page `/components` pour démo interne
