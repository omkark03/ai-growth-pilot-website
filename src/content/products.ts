// Products: edit names and text here. Each product gets its own page at /products/<slug>.
// Lead CRM text and screenshots come from our white-label partner's product page (CodeeyX Lead CRM), rebranded.
// [[...]] = dummy text to replace before launch (search the content files for "[[").

type Img = { src: string; alt: string; w: number; h: number };

export type Plan = { name: string; monthly: string; yearly: string; per: string; note: string; featured?: boolean; points: string[] };

export type Product = {
  slug: string;
  name: string;
  /** Short name for menus */
  short: string;
  /** "soon" adds a Coming soon label. A product with `blocks` gets the full page, otherwise a short one. */
  status: "live" | "soon";
  kicker: string; // small label above the name on cards
  line: string;
  intro: string;
  /** Live products show real screenshots; "soon" products show a drawn mock (components/ProductShot.tsx) */
  images?: { desktop: Img; mobile: Img };
  shot?: "inbox" | "chat";
  /** Main screenshot on every card and page (dark = dark browser bar). The phone from `images` is added when there is one. */
  card?: { desktop: Img; dark?: boolean };
  hero?: { title: string; primary: string; secondary: string };
  chips?: string[];
  featuresTitle?: { label: string; title: string; intro: string };
  features: { name: string; body: string }[];
  /** Image + text blocks, alternating sides */
  blocks?: { label: string; title: string; body: string; image: Img; points?: string[]; steps?: { name: string; body: string }[] }[];
  pricing?: { label: string; title: string; intro: string; yearlyNote: string; plans: Plan[]; allTitle: string; all: string[] };
  faq?: { q: string; a: string }[];
  cta: string;
};

export const productsIntro = {
  title: "Our {{products.}}",
  quiet: "Tools we built for growing businesses.",
  intro: "[[We kept building the same tools for clients, so we turned them into products. Simple, fairly priced, and set up for you.]]",
  soonLabel: "Coming soon",
  faqTitle: "Frequently asked {{questions.}}",
  cta: {
    label: "Free demo",
    title: "See it with {{your own leads.}}",
    body: "Book a free call and we'll walk you through the CRM, set up for your business.",
    primary: "Book a demo",
    secondary: "Run the free growth check",
  },
};

const img = (file: string, alt: string, w: number, h: number, dir = "leads-crm"): Img => ({ src: `/images/products/${dir}/${file}`, alt, w, h });

const leadsCrmFeatures = [
  "Follow-up and reminder system",
  "SIM based calling and call logs",
  "High priority pin",
  "Priority lead dashboard",
  "Public shareable form",
  "WhatsApp template messaging",
  "Document management",
  "Payment management",
  "SMS marketing",
  "Call tracking",
  "Google Sheets integration",
  "Webhook integration",
  "Mobile app access",
  "Google Meet integration",
  "Custom lead form",
  "Web dialer",
  "Call logs sync",
  "Task management",
  "Quotation management",
  "Product management",
  "AI follow-up suggestion",
  "Live chat (team and admin)",
  "AI insights of leads",
  "Email integration and automation",
  "WhatsApp Business API integration",
  "IVR calling integration",
  "RCS messaging integration",
  "Bulk SMS integration",
  "AI search",
  "WhatsApp API portal",
  "WhatsApp shared team inbox",
  "Send and receive WhatsApp messages",
  "CRM user based portal access",
  "Chat assignment to CRM users",
  "Lead linked conversation history",
  "WhatsApp media and document sharing",
  "Approved template management",
  "Bulk WhatsApp campaigns",
  "Automated messages and follow-ups",
  "Chatbot and auto-replies",
  "Message delivery and read-status tracking",
  "WhatsApp campaign analytics",
  "Webhook and API integration",
];

