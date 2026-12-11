export type Stat = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export type Value = { title: string; text: string };

export type Step = { title: string; text: string };

export type TeamMember = {
  name: string;
  role: string;
  image?: string;
};

export const stats: Stat[] = [
  { value: 18, label: "Years of experience" },
  { value: 120, suffix: "+", label: "Residences delivered" },
  { value: 6, label: "Countries" },
  { value: 1.2, prefix: "€", suffix: "B", decimals: 1, label: "In sales" },
];

export const values: Value[] = [
  {
    title: "Architecture first",
    text: "Every residence is selected for its design, light and relationship with the landscape.",
  },
  {
    title: "Absolute discretion",
    text: "Private viewings and confidential transactions for every client, at every stage.",
  },
  {
    title: "Lifetime care",
    text: "Our relationship continues long after the keys are handed over.",
  },
];

export const steps: Step[] = [
  {
    title: "Consultation",
    text: "We listen to how you live, travel and what home means to you.",
  },
  {
    title: "Selection",
    text: "A short, curated list of residences, including off-market homes.",
  },
  {
    title: "Private viewing",
    text: "In person or by private video tour, always at your pace.",
  },
  {
    title: "Acquisition",
    text: "Legal, financial and architectural due diligence handled for you.",
  },
  {
    title: "Aftercare",
    text: "Interior design, property management and resale when the time comes.",
  },
];

export const team: TeamMember[] = [
  { name: "Elena Moreau", role: "Founder & Director" },
  { name: "Luca Bianchi", role: "Head of Acquisitions" },
  { name: "Sara Novak", role: "Client Relations" },
  { name: "James Hart", role: "Architecture Advisor" },
];
