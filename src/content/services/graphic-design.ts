import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Graphic design: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "graphic-design",
  name: "Graphic design",
  group: "brand",
  line: "Flyers, menus, posts and signs that look professional, made faster with AI tools.",
  aiEdge: ["AI image tools for backgrounds and mockups", "Many options in the first round", "Designer-finished, never raw AI output"],
  impact: "People judge your business by how it looks before they ever call. Clean, consistent design makes you look like the safe choice.",
  reel: { title: "Good design vs. cheap design", href: defaultReel },
  intro: "[[Professional designs for everything you print and post: social graphics, flyers, menus, signs, banners and ad creatives, all on brand.]]",
  includes: ["Social media graphics", "Flyers and menus", "Signage and banners", "Ad creatives"],
  forWho: "[[Who it's for: Businesses that need a steady supply of good-looking designs.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. Most designs in 2 to 3 days.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[Most designs in 2 to 3 days. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
