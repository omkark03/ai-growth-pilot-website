// Home page content. Edit text here, not inside components.
// [[...]] = placeholder to be replaced with real info.

export const hero = {
  badge: "Taking new clients for [[January 2027]]",
  // Three headline lines: strong, brand colour, quiet
  lines: ["Websites that win", "local customers.", "Then we keep them coming."],
  sub: "We design fast, clear websites for local businesses in Canada and the US, then run the Google, reviews and ads work that brings in calls and bookings.",
  ctas: {
    primary: { label: "Book a free call", href: "/contact" },
    secondary: { label: "See our work", href: "#showcase" },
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

// Work showcase strip under the hero. Replace each with a real project
// screenshot (1600x1000 JPG/WebP in /public/work) once available.
export const showcase = {
  rowA: [
    { name: "[[Dental clinic]]", type: "Website", tone: "tint" },
    { name: "[[Plumbing company]]", type: "Website + Local SEO", tone: "alt" },
    { name: "[[Restaurant]]", type: "Website + Google profile", tone: "brand" },
    { name: "[[Real estate agent]]", type: "Landing page + Ads", tone: "tint" },
    { name: "[[Hair salon]]", type: "Website + Booking", tone: "alt" },
  ],
  rowB: [
    { name: "[[Law firm]]", type: "Website", tone: "alt" },
    { name: "[[Fitness studio]]", type: "Website + Meta ads", tone: "brand" },
    { name: "[[HVAC contractor]]", type: "Google Ads", tone: "tint" },
    { name: "[[Cafe]]", type: "Website + Reviews", tone: "alt" },
    { name: "[[Auto repair]]", type: "Website + Local SEO", tone: "tint" },
  ],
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

export const problems = {
  title: "Most local websites look fine.",
  titleQuiet: "They just don't bring in customers.",
  intro: "These are the four leaks we see most often. Each one quietly sends customers to a competitor.",
  items: [
    {
      kind: "rank",
      title: "Nobody finds you on Google",
      body: "When people nearby search for what you do, you show up on page two, or not at all.",
      fix: "Local SEO and a fully set-up Google profile.",
    },
    {
      kind: "speed",
      title: "Visitors leave in seconds",
      body: "A slow, confusing site on a phone makes people hit back before they read a word.",
      fix: "A fast, clear website built to get calls.",
    },
    {
      kind: "missed",
      title: "Leads slip through the cracks",
      body: "Calls after hours go to voicemail and form messages sit unanswered until the next day.",
      fix: "Instant replies with an AI assistant and follow-ups.",
    },
    {
      kind: "reviews",
      title: "Reviews are few and old",
      body: "A handful of reviews from last year makes a new customer pick the business next door.",
      fix: "A simple system that asks every happy customer.",
    },
  ],
  closing: { lead: "Sound familiar?", link: "Check your score in a minute", href: "#check" },
};

// Full planned section list for the Home page (built ones are marked done).
export const homeSections = [
  { id: "header", name: "Header + menu", done: true },
  { id: "hero", name: "Hero + Check your growth tool", done: true },
  { id: "showcase", name: "Work showcase strip (moving project screenshots)", done: true },
  { id: "trust", name: "Trust strip (logos or numbers)", done: true },
  { id: "problems", name: "Why local businesses lose customers online", done: true },
  { id: "services", name: "Services (website design first, then growth)", done: false },
  { id: "work", name: "Selected work / case studies", done: false },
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
