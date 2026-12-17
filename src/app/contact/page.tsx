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
        <div>
          <SectionHeading as="h1" size="h1" strong={c.title} intro={c.intro} />
          <ul id="book" className="anchor mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {ways.map(({ Icon, label, detail, href, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4 rounded-lg border border-line bg-surface px-5 py-3.5 transition-colors hover:border-ink-3">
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
        <ContactForm />
      </div>

      <section aria-labelledby="next" className="mt-16 border-t border-line pt-10">
        <h2 id="next" className="font-display text-h2 font-semibold">
          What happens next
        </h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-3">
          {c.next.map((n, i) => (
            <li key={n.name}>
              <p className="font-display text-small font-semibold text-ink-3">Step {i + 1}</p>
              <h3 className="mt-1 font-display text-h3 font-semibold">{n.name}</h3>
              <p className="mt-2 text-body text-ink-2">{n.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
