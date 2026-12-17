# Design system (v1 draft)

Live page: `/styleguide` on Staging. Code: `src/app/globals.css` (tokens) + `src/components/ui/*` (components).

**Direction:** real, clear, easy to trust. Structure inspired by leadboxhq.com (one clear promise, products that work together,
"how it works" story, real product UI, sites we've built, switching is easy, final call). Feel inspired by the Sujal portfolio
(warm off-white, floating pill nav, rounded panels, bold sans headlines with a quiet second line, lots of air). Principles only, nothing copied.
Not "premium" for its own sake: real photos, real screenshots, real words.

## Colour (roles, not hex)
| Token | Role |
|---|---|
| bg / bg-alt | page background / alternate bands and inset wells |
| surface | cards, panels, inputs |
| ink / ink-2 / ink-3 | headings / body / quiet line + captions |
| line | borders, diagram connectors |
| brand / brand-deep | primary buttons, key highlights / hover, dark panel, key node |
| accent / accent-text | decoration only / accent safe for small text |
| tint | soft highlight, focus halo, icon circles |
| signal | live dots in diagrams |
| success / danger | form states |

Palette (final, 17 Dec): **easyAI Growth** only. Ice White #F5F8FA, Ice Grey #DCE4EC, Electric Blue #0099FF, Electric Cyan #00FFFF, Slate Blue #62758A, Midnight Navy #061423, Deep Navy #0A1A2C. Premium and Coral removed. Light site, a little navy.
Accent words (Omkar 17 Dec, like altostudio.in): one phrase per heading in a blue to cyan gradient. Mark it in the content file with `{{...}}` (rendered by `T`, class `.text-grad`; `.on-dark` on navy blocks switches to the brighter blue to cyan). Electric Cyan (`--cyan`) is used on navy only (hero trail, ticks, link underline, glows); `--signal` is a darker cyan for dots on light. No em dashes anywhere in site text.
Ratio: ~80% bg + ink, 15% surface + line, 5% brand. One dark band per page at most.

## Type
- Headings: **Syne** 600 (400 for quiet lines, 700 for the footer wordmark). Body: **Inter** 400/500/600. Same pair as altostudio.in (Omkar, 17 Dec). Both free (Google Fonts, self-hosted by Next). Signature line: Mrs Saint Delafield.
- Scale: display 48–80 · h1 38–68 · h2 32–56 · h3 22 · lead 18 · body 16 · small 14 · tiny 13 (minimum).
- House heading = strong line (ink) + quiet line (ink-3). Sentence case everywhere. No tracked capitals, no mono labels.

## Radius
xs 6 (tags) · sm 10 (inputs, wells) · md 16 (small cards, diagram nodes) · lg 24 (cards) · xl 32 (panels, big media) · full (buttons, pills).
Nested: inner = outer − padding.

## Spacing and layout
4 px grid. Container 1240 px, gutter 18–40 px. Section padding 80–140 px. Card padding 24/32 px. Card gap 16 px.

## Shadows
sm (nodes, inputs) · md (raised cards, key node) · lg (hero panels only). Soft and warm.

## Components
- **Button**: primary / secondary / ghost / inverse; sm 40, md 48, lg 56 px. States: hover, focus ring, pressed 98%, loading spinner (blocks double click), disabled. One primary per screen.
- **Field**: Input / Select / Textarea with label above, optional hint, error in plain words (`role=alert`, `aria-invalid`). 16 px text, 48 px tall.
- **Label** (replaces badges, 16 Dec): plain text only. status = solid dot + text, meta = hairline + text, InlineList = words with middots. No tinted pills or chip rows (Omkar: they look AI-made).
- **Cards**: panel (xl + lg shadow) · card (lg + hairline) · well (bg-alt, no border) · dark (final CTA only). Only clickable cards move on hover.
- **SectionHeading**: badge? + strong + quiet + intro, left or centred.
- **PhotoFrame**: every image; labelled placeholder that names its asset id until the real file exists.
- **FlowDiagram**: house illustration (see below).
- **Reveal**: fade-up once on scroll; instant if already on screen or reduced motion.

## Icons (revised 16 Dec)
Phosphor **Light**, 18–20 px, ink colour, only beside words (contact details, list rows, arrows). No icons in tinted circles,
no icon grids for features, no emoji. Show services with real mini UI drawn in code instead (phone with call button,
ranking list, lead email, chat transcript, monthly report).

## Illustration
Node-flow diagrams on a dotted canvas: white rounded nodes, 2 px hairline connectors, exactly one dark "key step" node,
slow signal dots (off for reduced motion), max 7 nodes, real business words. Mini UI "symptoms" (ranking list, load bar,
missed call, review stars) drawn in code inside wells. No 3D, blobs, robots, brains or fake dashboards.

## Photos
Real people, real places, natural light, no filters. Our own work as real screenshots in a simple device frame.
No stock handshakes or obviously generated faces. Asset list + prompts: `ASSETS.md`.

## Motion
Hover 150 ms · menus 250 ms · reveal 500 ms (16 px rise, once) · work strip 60–80 s loop (pauses on hover/focus) ·
diagram dots 2.6 s. Reduced motion: everything stops or shows instantly.

## Voice
Short, plain, outcome first (calls, bookings, reviews). "We" + "you". Canadian spelling. Real numbers only, with source.
No hype words, no invented reviews, logos or results.
