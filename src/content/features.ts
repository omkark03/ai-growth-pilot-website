// On/off switches for the launch version. false = hidden everywhere (page, menu,
// footer, sitemap, llms.txt). Turn a section or page back on by changing it to true.
// The full template with everything on is saved on the `template/full` branch.

export const features = {
  // Home page sections
  home: {
    kpis: true,
    report: true,
    positioning: false, // "Not another agency" + AI search card
    problems: false, // "A day of lost customers"
    services: true,
    products: true,
    industries: true,
    showcase: false, // "Results for our clients" work cards (nav "Work" hides with it)
    switching: true,
    journey: true,
    whyUs: true,
    plans: false, // "Ways to start" pricing
    reviews: false, // Google reviews wall
    meet: true,
    blog: true,
    faq: true,
    auditCta: true,
  },
  // Site-wide pieces
  site: {
    chat: false, // AI assistant chat button + popup on every page
  },
  // Whole pages
  pages: {
    hackathon: false,
  },
};

export type HomeSection = keyof typeof features.home;
