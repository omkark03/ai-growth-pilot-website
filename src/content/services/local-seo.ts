import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Local SEO: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "local-seo",
  name: "Local SEO",
  group: "get-found",
  line: "Show up in Google Maps and in AI answers when people nearby search for what you do.",
  aiEdge: ["AI drafts your weekly Google profile posts", "AI suggests replies to every review", "We track if AI tools mention you for \"best near me\" searches"],
  impact: "When someone nearby searches for what you do, the top 3 on Google Maps get most of the calls. Not being there means not being chosen.",
  reel: { title: "What is Local SEO and why it matters", href: defaultReel },
  intro: "[[Local SEO gets your business into the top three results on Google Maps when people nearby search for what you do. We set up and manage your Google Business Profile, build service-area pages and fix your listings across the web.]]",
  includes: ["Google Business Profile set up and managed", "Service-area pages", "Local citations and listings", "Monthly ranking report"],
  forWho: "[[Who it's for: Service businesses and shops that rely on nearby customers and don't show up when people search 'near me'.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. Most clients see movement in 6 to 12 weeks.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[Most clients see movement in 6 to 12 weeks. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
