# Change requests and review changes

Two kinds: **review changes** (Omkar's feedback during the build, included) and **change requests** (new scope after design approval, quoted first).

| # | Date | Request | From | Quote | Approved | Status |
|---|---|---|---|---|---|---|
| R1 | 2026-12-16 | Pill badges look AI-made: replace with plain text labels | Omkar | review change | n/a | Done |
| R2 | 2026-12-16 | Icons in tinted circles look AI-made: change icon style | Omkar | review change | n/a | Done (Phosphor Light inline only; mini UI instead of icon grids) |
| R3 | 2026-12-16 | Services: Amit's 16-service list (+ n8n/AI automation). Home groups them; each service gets its own page | Omkar + Amit | review change | n/a | Done (`src/content/services/*.ts`, `/services`, `/services/[slug]`) |
| R4 | 2026-12-16 | Each service links to an Instagram reel. No embed, opens Instagram. All links in one place | Omkar | review change | n/a | Done (`src/content/links.ts`, default reel = @aigrowthpilot) |
| R5 | 2026-12-16 | Code rules: everything swappable in one place, no garbage, security tightening | Omkar | review change | n/a | Done (content/links.ts, security headers in next.config.ts, dead code removed) |
| R6 | 2026-12-16 | Footer redesign following reference #1 (big CTA + email, columns, social, soft glow). No wordmark. Final CTA merged into footer | Omkar | review change | n/a | Done |
| R7 | 2026-12-16 | Socials: LinkedIn, Facebook, Instagram, TikTok, YouTube, WhatsApp, Email (placeholders except Instagram) | Omkar | review change | n/a | Done |
| R8 | 2026-12-16 | Nav: Products hover dropdown (Product 1, 2), click opens /products. Remove AI Assistant. Other nav links scroll the home page | Omkar | review change | n/a | Done |
| R9 | 2026-12-16 | Home gets a Products section (scroll only) | Omkar | review change | n/a | Done (after Services) |
| R10 | 2026-12-16 | Hero: Zendesk-style photo card, growth check on the photo, floating UI cards | Omkar | review change | n/a | Done (photo H1) |
| R11 | 2026-12-16 | Remove "Taking new clients" status and the dotted proof line from hero | Omkar | review change | n/a | Done |
| R12 | 2026-12-16 | Problems section looked AI: now "A day of lost customers" timeline with phone screens | Omkar | review change | n/a | Done |
| R13 | 2026-12-16 | Services section looked bland: sticky scroll, real sample work per group (6 sample businesses) | Omkar | review change | n/a | Done (photos S1, S2) |
| R14 | 2026-12-16 | Reviews: Google-style review wall + rating, placeholders, no video | Omkar | review change | n/a | Done (`reviews.isSample` shows a note until real reviews) |
| R15 | 2026-12-16 | Switching: before/after slider + "we carry over" checklist; steps dropped | Omkar | review change | n/a | Done |
| R16 | 2026-12-16 | Meet Amit: "A note from Amit" letter, pinned photo, Talk to Amit booking card. Same photo | Omkar | review change | n/a | Done |
| R17 | 2026-12-16 | Monthly report: email opens into a real-looking report (chart, sources, notes, walkthrough) | Omkar | review change | n/a | Done |
| R18 | 2026-12-16 | Legal pages built: Privacy, Terms, Cookies, Accessibility (draft text, needs lawyer review) + footer "Cookie settings" | Omkar | review change | n/a | Done |
| R19 | 2026-12-16 | Dummy data in every placeholder (services, contact, links); yellow highlight only via preview checkbox | Omkar | review change | n/a | Done |
| R20 | 2026-12-16 | Hero photo fills the first screen, no blank space | Omkar | review change | n/a | Done |
| R21 | 2026-12-16 | "Sites we've built" renamed "Results for our clients", result line per card | Omkar | review change | n/a | Done |
| R22 | 2026-12-16 | Dummy products LeadDesk (leads inbox) + ReplyPilot (AI chat), gradient cards with Learn more | Omkar | review change | n/a | Done |
| R23 | 2026-12-16 | Before/after: old site now 2016 Bootstrap style; new site redesigned | Omkar | review change | n/a | Done |
| R24 | 2026-12-16 | Nav Services and About open their pages; real About page | Omkar | review change | n/a | Done |
| R25 | 2026-12-16 | Chat redesigned: branded launcher, one-time teaser, gradient header, quick actions, composer | Omkar | review change | n/a | Done |
| R26 | 2026-12-16 | Real Contact page (form with validation + success, other ways, next steps). Removed unused planned-page stubs and /ai-chatbot (AI CTA now goes to the AI automation service) | Claude | cleanup | n/a | Done (form sending = TODO server action + email) |
| R27 | 2026-12-16 | easyAI Growth palette (Amit's blue/navy) added as default with eagle logo; Neutral removed | Omkar | review change | n/a | Done |
| R28 | 2026-12-16 | Hero: photo replaced by a 3D low-poly eagle + growth arrow (three.js), mouse tilt, scroll flight, particles; lazy-loaded, paused off screen, still frame for reduced motion, logo image if no WebGL | Omkar | review change | n/a | Done |
| R29 | 2026-12-17 | 3D hero redo (Omkar: arrow looked like it killed the eagle; picked option B): eagle rebuilt from the real logo facets without the arrow, wings beat on hinges; growth arrow is now a glowing light trail behind it | Omkar | review change | n/a | Done |
| R30 | 2026-12-17 | 3D hero redo 2 (Omkar: logo plates looked like paper): real low-poly eagle modelled in Blender (agp-website-assets/eagle-3d/model_eagle.py) -> public/models/eagle.glb, wings beat on shoulder/wrist joints, light trail kept | Omkar | review change | n/a | Done |
| R31 | 2026-12-17 | Theme final = easyAI Growth: Premium/Coral palettes, palette switcher and their logo files removed; logo now SVG from the kit | Omkar | review change | n/a | Done |
| R32 | 2026-12-17 | Fonts match altostudio.in: Syne (headings) + Inter (body); Outfit, Hanken and Instrument Serif removed | Omkar | review change | n/a | Done |
| R33 | 2026-12-17 | Footer: giant full-width "AI Growth Pilot" wordmark (navy to Electric Blue), line, bottom bar with copyright, location, Cookie settings, Back to top (text in content/site.ts) | Omkar | review change | n/a | Done |
| R34 | 2026-12-17 | Accent words in every main heading (blue to cyan gradient, `{{...}}` in content), Electric Cyan added for navy blocks and live dots; dash bullets in the report replaced with cyan dots (no em dashes in site text) | Omkar | review change | n/a | Done |
| R35 | 2026-12-17 | Logo wordmark redrawn in Syne (site SVGs + whole logo kit zip); footer wordmark now edge to edge, less space above it, bigger bottom bar text, kept clear of the chat button | Omkar | review change | n/a | Done |
| R36 | 2026-12-17 | Preview bar (placeholder highlight) removed from the site; dummy text stays marked `[[...]]` in content files | Omkar | review change | n/a | Done |
| R37 | 2026-12-17 | Home "Every call, answered" AI assistant band removed | Omkar | review change | n/a | Done |
| R38 | 2026-12-17 | "Included with every website" merged into the Switching section (beside its heading); lead email card and the separate section removed | Omkar | review change | n/a | Done |
| R39 | 2026-12-17 | Header like altostudio.in: one white floating bar (logo, plain links, mono email, dark CTA with arrow); JetBrains Mono added for the email label | Omkar | review change | n/a | Done |
| R40 | 2026-12-17 | Before/after sample sites rebuilt: fuller 2016 site (top strip, welcome text, visitor counter footer); new site has photo left + promise right (visible at the default slider position), Google review card, trust strip; Before/After labels moved to the browser bar | Omkar | review change | n/a | Done |
| R41 | 2026-12-17 | Real details from Amit in content/links.ts: support@aigrowthpilot.ca, +1 (647) 939-0530 (call + WhatsApp), Calendly for every "Book a free call", domain aigrowthpilot.ca (metadataBase) | Omkar | content | n/a | Done |
| R42 | 2026-12-17 | Blog (no CMS yet): /blog listing (topic tabs, search, featured + latest, all posts, topics, CTA) and /blog/<slug> post page (In short box, contents sidebar with scroll highlight, tables, steps, tips, FAQ, author, prev/next, keep reading, Article + FAQ structured data). 3 sample posts in our own words; drawn covers until photos. Blog added to nav and footer | Omkar | review change | n/a | Done |
| R43 | 2026-12-17 | Contact page: "Contact us", form = Full name, Email, Mobile number, Select service, Your message, Submit (labels in content/contact.ts); tighter spacing (form rows no longer stretch); navbar "Book a free call" opens /contact | Omkar | review change | n/a | Done |
| R44 | 2026-12-17 | Contact: navy "What happens next" card under the form tried, Omkar preferred the original section: restored. Gap fixed instead with contact cards in a 2x2 grid that stretches, so both columns end on the same line | Omkar | review change | n/a | Done |

## R45 (17 Dec): Services page as a customer journey
- /services rebuilt as 5 stages in order: Look the part, Get found, Stay visible, Bring in leads, Convert and keep.
- Stage order and text: src/content/services/journey.ts (only place to change it). Service text still comes from each service file.
- Line fills as you scroll, sticky stage map shows the current stage, cards zigzag on desktop, line on the left on mobile. Ends with a loop back + CTA band.
- BlogCta generalised to ui/CtaBand (blog + services share it).

## R46 (17 Dec): Motion, effects and positioning (approved items 1-9, 11, 12, 16, 17)
- Motion system in src/components/motion/: config.ts (all timings), Motion.tsx (Lenis smooth scroll, glide to #anchors, reveals), effects.ts (in-view, count-up, cyan pointer glow, magnetic CTAs, marquee speed), PageTransition.tsx (navy wipe with cyan edge on page change + first-visit intro with eagle and 0-100 counter, once per tab session).
- Opt-in classes: data-anim="rise|fade", data-count, .glow-card, .glow-spot, .magnetic, .media-reveal, .parallax, .grow-band, .wordmark-rise. CSS in globals.css "Motion" block. All off with reduced motion.
- Accent words get a one-time cyan shine; footer wordmark rises and a cyan sheen passes.
- Home: new Positioning section under the hero (bold line + AI search offer with drawn AI answer). CTA "Get your free 2027 growth plan" (positioning, services + blog CTA bands).
- New dependency: lenis.

## R47 (17 Dec): Real products
- Product 1 = AI Growth Pilot Leads CRM (/products/leads-crm): text and screenshots from the white-label partner page (codeeyx.com/lead_crm), rebranded (our logo pasted over theirs in both screenshots; originals in agp-website-assets/products/leads-crm). Sections: hero with desktop + phone shots, feature chips marquee, 12 features, lead sources, form builder, pricing (monthly/yearly, prices are CAD dummies in [[ ]]), FAQ, CTA.
- Left out on purpose: partner's ISO certificates, customer counts and testimonials (they are the partner's, not ours).
- Product 2 = AI Growth Pilot WhatsApp CRM (/products/whatsapp-crm), Coming soon.
- All in src/content/products.ts; page parts in src/components/products/.

## R48 (17 Dec): Audience wording
- No "local businesses" anywhere (Omkar). Now "small and growing businesses" / SMBs. Local SEO stays as a service name.

## R49 (17 Dec): Home in the approved order + hackathon page
- Home order: hero + growth check, KPI strip (dummy, counts up), positioning, challenges, services, products, industries (new), case studies + before/after, process, why choose us (new) + monthly report, engagement model, testimonials, about Amit, blog (new, latest 3), FAQ, free growth audit CTA (new). Awards only when real ones exist.
- /hackathon page, all dummy text in src/content/hackathon.ts; linked from the footer.
- Footer services links and service-page breadcrumbs now point at the 5 journey stages.
- CtaBand takes optional primaryHref/secondaryHref.

## R50 (17 Dec): Services flip cards
- Each journey card turns over (hover on desktop, "Why it matters" button on phone/keyboard). Back: why it matters (new `impact` field in each service file), Instagram reel tile, View details.

## R51 (17 Dec): Pre-launch basics
- 404 page (app/not-found.tsx, text in site.ts notFound), noindex.
- sitemap.xml (app/sitemap.ts, all public pages incl. services, products, posts), robots.txt (styleguide disallowed), llms.txt (built from the content files), share image (app/opengraph-image.png from the logo kit).
- Contact thank-you state: navy card, tick draws in, focus moves to it, book/WhatsApp/send another.
- /styleguide kept for internal use: noindex, disallowed in robots, not in sitemap, not linked.

## R52 · 17 Dec · Home services: realistic phone samples
- One iPhone frame (components/phone/PhoneFrame) sticks on desktop; its screen switches per group. Mobile shows one phone per group, playing when on screen.
- Screens (components/phone/screens): realtor site in Safari (auto-scroll), Google search typing + AI Overview + Maps pack, Instagram profile, Instagram sponsored ad + Leads CRM notification, brand post, missed call to booking by text.
- All text in content/home-samples.ts. Websites sample is now a realtor; Ads sample is now a plumber. Reduced motion shows final states.

## R53 · 18 Dec · Mobile fixes
- Hero growth check: the website field collapsed on phones (flex-basis 0 in a column). Now full width, 56px tall.
- Footer on phones: Services + Company side by side, Legal + social icons side by side, tighter spacing, small print in short lines.

## R54 · 18 Dec · SEO descriptions + speed
- All page titles/descriptions in content/seo.ts. "[Placeholder]" default description removed (home, products, legal pages had it).
- Phone samples render once (desktop or mobile layout) and only near the section: DOM 3,584 -> 2,324 elements.
- 3D hero starts on first interaction or motion.heroBootMs (6s) after load; still logo until then. Hero logo fetchPriority high.
- Marquee speed loop runs only while scrolling (was every frame forever).
- Chat widget code loads when the page is idle (components/LazyChat.tsx).
- Modern browserslist. Old-site sample greys darkened (contrast). Wipe logo has width/height.
- Local Lighthouse mobile (same machine, before -> after): performance 40-43 -> 65-66, TBT 690-840 ms -> 100-130 ms, Speed Index 7.5 s -> 4.1 s, accessibility 97 -> 100.

## R55 Launch round (19 Dec 2026, dev)
- Launch switches in content/features.ts: hidden positioning, "a day of lost customers", results/showcase (+ Work nav link), plans, reviews, hackathon page (404 + out of sitemap).
- Growth report section moved under the hero. Animated cyan divider line between sections; section spacing reduced (--section 36-56px).
- Journey stage names: Build your brand, Get found online, Stay top of mind, Generate leads, Convert and retain.
- Hero rebuilt: centred headline with eagle tile, big glass growth-check card ("Add your website...", + adds Google Business profile, Powered by AI logos +12, white button), "Free growth report. No sign-up." Footer website box opens it pre-filled.
- KPIs: 15+ projects, 8+ clients. Products: kicker + new lines on home, /products and menu; new home card screenshots (dark Leads CRM, recoloured WhatsApp CRM).
- Services scroller: sample captions removed, "View all services" button (desktop under the list, mobile after the last phone). FAQ prices replaced with "fixed quote after a free call".
- Switching: "Drag to see the difference" under the slider, "Included with every website" card (SEO, free hosting, AI chatbot, mobile-first...) replaces "We carry over"; new "after" site design.
- Buttons no longer move on hover (magnetic pull removed), only the glow shows. Chat button solid blue with white eagle. One focus ring on chat + footer inputs, autofill colours fixed.
- Footer: Company / Services / Products / Contact details (+ growth check box), social media presence row, legal links in the bottom bar. New /pages (all pages list).
- Page-change eagle larger (110-200px) with glow. Blog post: header, cover and body share one left edge.

## R56 (19 Dec 2026) Fix round, 23 items (Omkar GO)
- Hero: 3D eagle removed (three.js + models gone), static logo; new mark-on-blue logo on chat button and headline tile; check button turns blue on hover.
- Text boxes: no blue outline on focus anywhere (global rule in globals.css).
- KPIs back to 4 cards; numbers shared with About via content/stats.ts.
- Report card: Amit's photo, date inline, AP stamps removed. Meet Amit: new photo, readable caption.
- Products renamed Lead CRM / WhatsApp CRM (order kept); real screenshots on /products and product pages.
- Footer: Products column, social icons without heading, clean bottom bar with back-to-top.
- Navy bands static. Switching card centred on the slider.
- Services list: smooth Lenis glide on click, height-animated open/close, softer phone crossfade.
- Home journey: sideways mini journey (5 stages + booked) with scroll-filled line.
- Phone screens: real photos (public/images/samples/), Bricklane-style realtor site, real North York map with our pins, furnace photo ad, salon profile photos, logos as avatars, AI automation workflow canvas (replaces text chat).
- Service pages: new AI lines + "The AI edge" block (aiEdge in each service file).

## R57 (20 Dec 2026)
- Hero headline: logo tile + "missed call" card removed, headline centred.
- AI assistant hidden site-wide (features.site.chat = false).
- Footer address: Toronto, Canada.
- Meet Amit (mobile): booking card no longer covers the photo caption.
- WhatsApp CRM shown as a live product (no Coming soon); short product page chosen by missing `blocks`.

## R58 (21 Dec 2026) Design system
- /styleguide rebuilt as the full design system (principles, logo, colour, type, radius, layout, shadows + glows, buttons, fields, surfaces, labels, icons, motion, words, reuse steps).
- Tokens pack generated from globals.css: tokens.css, tailwind-theme.css, tokens.json; PDF copy. Print styles added.

## R59 (22 Dec 2026) Contact form sends email
- Contact form now posts to `/api/contact` (server route). It checks the fields again on the server, emails the lead to Amit (Reply goes to the customer) and sends the customer an auto-reply.
- Uses Resend with the env vars already in Amit's Vercel: `RESEND_API_KEY`, `AUDIT_TO_EMAIL` (inbox for leads), `AUDIT_FROM_EMAIL` (sender). If they are missing, the form shows "didn't go through, email us at support@..." and nothing breaks.
- Spam: hidden trap field (bots get a fake success) + max 5 sends per visitor per 10 minutes.
- Form rules shared by browser and server: `src/lib/contact-form.ts`. Email text: `src/content/emails.ts`. Email layout: `src/lib/email/templates.ts`.
- Static export mode (`STATIC_EXPORT=1`, `preview:static`) removed: the site needs its server route. Local preview = `npm run build && npm start`.
