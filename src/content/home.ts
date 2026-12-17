// Home page content. Edit text here, not inside components.
// [[...]] = placeholder to be replaced with real info (shows yellow in preview).

export const hero = {
  lineLight: "We help growing businesses",
  lineBold: "get {{found, called and booked.}}",
  sub: "Websites, Google, ads and AI follow-up from one team that knows small and mid-sized business in Canada and the US.",
  scene: "A 3D origami eagle, our logo, flying upward along a glowing growth arrow",
  call: { lead: "Rather talk?", label: "Book a free call" },
  // Floating cards next to the 3D eagle. Illustrative, not real client data.
  cards: {
    missed: { title: "Missed call · 9:42 PM", steps: ["Auto text sent", "Booked for Thu, 3 PM"] },
    review: { name: "[[Sarah M.]]", text: "[[Found them on Google, booked the same day.]]", when: "Just now" },
    score: { label: "Growth score", from: 64, to: 82 },
  },
};

// KPI strip under the hero. Dummy numbers (Omkar edits later); they count up on scroll.
export const kpis = [
  { value: "[[12+]]", label: "Years of experience" },
  { value: "[[180+]]", label: "Projects delivered" },
  { value: "[[60+]]", label: "Clients served" },
  { value: "[[4.9]]", label: "Average Google rating" },
];

// Under the hero: who we are in one bold line (NoGood-style) + AI search as the lead offer.
export const positioning = {
  label: "Why AI Growth Pilot",
  line: "Not another agency. {{Your growth team.}}",
  body: "One small team that builds your website, gets you found and follows up every lead, with AI doing the busywork. You get one plan, one report and one person to call.",
  ai: {
    label: "New: AI search",
    title: "Be the business {{AI recommends.}}",
    body: "People now ask ChatGPT, Gemini and Google's AI for the best plumber, dentist or salon near them. We make sure your name is in the answer.",
    link: "How AI search works",
    // Drawn chat, illustrative only
    prompt: "Who's the best emergency plumber in Mississauga?",
    answerIntro: "Here are three well reviewed options near you:",
    answers: ["[[Your business]] · 4.9 stars, open 24/7", "[[Competitor A]] · 4.6 stars", "[[Competitor B]] · 4.4 stars"],
  },
  cta: "Get your free 2027 growth plan",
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
  title: "Results for our {{clients.}}",
  quiet: "Real businesses, real numbers.",
  note: "Hover to pause.",
  // Dummy results for layout. Replace with real client results and screenshots (asset R4, /public/work).
  rowA: [
    { name: "[[Bright Smile Dental]]", type: "Website", result: "[[+62% calls in 4 months]]", tone: "tint" },
    { name: "[[Northline Plumbing]]", type: "Website + Local SEO", result: "[[#1 in Maps for 'plumber Mississauga']]", tone: "alt" },
    { name: "[[Saffron Table]]", type: "Website + Google profile", result: "[[3x online orders]]", tone: "brand" },
    { name: "[[Priya Shah, Realtor]]", type: "Landing page + Ads", result: "[[48 seller leads in 60 days]]", tone: "tint" },
    { name: "[[Studio Nine Salon]]", type: "Website + Booking", result: "[[+120 bookings a month]]", tone: "alt" },
  ],
  rowB: [
    { name: "[[Hart & Cole Law]]", type: "Website", result: "[[2x consultation requests]]", tone: "alt" },
    { name: "[[CoreFit Studio]]", type: "Website + Meta ads", result: "[[$14 per trial sign-up]]", tone: "brand" },
    { name: "[[ClearAir HVAC]]", type: "Google Ads", result: "[[5.1x return on ad spend]]", tone: "tint" },
    { name: "[[Harbour & Bean]]", type: "Branding + Reviews", result: "[[4.2 to 4.8 stars]]", tone: "alt" },
    { name: "[[Lakeview Physio]]", type: "AI follow-up", result: "[[0 missed calls after hours]]", tone: "tint" },
  ],
};

export const problems = {
  title: "A day of {{lost customers.}}",
  titleQuiet: "Most owners never see it happen.",
  intro: "One ordinary day for a small business, and every place a customer quietly slipped away.",
  // kind decides which phone screen is drawn next to the moment
  moments: [
    {
      time: "9:10 AM",
      kind: "search",
      title: "Someone nearby searches for you",
      body: "\"Plumber near me.\" Three competitors show up in Maps. You're on page two.",
      fix: "Local SEO and a fully set-up Google profile put you in the top three.",
    },
    {
      time: "11:30 AM",
      kind: "slow",
      title: "A visitor opens your site on their phone",
      body: "Six seconds of white screen. They hit back before your page even loads.",
      fix: "A fast, clear website that loads in under 2 seconds.",
    },
    {
      time: "9:42 PM",
      kind: "missed",
      title: "A call comes in after hours",
      body: "It goes to voicemail. Nobody calls back until tomorrow. They've already booked someone else.",
      fix: "AI follow-up texts them back within a minute, day or night.",
    },
    {
      time: "Next week",
      kind: "reviews",
      title: "They compare reviews",
      body: "You: 3.9 stars, last review 8 months ago. Next door: 4.8 stars and 212 reviews.",
      fix: "A simple system that asks every happy customer for a review.",
    },
  ],
  closing: { lead: "Sound familiar?", link: "Check your score in a minute", href: "#check" },
};

