export type ContactDetail = {
  label: string;
  value: string;
  href?: string;
};

export type Office = {
  city: string;
  country: string;
  address: string;
  phone: string;
  coordinates: string;
};

export type Faq = { question: string; answer: string };

export const contactDetails: ContactDetail[] = [
  { label: "Email", value: "hello@calamira.com", href: "mailto:hello@calamira.com" },
  { label: "Phone", value: "+34 952 000 000", href: "tel:+34952000000" },
  { label: "Hours", value: "Mon – Fri, 9:00 – 18:00" },
  { label: "Response", value: "Within 24 hours" },
];

export const offices: Office[] = [
  {
    city: "Marbella",
    country: "Spain",
    address: "Avenida del Mar 12, 29602 Marbella",
    phone: "+34 952 000 000",
    coordinates: "36°30′37″N — 4°53′00″W",
  },
  {
    city: "Dubai",
    country: "United Arab Emirates",
    address: "Marina Plaza, Level 21, Dubai Marina",
    phone: "+971 4 000 0000",
    coordinates: "25°04′49″N — 55°08′20″E",
  },
  {
    city: "Kotor",
    country: "Montenegro",
    address: "Stari grad 4, 85330 Kotor",
    phone: "+382 32 000 000",
    coordinates: "42°25′28″N — 18°46′16″E",
  },
];

export const faqs: Faq[] = [
  {
    question: "Can I view a residence before it is completed?",
    answer:
      "Yes. For residences under construction we arrange site visits, show apartments and detailed walkthroughs with the architect.",
  },
  {
    question: "Do you offer private video tours?",
    answer:
      "Every residence can be presented by a private live video tour, scheduled at a time that suits you.",
  },
  {
    question: "Do you work with international buyers?",
    answer:
      "Most of our clients buy from abroad. We coordinate legal, tax and financial advisors in each country where we operate.",
  },
  {
    question: "Are all residences listed on the website?",
    answer:
      "No. A part of our portfolio is off-market and presented only to registered clients after a first consultation.",
  },
];
