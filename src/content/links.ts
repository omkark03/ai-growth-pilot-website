// EVERY link and contact detail on the site lives here. Change it once, it updates everywhere.
// [[...]] = dummy value still to be replaced before launch.
// Real details from Amit (17 Dec): support email, phone/WhatsApp, Calendly, domain aigrowthpilot.ca.

export const domain = "https://www.aigrowthpilot.ca";

export const contact = {
  email: "support@aigrowthpilot.ca",
  phone: "+1 (647) 939-0530",
  phoneHref: "tel:+16479390530", // digits only, used by "call" buttons
  whatsappHref: "https://wa.me/16479390530",
  calendly: "https://calendly.com/amitai-connect", // free call booking
  location: "[[Toronto, ON]]",
  address: "[[100 King St W, Suite 5600, Toronto, ON M5X 1C9]]", // shown in the footer
  hours: "[[Mon to Fri, 9 to 6 ET]]",
};

export const instagram = "https://www.instagram.com/amit.aipreneur/";

/** Default Instagram reel for every service until each one gets its own reel. */
export const defaultReel = instagram;

export const social = [
  { id: "instagram", label: "Instagram", href: instagram },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597115627500" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/ai-growth-pilot/" },
  { id: "x", label: "X", href: "https://x.com/amitaipreneur" },
  { id: "pinterest", label: "Pinterest", href: "https://in.pinterest.com/amitaiconnect/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@AmitAIpreneur" },
  { id: "whatsapp", label: "WhatsApp", href: contact.whatsappHref },
  { id: "email", label: "Email", href: "mailto:support@aigrowthpilot.ca" },
] as const;

/** Props for links that leave the site: new tab, no referrer leak. */
export const extProps = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export type SocialId = (typeof social)[number]["id"];

/** Amit's Google Business profile (reviews section "See all on Google"). */
export const googleReviews = "https://www.google.com/maps"; // [[real Google profile link]]

export const routes = {
  home: "/",
  contact: "/contact",
  book: contact.calendly, // "Book a free call" everywhere opens Calendly
  services: "/services",
  products: "/products",
  about: "/about",
  blog: "/blog",
  growthCheck: "/#check",
  hackathon: "/hackathon",
  allPages: "/pages", // plain list of every page (HTML sitemap)
};
