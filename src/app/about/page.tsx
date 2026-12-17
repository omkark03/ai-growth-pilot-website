import type { Metadata } from "next";
import Image from "next/image";
import { about as c } from "@/content/about";
import { routes, extProps } from "@/content/links";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";

export const metadata: Metadata = {
  title: "About | AI Growth Pilot",
  description: "Who we are and how we help small and growing businesses get found, called and booked.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container-site grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.1fr]">
        <SectionHeading as="h1" size="h1" strong={c.title} quiet={c.quiet} intro={<T>{c.intro}</T>} />
        <div className="media-reveal parallax relative aspect-[3/2] overflow-hidden rounded-xl">
          <Image src={c.photo.src} alt={c.photo.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section aria-labelledby="story" className="container-site grid gap-10 border-t border-line py-16 lg:grid-cols-[18rem_1fr]">
        <h2 id="story" className="font-display text-h2 font-semibold">
          {c.story.title}
        </h2>
        <div className="grid max-w-2xl gap-5 text-lead text-ink-2">
          {c.story.paragraphs.map((p, i) => (
            <p key={i}>
              <T>{p}</T>
            </p>
          ))}
        </div>
      </section>

      <section aria-label="In numbers" className="container-site py-10">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">
          {c.numbers.map((n) => (
            <div key={n.label} className="bg-surface p-6 sm:p-8">
              <dd className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.03em]">
                <T>{n.value}</T>
              </dd>
              <dt className="mt-2 text-small text-ink-2">
                <T>{n.label}</T>
              </dt>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="values" className="container-site py-16">
        <h2 id="values" className="font-display text-h2 font-semibold">
          How we work
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {c.values.map((v) => (
            <li key={v.name} className="border-t-2 border-brand pt-5">
              <h3 className="font-display text-h3 font-semibold">
                <T>{v.name}</T>
              </h3>
              <p className="mt-2 text-body text-ink-2">
                <T>{v.body}</T>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="areas" className="container-site grid gap-8 border-t border-line py-16 lg:grid-cols-[18rem_1fr]">
        <h2 id="areas" className="font-display text-h2 font-semibold">
          {c.areas.title}
        </h2>
        <div>
          <p className="max-w-2xl text-lead text-ink-2">
            <T>{c.areas.body}</T>
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-body font-medium">
            {c.areas.list.map((a) => (
              <li key={a}>
                <T>{a}</T>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site pb-[var(--section)] pt-8">
        <div className="rounded-xl bg-bg-alt px-6 py-14 text-center sm:px-12">
          <h2 className="mx-auto max-w-2xl font-display text-h2 font-semibold"><T>{c.cta.title}</T></h2>
          <p className="mx-auto mt-4 max-w-xl text-lead text-ink-2">{c.cta.body}</p>
          <ButtonLink href={routes.book} {...extProps(routes.book)} size="lg" className="mt-8">
            {c.cta.label} <Arrow />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
