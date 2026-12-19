// Text shown inside the phone samples in the home "Everything you need" section.
// One sample business per service group. These are SAMPLES, not real clients.
// Edit freely: the screens read everything from here.

export const phoneSamples = {
  time: "9:41",

  websites: {
    business: "Harbourview Realty",
    place: "Mississauga",
    url: "harbourviewrealty.ca",
    logo: "Harbourview",
    hero: {
      image: "/images/samples/listing-waterfront-b.webp",
      title: "Find a place you'll love to",
      accent: "call home",
      chips: ["Port Credit", "Lakeshore", "Condos"],
      search: "City, neighbourhood or MLS #",
    },
    listingsTitle: "Featured listings",
    listings: [
      { price: "$2,495,000", spec: "4 bd · 4 ba · 3,380 sq ft", street: "28 Lakeshore Rd W, Port Credit", tag: "New", image: "/images/samples/listing-waterfront-a.webp" },
      { price: "$949,900", spec: "3 bd · 3 ba · 1,720 sq ft", street: "512 Erin Mills Pkwy", tag: "Open house Sat", image: "/images/samples/listing-townhouse.webp" },
      { price: "$1,875,000", spec: "3 bd · 3 ba · 2,640 sq ft", street: "9 Harbour View Ct, Lorne Park", tag: "", image: "/images/samples/listing-waterfront-c.webp" },
    ],
    agent: { name: "Nadia Rahman", role: "Broker · 14 years in Mississauga", photo: "/images/samples/realty-agent.webp" },
    review: { text: "Sold over asking in 9 days. Clear advice at every step.", name: "Megan & Tom R." },
    cta: { title: "Thinking of moving?", button: "Book a showing" },
  },

  getFound: {
    business: "Bright Smile Dental",
    place: "North York",
    query: "dentist near me",
    tabs: ["All", "Maps", "Images", "News", "Videos"],
    aiLabel: "AI Overview",
    aiAnswer: "is a highly rated family dentist in North York, with 318 reviews, evening hours and same-week appointments.",
    places: [
      { name: "Bright Smile Dental", rating: 4.8, count: 318, meta: "Dentist · 1.2 km", hours: "Open · Closes 7 PM" },
      { name: "Finch West Family Dentistry", rating: 4.5, count: 96, meta: "Dentist · 1.9 km", hours: "Open · Closes 6 PM" },
      { name: "Bathurst Dental Care", rating: 4.3, count: 54, meta: "Dentist · 2.6 km", hours: "Closes soon · 5 PM" },
    ],
    actions: ["Website", "Directions", "Call"],
  },

  social: {
    business: "Studio Nine Salon",
    place: "Toronto",
    handle: "studionine.salon",
    initials: "S9",
    logo: "/images/samples/salon-logo.webp",
    stats: [
      ["214", "posts"],
      ["8,940", "followers"],
      ["312", "following"],
    ],
    name: "Studio Nine Salon",
    category: "Hair salon",
    bio: ["Colour, cuts and balayage on Queen St W.", "Walk-ins Tue to Thu."],
    link: "studionine.ca/book",
    buttons: ["Follow", "Message", "Book"],
    highlights: [
      { label: "Colour", image: "/images/samples/salon-hl-colour.webp" },
      { label: "Cuts", image: "/images/samples/salon-hl-cuts.webp" },
      { label: "Bridal", image: "/images/samples/salon-hl-bridal.webp" },
      { label: "Reviews", image: "/images/samples/salon-hl-reviews.webp" },
      { label: "Team", image: "/images/samples/salon-post-7.webp" },
    ],
    // Grid posts (the first one is the before / after). text = words on the post, reel = video icon.
    posts: [
      { image: "/images/samples/salon-post-1.webp", text: "", reel: false },
      { image: "/images/samples/salon-post-2.webp", text: "", reel: true },
      { image: "/images/samples/salon-post-3.webp", text: "Balayage", reel: false },
      { image: "/images/samples/salon-post-4.webp", text: "", reel: false },
      { image: "/images/samples/salon-post-5.webp", text: "Holiday hours", reel: false },
      { image: "/images/samples/salon-post-6.webp", text: "", reel: true },
      { image: "/images/samples/salon-post-7.webp", text: "Meet Sara", reel: false },
      { image: "/images/samples/salon-post-8.webp", text: "", reel: false },
      { image: "/images/samples/salon-post-9.webp", text: "", reel: false },
    ],
  },

  ads: {
    business: "Northline Plumbing",
    place: "Mississauga",
    handle: "northlineplumbing",
    initials: "NP",
    logo: "/images/samples/plumbing-logo.webp",
    stories: ["Your story", "maya.k", "jdesai", "torontofoodie", "sam.lee"],
    creative: { image: "/images/samples/ad-furnace.webp", kicker: "Cold snap this week", title: "Furnace tune-up", price: "$49", note: "Book online in 30 seconds" },
    cta: "Book now",
    likes: "1,284 likes",
    caption: "Don't wait for it to quit at 2 AM. Licensed techs, same-week visits across Peel.",
    comments: "View all 46 comments",
    notice: { app: "LEAD CRM", when: "now", title: "New lead from Instagram", body: "Daniel M. booked a $49 tune-up · Thu 9 AM" },
  },

  brand: {
    business: "Harbour & Bean",
    place: "Toronto",
    handle: "harbourandbean",
    initials: "H&B",
    logo: "/images/samples/cafe-logo.webp",
    location: "Harbour & Bean, Toronto",
    likes: "2,317 likes",
    caption: "New look, same beans. Our rebrand is finally here. Come see the new cups this weekend.",
    comment: ["maya.k", "Obsessed with the new cups"],
    when: "2 hours ago",
  },

  // AI automation: the workflow behind a missed call, shown as an automation canvas.
  // tool = logo on the node (logos in components/phone/screens/Workflow.tsx).
  ai: {
    business: "Lakeview Physio",
    place: "Burlington",
    title: "Missed call to booking",
    status: "Active",
    tabs: ["Editor", "Runs"],
    nodes: [
      { tool: "phone", name: "Missed call", note: "7:48 PM" },
      { tool: "claude", name: "AI writes reply", note: "Claude" },
      { tool: "sms", name: "Text sent", note: "SMS" },
      { tool: "calendar", name: "Book in calendar", note: "Fri 6:30 PM" },
      { tool: "sheets", name: "Log to sheet", note: "Google Sheets" },
      { tool: "telegram", name: "Notify team", note: "Telegram" },
      { tool: "gmail", name: "Email confirm", note: "Gmail" },
    ],
    run: "Run #1,284 · finished in 3.2 s",
    booked: { title: "Booked: Fri 6:30 PM", body: "Physio assessment with Dr. Patel. Reminder sent." },
  },
};
