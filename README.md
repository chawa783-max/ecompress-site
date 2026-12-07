# ECOMPRESS SARLU — Site vitrine (Next.js 14 + TypeScript + Tailwind)

## Démarrage
```bash
npm install
npm run dev   # http://localhost:3000
```

## Personnalisation
- `lib/data.ts` → `CONTACT.waNumber`, `CONTACT.email`, fourchettes `BASE_RANGES`.
- `components/Sections.tsx` → expertises, services, réalisations, FAQ.
- `app/api/lead/route.ts` → TODO : brancher Resend / Nodemailer / CRM pour recevoir les leads par email.

## Déploiement (Vercel)
```bash
npm run build
```
Puis import Git → Vercel, ou `npx vercel --prod`.

## SEO / Perf
- Metadata + Open Graph + JSON-LD dans `app/layout.tsx`.
- 1 seul appel Google Fonts, images en pur CSS (aucun asset lourd), composants légers.
