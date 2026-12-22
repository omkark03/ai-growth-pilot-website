# Support and maintenance log (after launch)

Fair use: about 2 hours a week while the partnership continues (Engagement Letter §7). Response within 2 business days.
Included: bug fixes, small tweaks (text, images, colours, minor layout), security updates.
Not included: new pages/features/tools, content writing, SEO work, third-party issues.

| Date | Requested by | Request | Type (bug / tweak / security / CR) | Time | Status |
|---|---|---|---|---|---|

## Where to change things (content map)

| To change | Edit this file |
|---|---|
| Any link, phone, email, WhatsApp, social profile, Google reviews link | `src/content/links.ts` |
| Instagram reel for one service | that service's file, `reel.href` |
| A service's page text | `src/content/services/<service>.ts` (one file per service) |
| Service groups (home page) | `src/content/services/index.ts` |
| Products (names, text, pages) | `src/content/products.ts` |
| Show / hide home sections and whole pages (launch switches) | `src/content/features.ts` (true = shown). The full version with everything on is branch `template/full` |
| AI tool logos in the hero ("Powered by") | `src/content/ai-logos.ts` |
| Page titles and Google descriptions | `src/content/seo.ts` |
| Nav and footer (incl. footer wordmark, copyright, location line) | `src/content/site.ts` |
| Logo files | `public/brand/` (logo.svg, logo-dark.svg, mark.svg, mark-dark.svg), used via `BrandLogo` |
| Fonts | `src/app/layout.tsx` (Syne + Inter), mapped in `src/app/globals.css` |
| Blog posts | `src/content/blog/posts/<slug>.ts` (one file per post), listed in `src/content/blog/index.ts`; topics in `categories.ts`, authors in `authors.ts`. Block types in `types.ts`. Page parts in `src/components/blog/` |
| Home page text | `src/content/home.ts` |
| 3D hero eagle (pose, flap, size) | `POSE` in `src/components/hero3d/scene.ts`; model `public/models/eagle.glb` (rebuild with Blender script agp-website-assets/eagle-3d/model_eagle.py); trail in `eagle.ts` |
| About page | `src/content/about.ts` |
| Contact page (form options, ways to reach us, error messages) | `src/content/contact.ts` |
| Contact form emails (lead email to Amit, auto-reply text) | `src/content/emails.ts`; layout in `src/lib/email/templates.ts`; inbox + sender = Vercel env vars `AUDIT_TO_EMAIL`, `AUDIT_FROM_EMAIL`, key `RESEND_API_KEY` |
| Chat widget text | `src/content/chat.ts` |
| Privacy, Terms, Cookies, Accessibility text | `src/content/legal.ts` |
| Colours, radius, fonts | `src/app/globals.css` (tokens), `src/app/layout.tsx` (fonts) |
| Security headers / CSP (add GA4 domains here) | `next.config.ts` |

| Animations and effects | src/components/motion/config.ts (timings), classes listed in docs/CHANGES.md R46 |
| Home positioning + AI search block | src/content/home.ts `positioning` |
| Services journey stages | src/content/services/journey.ts |
| Our numbers (KPIs + About stats) | src/content/stats.ts |
| Phone sample images | public/images/samples/ (paths in src/content/home-samples.ts) |
| Service "AI edge" points | `aiEdge` in each src/content/services/<slug>.ts |
| Design system page + files | /styleguide, scripts/export-tokens.mjs, public/design-system/ (see docs/DESIGN-SYSTEM.md) |
