// Text of the emails the contact form sends. {name} is replaced with the person's first name.
import { contact } from "./links";

export const emails = {
  brand: "AI Growth Pilot",
  // Email to Amit for every new enquiry. Reply goes straight to the person.
  lead: {
    subject: "New enquiry: {service} from {fullName}",
    heading: "New website enquiry",
    labels: { name: "Name", email: "Email", mobile: "Mobile", service: "Service", message: "Message" },
    footer: "Sent from the contact form on aigrowthpilot.ca. Hit reply to answer them directly.",
  },
  // Auto-reply to the person who filled in the form
  autoReply: {
    subject: "Thanks for reaching out to AI Growth Pilot",
    greeting: "Hi {name},",
    body: [
      "Thanks for getting in touch. We have your message and Amit will reply within one business day.",
      "Before we speak, we'll take a look at your website and Google profile, so the first conversation is useful.",
    ],
    soonerLabel: "Want to talk sooner?",
    book: { label: "Book a free 15-minute call", href: contact.calendly },
    whatsapp: { label: "Message us on WhatsApp", href: contact.whatsappHref },
    signoff: ["Talk soon,", "Amit Parmar", "AI Growth Pilot"],
    yourMessage: "Your message",
  },
};
