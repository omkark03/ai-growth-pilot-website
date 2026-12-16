# Phase 1 requirements checklist

Source: Engagement Letter, Annex A (Phase 1 scope). Anything not here is a change request.
Status: `[ ]` not started · `[~]` in progress · `[x]` done and Omkar-approved.
Each item links to its UX spec section in `UX-SPEC.md` once built.

## A. Main pages (6)
- [~] A1 Home page (full v1 built 16 Dec, in review), with the free growth tool in the hero
- [ ] A2 About page (uses Amit's workspace photo)
- [ ] A3 Services page
- [ ] A4 Product page
- [ ] A5 Contact page: form; lead emailed to the Client; automatic reply to the visitor
- [ ] A6 AI chatbot: answers from the Client's info, captures leads; chat page + site-wide chat button

## B. Free growth tool (hero)
- [~] B1 Inputs: website + Google Business details (UI built, sample result only)
- [ ] B2 Simple score with tips (real check, layout agreed at design stage). Results labelled as estimates

## C. Legal and supporting pages
- [ ] C1 Privacy policy
- [ ] C2 Terms of use
- [ ] C3 Cookie policy
- [ ] C4 Accessibility statement
- [ ] C5 Thank-you page
- [ ] C6 404 page
- [ ] C7 XML sitemap
- [ ] C8 robots.txt
- [ ] C9 llms.txt

## D. Build quality
- [ ] D1 Works on mobile, tablet and desktop (tested at 360, 768, 1280, 1440 px)
- [x] D2 Colours, fonts, spacing as design tokens in one file (`src/app/globals.css`)
- [x] D3 Content kept separate from code (`src/content/*.ts`)
- [ ] D4 Technical SEO: titles, meta, structured data, clean URLs (with Client's content)
- [~] D5 Cookie consent pop-up: accept / reject / settings (UI built; GA4 hookup pending)
- [ ] D6 WCAG 2.1 AA target (see UX-SPEC global standards)
- [ ] D7 Design: 1 direction + 2 rounds of changes before development sign-off

## E. Tracking
- [ ] E1 GA4 with key events: form sends, tool uses, chatbot leads, call clicks, WhatsApp clicks
- [ ] E2 Search Console connected + sitemap submitted
- [ ] E3 Analytics loads only after consent (Consent Mode v2)

## Pre-launch content checks

- [ ] Replace sample reviews with real Google reviews, then set `reviews.isSample = false` (`src/content/home.ts`)
- [ ] Replace every yellow `[[placeholder]]` (turn on "Highlight placeholders" in the preview bar to find them)
- [ ] Real links in `src/content/links.ts` (LinkedIn, Facebook, TikTok, YouTube, WhatsApp, email, Google profile)
- [ ] Real reel link per service (`src/content/services/*.ts`)
- [ ] Legal pages (`src/content/legal.ts`) reviewed by a lawyer; real company name and address
- [ ] Contact form sends email (server action + Resend) and chat connected to the real assistant

## F. Setup and launch
- [ ] F1 Deploy on Vercel or Hostinger, Client's account; domain + SSL
- [ ] F2 Handover: Git repo + short note on editing content and changing the theme

## G. Not in Phase 1 (change requests)
SEO strategy, keyword research, content writing, extra pages/tools/features, blog, paid ads, third-party running costs.
