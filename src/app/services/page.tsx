import type { Metadata } from "next";
import Link from "next/link";
import { groups, servicesIn, serviceHref } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/Arrow";
import { ReelLink } from "@/components/ReelLink";

export const metadata: Metadata = {
  title: "Services | AI Growth Pilot",
  description: "Website design, local SEO, social media, ads, branding and AI automation for local businesses.",
};

export default function ServicesPage() {
  return (
    <div className="container-site py-16 sm:py-24">
      <SectionHeading as="h1" size="h1" strong="Our {{services.}}" quiet="Everything a local business needs to grow." />
      <div className="mt-16 grid gap-20">
        {groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`g-${g.id}`} className="grid gap-8 border-t border-line pt-10 lg:grid-cols-[18rem_1fr]">
            <div>
              <h2 id={`g-${g.id}`} className="font-display text-h2 font-semibold">
                {g.name}
              </h2>
              <p className="mt-3 text-body text-ink-2">{g.line}</p>
            </div>
            <ul className="grid gap-4 md:grid-cols-2">
              {servicesIn(g.id).map((s) => (
                <li key={s.slug} className="flex flex-col rounded-lg border border-line bg-surface p-6">
                  <Link href={serviceHref(s.slug)} className="group">
                    <h3 className="flex items-center justify-between gap-3 font-display text-h3 font-semibold">
                      {s.name}
                      <Arrow className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </h3>
                    <p className="mt-2 text-body text-ink-2">{s.line}</p>
                  </Link>
                  <div className="mt-auto pt-5">
                    <ReelLink reel={s.reel} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
