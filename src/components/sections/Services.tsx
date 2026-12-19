import { groups, servicesIn, serviceHref } from "@/content/services";
import { servicesHome as c } from "@/content/home";
import { routes } from "@/content/links";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { samples } from "./ServiceSamples";
import { ServicesScroller, type ScrollerGroup } from "./ServicesScroller";

/** Home services: 6 groups. Desktop = sticky list + one sticky phone whose screen changes as you scroll. */
export function Services() {
  const items: ScrollerGroup[] = groups.map((g) => {
    const Screen = samples[g.id];
    return {
      id: g.id,
      name: g.name,
      line: g.line,
      services: servicesIn(g.id).map((sv) => ({ name: sv.name, href: serviceHref(sv.slug) })),
      sample: <Screen />,
    };
  });

  return (
    <section id="services" aria-labelledby="services-title" className="overflow-x-clip py-[var(--section)]">
      <div className="container-site">
        <SectionHeading id="services-title" strong={c.title} quiet={c.quiet} intro={c.intro} />
        <ServicesScroller groups={items} all={{ label: c.allLink, href: routes.services }} />
      </div>
    </section>
  );
}
