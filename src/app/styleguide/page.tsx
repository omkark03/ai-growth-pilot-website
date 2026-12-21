import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowUp, Check, EnvelopeSimple, MapPin, Phone, Plus } from "@phosphor-icons/react/dist/ssr";
import tokens from "@/content/design-tokens.json";
import { social, extProps } from "@/content/links";
import { seo } from "@/content/seo";
import { Label, InlineList } from "@/components/ui/Badge";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { Input } from "@/components/ui/Field";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { T } from "@/components/ui/T";
import { FormDemo, LoadingButtonDemo } from "./Demos";

export const metadata: Metadata = seo.styleguide;

/**
 * The design system, documented with the real components and tokens.
 * Values (colours, type, radius, motion) come from src/content/design-tokens.json,
 * which scripts/export-tokens.mjs generates from globals.css. Nothing here is hand-copied.
 */

const files = [
  { label: "tokens.css", href: "/design-system/tokens.css", note: "Variables + signature effects. Works in any web project." },
  { label: "tailwind-theme.css", href: "/design-system/tailwind-theme.css", note: "Tailwind v4 theme. Add after tokens.css." },
  { label: "tokens.json", href: "/design-system/tokens.json", note: "Same values as data (Figma, apps, docs)." },
  { label: "Design system PDF", href: "/design-system/AI-Growth-Pilot-Design-System.pdf", note: "Printable copy of this page." },
];

const nav = [
  ["principles", "Principles"],
  ["logo", "Logo"],
  ["colour", "Colour"],
  ["type", "Typography"],
  ["radius", "Radius"],
  ["layout", "Layout"],
  ["depth", "Shadows & glows"],
  ["buttons", "Buttons"],
  ["fields", "Fields"],
  ["surfaces", "Surfaces"],
  ["labels", "Labels & lists"],
  ["icons", "Icons"],
  ["motion", "Motion"],
  ["voice", "Words"],
  ["reuse", "Use it elsewhere"],
] as const;

const colourGroups: { title: string; names: string[] }[] = [
  { title: "Base", names: ["bg", "bg-alt", "surface", "line"] },
  { title: "Text", names: ["ink", "ink-2", "ink-3"] },
  { title: "Brand (navy)", names: ["brand", "brand-deep", "brand-ink"] },
  { title: "Accent (blue + cyan)", names: ["accent", "accent-text", "tint", "signal", "cyan"] },
  { title: "Feedback", names: ["success", "danger", "focus"] },
];

const principles = [
  ["Light site, a little navy", "Ice White pages. Navy is for the hero, bands and the footer wordmark, never for whole pages."],
  ["One accent phrase per heading", "Each heading gets one phrase in the blue to cyan gradient, marked {{like this}} in the content files."],
  ["Real, not template", "Real photos, real screenshots, drawn UI. No pill badges, no icons in tinted circles, no stock 3D."],
  ["Buttons stay put", "On hover a button only changes colour and gets a cyan glow. It never moves, grows or jumps."],
  ["Plain words", "Short sentences a business owner understands. No em dashes, no hype, no fake numbers."],
];

const effects = [
  ["Heading rise", "data-anim=\"rise\"", "Headings slide up out of a mask when they scroll in (0.9 s)."],
  ["Accent shine", ".text-grad", "A cyan light passes once over the accent phrase after it appears."],
  ["Section line", "SectionDivider", "A thin line draws out from the centre, then one cyan spark runs along it."],
  ["Fade in", "data-anim=\"fade\"", "Intros and cards fade up 18 px. Use --delay to stagger."],
  ["Count up", "data-count", "Numbers count from 0 when they scroll in."],
  ["Card glow", ".glow-card", "A cyan light on the card border follows the mouse."],
  ["Button glow", ".cta-glow", "Cyan ring + soft glow on hover. No movement."],
  ["Page wipe", "PageTransition", "A navy panel with the eagle covers the page between routes."],
  ["First visit intro", "intro script", "Eagle + 0 to 100 counter, once per browser tab."],
  ["Smooth scroll", "Lenis", "Weighted scroll on the whole site. Anchor links glide."],
  ["Footer wordmark", ".wordmark-rise", "The giant name rises in, then a cyan sheen passes."],
];

