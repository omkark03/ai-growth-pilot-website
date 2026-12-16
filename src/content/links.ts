// EVERY link and contact detail on the site lives here. Change it once, it updates everywhere.
// [[...]] = placeholder (shows yellow in preview). Replace before launch.

export const contact = {
  email: "[[hello@aigrowthpilot.ca]]",
  phone: "[[+1 (416) 555-0123]]",
  phoneHref: "tel:+14165550123", // digits only, used by "call" buttons
  whatsappHref: "https://wa.me/14165550123", // [[real WhatsApp number]]
  location: "[[Toronto, ON]]",
  hours: "[[Mon to Fri, 9 to 6 ET]]",
};

export const instagram = "https://www.instagram.com/aigrowthpilot/";

/** Default Instagram reel for every service until each one gets its own reel. */
export const defaultReel = instagram;

export const social = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" }, // [[real link]]
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/" }, // [[real link]]
  { id: "instagram", label: "Instagram", href: instagram },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/" }, // [[real link]]
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/" }, // [[real link]]
  { id: "whatsapp", label: "WhatsApp", href: contact.whatsappHref },
  { id: "email", label: "Email", href: "mailto:hello@aigrowthpilot.ca" }, // [[real email]]
] as const;

export type SocialId = (typeof social)[number]["id"];

/** Amit's Google Business profile (reviews section "See all on Google"). */
export const googleReviews = "https://www.google.com/maps"; // [[real Google profile link]]

export const routes = {
  home: "/",
  contact: "/contact",
  book: "/contact#book",
  meet: "/#about", // home "Talk to Amit" booking card
  services: "/services",
  products: "/products",
  about: "/about",
  growthCheck: "/#check",
};
