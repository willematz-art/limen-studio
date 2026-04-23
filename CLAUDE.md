# LIMEN Studio — contexte projet

Template créatif haut de gamme (style studio digital premium, inspiré Active Theory).

## État

- **Déployé sur Vercel** : `https://limen-studio-ckxa6ot2f-willematz-arts-projects.vercel.app`
- **Scope Vercel** : `willematz-arts-projects`
- **Git local** : init le 2026-04-23, branche `main`, 1er commit `7dad2fc`
- **GitHub** : pas encore pushé vers remote (à faire via MCP github ou `gh repo create` si installé)
- **Production alias** : pas encore promu (TODO : `npx vercel alias set <deploy-url> limen-studio.vercel.app`)

## Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS v4 (via `@tailwindcss/postcss`)
- Framer Motion 12
- Lenis 1.1 (smooth scroll)
- TypeScript strict

## Commandes

```bash
npm run dev        # http://localhost:3000
npm run build      # build prod
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
```

## Config spéciale

- `.npmrc` → `legacy-peer-deps=true` (React 19 + peers pas encore tous alignés)
- `next.config.ts` → headers sécurité (X-Frame, nosniff, Referrer-Policy) + formats AVIF/WebP
- **Pas** de `experimental.reactCompiler` (causait des échecs de build sans `babel-plugin-react-compiler`)

## TODO reprise

1. Push vers GitHub : créer repo `willematz-art/limen-studio` via MCP github puis `git remote add origin ... && git push -u origin main`
2. Promouvoir vers URL propre : `npx vercel alias set <current-deploy> limen-studio.vercel.app`
3. Run `/ship-ready` pour audit complet avant de le marquer "prod"
4. Documenter les variantes de couleur/mode sombre