export const servicesHome = {
  title: "Everything you {{need.}}",
  quiet: "One team, working together.",
  intro: "Real work, by group. Pick a group to see what we'd do for a business like yours.",
  sampleNote: "Sample project",
  // One sample business per group (shown next to it). Not real clients.
  samples: {
    websites: { business: "Northline Plumbing", place: "Mississauga" },
    "get-found": { business: "Bright Smile Dental", place: "Oakville" },
    social: { business: "Studio Nine Salon", place: "Toronto" },
    "ads-leads": { business: "Priya Shah, Realtor", place: "Brampton" },
    brand: { business: "Harbour & Bean", place: "Toronto" },
    ai: { business: "Lakeview Physio", place: "Burlington" },
  },
  allLink: "See all services",
};

export const productsHome = {
  title: "Our {{products.}}",
  quiet: "Built for small and growing businesses.",
  allLink: "See all products",
};

export const journey = {
  title: "Follow {{one customer}}",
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

export const report = {
  title: "Know {{what's working.}}",
  quiet: "Every month, in plain words.",
  intro: "On the first of every month you get a short report: what came in, where it came from, and what we'll do next. No jargon, no vanity numbers.",
  sampleNote: "Sample report",
  email: { from: "Amit Parmar", subject: "Your November growth report", file: "growth-report-nov.pdf", date: "Dec 1" },
  business: "[[Northline Plumbing]]",
  month: "November 2026",
  // Calls + enquiries per month (sample data)
  trend: [
    { m: "Jun", v: 18 },
    { m: "Jul", v: 22 },
    { m: "Aug", v: 27 },
    { m: "Sep", v: 31 },
    { m: "Oct", v: 42 },
    { m: "Nov", v: 49 },
  ],
  sources: [
    { label: "Google Maps", pct: 46 },
    { label: "Website", pct: 31 },
    { label: "Ads", pct: 23 },
  ],
  did: ["Added service pages for Brampton and Oakville", "Replied to 9 new reviews", "Fixed slow images on the home page"],
  next: ["Start a Google Ads test for drain cleaning", "Ask last month's 30 customers for reviews", "Add a winter emergency page"],
  video: "3-min walkthrough from Amit",
};

export const reviews = {
  title: "What clients {{say.}}",
  quiet: "On Google, where it counts.",
  // Set to false once these are replaced with real Google reviews. While true, a "Sample reviews" note shows.
  isSample: true,
  rating: "[[4.9]]",
  count: "[[37]]",
  items: [
    { name: "[[Daniel K.]]", meta: "[[Local Guide · 41 reviews]]", when: "[[2 weeks ago]]", text: "[[Our phone actually rings now. We went from page two to the top three in Maps in about three months, and Amit explains everything in plain English.]]" },
    { name: "[[Meera P.]]", meta: "[[6 reviews]]", when: "[[1 month ago]]", text: "[[New website was live in two weeks. Clean, fast, and customers keep telling us how easy it is to book.]]" },
    { name: "[[Chris L.]]", meta: "[[Local Guide · 112 reviews]]", when: "[[1 month ago]]", text: "[[The missed-call text back alone paid for itself in the first week.]]" },
    { name: "[[Aisha R.]]", meta: "[[3 reviews]]", when: "[[2 months ago]]", text: "[[Honest, quick to reply and no long contract. They told us what NOT to spend money on, which I appreciated.]]", reply: "[[Thank you Aisha, it's been a pleasure working with your team!]]" },
    { name: "[[Tom B.]]", meta: "[[18 reviews]]", when: "[[2 months ago]]", text: "[[Reviews went from 14 to 60-something. Simple system, works every time.]]" },
    { name: "[[Nadia F.]]", meta: "[[Local Guide · 27 reviews]]", when: "[[3 months ago]]", text: "[[We'd been burned by two agencies before. The monthly report shows exactly where every call came from. Finally feels like a partner.]]" },
    { name: "[[Ravi S.]]", meta: "[[9 reviews]]", when: "[[3 months ago]]", text: "[[Instagram finally looks like us. Bookings from DMs every week now.]]" },
    { name: "[[Jen W.]]", meta: "[[4 reviews]]", when: "[[4 months ago]]", text: "[[Professional, fast, and they pick up the phone.]]" },
  ],
};

export const switching = {
  title: "Switching is {{easy.}}",
  quiet: "Nothing gets lost.",
  intro: "Drag to see the difference. We move everything that works and fix what doesn't.",
  before: "Before · 2016",
  after: "After",
  checklistTitle: "We carry over",
  // Shown beside the Switching heading (merged from the old "Included" section)
  included: {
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
  },
  checklist: ["Your domain", "Your email", "Your Google profile", "Your reviews", "Your Google rankings (with redirects)", "All your content"],
};

export const plans = {
  title: "Ways to {{start.}}",
  quiet: "Pick one, add more later.",
  items: [
    { name: "Website", for: "You need a site that brings in work.", points: ["Up to [[6]] pages", "Contact form + auto-reply", "Google-ready setup"], price: "From [[$2,500]]", cta: "Start with a website" },
    { name: "Website + local growth", for: "You want to show up on Google and Maps.", points: ["Everything in Website", "Google profile setup", "Local SEO for [[3]] areas"], price: "From [[$2,500]] + [[$750]]/mo", cta: "Get found locally", featured: true },
    { name: "Growth partner", for: "You want one team running it all.", points: ["Website, SEO and ads", "AI follow-up assistant", "Monthly report + call"], price: "From [[$1,500]]/mo", cta: "Talk to us" },
  ],
};

export const meet = {
  kicker: "A note from Amit",
  title: "{{Partners,}}",
  quiet: "not vendors.",
  letter: [
    "[[Hi, I'm Amit.]]",
    "[[I've spent years building technology for big companies. I started AI Growth Pilot because small business owners deserve the same quality of website and marketing, without the agency runaround.]]",
    "[[When you work with us, you talk to me. Not a ticket system, not a new account manager every month.]]",
  ],
  signature: "Amit Parmar",
  role: "Founder, AI Growth Pilot · Toronto",
  photo: { src: "/images/amit-workspace.jpg", alt: "Amit Parmar at his desk in Toronto" },
  booking: {
    title: "Talk to Amit",
    meta: "15 min · Free · Video or phone",
    lead: "Next open slots",
    slots: ["[[Thu 10:00]]", "[[Thu 14:30]]", "[[Fri 11:00]]"],
    cta: "Book 15 min",
  },
  more: { label: "More about us", href: "/about" },
};

export const faq = {
  title: "{{Questions,}}",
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

export const industries = {
  title: "Industries we {{serve.}}",
  quiet: "If customers search for you, we can help.",
  items: [
    { name: "Home services and trades", line: "Plumbers, electricians, HVAC, renovation, cleaning." },
    { name: "Health and clinics", line: "Dental, physio, chiro, medical and vet clinics." },
    { name: "Real estate", line: "Agents, brokerages and property managers." },
    { name: "Restaurants and cafes", line: "Dine-in, takeout, catering and food trucks." },
    { name: "Retail and ecommerce", line: "Shops, online stores, Amazon and Shopify sellers." },
    { name: "Professional services", line: "Law, accounting, insurance and consulting firms." },
    { name: "Education and coaching", line: "Tutoring, training institutes and coaches." },
    { name: "Beauty and wellness", line: "Salons, spas, gyms and studios." },
  ],
};

export const whyUs = {
  title: "Why choose {{us.}}",
  quiet: "What you get that most agencies don't give you.",
  reasons: [
    { name: "One team, everything connected", body: "Website, Google, social, ads and follow-up from the same people, so nothing falls between agencies." },
    { name: "AI built in, not bolted on", body: "Missed-call text back, instant replies and smart follow-ups come as standard, not as an upsell." },
    { name: "A report you can actually read", body: "Every month: calls, leads and bookings, where they came from, and what we do next. In plain words." },
    { name: "You own everything", body: "Your domain, website, Google profile and ad accounts stay in your name. Always." },
    { name: "No long contracts", body: "Month to month after the first 3 months. We keep you by getting results, not by locking you in." },
    { name: "Senior people on your account", body: "You talk to the people doing the work, with Amit overseeing every account." },
  ],
};

export const blogHome = {
  title: "Guides from {{our blog.}}",
  quiet: "Plain-English advice on getting found and winning customers.",
  allLink: "All guides",
};

// Closing call to action before the FAQ footer: the free audit (scrolls back to the hero tool).
export const auditCta = {
  label: "Free business growth audit",
  title: "See where you're losing {{customers.}}",
  body: "Enter your website and Google profile. In about a minute you'll see what's working, what's not and the quickest wins. Free, no sign-up.",
  primary: "Get my free audit",
  secondary: "Book a free call",
};
