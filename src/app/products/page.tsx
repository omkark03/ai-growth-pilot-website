import type { Metadata } from "next";
import Link from "next/link";
import { products, productsIntro as c, productHref } from "@/content/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";
import { ProductVisual } from "@/components/products/ProductVisual";
import { seo } from "@/content/seo";

export const metadata: Metadata = seo.products;

export default function ProductsPage() {
  return (
    <div className="container-site py-16 sm:py-24">
      <SectionHeading as="h1" size="h1" strong={c.title} quiet={c.quiet} intro={<T>{c.intro}</T>} />
      <ul className="mt-14 grid gap-16">
        {products.map((p) => (
          <li key={p.slug} className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <ProductVisual p={p} />
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
                {p.kicker}
                {p.status === "soon" && <span className="text-ink-3"> · {c.soonLabel}</span>}
              </p>
              <h2 className="font-display text-h2 font-semibold">
                <T>{p.name}</T>
              </h2>
              <p className="mt-4 text-lead text-ink-2">
                <T>{p.line}</T>
              </p>
              <p className="mt-3 text-ink-2">
                <T>{p.intro}</T>
              </p>
              <Link href={productHref(p.slug)} className="mt-8 inline-flex items-center gap-2 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-brand">
                See <T>{p.name}</T> <Arrow />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
