# Zhen Soon Heng Trading website

Single-page website for Zhen Soon Heng Trading, a dry cleaning, laundry, and alterations shop at Blk 253 Jurong East Street 24, Singapore.

Live site: https://zsh-trading.vercel.app

Built with Next.js (App Router), React, and Tailwind CSS.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # production build
npm start       # serve the production build
```

## Editing content

All text for every language (services, opening hours, phone numbers, page titles) lives in `components/siteContent.ts`. Shared values such as the Google Maps link, WhatsApp link, and address are constants at the top of that file.

Images and video are in `public/`.

## Languages

Each language has its own URL so search engines can index it:

| Language | URL    |
| -------- | ------ |
| English  | `/`    |
| Chinese  | `/zh`  |
| Malay    | `/ms`  |

The pages are generated from `app/[lang]/`. `next.config.ts` rewrites `/` to the English page and redirects `/en` back to `/`. Visitors are never redirected automatically based on browser language; they choose with the language links in the header.

## Deployment

The site is deployed on Vercel from this GitHub repository (project root: `web-app`). With Vercel's Git integration, pushes to `main` deploy to production and other branches get preview deployments.
