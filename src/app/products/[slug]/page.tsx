import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, getProduct } from "@/content/products";
import { routes } from "@/content/links";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { T, plain } from "@/components/ui/T";
import { ProductShot } from "@/components/ProductShot";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return { title: p ? `${plain(p.name)} | AI Growth Pilot` : "Product" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const i = products.indexOf(p);
  return (
    <div className="container-site py-16 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h1 className="font-display text-h1 font-semibold">
            <T>{p.name}</T>
          </h1>
          <p className="mt-5 text-lead text-ink-2">
            <T>{p.intro}</T>
          </p>
          <ButtonLink href={routes.contact} size="lg" className="mt-9">
            {p.cta} <Arrow />
          </ButtonLink>
        </div>
        <ProductShot index={i} />
      </div>
      <ul className="mt-20 grid gap-8 border-t border-line pt-12 md:grid-cols-3">
        {p.features.map((f, k) => (
          <li key={k}>
            <h2 className="font-display text-h3 font-semibold">
              <T>{f.name}</T>
            </h2>
            <p className="mt-2 text-body text-ink-2">
              <T>{f.body}</T>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
