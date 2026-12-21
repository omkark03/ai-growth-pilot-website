# Design system

Live page: `/styleguide` (hidden from Google). It shows every token and pattern with the real components.

## Single source
- `src/app/globals.css` holds every value (colours, radius, shadows, layout, motion, type scale in `@theme`).
- `scripts/export-tokens.mjs` (`npm run tokens`, also runs before every build) generates:
  - `public/design-system/tokens.css`: variables + signature effects (glow, accent gradient, section line, panel, paper)
  - `public/design-system/tailwind-theme.css`: Tailwind v4 theme mapping
  - `public/design-system/tokens.json` and `src/content/design-tokens.json` (read by the /styleguide page)
- `public/design-system/AI-Growth-Pilot-Design-System.pdf`: print of /styleguide (A4, print CSS at the end of globals.css). Re-make it after big changes: open /styleguide, print to PDF with background graphics.

## Rules (short)
1. Light site, a little navy. 2. One accent phrase per heading ({{...}}). 3. Real, not template: no pill badges, no icons in tinted circles.
4. Buttons never move on hover, only colour + cyan glow. 5. Plain words, no em dashes, say "small and growing businesses".
