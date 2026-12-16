# UX spec

Every section is specified here before it is built, then tested against it.

## Global interaction standards
- **Buttons/links**: hover (colour shift, 150–200 ms), focus (2 px ring in `--focus`, 3 px offset), active (pressed), disabled (60% opacity, no pointer). Min height 44 px (primary 48 px).
- **Primary action per screen**: one dark/brand pill. Secondary: outlined pill. Tertiary: text link.
- **Forms**: label above every field; placeholder is an example, never the label; validate on submit then live; error text under the field in plain words; never clear what the user typed; button shows a loading state and blocks double submit; success replaces the form with what happens next.
- **Feedback timing**: anything over 300 ms shows progress; over 2 s explains what is happening.
- **Mobile**: thumb-friendly CTAs, 16 px+ inputs (no iOS zoom), menu closes on link tap and on Esc, no horizontal scroll.
- **Motion**: ease-out 200–400 ms for UI, slow loops only for decoration; all off under `prefers-reduced-motion`.
- **Copy**: short, plain, outcome-first. Placeholders marked `[[...]]` until real.
- **Tracking hooks** (Phase 1 E1): tool use, form send, chatbot lead, call click, WhatsApp click.

---

## Home · 1 Header
- Logo left (home link), floating pill nav centre (desktop ≥ 1024 px), primary CTA "Book a free call" right.
- Sticky; logo gets a soft backdrop after 8 px scroll.
- Mobile: round menu button (44 px+) → panel with links + both CTAs. `aria-expanded`, closes on link tap. Esc closes and returns focus to the button; first link focused on open; current page marked (`aria-current`).

## Home · 2 Hero + Check your growth
- Left panel: availability badge, 3-line headline (strong / brand / quiet), one-line value, primary + secondary CTA, 3 service chips.
- Right panel: tool. States:
  - **Default**: 2 labelled inputs, button, "What we check" chips.
  - **Validation**: website required; bad format → "Enter a website like yourbusiness.com" under the field, field focused, red border, clears as they type (built).
  - **Loading**: button "Checking…", disabled (built, sample delay).
  - **Success**: score /100, 5 bars (low scores in accent), estimate note, "Email me the full report", "Check another" (built, sample data).
  - **Error** (real check fails/timeout): friendly message + retry + "Book a call instead". **To add with real tool.**
- Tracking: `tool_use` on submit, `tool_report_request` on email CTA.

## Home · 3 Work showcase
- Two rows of project cards scrolling in opposite directions, edge fade, pause on hover.
- Pauses on hover and keyboard focus. Reduced motion: rows stop and become swipe-scrollable. **Later:** card click → case study (when Work section exists).
- Duplicate loop items have `aria-hidden` (built).

## Home · 4 Trust strip
- Logos OR 3 numbers (Amit's team picks). Real numbers only; placeholders until then.

## Home · 5 Problems we fix
- Goal: the visitor recognises their own problem in under 5 seconds and wants the fix.
- Heading: 2 lines (strong + quiet), centred. One short intro line.
- 4 problem cards (2×2 desktop, 1 column mobile, 2 columns tablet). Each card: a small drawn "symptom" (our own UI illustration, labelled as illustration for screen readers), problem title, one plain line, and "Our fix" line in brand colour.
- Cards are **not clickable** → no hover lift, no pointer cursor (no false affordance).
- Closing row: "Sound familiar?" + text link "Check your score in a minute" → scrolls to the hero tool and focuses the website field.
- Mobile: illustration above text, card padding 24 px, no horizontal scroll.
- Motion: none (static section, reads instantly).
- A11y: section has an h2; each card an h3; illustrations `aria-hidden`, their meaning is in the text.

---
## Full landing page v1 (16 Dec): interaction notes per section
- **Hero**: status label (dot), light + bold headline, lead, primary button + phone text link (tel:), proof as middot list. Tool panel unchanged (validation, loading, sample result).
- **Sites we've built**: marquee, pauses on hover/focus, stops for reduced motion. Cards become links to case studies once real.
- **Problems**: static cards (not clickable). "Check your score" scrolls to tool + focuses field.
- **Services**: website = panel with phone sketch + button. Other services = rows; whole row is one link, arrow nudges 4 px on hover/focus, bg shifts.
- **How it works**: flow diagram (scrolls sideways under 720 px), 5 steps below.
- **Included**: checklist + drawn lead email (figure with aria-label). Buttons inside the drawing are not interactive (spans).
- **AI assistant**: dark band (only one per page besides the final CTA… accepted exception, review with Omkar). Inverse button → /services/ai-automation.
- **Monthly report**: drawn figure, values are placeholders.
- **Reviews**: placeholders until real reviews with permission.
- **Switching**: 3 steps on a line (desktop), stacked (mobile).
- **Plans**: 3 cards, middle featured (brand border). Each button → /contact. Prices placeholders.
- **Meet Amit**: real photo (PhotoFrame), bio placeholder, secondary button → /about.
- **FAQ**: native details/summary: Enter/Space toggles, plus turns into minus.
- **Final CTA**: dark band, inverse primary + text link to tool + phone.
- **Footer**: logo, contact details, 3 link columns, socials.
- **Cookie bar**: bottom-left, Accept all / Reject / Settings (analytics toggle), saved in localStorage, fires `agp-consent` event for GA4 loader.
- **Chat button**: bottom-right, opens panel (Esc closes, focus moves in and back), quick links. Real assistant plugs in later.
