import type { Author } from "./types";

export const authors: Author[] = [
  {
    id: "amit",
    name: "Amit Parmar",
    role: "Founder, AI Growth Pilot",
    initials: "AP",
    bio: "[[Amit helps small and growing businesses in Canada and the US get found on Google and turn more visitors into booked customers.]]",
  },
];

export const getAuthor = (id: string) => authors.find((a) => a.id === id) ?? authors[0];
