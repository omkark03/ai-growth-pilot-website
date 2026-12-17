# Asset list

Status: `needed` · `received` · `in site`. Put files in `public/images/` with the file name below.
Rules: JPG or WebP, at least 1600 px wide (2400 px for full-width), no text or logos inside the image, no watermark.
For generated images: check faces, hands, teeth and any signs/screens closely; regenerate anything that looks waxy or odd.
Real photos always beat generated ones: if Amit or a client can send a real one, use that.

## From Amit (must be real, not generated)
| ID | What | Where | Size | Status |
|---|---|---|---|---|
| R1 | Logo (SVG + PNG, light and dark) | Header, footer, favicon | SVG | Done 17 Dec: SVGs from the logo kit in public/brand (logo, logo-dark, mark, mark-dark) |
| R2 | Amit workspace photo, the original **without** the name/tagline text on it | About hero, Home "Meet Amit" | 2400×1600 | have a version with text baked in; need clean one |
| R3 | Amit headshot, plain background, natural light | About, chatbot avatar, Contact | 1600×1600 | needed |
| R4 | Screenshots of 4–8 real sites/campaigns we can show (with permission) | Work strip, case studies | 2400×1500 desktop + 1170×2532 mobile | needed |
| R5 | Real client reviews (text, name, business, city, permission) | Reviews section | text | needed |
| R6 | Product screenshots for each product | Product highlight, Product page | 2400×1500 | needed |

## Generate in ChatGPT (realistic, documentary style)
Paste each prompt as is. Ask for landscape 3:2 unless noted.

**P1 · Plumber on a job** (Home hero side / industries) · `p1-plumber.jpg` · 2400×1600
> Candid documentary photo of a plumber in his 40s kneeling under a kitchen sink in a real Toronto home, checking a pipe with a flashlight, work van keys on the counter, natural window light, slightly messy real kitchen, muted natural colours, shot on a 35mm camera, shallow depth of field, no text, no logos, not posed, not stock-photo style.

**P2 · Owner at the counter** (Problems / "you" moments) · `p2-cafe-owner.jpg` · 2400×1600
> Candid photo of a small café owner in her 30s behind the counter of an independent neighbourhood café, glancing at her phone between customers, morning light through the front window, real clutter (cups, receipt printer, chalkboard out of focus), natural skin texture, documentary style, 35mm film look, no readable text, no logos.

**P3 · Dental front desk** (Industries / services) · `p3-dental-desk.jpg` · 2400×1600
> Realistic photo of a receptionist at a small dental clinic front desk answering the phone while writing an appointment on a paper schedule, natural indoor light, calm neutral colours, slightly imperfect real office, candid moment, documentary photography, no text on screens, no logos.

**P4 · Phone in hand with a website** (Website design section) · `p4-phone-hand.jpg` · 2400×1600
> Close-up photo of a person's hand holding a modern smartphone at a kitchen table, the screen is plain white and blank (we will add our own screenshot), coffee mug and keys nearby, soft daylight, realistic skin and hands, shallow depth of field, no logos, no text.

**P5 · Laptop on a real desk** (Work / case study frame) · `p5-laptop-desk.jpg` · 2400×1600
> Realistic photo of an open laptop on a wooden desk in a small home office, the laptop screen is plain light grey and blank (we will add our own screenshot), notebook and pen beside it, plant in the background out of focus, natural morning light, documentary style, no logos, no text.

**P6 · Salon owner** (Industries) · `p6-salon.jpg` · 2400×1600
> Candid photo of a hair salon owner in her 40s finishing a client's blow-dry in a small local salon, warm natural light, real salon details slightly out of focus, natural skin texture, documentary style, 35mm look, no text, no logos.

**P7 · Contractor with client** (Process / "we talk to you") · `p7-contractor.jpg` · 2400×1600
> Candid photo of a contractor showing a homeowner something on a tablet on their front porch in a Canadian suburb, autumn daylight, both people natural and relaxed, real houses in background, documentary style, no logos, no readable text on the tablet.

**P8 · Social share image** (link previews) · `og.jpg` · 1200×630
> We will build this in code from the brand kit. Nothing to generate.

## Received and used (16 Dec)

| Id | What | File in site | Notes |
|---|---|---|---|
| H1 | Hero photo: bakery owner with phone (ChatGPT) | retired 16 Dec (hero is now 3D); original in agp-website-assets | n/a |
| S1 | Plumber's hand holding green-screen phone (ChatGPT) | `public/images/sample-website-phone.webp` | Sample plumber site composited onto the screen (`/mnt/project-files/agp-website-assets/comp.py`) |
| S2 | Café flat lay, blank paper items (ChatGPT) | `public/images/sample-brand-flatlay.webp` | Sample "Harbour & Bean" logo printed on with `cafe.py` |

Originals live in `/mnt/project-files/agp-website-assets/` (not in the repo).

## Drawn in code (nothing needed)
Flow diagrams (how it works, lead journey, AI assistant hand-off), mini UI symptoms (ranking, speed, missed call, reviews),
device frames for screenshots, icons (Phosphor).


## Blog covers (optional, replace the drawn covers)
Save as /public/images/blog/<slug>.webp (1600x1000) and set `cover: { src, alt }` in the post file.
- B1 types-of-backlinks: "Overhead photo of a desk with a printed website link audit checklist, a pen and a laptop, natural daylight, soft blue and white tones, realistic, no text readable"
- B2 not-showing-on-google-maps: "Small business owner holding a phone showing a map app outside their shop, shallow depth of field, daylight, realistic, Canadian street"
- B3 get-more-google-reviews: "Customer at a cafe counter smiling while typing a review on their phone, barista in background, warm natural light, realistic"
