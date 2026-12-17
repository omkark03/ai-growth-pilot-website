import Image from "next/image";
import Link from "next/link";
import { meet as c } from "@/content/home";
import { routes, extProps } from "@/content/links";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";

/** "A note from Amit": letter + pinned photo + a small booking card. */
export function Meet() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-[var(--section)]">
      <div className="container-site grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* Pinned print */}
        <div className="relative mx-auto w-full max-w-[34rem] lg:mx-0">
          <figure className="relative rotate-[-2.5deg] bg-white p-3 pb-12 shadow-lg">
            <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[3deg] bg-[#e9e2d4]/80 shadow-sm" />
            <div className="media-reveal parallax relative aspect-[4/3] overflow-hidden">
              <Image src={c.photo.src} alt={c.photo.alt} fill sizes="(min-width: 1024px) 540px, 90vw" className="object-cover object-[30%_50%]" />
            </div>
            <figcaption className="absolute bottom-3 left-4 font-[family-name:var(--font-sign)] text-[26px] text-ink-2">Toronto, ON</figcaption>
          </figure>

          {/* Booking card */}
          <div className="relative -mt-10 ml-auto w-[min(20rem,90%)] rounded-lg border border-line bg-surface p-5 shadow-lg lg:-mr-10">
            <div className="flex items-center gap-3">
              <span className="relative size-11 overflow-hidden rounded-full">
                <Image src={c.photo.src} alt="" fill sizes="44px" className="origin-[37%_30%] scale-[2.6] object-cover object-left" />
              </span>
              <span>
                <span className="block font-display text-[17px] font-semibold">{c.booking.title}</span>
                <span className="text-tiny text-ink-3">{c.booking.meta}</span>
              </span>
            </div>
            <p className="mt-4 text-tiny text-ink-3">{c.booking.lead}</p>
            <ul className="mt-2 grid grid-cols-3 gap-2">
              {c.booking.slots.map((s) => (
                <li key={s}>
                  <Link href={routes.book} {...extProps(routes.book)} className="block rounded-sm border border-line py-2 text-center text-small font-medium hover:border-brand hover:text-brand">
                    <T>{s}</T>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={routes.book} {...extProps(routes.book)} className="mt-3 flex h-11 items-center justify-center gap-2 rounded-full bg-brand text-small font-semibold text-brand-ink hover:bg-brand-deep">
              {c.booking.cta} <Arrow />
            </Link>
          </div>
        </div>

        {/* Letter */}
        <div className="paper rounded-xl border border-line p-8 shadow-md sm:p-12">
          <p className="text-small text-ink-3">{c.kicker}</p>
          <h2 id="about-title" className="mt-3 font-display text-h2 font-semibold">
            <span className="block"><T>{c.title}</T></span>
            <span className="block text-ink-3">{c.quiet}</span>
          </h2>
          <div className="mt-8 grid gap-4 text-lead text-ink-2">
            {c.letter.map((p, i) => (
              <p key={i}>
                <T>{p}</T>
              </p>
            ))}
          </div>
          <p className="mt-8 font-[family-name:var(--font-sign)] text-[44px] leading-none text-ink">{c.signature}</p>
          <p className="mt-2 text-small text-ink-2">{c.role}</p>
          <Link href={c.more.href} className="mt-8 inline-flex items-center gap-2 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-brand">
            {c.more.label} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
