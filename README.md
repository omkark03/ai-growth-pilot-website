# AI Growth Pilot website

Next.js 16 (App Router) + TypeScript + Tailwind v4.

## Run
    npm install
    npm run dev              # http://localhost:3000
    npm run build && npm start   # production preview on localhost:3000

## Where things live
- `src/app/globals.css`: ALL colours (design tokens). Change the palette here only.
  Neutral is the default; `[data-theme="premium"]` and `[data-theme="coral"]` are the two shortlisted palettes.
- `src/content/*.ts`: all text. Text inside `[[double brackets]]` is a placeholder (yellow in preview).
- `src/content/structure.ts`: planned sections for every page.
- `src/components/sections/`: one file per page section.
- `src/components/PreviewBar.tsx`: review-only palette switcher. Hide with `NEXT_PUBLIC_PREVIEW_BAR=0`.

## Process
See `docs/PROCESS.md` (two fixed links, per-section flow, Definition of Done),
`docs/REQUIREMENTS.md` (Phase 1 checklist), `docs/UX-SPEC.md`, `docs/TEST-LOG.md`,
`docs/CHANGES.md`, `docs/MAINTENANCE.md`.

Work happens on `dev` (Staging link). `main` (Amit's link) only gets merged after Omkar's OK.
