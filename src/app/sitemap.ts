import type { MetadataRoute } from "next";
import { domain, routes } from "@/content/links";
import { features } from "@/content/features";
import { services, serviceHref } from "@/content/services";
import { products, productHref } from "@/content/products";
import { posts, postHref } from "@/content/blog";

export const dynamic = "force-static";

/** sitemap.xml: every public page. /styleguide and the 404 are left out on purpose. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${domain}${path === "/" ? "" : path}`;
  const page = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({ url: url(path), priority, ...(lastModified ? { lastModified } : {}) });
  return [
    page(routes.home, 1),
    page(routes.services, 0.9),
    ...services.map((s) => page(serviceHref(s.slug), 0.8)),
    page(routes.products, 0.8),
    ...products.map((p) => page(productHref(p.slug), 0.7)),
    page(routes.about, 0.7),
    page(routes.contact, 0.7),
    page(routes.blog, 0.7),
    page(routes.allPages, 0.3),
    ...posts.map((p) => page(postHref(p.slug), 0.6, p.date)),
    ...(features.pages.hackathon ? [page(routes.hackathon, 0.5)] : []),
    ...["/privacy", "/terms", "/cookies", "/accessibility"].map((p) => page(p, 0.2)),
  ];
}
