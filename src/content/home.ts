// Home page content. Edit text here, not inside components.
// [[...]] = placeholder to be replaced with real info.

export const hero = {
  eyebrow: "Websites + local marketing for businesses in Canada and the US",
  title: "Your website should bring you customers, not just look nice.",
  titleAccent: "bring you customers",
  sub: "We design fast, clear websites and run the Google, reviews and ads work around them, so more people find you, trust you and get in touch.",
  ctas: {
    primary: { label: "Book a free call", href: "/contact" },
    secondary: { label: "See our work", href: "#work" },
  },
  points: ["Website design", "Local SEO + Google profile", "Ads that get calls"],
};

export const growthCheck = {
  title: "Check your growth",
  sub: "Free. Takes about a minute. No sign-up.",
  fields: {
    website: { label: "Your website", placeholder: "yourbusiness.com" },
    gbp: { label: "Google Business name or link", placeholder: "Business name, city" },
  },
  button: "Check my growth",
  // Shown after submit until the real audit is connected
  sample: {
    note: "Sample result for preview only. The live check will scan the real site and Google profile.",
    score: 64,
    rows: [
      { label: "Website", value: 58 },
      { label: "Google profile", value: 71 },
      { label: "Reviews", value: 66 },
      { label: "Local SEO", value: 52 },
      { label: "AI search", value: 40 },
    ],
    cta: "Email me the full report",
  },
};

export const trust = {
  label: "Trusted by local businesses across [[Ontario and the US]]",
  // Replace with real client logos (SVG/PNG, with permission) OR real numbers.
  logos: ["[[Client logo]]", "[[Client logo]]", "[[Client logo]]", "[[Client logo]]", "[[Client logo]]", "[[Client logo]]"],
  stats: [
    { value: "[[00+]]", label: "websites launched" },
    { value: "[[0.0★]]", label: "average Google rating" },
    { value: "[[00]]", label: "cities served" },
  ],
};

// Full planned section list for the Home page (built ones are marked done).
export const homeSections = [
  { id: "header", name: "Header + menu", done: true },
  { id: "hero", name: "Hero + Check your growth tool", done: true },
  { id: "trust", name: "Trust strip (logos or numbers)", done: true },
  { id: "problems", name: "Why local businesses lose customers online", done: false },
  { id: "services", name: "Services (website design first, then growth)", done: false },
  { id: "work", name: "Selected work / portfolio", done: false },
  { id: "results", name: "What you get (outcomes we track)", done: false },
  { id: "process", name: "How we work (4 steps)", done: false },
  { id: "products", name: "Product highlight", done: false },
  { id: "packages", name: "Ways to start (packages / offers)", done: false },
  { id: "reviews", name: "Client reviews", done: false },
  { id: "meet", name: "Meet Amit (short, links to About)", done: false },
  { id: "faq", name: "FAQ", done: false },
  { id: "cta", name: "Final call to action", done: false },
  { id: "footer", name: "Footer + cookie consent + chat button", done: false },
];
