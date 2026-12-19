// Site-wide text: name, navigation, footer. Links and contact details live in links.ts.
import { routes } from "./links";
import { features } from "./features";
import { serviceHref } from "./services";
import { productHref } from "./products";

export const site = {
  // 404 page (app/not-found.tsx)
  notFound: {
    code: "404",
    title: "This page took a {{wrong turn.}}",
    body: "The link may be old, or the page has moved. Here are the places most people are looking for.",
    home: "Back to home",
    links: [
      { label: "Services", href: routes.services },
      { label: "Products", href: routes.products },
      { label: "Blog", href: routes.blog },
      { label: "Contact", href: routes.contact },
    ],
  },

  name: "AI Growth Pilot",
  tagline: "Websites and growth marketing that bring in real customers.",

  // Services, Products and About open their own pages; Work scrolls to results on the home page.
  // Products also has a hover menu listing each product (from products.ts).
  nav: [
    { label: "Services", href: routes.services },
    ...(features.home.showcase ? [{ label: "Work", href: "/#work" }] : []),
    { label: "Products", href: routes.products, menu: "products" },
    { label: "About", href: routes.about },
    { label: "Blog", href: routes.blog },
  ],
  primaryCta: { label: "Book a free call", href: routes.contact }, // navbar button: contact page (Omkar 17 Dec)
  secondaryCta: { label: "Check your growth", href: routes.growthCheck },

  footer: {
    title: "Let's get you found.",
    titleAccent: "And {{booked.}}", // {{...}} = accent words (blue to cyan)
    wordmark: "AI Growth Pilot", // giant name across the bottom of every page
    copyright: "AI Growth Pilot. All rights reserved.", // the year is added automatically
    meta: ["[[Registered in Ontario, Canada]]", "Built in Toronto, Canada"],
    backToTop: "Back to top",
    emailPlaceholder: "Enter your email",
    emailButton: "Book a free call",
    // Link columns. Products "Social media" has no page yet, it opens /products.
    columns: [
      {
        title: "Company",
        links: [
          { label: "Services", href: routes.services },
          { label: "Products", href: routes.products },
          ...(features.home.showcase ? [{ label: "Our works", href: "/#work" }] : []),
          { label: "Blogs", href: routes.blog },
          { label: "Contact us", href: routes.contact },
          { label: "All pages", href: routes.allPages },
        ],
      },
      {
        title: "Services",
        links: [
          ...(
            [
              ["Content Marketing", "content-marketing"],
              ["Local SEO", "local-seo"],
              ["SEO / GEO", "seo-geo-aeo"],
              ["Social Media Management", "social-media-management"],
              ["Social Media Marketing", "social-media-marketing"],
              ["Email Marketing", "email-marketing"],
            ] as const
          ).map(([label, slug]) => ({ label, href: serviceHref(slug) })),
          { label: "All services", href: routes.services },
        ],
      },
      {
        title: "Products",
        links: [
          { label: "Leads CRM", href: productHref("leads-crm") },
          { label: "WhatsApp CRM", href: productHref("whatsapp-crm") },
          { label: "Social media", href: routes.products },
        ],
      },
    ],
    contactTitle: "Contact details",
    checkTitle: "Check your growth",
    checkPlaceholder: "Your website",
    checkButton: "Check",
    socialTitle: "Social media presence",
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
};
