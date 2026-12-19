export type GroupId = "websites" | "get-found" | "social" | "ads-leads" | "brand" | "ai";

export type Group = { id: GroupId; name: string; line: string };

export type Service = {
  slug: string;
  name: string;
  group: GroupId;
  /** One line shown on cards and lists. */
  line: string;
  /** "The AI edge": 3 short points on how AI makes this service better (service page). */
  aiEdge: string[];
  /** "Why it matters": business impact, shown on the back of the service journey cards. */
  impact: string;
  /** Instagram reel explaining the service. Opens Instagram, never embedded. */
  reel: { title: string; href: string };
  intro: string;
  includes: string[];
  forWho: string;
  steps: { name: string; body: string }[];
  faq: { q: string; a: string }[];
};
