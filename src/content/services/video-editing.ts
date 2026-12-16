import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Video editing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "video-editing",
  name: "Video editing",
  group: "social",
  line: "Short videos and reels, edited to be watched to the end.",
  reel: { title: "Why short video sells", href: defaultReel },
  intro: "[[Two or three sentences on what video editing is, who it helps and the result a local business can expect.]]",
  includes: ["Reels and shorts", "Captions and subtitles", "Brand intro and outro", "Edits from your raw clips"],
  forWho: "[[Who this is for: the kind of business and the problem they have before working with us.]]",
  steps: [
    { name: "We look at where you are", body: "[[What we check first and what you get from that review.]]" },
    { name: "We set it up", body: "[[What we build or change, and how long it takes.]]" },
    { name: "We run and report", body: "[[What happens every month and how you see results.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[Answer.]]" },
    { q: "[[How much does it cost?]]", a: "[[Answer.]]" },
    { q: "[[Do I need a contract?]]", a: "[[Answer.]]" },
  ],
};

export default service;
