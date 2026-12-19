import type { Metadata } from "next";
import Link from "next/link";
import { seo } from "@/content/seo";
import { routes } from "@/content/links";
import { site } from "@/content/site";
import { features } from "@/content/features";
import { services, serviceHref } from "@/content/services";
import { products, productHref } from "@/content/products";
import { posts, postHref } from "@/content/blog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { plain } from "@/components/ui/T";

export const metadata: Metadata = { ...seo.allPages, alternates: { canonical: routes.allPages } };

/** HTML sitemap: every public page, grouped. Built from the content files, so it never goes stale. */
export default function AllPages() {
  const groups = [
    {
      title: "Company",
      links: [
        { label: "Home", href: routes.home },
        { label: "About", href: routes.about },
        { label: "Contact", href: routes.contact },
        { label: "Free growth check", href: routes.growthCheck },
        ...(features.pages.hackathon ? [{ label: "Hackathon", href: routes.hackathon }] : []),
      ],
    },
    { title: "Services", links: [{ label: "All services", href: routes.services }, ...services.map((s) => ({ label: s.name, href: serviceHref(s.slug) }))] },
    { title: "Products", links: [{ label: "All products", href: routes.products }, ...products.map((p) => ({ label: plain(p.name), href: productHref(p.slug) }))] },
    { title: "Blog", links: [{ label: "All posts", href: routes.blog }, ...posts.map((p) => ({ label: p.title, href: postHref(p.slug) }))] },
    { title: "Legal", links: site.footer.legal },
  ];
  return (
    <div className="container-site py-16 sm:py-24">
      <SectionHeading as="h1" size="h1" strong="All {{pages.}}" quiet="Everything on this site, in one list." />
      <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h2 className="font-display text-h3 font-semibold">{g.title}</h2>
            <ul className="mt-4 grid gap-2.5">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink-2 underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </div>
  );
}
