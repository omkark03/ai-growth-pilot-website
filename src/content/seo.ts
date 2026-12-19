// Page titles and meta descriptions (what Google shows in search results).
// Keep descriptions around 120 to 160 characters. Pages built from content
// (each service, product, blog post, hackathon) take theirs from their own content file.
import type { Metadata } from "next";

const brand = "AI Growth Pilot";

export const seo = {
  home: {
    title: `${brand} | Websites and growth marketing for SMBs`,
    description: "Websites, Google rankings, ads and AI follow-up for small and growing businesses in Canada and the US. One team that gets you found, called and booked.",
  },
  about: {
    title: `About | ${brand}`,
    description: "Who we are and how we help small and growing businesses get found, called and booked.",
  },
  services: {
    title: `Services | ${brand}`,
    description: "Digital marketing step by step: branding and website, local SEO, content and social, ads and leads, then follow-ups and AI automation.",
  },
  products: {
    title: `Products | ${brand}`,
    description: "AI Growth Pilot Leads CRM and WhatsApp CRM. Capture every lead, follow up fast and close more, in one place.",
  },
  contact: {
    title: `Contact | ${brand}`,
    description: "Book a free call or send us a message.",
  },
  blog: { title: `Blog | ${brand}` }, // description = blog intro (content/blog)
  privacy: {
    title: `Privacy Policy | ${brand}`,
    description: "How AI Growth Pilot collects, uses and protects your personal information.",
  },
  terms: {
    title: `Terms of Service | ${brand}`,
    description: "The terms that apply when you use the AI Growth Pilot website and services.",
  },
  cookies: {
    title: `Cookie Policy | ${brand}`,
    description: "Which cookies AI Growth Pilot uses, why, and how to change your choices.",
  },
  accessibility: {
    title: `Accessibility | ${brand}`,
    description: "Our commitment to an accessible website, and how to tell us if something doesn't work for you.",
  },
  allPages: {
    title: `All pages | ${brand}`,
    description: "Every page on the AI Growth Pilot website in one list: services, products, guides, company and legal pages.",
  },
  notFound: { title: `Page not found | ${brand}`, robots: { index: false } },
  styleguide: { title: `Design system | ${brand}`, robots: { index: false } },
} satisfies Record<string, Metadata>;