const words = {
  yes: ["Get found, called and booked.", "Small and growing businesses", "A free 15-minute call", "We reply within one business day."],
  no: ["Local businesses (too narrow)", "Revolutionise your digital presence", "Em dashes in any text", "Made-up stats or reviews"],
};

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="sg-section border-t border-line py-14 first:border-0 first:pt-0">
      <h2 id={`${id}-t`} className="font-display text-h3 font-semibold">
        {title}
      </h2>
      {intro && <p className="mt-2 max-w-2xl text-body text-ink-2">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

/** Small mono caption under a demo: token / class name */
const Code = ({ children }: { children: ReactNode }) => <code className="font-mono text-[12px] text-ink-3">{children}</code>;

export default function StyleguidePage() {
  const colour = (n: string) => tokens.colors.find((c) => c.name === n)!;
  return (
    <div className="container-site py-12 sm:py-16">
      <header className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">AI Growth Pilot · Design system v1</p>
        <h1 className="mt-4 font-display text-h1 font-semibold">
          <span className="block">Everything that makes</span>
          <span className="block">
            <T>{"the site {{look like us.}}"}</T>
          </span>
        </h1>
        <p className="mt-5 text-lead text-ink-2">
          Fonts, colours, radius, buttons, glows and motion, shown with the real components. Use this page and the files below to build any other
          AI Growth Pilot product (CRM, apps, new pages) with the same look.
        </p>
      </header>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {files.map((f) => (
          <li key={f.href}>
            <a href={f.href} download className="glow-card group flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-ink-3">
              <span className="flex items-center justify-between font-semibold">
                {f.label}
                <Arrow className="size-4 rotate-90 text-ink-3 group-hover:text-ink" />
              </span>
              <span className="mt-1 text-small text-ink-2">{f.note}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="sg-grid mt-16 lg:grid lg:grid-cols-[180px_1fr] lg:gap-14">
        <nav aria-label="Design system sections" className="sg-nav hidden lg:block">
          <ul className="sticky top-28 grid gap-1 text-small">
            {nav.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="block py-1 text-ink-3 hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <Section id="principles" title="Principles" intro="Five rules that decide most design questions. When in doubt, check these first.">
            <ol className="grid gap-x-8 gap-y-6 md:grid-cols-2">
              {principles.map(([t, b], i) => (
                <li key={t} className="border-t border-line pt-4">
                  <span className="font-mono text-[12px] text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-1 font-display text-[19px] font-semibold">{t}</p>
                  <p className="mt-1 text-small text-ink-2">{b}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="logo" title="Logo" intro="Eagle + wordmark. Navy version on light backgrounds, white version on navy. Keep clear space equal to the eagle's height on every side. Never recolour, stretch or add effects.">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid h-40 place-items-center rounded-lg border border-line bg-surface">
                <BrandLogo height={40} />
              </div>
              <div className="grid h-40 place-items-center rounded-lg bg-brand">
                <BrandLogo tone="dark" height={40} />
              </div>
              <div className="flex h-32 items-center justify-center gap-8 rounded-lg border border-line bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/mark.svg" alt="Eagle mark" className="h-16 w-auto" />
                <Code>/brand/mark.svg (app icons, favicon)</Code>
              </div>
              <div className="flex h-32 items-center justify-center gap-8 rounded-lg bg-brand-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/mark-dark.svg" alt="Eagle mark on navy" className="h-16 w-auto" />
                <span className="font-mono text-[12px] text-white/60">/brand/mark-dark.svg</span>
              </div>
            </div>
            <p className="mt-4 text-small text-ink-2">
              Files: <Code>/brand/logo.svg</Code>, <Code>/brand/logo-dark.svg</Code>, <Code>/brand/mark.svg</Code>, <Code>/brand/mark-dark.svg</Code>. The full logo kit
              (all sizes, PNGs, favicon, social images) is in AI-Growth-Pilot-Logo-Kit.zip.
            </p>
          </Section>

          <Section id="colour" title="Colour" intro="Palette: easyAI Growth. Use colours by their role name (bg, ink, accent...), never by hex, so a product can be re-themed in one file.">
            <div className="grid gap-10">
              {colourGroups.map((g) => (
                <div key={g.title}>
                  <h3 className="text-small font-semibold">{g.title}</h3>
                  <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                    {g.names.map((n) => {
                      const c = colour(n);
                      return (
                        <li key={n} className="overflow-hidden rounded-md border border-line bg-surface">
                          <span className="block h-20 border-b border-line" style={{ background: c.value }} />
                          <span className="block p-3">
                            <span className="flex items-baseline justify-between gap-2">
                              <b className="text-small font-semibold">{n}</b>
                              <span className="font-mono text-[11px] uppercase text-ink-3">{c.value}</span>
                            </span>
                            <span className="mt-1 block text-tiny text-ink-2">{c.note}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
              <div>
                <h3 className="text-small font-semibold">Accent gradient</h3>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {tokens.gradients.map((g) => (
                    <div key={g.name} className="overflow-hidden rounded-md border border-line bg-surface">
                      <span className={`block h-20 ${g.name.endsWith("dark") ? "border-b-[12px] border-brand" : ""}`} style={{ background: g.value }} />
                      <span className="block p-3 text-tiny text-ink-2">
                        <b className="text-small text-ink">{g.name}</b> · {g.name.endsWith("dark") ? "accent words on navy (.on-dark)" : "accent words on light"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <ul className="grid gap-2 text-small text-ink-2">
                <li>
                  <b className="text-ink">Ratio:</b> about 80% Ice White and white, 15% navy, 5% blue and cyan.
                </li>
                <li>
                  <b className="text-ink">Small blue text</b> uses <Code>accent-text</Code> (#006fbf), never <Code>accent</Code>, so it passes contrast.
                </li>
                <li>
                  <b className="text-ink">Cyan</b> is light: glows, lines, dots and numbers on navy. Never text on a light background.
                </li>
              </ul>
            </div>
          </Section>

          <Section id="type" title="Typography" intro="Syne for headings (wide, confident), Inter for everything you read, JetBrains Mono for tiny labels. All free Google Fonts.">
            <div className="grid gap-3 md:grid-cols-3">
              {(["display", "body", "mono"] as const).map((k) => {
                const f = tokens.fonts[k];
                const cls = k === "display" ? "font-display" : k === "mono" ? "font-mono" : "font-sans";
                return (
                  <div key={k} className="rounded-lg border border-line bg-surface p-5">
                    <p className={`${cls} text-[44px] font-semibold leading-none`}>Aa</p>
                    <p className="mt-4 font-semibold">{f.family}</p>
                    <p className="text-small text-ink-2">{f.use}</p>
                    <p className="mt-2 font-mono text-[11px] text-ink-3">Weights {f.weights.join(" · ")}</p>
                  </div>
                );
              })}
            </div>

            <ul className="mt-10 divide-y divide-line border-y border-line">
              {tokens.type.map((t) => {
                const heading = ["display", "h1", "h2", "h3"].includes(t.name);
                return (
                  <li key={t.name} className="grid gap-2 py-5 md:grid-cols-[140px_1fr] md:items-baseline">
                    <span>
                      <b className="text-small">{t.name}</b>
                      <span className="block font-mono text-[11px] text-ink-3">
                        {t.size.replace("clamp", "")} / {t.lineHeight}
                        {t.letterSpacing && ` / ${t.letterSpacing}`}
                      </span>
                    </span>
                    <span className={`${heading ? "font-display font-semibold" : "text-ink-2"} truncate`} style={{ fontSize: t.size, lineHeight: t.lineHeight, letterSpacing: t.letterSpacing || undefined }}>
                      {heading ? "Get found." : "Websites, Google, ads and AI follow-up for small and growing businesses."}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 rounded-lg border border-line bg-surface p-6 sm:p-8">
              <SectionHeading strong="Know {{what's working.}}" quiet="Every month, in plain words." intro="The house heading: a strong line, a quiet second line in ink-3, one accent phrase, then a short intro." />
              <p className="mt-6">
                <Code>{"<SectionHeading strong=\"Know {{what's working.}}\" quiet=\"Every month, in plain words.\" />"}</Code>
              </p>
            </div>
            <ul className="mt-6 grid gap-2 text-small text-ink-2">
              <li>Headings: Syne 600, tight tracking, balanced line breaks. Body: Inter 400, line height 1.65, max about 65 characters per line.</li>
              <li>Labels: JetBrains Mono, 11 px, uppercase, 0.14em tracking, ink-3. Use them for kickers and step numbers only.</li>
              <li>Numbers in stats use Syne 600 with -0.03em tracking.</li>
            </ul>
          </Section>

          <Section id="radius" title="Radius" intro="Soft, friendly corners. Buttons, fields and avatars are fully round; cards use lg; big media uses xl.">
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {tokens.radius.map((r) => (
                <li key={r.name}>
                  <span className="block h-24 border border-ink/15 bg-tint" style={{ borderRadius: r.value }} />
                  <b className="mt-2 block text-small">
                    {r.name.replace("r-", "")} · {r.value}
                  </b>
                  <span className="text-tiny text-ink-2">{r.note}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="layout" title="Layout & spacing" intro="One content width, fluid side padding, and a fluid gap between sections.">
            <ul className="grid gap-3 sm:grid-cols-3">
              {tokens.layout.map((l) => (
                <li key={l.name} className="rounded-lg border border-line bg-surface p-5">
                  <b className="text-small">--{l.name}</b>
                  <p className="mt-1 font-mono text-[12px] text-accent-text">{l.value}</p>
                  <p className="mt-1 text-tiny text-ink-2">{l.note || (l.name === "maxw" ? "max content width (.container-site)" : "side padding, grows with the screen")}</p>
                </li>
              ))}
            </ul>
            <ul className="mt-6 grid gap-2 text-small text-ink-2">
              <li>Spacing follows the 4 px grid (Tailwind steps): 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96.</li>
              <li>Between sections: a thin SectionDivider line, with --section padding above and below.</li>
              <li>Breakpoints: sm 640, md 768, lg 1024, xl 1280. Design mobile first; phones are the main screen for SMB customers.</li>
            </ul>
          </Section>

          <Section id="depth" title="Shadows & glows" intro="Shadows are soft and low. Glow is the signature: cyan light that reacts to the mouse, never decoration for its own sake.">
            <ul className="grid gap-4 sm:grid-cols-3">
              {tokens.shadows.map((s) => (
                <li key={s.name} className="rounded-lg bg-surface p-6" style={{ boxShadow: s.value }}>
                  <b className="text-small">{s.name}</b>
                  <p className="mt-1 text-tiny text-ink-2">{s.name === "sh-sm" ? "buttons, small chips" : s.name === "sh-md" ? "floating cards, menus" : "panels, phone, big cards"}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="glow-card rounded-lg border border-line bg-surface p-6">
                <b className="text-small">Card glow</b>
                <p className="mt-1 text-small text-ink-2">Move the mouse over this card. A cyan light follows it along the border.</p>
                <p className="mt-3">
                  <Code>.glow-card (needs the pointer script in motion/effects.ts)</Code>
                </p>
              </div>
              <div className="glow-spot relative overflow-hidden rounded-lg bg-brand p-6 text-white">
                <b className="relative text-small">Spot glow on navy</b>
                <p className="relative mt-1 text-small text-white/75">A soft cyan light under the mouse on navy blocks.</p>
                <p className="relative mt-3 font-mono text-[12px] text-white/50">.glow-spot</p>
              </div>
            </div>
            <div className="mt-6 rounded-lg border border-line bg-surface p-6">
              <b className="text-small">Section line</b>
              <div className="-mx-6 mt-6">
                <SectionDivider />
              </div>
              <p className="mt-6">
                <Code>{"<SectionDivider />"} · .section-line</Code>
              </p>
            </div>
          </Section>

          <Section id="buttons" title="Buttons" intro="Fully round. Hover changes colour and adds the cyan glow. Buttons never move on hover. One primary button per view.">
            <div className="grid gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href="#buttons">
                  Primary <Arrow />
                </ButtonLink>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <span className="rounded-lg bg-brand p-3">
                  <Button variant="inverse">Inverse on navy</Button>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button>Medium</Button>
                <Button size="lg">Large</Button>
                <button type="button" className="cta-glow h-11 rounded-full bg-accent px-5 text-small font-semibold text-white">
                  Accent (forms)
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-6 rounded-lg bg-brand-deep p-6">
                <button type="button" className="cta-glow inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-brand-deep transition-colors hover:bg-accent hover:text-white">
                  Check my growth <Arrow />
                </button>
                <span className="text-small text-white/70">On navy: white button, turns Electric Blue on hover.</span>
              </div>
              <LoadingButtonDemo />
              <p>
                <Code>{"<Button variant=\"primary|secondary|ghost|inverse\" size=\"sm|md|lg\" loading />"} · .cta-glow</Code>
              </p>
            </div>
          </Section>

          <Section id="fields" title="Fields" intro="Round fields. Focus shows as a soft blue ring on the field's wrapper, never a square browser outline.">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="grid content-start gap-4">
                <Input id="sg-name" label="Your name" placeholder="Jane Doe" />
                <Input id="sg-err" label="Email" defaultValue="jane@" error="Add a full email address, like jane@company.com" />
              </div>
              <div className="grid content-start gap-6">
                <div>
                  <p className="text-small font-semibold">Field + button (footer)</p>
                  <div className="mt-2.5 flex items-center gap-1.5 rounded-full border border-line bg-surface p-1 pl-4 transition-[border-color,box-shadow] focus-within:border-accent focus-within:shadow-[0_0_0_3px_rgb(0_153_255_/_0.18)]">
                    <label htmlFor="sg-site" className="sr-only">
                      Website
                    </label>
                    <input id="sg-site" placeholder="Your website" className="h-10 min-w-0 flex-1 bg-transparent text-small placeholder:text-ink-3 focus:outline-none" />
                    <button type="button" className="cta-glow h-10 shrink-0 rounded-full bg-accent px-4 text-small font-semibold text-white">
                      Check
                    </button>
                  </div>
                </div>
                <div className="rounded-lg bg-brand-deep p-5">
                  <p className="text-small font-semibold text-white">Dark glass (hero)</p>
                  <div className="mt-3 overflow-hidden rounded-[20px] border border-white/15 bg-white/[0.06] shadow-[0_0_0_1px_rgb(0_229_255/0.08),0_30px_80px_-30px_rgb(0_153_255/0.5)] backdrop-blur-md">
                    <label htmlFor="sg-dark" className="sr-only">
                      Website
                    </label>
                    <input id="sg-dark" placeholder="Add your website..." className="field-dark h-14 w-full bg-transparent px-4 text-white placeholder:text-white/55 focus:outline-none" />
                    <div className="flex items-center justify-between border-t border-white/10 p-2">
                      <span className="grid size-9 place-items-center rounded-full border border-white/20 text-white/70">
                        <Plus className="size-4" />
                      </span>
                      <span className="cta-glow inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-small font-semibold text-brand-deep">
                        Check my growth <Arrow />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <FormDemo />
            </div>
          </Section>

          <Section id="surfaces" title="Surfaces" intro="White cards on Ice White, navy bands for moments that matter, paper for anything 'printed' like letters.">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-line bg-surface p-6">
                <b className="text-small">Card</b>
                <p className="mt-1 text-small text-ink-2">surface, 1 px line border, radius lg. The default box.</p>
              </div>
              <div className="panel p-6">
                <b className="text-small">Panel</b>
                <p className="mt-1 text-small text-ink-2">radius xl + sh-lg. Hero cards, big media, the report.</p>
              </div>
              <div className="paper rounded-lg border border-line p-6 shadow-md">
                <b className="text-small">Paper</b>
                <p className="mt-1 text-small text-ink-2">Warm white with a faint texture. Letters, notes, the included list.</p>
              </div>
            </div>
            <div className="on-dark mt-4 rounded-xl bg-brand px-6 py-10 text-white sm:px-10">
              <p className="font-display text-h3 font-semibold">
                <T>{"Navy band with {{an accent.}}"}</T>
              </p>
              <p className="mt-2 max-w-lg text-small text-white/75">
                Used for the hero, call-to-action bands and the AI edge block. Add <span className="font-mono text-[12px]">.on-dark</span> so accent words switch to the
                brighter blue to cyan.
              </p>
            </div>
          </Section>

          <Section id="labels" title="Labels & lists" intro="Labels are plain text, never coloured pills. Lists use hairlines and simple ticks.">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="grid content-start gap-4 rounded-lg border border-line bg-surface p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">Stage 01 · Mono kicker</p>
                <Label kind="meta">Meta label (hairline)</Label>
                <Label kind="status">Status label (dot)</Label>
                <InlineList items={["Website design", "Local SEO", "Ads"]} />
              </div>
              <ul className="grid content-start gap-3.5 rounded-lg border border-line bg-surface p-6">
                {["SEO built in, on every page", "Mobile-first design", "30 days of free fixes after launch"].map((t) => (
                  <li key={t} className="flex items-center gap-3 border-b border-dashed border-line pb-3.5 text-body last:border-0 last:pb-0">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-brand">
                      <Check className="size-3.5 text-brand" weight="bold" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section id="icons" title="Icons" intro="Phosphor icons, inline with text, in ink-3 or the text colour. Never inside tinted circles. Brand marks come from Simple Icons.">
            <div className="flex flex-wrap items-center gap-8 rounded-lg border border-line bg-surface p-6 text-small text-ink-2">
              <span className="flex items-center gap-2.5">
                <MapPin className="size-4 text-ink-3" /> Toronto, Canada
              </span>
              <span className="flex items-center gap-2.5">
                <Phone className="size-4 text-ink-3" /> +1 (647) 939-0530
              </span>
              <span className="flex items-center gap-2.5">
                <EnvelopeSimple className="size-4 text-ink-3" /> Email
              </span>
              <span className="grid size-8 place-items-center rounded-full border border-line">
                <ArrowUp className="size-4" />
              </span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {social
                .filter((s) => s.id !== "whatsapp" && s.id !== "email")
                .map((s) => (
                  <li key={s.id}>
                    <a href={s.href} aria-label={s.label} {...extProps(s.href)} className="grid size-11 place-items-center rounded-full border border-line bg-surface/70 text-ink transition-colors hover:border-accent hover:text-accent-text">
                      <SocialIcon id={s.id} className="size-5" />
                    </a>
                  </li>
                ))}
            </ul>
            <p className="mt-3">
              <Code>@phosphor-icons/react (dist/ssr in server components) · simple-icons for tool logos</Code>
            </p>
          </Section>

          <Section id="motion" title="Motion" intro="Calm and quick. Things rise, draw and glow into place once; nothing loops for attention. Everything turns off with reduced motion.">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {tokens.motion.css.map((m) => (
                <div key={m.name} className="rounded-lg border border-line bg-surface p-5">
                  <b className="text-small">--{m.name}</b>
                  <p className="mt-1 break-all font-mono text-[12px] text-accent-text">{m.value}</p>
                  <p className="mt-1 text-tiny text-ink-2">{m.note || "the house easing curve"}</p>
                </div>
              ))}
            </div>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {effects.map(([name, code, body]) => (
                <li key={name} className="grid gap-1 py-4 md:grid-cols-[180px_200px_1fr] md:gap-6">
                  <b className="text-small">{name}</b>
                  <Code>{code}</Code>
                  <span className="text-small text-ink-2">{body}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-small text-ink-2">
              Timings for site-wide effects live in <Code>src/components/motion/config.ts</Code>:{" "}
              {Object.entries(tokens.motion.settings)
                .map(([k, v]) => `${k} ${v}`)
                .join(" · ")}
              .
            </p>
          </Section>

          <Section id="voice" title="Words" intro="How the brand talks. Short, warm, specific.">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-line bg-surface p-6">
                <b className="text-small text-success">Say</b>
                <ul className="mt-3 grid gap-2 text-body">
                  {words.yes.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-line bg-surface p-6">
                <b className="text-small text-danger">Don&apos;t</b>
                <ul className="mt-3 grid gap-2 text-body text-ink-2">
                  {words.no.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          <Section id="reuse" title="Use it in another product" intro="Four steps to make a new product (CRM, app, landing page) look like AI Growth Pilot.">
            <ol className="grid gap-4 md:grid-cols-2">
              {[
                ["Add the tokens", "Download tokens.css and load it first. It brings the fonts, every colour, radius, shadow and the signature effects."],
                ["Tailwind projects", "Also add tailwind-theme.css. Classes like bg-surface, text-ink-2, rounded-lg and text-h2 then work the same as on the site."],
                ["Copy the components", "Button, Field, SectionHeading, SectionDivider and T (accent words) live in src/components/ui. They only use tokens."],
                ["Keep the rules", "Principles above: light with a little navy, one accent phrase, buttons that never move, plain words."],
              ].map(([t, b], i) => (
                <li key={t} className="rounded-lg border border-line bg-surface p-6">
                  <span className="font-mono text-[12px] text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-1 font-semibold">{t}</p>
                  <p className="mt-1 text-small text-ink-2">{b}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-small text-ink-2">
              Single source: <Code>src/app/globals.css</Code>. After changing a token run <Code>npm run tokens</Code> (it also runs before every build) and the files above update.
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}
