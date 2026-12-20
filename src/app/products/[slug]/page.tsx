import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { products, getProduct, productsIntro, type Product } from "@/content/products";
import { routes } from "@/content/links";
import { T, plain } from "@/components/ui/T";
import { Arrow } from "@/components/ui/Arrow";
import { CtaBand } from "@/components/ui/CtaBand";
import { ProductVisual } from "@/components/products/ProductVisual";
import { Pricing } from "@/components/products/Pricing";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: `${plain(p.name)} | AI Growth Pilot`, description: plain(p.line) } : { title: "Product" };
}

const mono = "font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  // Products with image blocks get the full page; the others a short page (hero + features)
  return p.blocks ? <Live p={p} /> : <Short p={p} />;
}

function Live({ p }: { p: Product }) {
  return (
    <div className="pb-[var(--section)]">
      {/* Hero */}
      <section className="container-site grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className={mono}>{p.name}</p>
          <h1 data-anim="rise" className="mt-4 font-display text-h1 font-semibold">
            <T>{p.hero?.title ?? p.name}</T>
          </h1>
          <p className="mt-5 max-w-xl text-lead text-ink-2">{p.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#pricing" className="cta-glow inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-brand-ink hover:bg-brand-deep">
              {p.hero?.primary} <Arrow />
            </a>
            <a href={routes.book} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full border border-line bg-surface px-6 font-semibold hover:border-ink-3">
              {p.hero?.secondary}
            </a>
          </div>
        </div>
        <ProductVisual p={p} priority />
      </section>

      {/* Feature chips, scrolling */}
      {p.chips && (
        <div className="marquee-wrap mt-6 overflow-hidden border-y border-line bg-surface py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="marquee flex w-max gap-3" style={{ ["--dur" as string]: "70s" }}>
            {[...p.chips, ...p.chips].map((c, i) => (
              <li key={i} aria-hidden={i >= p.chips!.length} className="flex shrink-0 items-center gap-2.5 px-3 text-small font-medium text-ink-2">
                <span aria-hidden className="size-1.5 rounded-full bg-signal" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Features */}
      <section aria-labelledby="features-title" className="container-site pt-[var(--section)]">
        {p.featuresTitle && (
          <div className="max-w-2xl">
            <p className={mono}>{p.featuresTitle.label}</p>
            <h2 id="features-title" data-anim="rise" className="mt-3 font-display text-h2 font-semibold">
              <T>{p.featuresTitle.title}</T>
            </h2>
            <p className="mt-3 text-lead text-ink-2">{p.featuresTitle.intro}</p>
          </div>
        )}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f, i) => (
            <li key={f.name} data-anim="fade" style={{ ["--delay" as string]: `${(i % 3) * 80}ms` }} className="glow-card rounded-xl border border-line bg-surface p-6">
              <p className="font-mono text-[11px] tracking-[0.14em] text-ink-3">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-[19px] font-semibold leading-snug">{f.name}</h3>
              <p className="mt-2 text-small text-ink-2">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Image + text blocks */}
      {p.blocks?.map((b, i) => (
        <section key={b.label} className="container-site grid items-center gap-10 pt-[var(--section)] lg:grid-cols-2 lg:gap-16">
          <div className={i % 2 ? "lg:order-2" : ""}>
            <div className="media-reveal overflow-hidden rounded-xl bg-ink">
              <Image src={b.image.src} alt={b.image.alt} width={b.image.w} height={b.image.h} sizes="(min-width: 1024px) 600px, 95vw" className="block h-auto w-full" />
            </div>
          </div>
          <div>
            <p className={mono}>{b.label}</p>
            <h2 data-anim="rise" className="mt-3 font-display text-h2 font-semibold">
              <T>{b.title}</T>
            </h2>
            <p className="mt-4 text-body text-ink-2">{b.body}</p>
            {b.points && (
              <ul className="mt-6 grid gap-2.5">
                {b.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-body">
                    <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-signal" />
                    {pt}
                  </li>
                ))}
              </ul>
            )}
            {b.steps && (
              <ol className="mt-6 grid gap-4">
                {b.steps.map((s, k) => (
                  <li key={s.name} className="grid grid-cols-[2.5rem_1fr] gap-2">
                    <span className="font-mono text-[13px] font-semibold text-accent-text">{String(k + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block font-semibold">{s.name}</span>
                      <span className="mt-0.5 block text-small text-ink-2">{s.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>
      ))}

      {/* Pricing */}
      {p.pricing && (
        <div className="container-site pt-[var(--section)]">
          <Pricing pricing={p.pricing} />
        </div>
      )}

      {/* FAQ */}
      {p.faq && (
        <section aria-labelledby="faq-title" className="container-site grid gap-10 pt-[var(--section)] lg:grid-cols-[1fr_1.6fr]">
          <h2 id="faq-title" data-anim="rise" className="font-display text-h2 font-semibold">
            <T>{productsIntro.faqTitle}</T>
          </h2>
          <div className="divide-y divide-line border-y border-line">
            {p.faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[18px] font-semibold transition-colors hover:text-accent-text [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-ink-3 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 text-body text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <div className="container-site pt-[var(--section)]">
        <CtaBand text={{ ...productsIntro.cta, primary: p.cta }} />
      </div>
    </div>
  );
}

function Short({ p }: { p: Product }) {
  return (
    <div className="container-site py-12 sm:py-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className={`${mono} flex items-center gap-2`}>
            {p.status === "soon" && <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-signal" />}
            {p.status === "soon" ? productsIntro.soonLabel : p.kicker}
          </p>
          <h1 data-anim="rise" className="mt-4 font-display text-h1 font-semibold">
            <T>{p.name}</T>
          </h1>
          <p className="mt-5 max-w-xl text-lead text-ink-2">{p.intro}</p>
          <a href={routes.contact} className="cta-glow mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-brand-ink hover:bg-brand-deep">
            {p.cta} <Arrow />
          </a>
        </div>
        <ProductVisual p={p} />
      </div>
      <ul className="mt-20 grid gap-4 md:grid-cols-3">
        {p.features.map((f) => (
          <li key={f.name} className="glow-card rounded-xl border border-line bg-surface p-6">
            <h2 className="font-display text-[19px] font-semibold">{f.name}</h2>
            <p className="mt-2 text-small text-ink-2">{f.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
