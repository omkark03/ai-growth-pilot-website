import Link from "next/link";
import { site } from "@/content/site";
import { social, contact, routes, extProps } from "@/content/links";
import { T } from "@/components/ui/T";
import { ArrowUp, MapPin, Phone, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CookieSettingsButton } from "@/components/CookieBar";

// Social platforms only (WhatsApp and email are in the contact details)
const platforms = social.filter((s) => s.id !== "whatsapp" && s.id !== "email");

/** Footer: big call to action + email box, link columns + contact, social row, giant wordmark, bottom bar. */
export function SiteFooter() {
  const f = site.footer;
  return (
    <footer className="relative isolate overflow-hidden bg-bg">
      {/* Soft glow in the palette colours (changes with the theme) */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%]">
        <div className="absolute bottom-[-30%] left-1/2 h-[90%] w-[80%] -translate-x-1/2 rounded-[50%] bg-tint opacity-90 blur-[90px]" />
        <div className="absolute bottom-[-20%] left-[35%] h-[60%] w-[40%] rounded-[50%] bg-cyan opacity-20 blur-[100px]" />
        <div className="absolute bottom-[-25%] right-[15%] h-[50%] w-[30%] rounded-[50%] bg-accent opacity-25 blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.18] mix-blend-multiply [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.6%22/></svg>')]" />
      </div>

      <div className="container-site pt-[var(--section)]">
        <h2 data-anim="rise" className="font-display text-display font-medium leading-[0.98] tracking-[-0.035em]">
          <span className="block">{f.title}</span>
          <span className="block">
            <T>{f.titleAccent}</T>
          </span>
        </h2>

        {/* Email goes to the contact page, pre-filled. No data is sent from here. */}
        <form action={routes.contact} method="get" className="mt-10 flex w-full max-w-[32rem] items-center gap-2 rounded-full border border-line bg-surface p-1.5 pl-6 shadow-sm transition-[border-color,box-shadow] focus-within:border-accent focus-within:shadow-[0_0_0_3px_rgb(0_153_255_/_0.18)]">
          <label htmlFor="footer-email" className="sr-only">
            Email address
          </label>
          <input id="footer-email" name="email" type="email" required maxLength={120} autoComplete="email" placeholder={f.emailPlaceholder} className="h-11 min-w-0 flex-1 bg-transparent text-[16px] placeholder:text-ink-3 focus:outline-none" />
          <button type="submit" className="cta-glow h-11 shrink-0 rounded-full bg-ink px-5 text-small font-semibold text-bg transition-opacity hover:opacity-90">
            {f.emailButton}
          </button>
        </form>

        {/* Link columns + contact details. Mobile: two columns, contact full width. */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-24 sm:gap-12 lg:grid-cols-[1fr_1.25fr_1fr_1.5fr]">
          {f.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-small font-semibold sm:text-body">{col.title}</p>
              <ul className="mt-4 grid gap-2.5 sm:mt-5 sm:gap-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-small text-ink-2 transition-colors hover:text-ink sm:text-body">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <p className="text-small font-semibold sm:text-body">{f.contactTitle}</p>
            <address className="mt-4 grid gap-2.5 text-small not-italic text-ink-2 sm:mt-5 sm:gap-3.5 sm:text-body">
              <span className="flex gap-2.5">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-ink-3" />
                <T>{contact.address}</T>
              </span>
              <a href={contact.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-ink">
                <Phone aria-hidden className="size-4 shrink-0 text-ink-3" />
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 transition-colors hover:text-ink">
                <EnvelopeSimple aria-hidden className="size-4 shrink-0 text-ink-3" />
                {contact.email}
              </a>
            </address>
            {/* Opens the growth check on the home page with the website filled in */}
            <form action={routes.growthCheck} method="get" className="mt-6">
              <label htmlFor="footer-site" className="text-small font-semibold">
                {f.checkTitle}
              </label>
              <div className="mt-2.5 flex items-center gap-1.5 rounded-full border border-line bg-surface p-1 pl-4 transition-[border-color,box-shadow] focus-within:border-accent focus-within:shadow-[0_0_0_3px_rgb(0_153_255_/_0.18)]">
                <input id="footer-site" name="website" inputMode="url" autoComplete="url" required maxLength={200} placeholder={f.checkPlaceholder} className="h-10 min-w-0 flex-1 bg-transparent text-[16px] placeholder:text-ink-3 focus:outline-none sm:text-small" />
                <button type="submit" className="cta-glow h-10 shrink-0 rounded-full bg-accent px-4 text-small font-semibold text-white">
                  {f.checkButton}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Social media presence: every platform as an icon tile */}
        <div className="mt-12 flex flex-col gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-small font-semibold sm:text-body">{f.socialTitle}</p>
          <ul className="flex flex-wrap gap-2">
            {platforms.map((s) => (
              <li key={s.id}>
                <a href={s.href} aria-label={s.label} title={s.label} {...extProps(s.href)} className="grid size-11 place-items-center rounded-full border border-line bg-surface/70 text-ink transition-colors hover:border-accent hover:text-accent-text">
                  <SocialIcon id={s.id} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Giant wordmark: SVG text stretched edge to edge, navy fading to Electric Blue at the end */}
      <div data-anim="wordmark" className="wordmark-rise relative mt-14 px-[clamp(14px,2.2vw,36px)] sm:mt-20">
        <svg aria-hidden viewBox="0 0 1000 100" className="block h-auto w-full select-none overflow-visible">
          <defs>
            <linearGradient id="footer-wordmark" x1="0" x2="1000" y1="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0.55" stopColor="var(--ink)" />
              <stop offset="1" stopColor="var(--accent)" />
            </linearGradient>
            {/* Cyan sheen that sweeps across once (CSS: .wordmark-sheen) */}
            <linearGradient id="footer-sheen" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0.3" stopColor="#00e5ff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#00e5ff" stopOpacity="0.95" />
              <stop offset="0.7" stopColor="#00e5ff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="footer-wordmark-clip">
              <text x="0" y="96" textLength="1000" lengthAdjust="spacingAndGlyphs" className="font-display" style={{ fontSize: 133, fontWeight: 700, letterSpacing: "-0.045em" }}>
                {f.wordmark}
              </text>
            </clipPath>
          </defs>
          <text x="0" y="96" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#footer-wordmark)" className="font-display" style={{ fontSize: 133, fontWeight: 700, letterSpacing: "-0.045em" }}>
            {f.wordmark}
          </text>
          <g clipPath="url(#footer-wordmark-clip)">
            <rect className="wordmark-sheen" x="0" y="0" width="420" height="110" fill="url(#footer-sheen)" />
          </g>
        </svg>
      </div>

      {/* Bottom bar: copyright + legal on the left, small print + cookie settings + back to top on the right */}
      <div className="px-[clamp(14px,2.2vw,36px)]">
        <div className="mt-5 flex flex-col gap-3 border-t border-ink/10 py-6 pb-24 text-small text-ink-2 sm:mt-8 xl:flex-row xl:items-center xl:justify-between xl:pb-7 xl:pr-24">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-6">
            <p className="whitespace-nowrap">
              © {new Date().getFullYear()} {f.copyright}
            </p>
            <nav aria-label="Legal" className="flex flex-wrap gap-x-4 gap-y-1 lg:flex-nowrap">
              {f.legal.map((l) => (
                <Link key={l.href} href={l.href} className="whitespace-nowrap transition-colors hover:text-ink">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-x-4">
            {f.meta.map((m) => (
              <span key={m} className="whitespace-nowrap">
                <T>{m}</T>
              </span>
            ))}
            <p className="flex items-center gap-4">
              <CookieSettingsButton className="whitespace-nowrap hover:text-ink" />
              <a href="#" className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-ink">
                {f.backToTop} <ArrowUp aria-hidden className="size-3.5" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
