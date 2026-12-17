// Text shown inside the phone samples in the home "Everything you need" section.
// One sample business per service group. These are SAMPLES, not real clients.
// Edit freely: the screens read everything from here.

export const phoneSamples = {
  time: "9:41",

  websites: {
    business: "Harbourview Realty",
    place: "Mississauga",
    url: "harbourviewrealty.ca",
    logo: "HARBOURVIEW",
    hero: { title: "Find your next home in Mississauga", search: "Search by area or MLS #" },
    listingsTitle: "Featured listings",
    listings: [
      { price: "$1,149,000", spec: "4 bd · 3 ba · 2,140 sq ft", street: "28 Lakeshore Rd W, Port Credit", tag: "New" },
      { price: "$879,900", spec: "3 bd · 3 ba · 1,620 sq ft", street: "512 Erin Mills Pkwy", tag: "Open house Sat" },
      { price: "$649,000", spec: "2 bd · 2 ba · 980 sq ft", street: "1801 - 4070 Confederation Pkwy", tag: "" },
    ],
    review: { text: "Sold over asking in 9 days. Clear advice at every step.", name: "Megan & Tom R." },
    cta: { title: "Thinking of moving?", button: "Book a showing" },
  },

  getFound: {
    business: "Bright Smile Dental",
    place: "Oakville",
    query: "dentist near me",
    tabs: ["All", "Maps", "Images", "News", "Videos"],
    aiLabel: "AI Overview",
    aiAnswer: "is a highly rated family dentist in Oakville, with 318 reviews, evening hours and same-week appointments.",
    places: [
      { name: "Bright Smile Dental", rating: 4.8, count: 318, meta: "Dentist · 1.2 km", hours: "Open · Closes 7 PM" },
      { name: "Lakeshore Family Dentistry", rating: 4.5, count: 96, meta: "Dentist · 2.4 km", hours: "Open · Closes 6 PM" },
      { name: "Oak Dental Care", rating: 4.3, count: 54, meta: "Dentist · 3.1 km", hours: "Closes soon · 5 PM" },
    ],
    actions: ["Website", "Directions", "Call"],
  },

  social: {
    business: "Studio Nine Salon",
    place: "Toronto",
    handle: "studionine.salon",
    initials: "S9",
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
    highlights: ["Colour", "Cuts", "Bridal", "Reviews", "Team"],
    // Text on grid posts (the first post is always the before / after)
    tiles: ["", "", "Balayage", "", "Holiday hours", "", "Meet Sara", "", ""],
  },

  ads: {
    business: "Northline Plumbing",
    place: "Mississauga",
    handle: "northlineplumbing",
    initials: "NP",
    stories: ["Your story", "maya.k", "jdesai", "torontofoodie", "sam.lee"],
    creative: { kicker: "Cold snap this week", title: "Furnace tune-up", price: "$49", note: "Book online in 30 seconds" },
    cta: "Book now",
    likes: "1,284 likes",
    caption: "Don't wait for it to quit at 2 AM. Licensed techs, same-week visits across Peel.",
    comments: "View all 46 comments",
    notice: { app: "LEADS CRM", when: "now", title: "New lead from Instagram", body: "Daniel M. booked a $49 tune-up · Thu 9 AM" },
  },

  brand: {
    business: "Harbour & Bean",
    place: "Toronto",
    handle: "harbourandbean",
    initials: "H&B",
    location: "Harbour & Bean, Toronto",
    likes: "2,317 likes",
    caption: "New look, same beans. Our rebrand is finally here. Come see the new cups this weekend.",
    comment: ["maya.k", "Obsessed with the new cups"],
    when: "2 hours ago",
  },

  ai: {
    business: "Lakeview Physio",
    place: "Burlington",
    initials: "LP",
    contact: "Lakeview Physio",
    stamp: "Text Message · Today 7:48 PM",
    missed: "You called · No answer",
    // in = from the business (AI assistant), out = from the customer
    thread: [
      { from: "in", text: "Hi, sorry we missed your call! I'm Lakeview Physio's assistant. Want me to book you in?" },
      { from: "out", text: "Yes please. Lower back pain, any evenings?" },
      { from: "in", text: "Fri 6:30 PM or Mon 7:15 PM with Dr. Patel. Which works?" },
      { from: "out", text: "Friday works" },
      { from: "in", text: "You're booked for Fri 6:30 PM. We'll send a reminder the day before." },
    ],
    booked: { title: "Physio assessment", dow: "Fri", day: "19", when: "Fri, 6:30 PM", where: "Lakeview Physio · Burlington" },
    input: "Text Message",
  },
};
