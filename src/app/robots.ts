import type { MetadataRoute } from "next";
import { domain } from "@/content/links";

export const dynamic = "force-static";

/** robots.txt: allow everything except internal pages; AI crawlers welcome (GEO/AEO). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/styleguide", "/design-system/"] }],
    sitemap: `${domain}/sitemap.xml`,
    host: domain,
  };
}
