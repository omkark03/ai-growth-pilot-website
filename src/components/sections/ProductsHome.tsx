import Link from "next/link";
import { products, productHref, productsIntro } from "@/content/products";
import { productsHome as c } from "@/content/home";
import { routes } from "@/content/links";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";
import { ProductVisual } from "@/components/products/ProductVisual";

/** Home: both products as cards. Reached by scrolling only (nav Products opens /products). */
export function ProductsHome() {
  return (
    <section id="products" aria-labelledby="products-title" className="py-[var(--section)]">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="products-title" strong={c.title} quiet={c.quiet} />
          <Link href={routes.products} className="inline-flex items-center gap-2 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-brand">
            {c.allLink} <Arrow />
          </Link>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={productHref(p.slug)} className="glow-card group block h-full rounded-xl bg-bg-alt p-3 transition-shadow duration-300 hover:shadow-lg">
                <div className="px-2 pt-2">
                  <ProductVisual p={p} size="sm" />
                </div>
                <div className="px-5 pb-6 pt-7">
                  <div>
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
                      {p.kicker}
                      {p.status === "soon" && <span className="text-ink-3"> · {productsIntro.soonLabel}</span>}
                    </p>
                    <h3 className="font-display text-h3 font-semibold">
                      <T>{p.name}</T>
                    </h3>
                    <p className="mt-1 text-body text-ink-2">
                      <T>{p.line}</T>
                    </p>
                  </div>
                  <span className="mt-6 inline-flex h-11 items-center gap-2 rounded-md border border-ink/15 px-5 text-small font-semibold transition-colors group-hover:border-ink group-hover:bg-surface">
                    Learn more <Arrow className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
