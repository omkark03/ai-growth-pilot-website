import Link from "next/link";
import { routes, extProps } from "@/content/links";
import { T } from "@/components/ui/T";
import { Arrow } from "@/components/ui/Arrow";

export type CtaBandText = { label: string; title: string; body: string; primary: string; secondary: string };
/** Default: primary = book a call (Calendly), secondary = growth check. Pass hrefs to swap them. */
type Hrefs = { primaryHref?: string; secondaryHref?: string };

/** Navy band that closes a page. Text comes from the page's content file. */
export function CtaBand({ text: c, primaryHref = routes.book, secondaryHref = routes.growthCheck }: { text: CtaBandText } & Hrefs) {
  return (
    <section aria-label={c.label} className="on-dark glow-spot grow-band relative overflow-hidden rounded-xl bg-brand-deep px-6 py-12 text-brand-ink sm:px-12 sm:py-14">
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-[26rem] rounded-full bg-accent/25 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 right-1/3 size-[18rem] rounded-full bg-cyan/15 blur-[90px]" />
      <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_auto]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">{c.label}</p>
          <h2 className="mt-3 font-display text-h2 font-semibold">
            <T>{c.title}</T>
          </h2>
          <p className="mt-4 max-w-xl text-lead text-white/75">{c.body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <a href={primaryHref} {...extProps(primaryHref)} className="cta-glow inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-semibold text-white transition-colors hover:bg-[#0088e6]">
            {c.primary} <Arrow />
          </a>
          <Link href={secondaryHref} {...extProps(secondaryHref)} className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 font-semibold transition-colors hover:border-white/60">
            {c.secondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
