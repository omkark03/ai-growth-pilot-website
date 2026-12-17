// Services page: the customer journey. Change the stage order, names or text here only.
// Each stage lists service slugs (one file per service in this folder).
import { getService, type Service } from "./index";

export type Stage = { id: string; name: string; why: string; services: string[] };

export const journeyPage = {
  title: "Your digital marketing, {{step by step.}}",
  quiet: "Five stages, one after another.",
  intro:
    "Most businesses buy marketing in random pieces. We build it in order: first you look the part, then people find you, then they keep seeing you, then they enquire, then they come back. You can start at any stage. We'll tell you which one matters most for you right now.",
  mapLabel: "The journey",
  stageLabel: "Stage",
  youGet: "You get",
  details: "View details",
  why: "Why it matters",
  watch: "Watch the 60-second reel",
  flipBack: "Back to the card",
  loop: {
    title: "Then we go round {{again.}}",
    body: "Every month you get a short report in plain words. We find the next stage to push and keep the whole journey moving.",
    back: "Back to stage 1",
  },
  cta: {
    label: "Free first call",
    title: "Not sure where {{to start?}}",
    body: "Tell us about your business and we'll tell you which stage needs work first. Free, no pressure.",
    primary: "Get your free 2027 growth plan",
    secondary: "Run the free growth check",
  },
};

export const stages: Stage[] = [
  {
    id: "look-the-part",
    name: "Look the part",
    why: "Before you spend a dollar on ads, people need a brand they trust and a website that works.",
    services: ["branding", "graphic-design", "website-design"],
  },
  {
    id: "get-found",
    name: "Get found",
    why: "When someone nearby searches for what you do, you should be the name they see on Google, Maps and AI answers.",
    services: ["local-seo", "seo-geo-aeo", "online-reputation-management"],
  },
  {
    id: "stay-visible",
    name: "Stay visible",
    why: "Most people don't buy the first time they see you. Regular posts, videos and creators keep you in their mind.",
    services: ["content-marketing", "social-media-management", "video-editing", "influencer-marketing"],
  },
  {
    id: "bring-in-leads",
    name: "Bring in leads",
    why: "Now we turn attention into enquiries, with ads and offers that send people straight to you.",
    services: ["social-media-marketing", "lead-generation", "ecommerce-marketing"],
  },
  {
    id: "convert-and-keep",
    name: "Convert and keep",
    why: "Leads only matter if you reply fast and stay in touch. This is where enquiries become paying, returning customers.",
    services: ["whatsapp-marketing", "email-marketing", "ai-automation"],
  },
];

/** The stage a service sits in (for breadcrumbs and links). */
export const stageOf = (slug: string) => stages.find((s) => s.services.includes(slug));
/** Link to a stage on the services page. */
export const stageHref = (id: string) => `/services#stage-${id}`;

/** The services of a stage, in order. Fails the build if a slug is wrong. */
export function stageServices(stage: Stage): Service[] {
  return stage.services.map((slug) => {
    const s = getService(slug);
    if (!s) throw new Error(`journey.ts: unknown service "${slug}" in stage "${stage.id}"`);
    return s;
  });
}
