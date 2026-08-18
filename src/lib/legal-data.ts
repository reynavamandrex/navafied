export interface LegalDoc {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  "privacy-policy": {
    title: "Privacy Policy",
    updated: "August 1, 2026",
    sections: [
      {
        heading: "Information we collect",
        body: "We collect the information you provide when creating an account (name, email, phone number) and information generated when you use NAVAFIED, such as bookings made, salons viewed, and reviews submitted.",
      },
      {
        heading: "How we use your information",
        body: "We use your information to operate and improve NAVAFIED, process bookings between you and partner salons, send booking confirmations and reminders, and respond to support requests.",
      },
      {
        heading: "Sharing with partners",
        body: "When you book an appointment, we share the details necessary to fulfil that booking (your name, contact number, and selected service) with the salon or spa you're booking with.",
      },
      {
        heading: "Your choices",
        body: "You can access, update, or delete your account information at any time from your Profile page, or by contacting our support team.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    updated: "August 1, 2026",
    sections: [
      {
        heading: "Using NAVAFIED",
        body: "NAVAFIED is a marketplace that connects clients with independent salons and spas. We are not the provider of any beauty or wellness service — that responsibility sits with the individual partner business you book with.",
      },
      {
        heading: "Accounts",
        body: "You must provide accurate information when creating an account and are responsible for keeping your login credentials secure.",
      },
      {
        heading: "Bookings",
        body: "A booking made through NAVAFIED is a direct agreement between you and the partner salon. Pricing, availability, and service quality are set by the individual business.",
      },
      {
        heading: "Prohibited conduct",
        body: "You agree not to misuse the platform, including submitting false reviews, making fraudulent bookings, or attempting to circumvent booking fees.",
      },
    ],
  },
  "cancellation-policy": {
    title: "Cancellation Policy",
    updated: "August 1, 2026",
    sections: [
      {
        heading: "Cancelling a booking",
        body: "You can cancel an upcoming appointment from your Bookings page up to the cancellation window set by the individual salon, typically 2–24 hours before your appointment time.",
      },
      {
        heading: "Late cancellations",
        body: "Cancellations made after a salon's cutoff window may be treated as a no-show and subject to that salon's no-show policy, shown on their listing.",
      },
      {
        heading: "Salon-initiated cancellations",
        body: "If a salon needs to cancel or reschedule your appointment, you will be notified immediately and offered the option to rebook or receive a full refund of any amount paid in advance.",
      },
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    updated: "August 1, 2026",
    sections: [
      {
        heading: "Eligibility for refunds",
        body: "Refunds are issued when a salon cancels a confirmed booking, when a service paid for in advance was not rendered, or where required by applicable consumer protection law.",
      },
      {
        heading: "How refunds are processed",
        body: "Approved refunds are returned to your original payment method within 5–10 business days. Cash payments made directly at the salon are refunded by the salon itself.",
      },
      {
        heading: "Disputes",
        body: "If you believe you're owed a refund that hasn't been issued, contact NAVAFIED support with your booking reference and we'll investigate within 3 business days.",
      },
    ],
  },
  "data-handling": {
    title: "Data Handling",
    updated: "August 1, 2026",
    sections: [
      {
        heading: "Data storage",
        body: "Client and partner data is stored on secure, access-controlled infrastructure. We apply encryption in transit and at rest for all personally identifiable information.",
      },
      {
        heading: "Retention",
        body: "We retain account and booking data for as long as your account is active, and for a limited period afterward as required for legal, tax, and dispute-resolution purposes.",
      },
      {
        heading: "Third parties",
        body: "We work with a small number of infrastructure and payment processing vendors to operate NAVAFIED. These vendors are contractually bound to protect your data and use it only to provide their service to us.",
      },
    ],
  },
  "partner-terms": {
    title: "Partner Terms",
    updated: "August 1, 2026",
    sections: [
      {
        heading: "Listing your business",
        body: "By creating a partner listing, you confirm that you are authorized to represent the business, and that the services, pricing, and availability you publish are accurate.",
      },
      {
        heading: "Service fees",
        body: "NAVAFIED charges a service fee only on completed bookings made through the platform. No fee is charged for listing your business or for bookings that don't convert.",
      },
      {
        heading: "Quality standards",
        body: "Partners are expected to honor confirmed bookings, maintain accurate availability, and respond to client messages within a reasonable time. Repeated cancellations or poor reviews may affect your listing's visibility.",
      },
      {
        heading: "Termination",
        body: "Either party may end the partnership at any time. Upon termination, your listing will be removed from public search within 24 hours.",
      },
    ],
  },
};
