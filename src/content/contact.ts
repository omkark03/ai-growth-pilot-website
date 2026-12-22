// Contact page text. [[...]] = dummy text to replace before launch.
import { services } from "./services";

export const contactPage = {
  title: "Contact {{us.}}",
  intro: "We reply within one business day. Tell us a little about your business. We'll look at your website and Google profile before we call, so the first conversation is useful.",
  // Form (fields agreed with Omkar 17 Dec): full name, email, mobile, service, message
  form: {
    name: "Full name",
    email: "Email",
    mobile: "Mobile number",
    service: "Select service",
    servicePlaceholder: "Choose a service",
    services: [...services.map((s) => s.name), "Not sure yet"],
    message: "Your message",
    messagePlaceholder: "A few lines about your business and what you need",
    submit: "Submit",
    consent: "By sending this you agree to our",
    errors: {
      name: "Please add your full name",
      email: "Enter an email like you@business.com",
      mobile: "Enter a mobile number we can call",
      service: "Pick the service you need",
      message: "Tell us a little about what you need",
    },
    // Shown above the button when sending fails. The email address is added after it.
    sendError: "Sorry, your message didn't go through. Please try again, or email us at",
    rateLimited: "You've sent a few messages already. Please wait a few minutes, or email us at",
  },
  success: {
    label: "Message received",
    title: "Thanks, {{we've got it.}}",
    body: "Amit will reply within one business day. Want to talk sooner? Book a call or message us on WhatsApp.",
    book: "Book a 15-min call",
    whatsapp: "Message on WhatsApp",
    again: "Send another message",
  },
  ways: [
    { id: "book", label: "Book a 15-min call", detail: "Pick a time on Calendly" },
    { id: "whatsapp", label: "WhatsApp", detail: "[[Replies within the hour]]" },
    { id: "email", label: "Email", detail: "" },
    { id: "phone", label: "Phone", detail: "" },
  ] as const,
  next: [
    { name: "We review your business", body: "Website, Google profile and competitors, before we speak." },
    { name: "A free 15-minute call", body: "We share the three things we'd fix first. No hard sell." },
    { name: "A clear quote", body: "Fixed price and timeline, in writing, within two days." },
  ],
};