export const products: Product[] = [
  {
    slug: "leads-crm",
    name: "Lead CRM",
    short: "Lead CRM",
    status: "live",
    kicker: "Sales & pipeline intelligence",
    line: "Track every lead, manage your pipeline visually, and close deals 3x faster.",
    intro:
      "Say goodbye to scattered spreadsheets and missed follow-ups. Manage unlimited leads, track progress, chat in real time and automate follow-ups, all from one powerful dashboard.",
    images: {
      desktop: img("dashboard-desktop.webp", "Lead CRM dashboard on desktop: lead totals, today's follow-ups and today's leads", 1600, 900),
      mobile: img("dashboard-mobile.webp", "Lead CRM app on a phone: lead counts and today's follow-ups", 720, 1494),
    },
    card: { desktop: img("dashboard-dark.webp", "Lead CRM dashboard in dark mode: lead totals, today's follow-ups and today's leads", 1600, 839), dark: true },
    hero: { title: "Transform your {{lead management.}}", primary: "See our plans", secondary: "Book a demo" },
    chips: [
      "Unlimited leads",
      "Lead assignment",
      "Real-time chat",
      "Custom labels",
      "Google integration",
      "Advanced reports",
      "Role-based access",
      "Reminder alerts",
      "Mobile friendly",
      "Bulk lead upload",
      "WhatsApp marketing",
      "AI insights",
      "Shareable forms",
      "Cloud-based CRM",
      "Email integration",
      "Data analytics",
      "Follow-up scheduler",
      "Priority leads",
      "Dark and light mode",
      "Android app",
    ],
    featuresTitle: {
      label: "Everything you need",
      title: "Packed with {{powerful features.}}",
      intro: "From basic lead capture to advanced AI-powered automation, built for modern sales teams.",
    },
    features: [
      { name: "Interactive dashboard", body: "Real-time insights with advanced charts and KPI cards. Monitor your team's performance at a glance." },
      { name: "Unlimited lead entries", body: "Capture and manage unlimited leads without restrictions, so no opportunity is ever missed." },
      { name: "Follow-up and reminder system", body: "Automated reminders and follow-up scheduling make sure every lead is nurtured to conversion." },
      { name: "High priority pin system", body: "Pin and prioritise your hottest leads for instant attention and faster closings." },
      { name: "Live chat (team and admin)", body: "Real-time chat inside the CRM between your team and admins for seamless communication." },
      { name: "Colour based labels and status", body: "Visual status labels and custom colour codes to track lead stages and keep teams aligned." },
      { name: "Advanced report management", body: "Detailed reports on lead statuses, team performance and conversion rates." },
      { name: "Google Sheets integration", body: "Auto-sync Facebook leads from Google Sheets for central, real-time lead management." },
      { name: "WhatsApp drip marketing", body: "Cloud API-powered WhatsApp campaigns that nurture leads automatically, at scale." },
      { name: "Public shareable forms", body: "Shareable forms that feed straight into your CRM. Perfect for campaigns and walk-ins." },
      { name: "AI insights of leads", body: "Intelligent lead scoring and AI-powered insights to focus your effort and maximise conversions." },
      { name: "Android app for your team", body: "A native Android app to manage leads, update statuses and chat on the go." },
    ],
    blocks: [
      {
        label: "Listings",
        title: "Manage all your lead sources {{in one place.}}",
        body: "Lead CRM brings leads from Facebook, Instagram, Google Forms, WordPress, WooCommerce, Shopify, Excel, IndiaMART, TradeIndia, JustDial and your own app or website into a single dashboard. Our marketplace integration APIs have proven their worth time and again.",
        image: img("integrations.webp", "Lead sources that connect to Lead CRM: TradeIndia, IndiaMART, JustDial, Instagram, Facebook, Google Forms, WordPress, WooCommerce, Shopify, custom forms, API and Excel", 1400, 933),
        points: ["Leads land in one inbox within seconds", "No more copy-pasting from five dashboards", "Assign leads to your team the moment they arrive"],
      },
      {
        label: "Custom forms",
        title: "Build a branded form, {{share it everywhere.}}",
        body: "The form builder lets you create one branded lead form with drag-and-drop fields and share it on WhatsApp, social media or your website. Every submission drops straight into your CRM with its source tagged. No form exports, no manual entry.",
        image: img("form-builder.webp", "Drag-and-drop form builder with a branded lead capture form preview", 1400, 933),
        steps: [
          { name: "Drag in your fields", body: "Text, phone, email, dropdowns, checkboxes and file upload. Reorder in seconds." },
          { name: "Match your brand", body: "Add your logo, colours and a thank-you message. No code, no designer." },
          { name: "Share it anywhere", body: "One link for WhatsApp, your Instagram bio, QR posters, or embed it on your website." },
        ],
      },
    ],
    pricing: {
      label: "Transparent pricing",
      title: "Plans for {{every team.}}",
      intro: "No hidden fees. No complicated tiers. Start small, scale when ready.",
      yearlyNote: "Save up to 40%",
      plans: [
        { name: "Growth", monthly: "[[$9]]", yearly: "[[$6]]", per: "/user/mo", note: "[[$27/mo for 3 users]]", points: leadsCrmFeatures.slice(0, 8) },
        { name: "Pro", monthly: "[[$15]]", yearly: "[[$9]]", per: "/user/mo", note: "[[$45/mo for 3 users]]", featured: true, points: leadsCrmFeatures.slice(0, 8) },
        { name: "Pro Plus", monthly: "[[$22]]", yearly: "[[$13]]", per: "/user/mo", note: "[[$66/mo for 3 users]]", points: leadsCrmFeatures.slice(0, 8) },
      ],
      allTitle: "Everything in the plans",
      all: leadsCrmFeatures,
    },
    faq: [
      { q: "What is Lead CRM?", a: "A cloud-based CRM that helps businesses manage, track and convert leads efficiently." },
      { q: "How does it help in lead management?", a: "It gives you one place to capture, track, assign and follow up on leads. Manage unlimited leads, monitor progress and lift conversions with automation." },
      { q: "Can I integrate with Facebook and Google Sheets?", a: "Yes. It integrates with Google Sheets to auto-sync leads from Facebook and other ad campaigns, so your lead list is always up to date." },
      { q: "Does it provide automated reminders and follow-ups?", a: "Yes. Automated reminders, notifications and follow-up scheduling make sure no lead is forgotten." },
      { q: "Can I transfer leads between team members?", a: "Absolutely. You can move leads between team members, managers or admins for flexible lead handling." },
      { q: "Which lead sources can I connect?", a: "Facebook, Instagram, Google Forms, WordPress, WooCommerce, Shopify, Excel/CSV imports, IndiaMART, TradeIndia, JustDial, and any app or website through the REST API." },
      { q: "Can I create my own lead capture forms?", a: "Yes. The drag-and-drop form builder lets you create branded forms, share them by link, QR code or website embed, and every submission lands in your CRM automatically." },
      { q: "Is there a mobile app?", a: "Yes. A native Android app lets your team manage leads, update statuses and talk to each other on the go." },
    ],
    cta: "Book a demo",
  },
  {
    slug: "whatsapp-crm",
    name: "WhatsApp CRM",
    short: "WhatsApp CRM",
    status: "live",
    kicker: "WhatsApp marketing & automation",
    shot: "chat",
    card: { desktop: img("dashboard-desktop.webp", "WhatsApp CRM dashboard: flows, chatbots, project planner and today's overview", 1600, 771, "whatsapp-crm") },
    line: "Broadcast, automate, and manage all customer conversations via official WhatsApp Business API.",
    intro:
      "WhatsApp CRM puts your business WhatsApp in one shared inbox for the whole team. Run bulk campaigns with approved templates, let a chatbot answer the simple questions, and keep every conversation linked to the lead.",
    features: [
      { name: "Shared team inbox", body: "Send and receive WhatsApp messages from one number, and assign chats to the right person." },
      { name: "Campaigns and templates", body: "Bulk WhatsApp campaigns with approved templates, plus delivery and read tracking." },
      { name: "Chatbot and auto-replies", body: "Automated messages and follow-ups, with a chatbot for the common questions." },
    ],
    cta: "Book a demo",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productHref = (slug: string) => `/products/${slug}`;
