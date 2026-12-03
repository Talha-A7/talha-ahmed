# Talha Ahmed — Personnel File

Dossier-style portfolio built with Next.js 15 (App Router, TypeScript). No UI libraries.

## Run

```bash
npm install
npm run dev        # http://localhost:3000  (use `npm run dev -- -p 3001` if 3000 is taken)
npm run build && npm start
```

## Edit content

Everything you read on the page lives in `src/data/dossier.ts`:
profile, stats, jobs, case files, skills, education, and the "hello" words in the intro.

Assets (photo, app screenshots, resume PDF) are in `public/assets/`.

## Structure

- `src/app/layout.tsx` — fonts (next/font) and metadata
- `src/app/page.tsx` — page composition
- `src/app/globals.css` — all styling
- `src/components/Loader.tsx` — multilingual "hello" decode intro
- `src/components/sections.tsx` — the cover and the six sheets
- `src/components/*` — small client pieces: clock, typewriter, counters, scroll reveal, ID card tilt, copy email
