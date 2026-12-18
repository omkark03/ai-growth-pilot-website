import Link from "next/link";
import { site } from "@/content/site";
import { social, routes, extProps } from "@/content/links";
import { T } from "@/components/ui/T";
import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CookieSettingsButton } from "@/components/CookieBar";

/** Footer: big call to action + email box, link columns, social, giant wordmark, bottom bar. */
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
        <form action={routes.contact} method="get" className="mt-10 flex w-full max-w-[32rem] items-center gap-2 rounded-full border border-line bg-surface p-1.5 pl-6 shadow-sm focus-within:border-ink-3">
          <label htmlFor="footer-email" className="sr-only">
            Email address
          </label>
          <input id="footer-email" name="email" type="email" required maxLength={120} autoComplete="email" placeholder={f.emailPlaceholder} className="h-11 min-w-0 flex-1 bg-transparent text-[16px] placeholder:text-ink-3 focus:outline-none" />
          <button type="submit" className="magnetic h-11 shrink-0 rounded-full bg-ink px-5 text-small font-semibold text-bg transition-opacity hover:opacity-90">
            {f.emailButton}
          </button>
        </form>

        {/* Mobile: two columns (Services + Company, Legal + Social icons). Desktop: four columns. */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-24 sm:gap-12 lg:grid-cols-[1fr_1fr_1fr_auto]">
          {f.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-small font-semibold sm:text-body">{col.title}</p>
              <ul className="mt-4 grid gap-2.5 sm:mt-5 sm:gap-3.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-small text-ink-2 transition-colors hover:text-ink sm:text-body">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Social" className="lg:min-w-[12rem]">
            <p className="text-small font-semibold sm:text-body">Social</p>
            <ul className="mt-4 grid w-fit grid-cols-4 gap-1.5 sm:mt-5 sm:w-auto sm:grid-cols-1 sm:gap-3.5">
              {social.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    {...extProps(s.href)}
                    className="grid size-9 place-items-center rounded-md border border-line bg-surface/70 text-ink-2 transition-colors hover:text-ink sm:inline-flex sm:size-auto sm:items-center sm:gap-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:text-body"
                  >
                    <SocialIcon id={s.id} className="size-[18px] text-ink" />
                    <span className="sr-only sm:not-sr-only">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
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

      {/* Bottom bar: one wrapped line of small print with middots */}
      <div className="px-[clamp(14px,2.2vw,36px)]">
        <div className="mt-5 flex flex-col gap-2 border-t border-ink/10 py-6 pb-24 text-small text-ink-2 sm:mt-8 md:flex-row md:items-center md:justify-between md:pb-7 md:pr-24 md:text-body">
          <p>
            © {new Date().getFullYear()} {f.copyright}
          </p>
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-2">
            <p className="flex flex-col gap-1 md:flex-row md:gap-x-2">
              {f.meta.map((m, i) => (
                <span key={m} className={i > 0 ? "md:before:mr-2 md:before:text-ink-3 md:before:content-['·']" : ""}>
                  <T>{m}</T>
                </span>
              ))}
            </p>
            <span aria-hidden className="hidden text-ink-3 md:inline">
              ·
            </span>
            <p className="flex items-center gap-5 md:gap-2">
              <CookieSettingsButton className="hover:text-ink" />
              <span aria-hidden className="hidden text-ink-3 md:inline">
                ·
              </span>
              <a href="#" className="inline-flex items-center gap-1 transition-colors hover:text-ink">
                {f.backToTop} <ArrowUp aria-hidden className="size-3.5" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
