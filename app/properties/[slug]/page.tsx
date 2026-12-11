import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { properties } from "@/app/data/properties";
import Showcase from "@/app/components/Showcase/Showcase";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);

  return {
    title: property ? `${property.name} | Cala Mira` : "Residence | Cala Mira",
    description: property?.description,
  };
}

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);

  if (!property) notFound();

  return (
    <main>
      <Showcase properties={[property]} />
    </main>
  );
}
