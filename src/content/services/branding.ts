import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Branding: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "branding",
  name: "Branding",
  group: "brand",
  line: "A name, logo and look people remember, explored with AI and finished by designers.",
  aiEdge: ["AI name and tagline ideas checked for domains", "Fast AI mood boards before design starts", "Brand kit your AI tools can use too (tone, words, colours)"],
  impact: "A clear, consistent brand makes you look established, so people pick you and are happy to pay a fair price.",
  reel: { title: "Why branding matters for small businesses", href: defaultReel },
  intro: "[[A name, logo and look that people remember and trust. We design your logo, colours, fonts and a simple brand guide, then apply it to cards, signs and social.]]",
  includes: ["Logo and brand mark", "Colours and fonts", "Brand guidelines", "Business cards and stationery"],
  forWho: "[[Who it's for: New businesses, or established ones whose look no longer fits.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. 3 to 4 weeks.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[3 to 4 weeks. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
