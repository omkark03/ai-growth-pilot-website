import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Social media management: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "social-media-management",
  name: "Social media management",
  group: "social",
  line: "Regular posts that look like you, planned and drafted with AI.",
  aiEdge: ["AI content calendar built from your services and seasons", "AI caption drafts in your tone, approved by you", "AI spots which posts bring enquiries"],
  impact: "An empty or stale profile looks like a closed business. Regular posts show you're active, real and worth trusting.",
  reel: { title: "What good social media looks like for a growing business", href: defaultReel },
  intro: "[[Regular posts, stories and reels that look like your business, not a template. We plan the month, create the content, write the captions and reply to comments and messages.]]",
  includes: ["Monthly content calendar", "Posts, stories and reels", "Captions and hashtags", "Comment and DM replies"],
  forWho: "[[Who it's for: Owners who know they should post but never have the time.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. Content calendar in week one.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[Content calendar in week one. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
