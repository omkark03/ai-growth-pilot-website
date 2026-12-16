// Home page content. Edit text here, not inside components.
// [[...]] = placeholder to be replaced with real info (shows yellow in preview).

export const hero = {
  status: "Taking new clients for [[January 2027]]",
  lineLight: "We help local businesses",
  lineBold: "get found, called and booked.",
  sub: "Websites, Google, ads and AI follow-up from one small team that knows local business in Canada and the US. Every piece is built to work with the others, starting with your website.",
  primary: { label: "Book a free call", href: "/contact" },
  phone: { label: "or call [[+1 (000) 000-0000]]", href: "tel:+10000000000" },
  proof: ["Canadian-owned", "Websites + marketing under one roof", "Reply within [[one business day]]"],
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

export const work = {
  title: "Sites we've built.",
  quiet: "Real businesses, real results.",
  // Replace with real screenshots (asset R4) in /public/work. Until then: labelled frames.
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

export const services = {
  title: "Everything you need.",
  quiet: "One team, working together.",
  intro: "Start with what you need. Every service plugs into your website, so nothing is set up twice.",
  lead: {
    id: "websites",
    name: "Website design",
    line: "A fast, clear website that turns visitors into calls and bookings.",
    points: ["Designed for phones first", "Loads in under [[2]] seconds", "Contact form, calls and WhatsApp built in", "Ready for Google from day one"],
    href: "/services#websites",
    cta: "See website design",
  },
  list: [
    { id: "local-seo", name: "Local SEO + Google profile", line: "Show up when people nearby search for what you do.", href: "/services#local-seo" },
    { id: "google-ads", name: "Google Ads", line: "Calls from people ready to buy, with every dollar tracked.", href: "/services#google-ads" },
    { id: "meta-ads", name: "Facebook + Instagram ads", line: "Reach locals before they start searching.", href: "/services#meta-ads" },
    { id: "reviews", name: "Reviews", line: "A simple way to ask every happy customer for a review.", href: "/services#reviews" },
    { id: "social", name: "Social media", line: "Regular posts that look like you, not a template.", href: "/services#social" },
    { id: "ai-follow-up", name: "AI follow-up", line: "Every call and message answered in a minute, day or night.", href: "/ai-chatbot" },
  ],
};

export const journey = {
  title: "Follow one customer",
  quiet: "from search to booked.",
  intro: "This is what we build for you. Every step works from the same website.",
  steps: [
    { name: "They search", body: "Someone nearby looks for your service on Google or Maps. Local SEO and ads put you in front of them." },
    { name: "They land on your site", body: "It loads fast on their phone and answers the questions they have, so they don't hit back." },
    { name: "They call or message", body: "One tap to call, WhatsApp or fill a short form, any time of day." },
    { name: "You reply in a minute", body: "The AI assistant answers right away, collects the details and sends them to you." },
    { name: "They book", body: "A new customer, and a review request goes out after the job." },
  ],
};

export const included = {
  title: "Included with",
  quiet: "every website.",
  intro: "No surprise add-ons for the basics. Every site we build comes with these.",
  items: [
    "Mobile-first design",
    "Fast, secure hosting setup",
    "Contact form sent to your email",
    "Automatic reply to every enquiry",
    "Google Analytics + Search Console",
    "Basic SEO for every page",
    "Cookie consent (Canada + US ready)",
    "[[30]] days of free fixes after launch",
  ],
  email: {
    from: "Your website",
    subject: "New enquiry: kitchen sink leak",
    time: "9:42 PM",
    fields: [
      ["Name", "[[Sample: Priya S.]]"],
      ["Phone", "[[Sample number]]"],
      ["Needs", "Leak under kitchen sink, can do tomorrow morning"],
      ["Came from", "Google Maps"],
    ],
  },
};

export const assistant = {
  title: "Every call,",
  quiet: "answered.",
  intro: "Most enquiries come after hours. Your AI assistant replies in your words, collects the details and hands the lead to you, ready to book.",
  points: ["Answers from your own info, nothing made up", "Hands off to you for anything it can't answer", "Works on your website and WhatsApp"],
  cta: { label: "See how it works", href: "/ai-chatbot" },
  chat: [
    { from: "them", text: "Hi, do you do emergency plumbing on weekends?" },
    { from: "bot", text: "Yes, we cover weekends across [[Mississauga and Brampton]]. What's going on?" },
    { from: "them", text: "Water leaking under the kitchen sink." },
    { from: "bot", text: "Thanks. Can I get your name and number? [[Mike]] will call you back within 15 minutes." },
  ],
};

export const report = {
  title: "Know what's working.",
  quiet: "Every month, in plain words.",
  intro: "A short monthly report: what came in, where it came from, and what we'll do next. No jargon, no vanity numbers.",
  month: "[[Sample month]]",
  metrics: [
    { label: "Calls from Google", value: "[[00]]" },
    { label: "Website enquiries", value: "[[00]]" },
    { label: "Direction requests", value: "[[00]]" },
    { label: "New reviews", value: "[[00]]" },
  ],
  next: "Next month: [[add service-area pages for Brampton and Oakville]].",
};

export const reviews = {
  title: "What clients say.",
  quiet: "[[Real reviews go here]]",
  items: [
    { quote: "[[A real quote from a client, up to 40 words, about a result they got.]]", name: "[[Name]]", biz: "[[Business, City]]" },
    { quote: "[[A real quote from a client, up to 40 words, about working with the team.]]", name: "[[Name]]", biz: "[[Business, City]]" },
    { quote: "[[A real quote from a client, up to 40 words, about speed or support.]]", name: "[[Name]]", biz: "[[Business, City]]" },
  ],
};

export const switching = {
  title: "Switching is easy.",
  quiet: "We do the heavy lifting.",
  steps: [
    { name: "We look at what you have", body: "A free review of your site, Google profile and ads. You keep everything that works." },
    { name: "We build and move it", body: "New site, same domain and email. We move your content and keep your Google rankings safe." },
    { name: "You approve, we launch", body: "You see it before it goes live. Launch takes [[about 2 weeks]] from your OK." },
  ],
};

export const plans = {
  title: "Ways to start.",
  quiet: "Pick one, add more later.",
  items: [
    { name: "Website", for: "You need a site that brings in work.", points: ["Up to [[6]] pages", "Contact form + auto-reply", "Google-ready setup"], price: "From [[$0,000]]", cta: "Start with a website" },
    { name: "Website + local growth", for: "You want to show up on Google and Maps.", points: ["Everything in Website", "Google profile setup", "Local SEO for [[3]] areas"], price: "From [[$0,000]] + [[$000]]/mo", cta: "Get found locally", featured: true },
    { name: "Growth partner", for: "You want one team running it all.", points: ["Website, SEO and ads", "AI follow-up assistant", "Monthly report + call"], price: "From [[$0,000]]/mo", cta: "Talk to us" },
  ],
};

export const meet = {
  title: "Partners,",
  quiet: "not vendors.",
  body: "[[I'm Amit Parmar, founder of AI Growth Pilot in Toronto. I've spent years building technology for businesses, and I started this agency so local owners get the same quality of website and marketing as the big brands, from someone who picks up the phone.]]",
  name: "Amit Parmar",
  role: "Founder, AI Growth Pilot",
  cta: { label: "More about us", href: "/about" },
};

export const faq = {
  title: "Questions,",
  quiet: "answered.",
  items: [
    { q: "How long does a new website take?", a: "[[About 2 to 3 weeks from the day we have your content. You see a preview before anything goes live.]]" },
    { q: "Do I have to sign a long contract?", a: "[[No. Websites are a one-time project. Monthly services are month to month after the first 3 months.]]" },
    { q: "Will I own my website?", a: "[[Yes. Once it's paid for, the site, content and domain are yours.]]" },
    { q: "Can you work with my current website?", a: "[[Often, yes. We review it first and tell you honestly if it's worth keeping.]]" },
    { q: "Which areas do you serve?", a: "[[Businesses across Canada and the US, with most clients in the Greater Toronto Area.]]" },
    { q: "How does the AI assistant know what to say?", a: "It only answers from the information you give us, like your services, hours and prices. Anything else goes straight to you." },
  ],
};

export const finalCta = {
  title: "Let's look at your business",
  quiet: "together.",
  body: "A free 20-minute call. We'll look at your website and Google profile and tell you the three things we'd fix first.",
  primary: { label: "Book a free call", href: "/contact" },
  secondary: { label: "Check your growth", href: "#check" },
};

// Section order on the Home page (all built)
export const homeSections = [
  "hero", "work", "problems", "services", "journey", "included", "assistant", "report",
  "reviews", "switching", "plans", "meet", "faq", "cta",
] as const;
