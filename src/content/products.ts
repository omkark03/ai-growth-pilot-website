// Products: edit names and text here. Each product gets its own page at /products/<slug>.
// [[...]] = dummy text to replace before launch (search the content files for "[[").

export type Product = {
  slug: string;
  /** Which UI mock to draw (components/ProductShot.tsx) */
  shot: "inbox" | "chat";
  name: string;
  line: string;
  intro: string;
  features: { name: string; body: string }[];
  cta: string;
};

export const productsIntro = {
  title: "Our {{products.}}",
  quiet: "Tools we built for local businesses.",
  intro: "[[We kept building the same tools for clients, so we turned them into products. Simple, fairly priced, and set up for you.]]",
};

export const products: Product[] = [
  {
    slug: "leaddesk",
    shot: "inbox",
    name: "[[LeadDesk]]",
    line: "[[Every lead from your website, Google and WhatsApp in one inbox, with reminders so nobody waits.]]",
    intro: "[[LeadDesk collects every enquiry in one place, tells you where it came from, and nudges you until someone replies. No more lost form emails or forgotten WhatsApps.]]",
    features: [
      { name: "[[One inbox]]", body: "[[Website forms, Google, Facebook and WhatsApp leads land in one list.]]" },
      { name: "[[Reply reminders]]", body: "[[A nudge on your phone if a lead waits more than 10 minutes.]]" },
      { name: "[[Know what works]]", body: "[[See which channel brings the jobs, not just the clicks.]]" },
    ],
    cta: "Book a demo",
  },
  {
    slug: "replypilot",
    shot: "chat",
    name: "[[ReplyPilot]]",
    line: "[[An AI assistant that answers customers on your site and WhatsApp, day and night, and books them in.]]",
    intro: "[[ReplyPilot answers questions from your own information, collects the details and books the appointment. Anything it can't answer goes straight to you.]]",
    features: [
      { name: "[[Answers in seconds]]", body: "[[Trained on your services, hours and prices. Nothing made up.]]" },
      { name: "[[Books appointments]]", body: "[[Connects to your calendar and sends reminders.]]" },
      { name: "[[Hands off to you]]", body: "[[Hard questions come to your phone with the full chat.]]" },
    ],
    cta: "Book a demo",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productHref = (slug: string) => `/products/${slug}`;
