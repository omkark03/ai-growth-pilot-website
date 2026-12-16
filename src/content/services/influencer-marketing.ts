import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Influencer marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "influencer-marketing",
  name: "Influencer marketing",
  group: "social",
  line: "Local creators who already have your customers' attention.",
  reel: { title: "Do micro-influencers work for local businesses?", href: defaultReel },
  intro: "[[We find local creators whose followers are your customers, handle the outreach and briefs, and track what each collaboration brings in.]]",
  includes: ["Creator shortlist in your area", "Outreach and briefs", "Content rights", "Results tracking"],
  forWho: "[[Who it's for: Restaurants, salons, gyms, shops and brands with a visual product.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. First creators booked in 3 weeks.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[First creators booked in 3 weeks. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[From $1,000 per campaign (CAD). You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
