import { domain, contact, routes } from "@/content/links";
import { site } from "@/content/site";
import { stages, stageServices } from "@/content/services/journey";
import { serviceHref } from "@/content/services";
import { products, productHref } from "@/content/products";
import { posts, postHref } from "@/content/blog";
import { plain } from "@/components/ui/T";

export const dynamic = "force-static";

/** llms.txt: a plain summary of the site for AI assistants (GEO/AEO). Built from the same content files. */
export function GET() {
  const u = (p: string) => `${domain}${p}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.tagline} Websites, Google and AI search visibility, social media, ads and AI follow-up for small and growing businesses in Canada and the US.`,
    "",
    `Contact: ${contact.email} · ${contact.phone} · Book a call: ${contact.calendly}`,
    "",
    "## Services (in the order we recommend)",
    ...stages.flatMap((st, i) => [
      `### ${i + 1}. ${st.name}`,
      ...stageServices(st).map((s) => `- [${s.name}](${u(serviceHref(s.slug))}): ${plain(s.line)}`),
    ]),
    "",
    "## Products",
    ...products.map((p) => `- [${p.name}](${u(productHref(p.slug))})${p.status === "soon" ? " (coming soon)" : ""}: ${plain(p.line)}`),
    "",
    "## Guides",
    ...posts.map((p) => `- [${plain(p.title)}](${u(postHref(p.slug))})`),
    "",
    "## Company",
    `- [About](${u(routes.about)})`,
    `- [Contact](${u(routes.contact)})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
