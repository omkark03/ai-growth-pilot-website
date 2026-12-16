import Link from "next/link";
import { products, productHref } from "@/content/products";
import { productsHome as c } from "@/content/home";
import { routes } from "@/content/links";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";
import { ProductShot } from "@/components/ProductShot";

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
          {products.map((p, i) => (
            <li key={p.slug}>
              <Link href={productHref(p.slug)} className="group block h-full rounded-xl border border-line bg-surface p-3 transition-shadow duration-300 hover:shadow-lg">
                <ProductShot index={i} />
                <div className="flex items-end justify-between gap-4 px-4 pb-4 pt-6">
                  <div>
                    <h3 className="font-display text-h3 font-semibold">
                      <T>{p.name}</T>
                    </h3>
                    <p className="mt-1 text-body text-ink-2">
                      <T>{p.line}</T>
                    </p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-transform duration-200 group-hover:translate-x-1">
                    <Arrow />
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
