import type { Metadata } from "next";
import { CalendarBlank, WhatsappLogo, EnvelopeSimple, Phone } from "@phosphor-icons/react/dist/ssr";
import { contactPage as c } from "@/content/contact";
import { contact, routes } from "@/content/links";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T, plain } from "@/components/ui/T";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact | AI Growth Pilot", description: "Book a free call or send us a message." };

// Where each contact option goes and its icon; labels live in content/contact.ts, links in content/links.ts.
const target = {
  book: { Icon: CalendarBlank, href: routes.book, external: true, fallback: "" },
  whatsapp: { Icon: WhatsappLogo, href: contact.whatsappHref, external: true, fallback: "" },
  email: { Icon: EnvelopeSimple, href: `mailto:${plain(contact.email)}`, external: false, fallback: contact.email },
  phone: { Icon: Phone, href: contact.phoneHref, external: false, fallback: contact.phone },
};
const ways = c.ways.map((w) => ({ ...w, ...target[w.id], detail: w.detail || target[w.id].fallback }));

export default function ContactPage() {
  return (
    <div className="container-site py-10 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        {/* Left column stretches its contact cards so both columns end on the same line */}
        <div className="flex flex-col">
          <SectionHeading as="h1" size="h1" strong={c.title} intro={c.intro} />
          <ul id="book" className="anchor mt-8 grid flex-1 gap-2.5 sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-1">
            {ways.map(({ Icon, label, detail, href, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex h-full items-center gap-4 rounded-lg border border-line bg-surface px-5 py-3.5 transition-colors hover:border-ink-3">
                  <Icon className="size-5 text-brand" aria-hidden />
                  <span>
                    <span className="block font-semibold">{label}</span>
                    <span className="text-small text-ink-2">
                      <T>{detail}</T>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* Right column: form, then the next steps card stretching to line up with the left column */}
        <div className="flex flex-col gap-4">
          <ContactForm />
          <section aria-labelledby="next" className="on-dark relative flex-1 overflow-hidden rounded-xl bg-brand-deep p-6 text-brand-ink sm:px-7 sm:py-6">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-accent/25 blur-[70px]" />
            <h2 id="next" className="relative font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
              {c.nextTitle}
            </h2>
            <ol className="relative mt-5 grid gap-5 sm:grid-cols-3 sm:gap-4">
              {/* line joining the three steps */}
              <span aria-hidden className="absolute left-[15px] top-4 hidden h-px w-[calc(100%-30px)] bg-gradient-to-r from-accent via-cyan/60 to-transparent sm:block" />
              {c.next.map((n, i) => (
                <li key={n.name} className="relative">
                  <span className="grid size-8 place-items-center rounded-full border border-cyan/50 bg-brand-deep font-display text-small font-semibold text-cyan">{i + 1}</span>
                  <p className="mt-3 font-display text-[16px] font-semibold leading-snug">{n.name}</p>
                  <p className="mt-1 text-small text-white/70">{n.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

    </div>
  );
}
