import Link from "next/link";
import { groups, servicesIn, serviceHref } from "@/content/services";
import { servicesHome as c } from "@/content/home";
import { routes } from "@/content/links";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/Arrow";
import { samples } from "./ServiceSamples";
import { ServicesScroller, type ScrollerGroup } from "./ServicesScroller";

/** Home services: 6 groups. Desktop = sticky list + sample work that changes as you scroll. */
export function Services() {
  const items: ScrollerGroup[] = groups.map((g) => {
    const Sample = samples[g.id];
    const s = c.samples[g.id];
    return {
      id: g.id,
      name: g.name,
      line: g.line,
      caption: `${c.sampleNote}: ${s.business}, ${s.place}`,
      services: servicesIn(g.id).map((sv) => ({ name: sv.name, href: serviceHref(sv.slug) })),
      sample: <Sample />,
    };
  });

  return (
    <section id="services" aria-labelledby="services-title" className="py-[var(--section)]">
      <div className="container-site">
        <SectionHeading id="services-title" strong={c.title} quiet={c.quiet} intro={c.intro} />
        <ServicesScroller groups={items} />
        <Link href={routes.services} className="mt-14 inline-flex items-center gap-2 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-brand">
          {c.allLink} <Arrow />
        </Link>
      </div>
    </section>
  );
}
