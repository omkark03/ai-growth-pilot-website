import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ChartLineUp,
  ChatCircleDots,
  CheckCircle,
  Clock,
  Globe,
  GoogleLogo,
  MagnifyingGlass,
  MapPin,
  MegaphoneSimple,
  Phone,
  Robot,
  ShieldCheck,
  Star,
  Storefront,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Label, InlineList } from "@/components/ui/Badge";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button, ButtonLink, buttonClass } from "@/components/ui/Button";
import { FlowDiagram } from "@/components/ui/FlowDiagram";
import { Input, Select } from "@/components/ui/Field";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { FormDemo, LoadingButtonDemo } from "./Demos";

export const metadata: Metadata = { title: "Design system | AI Growth Pilot", robots: { index: false } };

const nav = [
  ["logo", "Logo"],
  ["colour", "Colour"],
  ["type", "Type"],
  ["radius", "Radius"],
  ["space", "Spacing"],
  ["shadow", "Shadows"],
  ["buttons", "Buttons"],
  ["forms", "Forms"],
  ["badges", "Labels"],
  ["cards", "Cards"],
  ["icons", "Icons"],
  ["illustration", "Illustration"],
  ["photos", "Photos"],
  ["motion", "Motion"],
  ["voice", "Voice"],
];

const colours: [string, string, string][] = [
  ["bg", "--bg", "Page background"],
  ["bg-alt", "--bg-alt", "Alternate bands, inset wells"],
  ["surface", "--surface", "Cards, panels, inputs"],
  ["ink", "--ink", "Headings, main text"],
  ["ink-2", "--ink-2", "Body copy"],
  ["ink-3", "--ink-3", "Quiet line, captions"],
  ["line", "--line", "Borders, connectors"],
  ["brand", "--brand", "Primary buttons, key highlights"],
  ["brand-deep", "--brand-deep", "Hover, dark panels, key node"],
  ["accent", "--accent", "Decoration only (shapes, underline)"],
  ["accent-text", "--accent-text", "Accent safe for small text"],
  ["tint", "--tint", "Soft highlight, focus halo"],
  ["signal", "--signal", "Live dots in diagrams"],
];

const palettes = [
  ["growth", "easyAI Growth (Amit, new)"],
  ["premium", "Premium Intelligence"],
  ["coral", "Coral Mint"],
];

const typeScale = [
  ["text-display", "Display", "48–80 px · Outfit 600 · −4%", "Home hero headline only"],
  ["text-h1", "H1", "38–68 px · Outfit 600 · −3.5%", "Page titles"],
  ["text-h2", "H2", "32–56 px · Outfit 600 · −3.5%", "Section headings (strong + quiet line)"],
  ["text-h3", "H3", "22 px · Outfit 600 · −2%", "Card titles"],
  ["text-lead", "Lead", "18 px · Hanken 400 · 1.65", "Intro under headings"],
  ["text-body", "Body", "16 px · Hanken 400 · 1.65", "Paragraphs, max 70 characters a line"],
  ["text-small", "Small", "14 px · Hanken 500", "Labels, buttons (sm), meta"],
  ["text-tiny", "Tiny", "13 px · Hanken 500", "Badges, hints, captions. Never smaller"],
];

const radii = [
  ["rounded-xs", "6 px", "Tags inside cards, bars"],
  ["rounded-sm", "10 px", "Inputs, inset wells"],
  ["rounded-md", "16 px", "Small cards, diagram nodes, images in cards"],
  ["rounded-lg", "24 px", "Cards"],
  ["rounded-xl", "32 px", "Hero panels, big media"],
  ["rounded-full", "Pill", "Buttons, badges, avatars"],
];

const icons = [
  [Globe, "Website"],
  [MagnifyingGlass, "SEO"],
  [GoogleLogo, "Google profile"],
  [MapPin, "Local"],
  [Star, "Reviews"],
  [MegaphoneSimple, "Ads"],
  [ChartLineUp, "Growth"],
  [Phone, "Calls"],
  [WhatsappLogo, "WhatsApp"],
  [ChatCircleDots, "Chat"],
  [Robot, "AI assistant"],
  [Storefront, "Local business"],
  [Clock, "Speed / hours"],
  [ShieldCheck, "Trust"],
  [CheckCircle, "Included"],
  [ArrowRight, "Next"],
] as const;

