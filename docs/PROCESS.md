# How we build (light SDLC)

## Two fixed links, never more
| Link | Branch | Who | Updates |
|---|---|---|---|
| **Staging** https://ai-growth-pilot-website-git-dev-omkar-df7d.vercel.app | `dev` | Omkar (review) | every push to `dev` |
| **Live preview** https://ai-growth-pilot-website.vercel.app | `main` | Amit | only after Omkar's OK |

No per-section branches or PRs. Vercel's per-commit URLs exist in the dashboard but are never shared.

## Order of work (from 16 Dec)
1. **Design system** (`DESIGN-SYSTEM.md`, `/styleguide`) → Omkar's OK.
2. **Full landing page** built in one go on `dev` using the system (structure inspired by leadboxhq.com, feel by the portfolio reference).
3. Omkar gives changes one by one → each logged in `CHANGES.md` → fixed on `dev`.
4. Omkar's OK → merge to `main` (Amit's link). Then the other pages the same way.

## Flow for every section
1. **Plan**: section goal, content slots, and its UX spec (states, interactions, mobile) written in `UX-SPEC.md`.
2. **Build** on `dev` with placeholder content from `src/content/`.
3. **Test** against the Definition of Done below; results go in `TEST-LOG.md`.
4. **Review**: Omkar checks it on Staging. Changes → back to step 2.
5. **Promote**: after Omkar's OK, `dev` is merged into `main` (Amit's link updates).
6. Tick the item in `REQUIREMENTS.md`.

## Definition of Done (per section)
- [ ] Matches its UX spec: every state (default, hover, focus, active, loading, empty, error, success) present where relevant
- [ ] Mobile 360 px, tablet 768 px, desktop 1280/1440 px: no overflow, no cut text, tap targets ≥ 44 px
- [ ] Keyboard: reachable with Tab in a logical order, visible focus ring, Enter/Space/Esc work
- [ ] Screen reader: real headings, labels on inputs, alt text, decorative items hidden
- [ ] Contrast AA in all 3 palettes (neutral, Premium Intelligence, Coral Mint)
- [ ] Motion: respects "reduce motion"; nothing moves that stops reading
- [ ] No hard-coded colours or text in components (tokens + content files only)
- [ ] `npm run check` passes (types + build)
- [ ] Screenshots desktop + mobile attached to the review message

## Change requests
After design approval, anything outside `REQUIREMENTS.md` is logged in `CHANGES.md`, quoted, and built only after a yes.
