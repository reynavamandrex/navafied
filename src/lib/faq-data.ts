export const HOME_FAQ = [
  {
    question: "What is NAVAFIED?",
    answer:
      "NAVAFIED is the Philippines' leading online platform for discovering and booking beauty appointments. It connects clients with top-rated hair salons, spas, nail bars, facial studios, and barbershops across Metro Manila and nationwide.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "Browse or search for a salon on the Explore page, open its profile to view available services and pricing, then tap Book. Choose your preferred service, date, and time, and confirm instantly — no phone calls required.",
  },
  {
    question: "Is NAVAFIED free to use for clients?",
    answer:
      "Yes. Discovering salons, reading reviews, and booking appointments is completely free for end users — and always will be.",
  },
  {
    question: "How can my salon join NAVAFIED?",
    answer:
      "Salon and spa owners can register as a partner from the Partner Dashboard. Listing your business is free. Once approved, you can add services, manage bookings, and reach thousands of new clients.",
  },
  {
    question: "What types of beauty services can I book?",
    answer:
      "You can book haircuts, hair colouring, blowouts, manicures, pedicures, nail art, Swedish massages, hot stone therapy, facials, HydraFacials, skin treatments, beard trims, and more — all through one platform.",
  },
];

export const EXPLORE_FAQ = [
  {
    question: "What do hair salons on NAVAFIED offer?",
    answer:
      "Hair salons on NAVAFIED typically offer haircuts and styling, coloring and balayage, keratin and rebonding treatments, digital perms, and hair spa treatments. Prices and exact services vary by salon.",
  },
  {
    question: "What spa treatments are available?",
    answer:
      "You'll find Swedish and deep tissue massages, hot stone therapy, hilot, body scrubs, and full-day wellness packages. Filter by “Spa” and your budget to compare options near you.",
  },
  {
    question: "What nail services can I book?",
    answer:
      "Gel manicures and pedicures, nail art, builder gel extensions, and classic polish services are all bookable through nail studios listed on NAVAFIED.",
  },
  {
    question: "What facial and skin treatments are listed?",
    answer:
      "Facial studios and skin clinics on NAVAFIED offer HydraFacials, diamond peels, microneedling, LED therapy, and personalized anti-aging treatments.",
  },
  {
    question: "What barber services are available?",
    answer:
      "Barbershops on NAVAFIED offer fades, hot towel shaves, beard trims, and full grooming packages for men and kids.",
  },
  {
    question: "How do I book a beauty appointment on NAVAFIED?",
    answer:
      "Use the filters to narrow down salons by category, price, and location, open a salon's profile, choose a service, and select your preferred date and time to confirm instantly.",
  },
];

export function salonFaq(name: string, services: string[], minPrice: number, maxPrice: number, priceLabel: string, location: string) {
  return [
    {
      question: `What services does ${name} offer?`,
      answer: `${name} offers ${services.join(", ")}.`,
    },
    {
      question: `How much does it cost to book at ${name}?`,
      answer: `Prices start at ₱${minPrice.toLocaleString()} and go up to ₱${maxPrice.toLocaleString()}. ${name} is classified as ${priceLabel}.`,
    },
    {
      question: `Where is ${name} located?`,
      answer: `${name} is located at ${location}. Book your appointment directly through NAVAFIED.`,
    },
    {
      question: `How do I book an appointment at ${name}?`,
      answer: `Select a service above and tap Book, or use the Book Appointment button on this page. Choose your preferred date and time and confirm instantly — no phone call needed.`,
    },
  ];
}