function Block({ id, title, quiet, children }: { id: string; title: string; quiet?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line py-16 sm:py-20">
      <div className="container-site">
        <SectionHeading strong={title} quiet={quiet} />
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Rule({ ok, children }: { ok?: boolean; children: ReactNode }) {
  return (
    <li className="flex gap-3 text-body text-ink-2">
      <span aria-hidden className={`mt-1 grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${ok ? "bg-tint text-brand" : "bg-bg-alt text-danger"}`}>
        {ok ? "✓" : "✕"}
      </span>
      <span>
        <span className="sr-only">{ok ? "Do: " : "Don't: "}</span>
        {children}
      </span>
    </li>
  );
}

export default function Styleguide() {
  return (
    <>
      <header className="container-site pb-12 pt-10 sm:pt-16">
        <SectionHeading
          as="h1"
          size="h1"
          badge={<Label kind="status">Draft v2 · for Omkar&apos;s review</Label>}
          strong="Design system."
          quiet="Real, clear, easy to trust."
          intro="Every colour, font, curve and interaction on the AI Growth Pilot site comes from here. Change a token once and the whole site follows."
        />
        <nav aria-label="Design system sections" className="mt-10 flex gap-2 overflow-x-auto pb-2">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 rounded-full border border-line px-4 py-2 text-small transition-colors hover:border-ink-3 hover:bg-surface">
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* ---------------- Logo ---------------- */}
      <Block id="logo" title="Logo" quiet="One bird, one per palette.">
        <div className="grid gap-4 md:grid-cols-3">
          {palettes.map(([p, name]) => (
            <div key={p} data-theme={p} className="overflow-hidden rounded-lg border border-line">
              <div className="grid h-40 place-items-center bg-bg px-6">
                <BrandLogo height={44} />
              </div>
              <div className="grid h-28 place-items-center bg-brand-deep px-6">
                <BrandLogo tone="dark" height={36} />
              </div>
              <p className="border-t border-line bg-surface px-4 py-3 text-tiny text-ink-2">
                {name}
                {p === "growth" ? " · eagle logo, default" : ""}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <ul className="grid gap-2">
            <Rule ok>Horizontal lockup in the header (34 px tall), stacked version for big moments.</Rule>
            <Rule ok>Clear space around it = the height of the “A” in AI.</Rule>
            <Rule ok>Minimum width 140 px. Below that, use the bird mark alone (favicon, chat avatar).</Rule>
          </ul>
          <ul className="grid gap-2">
            <Rule>Recolouring, stretching, adding shadows or putting it on busy photos.</Rule>
            <Rule>The dark-background Premium original on light pages: use the light version made from it.</Rule>
          </ul>
        </div>
        <p className="mt-6 max-w-2xl text-small text-ink-2">
          Files are cut from the logos shared (PNG): eagle for easyAI Growth, birds for Premium and Coral. Ask for SVG versions before launch so they stay sharp at any size.
        </p>
      </Block>

      {/* ---------------- Colour ---------------- */}
      <Block id="colour" title="Colour" quiet="One file, three palettes.">
        <p className="max-w-2xl text-ink-2">
          All colours are roles, not hex values. Default is <b className="text-ink">easyAI Growth</b> (Amit&apos;s blue/navy); Premium and Coral stay as options. Switching is one attribute. Rule of
          thumb: 80% background and ink, 15% surface and line, 5% brand. Accent is for decoration only.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left text-small">
            <thead>
              <tr>
                <th className="pb-3 font-medium text-ink-3">Token</th>
                <th className="pb-3 font-medium text-ink-3">Use</th>
                {palettes.map(([, name]) => (
                  <th key={name} className="pb-3 font-medium text-ink-3">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {colours.map(([name, v, use]) => (
                <tr key={name}>
                  <td className="border-t border-line py-2.5 pr-4 font-medium">{name}</td>
                  <td className="border-t border-line py-2.5 pr-4 text-ink-2">{use}</td>
                  {palettes.map(([p]) => (
                    <td key={p} data-theme={p} className="border-t border-line py-2.5 pr-4" style={{ background: "transparent" }}>
                      <span className="block h-9 w-full max-w-40 rounded-sm border border-black/10" style={{ background: `var(${v})` }} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {palettes.map(([p, name]) => (
            <div key={p} data-theme={p} className="rounded-lg border border-line bg-bg p-6 text-ink">
              <p className="text-tiny text-ink-3">{name}</p>
              <p className="mt-2 font-display text-h3 font-semibold">
                Websites that win <span className="text-brand">local customers.</span>
              </p>
              <p className="mt-2 text-small text-ink-2">Body text on background passes WCAG AA.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className={buttonClass("primary", "sm")}>Book a call</span>
                <span className={buttonClass("secondary", "sm")}>See work</span>
              </div>
            </div>
          ))}
        </div>
      </Block>

      {/* ---------------- Type ---------------- */}
      <Block id="type" title="Type" quiet="Two families, eight sizes.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-surface p-6">
            <p className="text-tiny text-ink-3">Headings · Outfit (Google Fonts, free)</p>
            <p className="mt-3 font-display text-[56px] font-semibold leading-none tracking-[-0.04em]">Aa Gg 123</p>
            <p className="mt-3 text-small text-ink-2">Geometric, friendly, very readable. Weights 300 (light contrast lines), 600 (headings).</p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-6">
            <p className="text-tiny text-ink-3">Body · Hanken Grotesk (Google Fonts, free)</p>
            <p className="mt-3 text-[56px] font-normal leading-none tracking-[-0.02em]">Aa Gg 123</p>
            <p className="mt-3 text-small text-ink-2">Warm, plain, great at 14–18 px. Weights 400 (text), 500 (labels), 600 (buttons).</p>
          </div>
        </div>

        <div className="mt-8 divide-y divide-line rounded-lg border border-line bg-surface">
          {typeScale.map(([cls, name, spec, use]) => (
            <div key={cls} className="grid gap-2 p-5 md:grid-cols-[1fr_220px] md:items-center">
              <p className={`${cls} ${cls.startsWith("text-d") || cls.startsWith("text-h") ? "font-display font-semibold" : ""} truncate`}>
                {name}: Marketing that makes your phone ring
              </p>
              <p className="text-tiny text-ink-3">
                <span className="text-ink-2">{spec}</span>
                <br />
                {use}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-line bg-surface p-6 sm:p-8">
          <p className="text-tiny text-ink-3">The house heading: strong line + quiet line</p>
          <p className="mt-3 font-display text-h2 font-semibold">
            <span className="block">Most local websites look fine.</span>
            <span className="block text-ink-3">They just don&apos;t bring in customers.</span>
          </p>
        </div>
      </Block>

      {/* ---------------- Radius ---------------- */}
      <Block id="radius" title="Radius" quiet="Curves get bigger as things get bigger.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {radii.map(([cls, px, use]) => (
            <div key={cls}>
              <div className={`h-28 border border-line bg-surface shadow-sm ${cls}`} />
              <p className="mt-3 text-small font-medium">
                {cls.replace("rounded-", "")} · {px}
              </p>
              <p className="text-tiny text-ink-3">{use}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-small text-ink-2">
          Nested curves: inner radius = outer radius − padding (a 32 px panel with 12 px padding holds a 20 px card), so edges stay parallel.
        </p>
      </Block>

      {/* ---------------- Spacing ---------------- */}
      <Block id="space" title="Spacing" quiet="A 4 px grid and lots of air.">
        <div className="flex flex-wrap items-end gap-4">
          {[4, 8, 12, 16, 24, 32, 48, 64, 96, 140].map((n) => (
            <div key={n} className="text-center">
              <div className="rounded-xs bg-brand" style={{ width: Math.min(n, 140), height: Math.min(n, 140) }} />
              <p className="mt-2 text-tiny text-ink-3">{n}</p>
            </div>
          ))}
        </div>
        <ul className="mt-8 grid gap-2 text-small text-ink-2 sm:grid-cols-2">
          <li>Content width: <b className="text-ink">1240 px</b>, side gutter 18–40 px</li>
          <li>Section padding: <b className="text-ink">80–140 px</b> top and bottom</li>
          <li>Card padding: <b className="text-ink">24 px</b> mobile, <b className="text-ink">32 px</b> desktop</li>
          <li>Gap between cards: <b className="text-ink">16 px</b></li>
        </ul>
      </Block>

      {/* ---------------- Shadows ---------------- */}
      <Block id="shadow" title="Shadows" quiet="Soft and low, never grey haze.">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            ["shadow-sm", "sm", "Nodes, inputs, small chips"],
            ["shadow-md", "md", "Raised cards, dark key node"],
            ["shadow-lg", "lg", "Hero panels only"],
          ].map(([cls, name, use]) => (
            <div key={cls} className={`rounded-lg border border-line bg-surface p-6 ${cls}`}>
              <p className="font-medium">{name}</p>
              <p className="text-small text-ink-2">{use}</p>
            </div>
          ))}
        </div>
      </Block>

      {/* ---------------- Buttons ---------------- */}
      <Block id="buttons" title="Buttons" quiet="One primary action per screen.">
        <div className="grid gap-8">
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="#buttons">
              Primary <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href="#buttons" variant="secondary">
              Secondary
            </ButtonLink>
            <ButtonLink href="#buttons" variant="ghost">
              Ghost
            </ButtonLink>
            <span className="rounded-lg bg-brand-deep px-4 py-3">
              <ButtonLink href="#buttons" variant="inverse">
                Inverse (on dark)
              </ButtonLink>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className={buttonClass("primary", "sm")}>Small 40 px</span>
            <span className={buttonClass("primary", "md")}>Medium 48 px</span>
            <span className={buttonClass("primary", "lg")}>Large 56 px</span>
          </div>
          <div>
            <p className="mb-3 text-tiny text-ink-3">States</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className={buttonClass("primary")}>Default</span>
              <span className={buttonClass("primary", "md", "!bg-brand-deep")}>Hover</span>
              <span className={buttonClass("primary", "md", "outline-2 outline-offset-3 outline-[var(--focus)] outline")}>Focus</span>
              <span className={buttonClass("primary", "md", "scale-[0.98]")}>Pressed</span>
              <Button loading>Loading</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
          <div>
            <p className="mb-3 text-tiny text-ink-3">Try it</p>
            <LoadingButtonDemo />
          </div>
          <ul className="grid max-w-3xl gap-2">
            <Rule ok>Verb first, 2–4 words: “Book a free call”, “Check my growth”.</Rule>
            <Rule ok>Links that go somewhere are links; things that do something are buttons.</Rule>
            <Rule>Two primary buttons side by side, or ALL CAPS labels.</Rule>
          </ul>
        </div>
      </Block>

      {/* ---------------- Forms ---------------- */}
      <Block id="forms" title="Forms" quiet="Labels above, errors in plain words.">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="grid gap-5 rounded-lg border border-line bg-surface p-6">
            <p className="text-tiny text-ink-3">States</p>
            <Input id="s1" label="Default" placeholder="yourbusiness.com" />
            <Input id="s2" label="With hint" placeholder="you@business.com" hint="We’ll send the report here." />
            <Input id="s3" label="Error" defaultValue="mybusiness" error="Enter a website like yourbusiness.com" />
            <Input id="s4" label="Disabled" placeholder="Not editable" disabled />
            <Select id="s5" label="Select" options={["A new website", "More Google calls"]} />
          </div>
          <div>
            <p className="mb-3 text-tiny text-ink-3">Try it: submit empty, then fix</p>
            <FormDemo />
            <ul className="mt-6 grid gap-2">
              <Rule ok>16 px text in inputs (no zoom on iPhone), 48 px tall.</Rule>
              <Rule ok>Check on submit, then live while fixing. Focus jumps to the first error.</Rule>
              <Rule ok>Never clear what someone typed. Success says what happens next.</Rule>
              <Rule>Placeholder as the only label.</Rule>
            </ul>
          </div>
        </div>
      </Block>

      {/* ---------------- Labels ---------------- */}
      <Block id="badges" title="Labels" quiet="Plain text, no coloured pills.">
        <div className="grid gap-6 rounded-lg border border-line bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-8">
            <Label kind="status">Taking new clients for January</Label>
            <Label kind="meta">Local SEO</Label>
            <Label>Updated 12 Dec</Label>
          </div>
          <InlineList items={["Canadian-owned", "Websites + marketing under one roof", "Reply within one business day"]} />
        </div>
        <ul className="mt-6 grid max-w-3xl gap-2">
          <Rule ok>Status: a small solid dot + text. Meta: a short hairline + text. Lists: words separated by a middot.</Rule>
          <Rule>Tinted pill badges and chip rows. They are the first thing that makes a site look AI-made.</Rule>
        </ul>
      </Block>

      {/* ---------------- Cards ---------------- */}
      <Block id="cards" title="Cards" quiet="Four surfaces, that's all.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="panel p-6">
            <p className="font-display text-h3 font-semibold">Panel</p>
            <p className="mt-2 text-small text-ink-2">Radius xl, shadow lg. Hero and key features.</p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-6">
            <p className="font-display text-h3 font-semibold">Card</p>
            <p className="mt-2 text-small text-ink-2">Radius lg, hairline. Lists of services, steps.</p>
          </div>
          <div className="rounded-lg bg-bg-alt p-6">
            <p className="font-display text-h3 font-semibold">Well</p>
            <p className="mt-2 text-small text-ink-2">No border. Mini UI and illustrations inside cards.</p>
          </div>
          <div className="rounded-lg bg-brand-deep p-6 text-brand-ink">
            <p className="font-display text-h3 font-semibold">Dark</p>
            <p className="mt-2 text-small opacity-75">One per page at most: the final call to action.</p>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-small text-ink-2">
          Clickable cards lift 2 px and darken their border on hover, and the whole card is one link. Cards that aren&apos;t clickable never move.
        </p>
      </Block>

      {/* ---------------- Icons ---------------- */}
      <Block id="icons" title="Icons" quiet="Few, small, and only next to words.">
        <div className="grid gap-4 md:grid-cols-2">
          <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
            {icons.slice(0, 6).map(([I, name]) => (
              <li key={name} className="flex items-center gap-3 px-5 py-3.5 text-body">
                <I size={20} weight="light" aria-hidden className="text-ink-2" />
                {name}
              </li>
            ))}
          </ul>
          <div className="grid content-start gap-4">
            <div className="rounded-lg border border-line bg-surface p-5">
              <p className="text-tiny text-ink-3">Inline in a sentence</p>
              <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-body">
                <span className="inline-flex items-center gap-2"><Phone size={18} weight="light" aria-hidden /> Call <span className="text-ink-2">(000) 000-0000</span></span>
                <span className="inline-flex items-center gap-2"><WhatsappLogo size={18} weight="light" aria-hidden /> WhatsApp</span>
                <span className="inline-flex items-center gap-2"><MapPin size={18} weight="light" aria-hidden /> Toronto, ON</span>
              </p>
            </div>
            <div className="rounded-lg border border-line bg-surface p-5">
              <p className="text-tiny text-ink-3">Checks in lists (drawn, 16 px, brand colour)</p>
              <ul className="mt-2 grid gap-2 text-body">
                {["Mobile-first design", "Contact form sent to your email"].map((t) => (
                  <li key={t} className="flex gap-3">
                    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-brand" fill="none" aria-hidden><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <ul className="mt-6 grid max-w-3xl gap-2">
          <Rule ok>Phosphor Light, 18–20 px, ink colour, always beside a word: contact details, list rows, buttons (arrow).</Rule>
          <Rule ok>Show services with real mini UI (a phone with a call button, a ranking list, an email) instead of icons.</Rule>
          <Rule>Icons in tinted circles or boxes, icon grids for features, emoji, 3D icons.</Rule>
        </ul>
      </Block>

      {/* ---------------- Illustration ---------------- */}
      <Block id="illustration" title="Illustration" quiet="Show how it works, drawn as a flow.">
        <Reveal>
          <FlowDiagram
            label="A customer searches on Google, finds your website, calls or fills the form, gets an instant follow-up, and books a job."
            height={380}
            nodes={[
              { id: "g", kind: "doc", x: 110, y: 110, tag: "Google", caption: "Search" },
              { id: "m", kind: "doc", x: 110, y: 270, tag: "Maps", caption: "Maps" },
              { id: "w", kind: "box", x: 380, y: 190, title: "Your website", sub: "fast + clear" },
              { id: "c", kind: "box", x: 600, y: 190, w: 150, title: "Call or form", sub: "24/7" },
              { id: "a", kind: "key", x: 780, y: 190, w: 120, title: "Follow-up", sub: "in 1 min" },
              { id: "b", kind: "result", x: 925, y: 190, w: 100, tag: "Booked", caption: "New customer" },
            ]}
            edges={[
              { from: "g", to: "w" },
              { from: "m", to: "w" },
              { from: "w", to: "c" },
              { from: "c", to: "a" },
              { from: "a", to: "b" },
            ]}
          />
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <ul className="grid gap-2">
            <Rule ok>Dotted canvas, white rounded nodes (radius md), 2 px hairline connectors.</Rule>
            <Rule ok>Exactly one dark “key step” node: the thing we do for them.</Rule>
            <Rule ok>Signal dots travel the lines slowly; they stop for reduced motion.</Rule>
            <Rule ok>Real words from the business world: Google, Maps, call, booked.</Rule>
          </ul>
          <ul className="grid gap-2">
            <Rule>3D blobs, glowing gradients, robots, brains, floating people.</Rule>
            <Rule>Fake dashboards full of invented numbers.</Rule>
            <Rule>More than 7 nodes in one diagram.</Rule>
          </ul>
        </div>
      </Block>

      {/* ---------------- Photos ---------------- */}
      <Block id="photos" title="Photos" quiet="Real people, real work.">
        <div className="grid gap-4 md:grid-cols-3">
          <PhotoFrame src="/images/amit-workspace.jpg" alt="Amit Parmar at his desk in Toronto" ratio="4/3" />
          <PhotoFrame alt="Local business owner at their counter" assetId="P2" ratio="4/3" />
          <PhotoFrame alt="Phone showing a client website" assetId="P4" ratio="4/3" />
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <ul className="grid gap-2">
            <Rule ok>Natural light, real places, people mid-task. Slight imperfection is good.</Rule>
            <Rule ok>Our own work: real screenshots of sites we built, in a simple device frame.</Rule>
            <Rule ok>No filters, no colour overlays; the frame (radius xl, hairline) does the styling.</Rule>
          </ul>
          <ul className="grid gap-2">
            <Rule>Stock handshakes, posed teams pointing at laptops, glossy “AI” art.</Rule>
            <Rule>Faces that look generated (waxy skin, odd hands, garbled text).</Rule>
          </ul>
        </div>
        <p className="mt-6 text-small text-ink-2">Every image needed is listed with a ready prompt in <b className="text-ink">docs/ASSETS.md</b>.</p>
      </Block>

      {/* ---------------- Motion ---------------- */}
      <Block id="motion" title="Motion" quiet="Helpful, quick, optional.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-small">
            <thead className="text-ink-3">
              <tr>
                <th className="pb-3 font-medium">What</th>
                <th className="pb-3 font-medium">Duration</th>
                <th className="pb-3 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody className="text-ink-2">
              {[
                ["Hover, colour, press", "150 ms", "Ease-out. Buttons scale to 98% on press."],
                ["Menus, toggles, accordions", "250 ms", "Height + fade. Esc closes."],
                ["Reveal on scroll", "500 ms", "16 px rise + fade, once. Stagger 60 ms in lists."],
                ["Work strip", "60–80 s loop", "Pauses on hover and focus."],
                ["Diagram signal dots", "2.6 s loop", "Slow; never more than one moving thing per screen."],
                ["Reduced motion", "0", "All loops stop, reveals show instantly."],
              ].map((r) => (
                <tr key={r[0]} className="border-t border-line">
                  {r.map((c, i) => (
                    <td key={i} className={`py-3 pr-4 ${i === 0 ? "font-medium text-ink" : ""}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      {/* ---------------- Voice ---------------- */}
      <Block id="voice" title="Voice" quiet="Talk like a helpful local expert.">
        <div className="grid gap-6 md:grid-cols-2">
          <ul className="grid gap-2">
            <Rule ok>Short sentences. Outcome first: calls, bookings, reviews.</Rule>
            <Rule ok>“We” for the agency, “you” for the owner. Canadian spelling.</Rule>
            <Rule ok>Only real numbers, with a source. Until then: placeholder.</Rule>
          </ul>
          <ul className="grid gap-2">
            <Rule>Hype: “revolutionary”, “unleash”, “supercharge”, “cutting-edge AI”.</Rule>
            <Rule>Invented reviews, logos or results.</Rule>
          </ul>
        </div>
      </Block>
      <div className="h-24" />
    </>
  );
}
