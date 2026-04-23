# LIMEN Studio — contexte projet

Template créatif haut de gamme (style studio digital premium, inspiré Active Theory).

## État

- **Déployé sur Vercel** : `https://limen-studio-ckxa6ot2f-willematz-arts-projects.vercel.app`
- **Scope Vercel** : `willematz-arts-projects`
- **GitHub** : pas encore commité (à faire)
- **Production alias** : pas encore promu (TODO : `vercel alias set <deploy-url> limen-studio.vercel.app`)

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

1. Promouvoir vers URL propre : `vercel alias set <current-deploy> limen-studio.vercel.app`
2. Commit initial + push GitHub (`gh repo create limen-studio --public --source=.`)
3. Run `/ship-ready` pour audit complet avant de le marquer "prod"
4. Documenter les variantes de couleur/mode sombre
