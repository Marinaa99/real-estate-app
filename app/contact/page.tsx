import type { Metadata } from "next";
import { properties } from "@/app/data/properties";
import ContactIntro from "@/app/components/Contact/ContactIntro/ContactIntro";
import ContactOffices from "@/app/components/Contact/ContactOffices/ContactOffices";
import ContactFaq from "@/app/components/Contact/ContactFaq/ContactFaq";

export const metadata: Metadata = {
  title: "Contact | Cala Mira",
  description:
    "Book a private viewing or speak with our team in Marbella, Dubai and Kotor.",
};

type Props = {
  searchParams: Promise<{ property?: string }>;
};

export default async function ContactPage({ searchParams }: Props) {
  const { property } = await searchParams;
  const defaultProperty = properties.some((p) => p.slug === property) ? property : "";

  return (
    <main>
      <ContactIntro defaultProperty={defaultProperty} />
      <ContactOffices />
      <ContactFaq />
    </main>
  );
}
