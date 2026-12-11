import type { Metadata } from "next";
import { properties } from "@/app/data/properties";
import PropertiesIntro from "@/app/components/Properties/PropertiesIntro/PropertiesIntro";
import PropertyBrowser from "@/app/components/Properties/PropertyBrowser/PropertyBrowser";

export const metadata: Metadata = {
  title: "Properties | Cala Mira",
  description: "Explore our collection of architectural residences for sale.",
};

export default function PropertiesPage() {
  return (
    <main>
      <PropertiesIntro count={properties.length} />
      <PropertyBrowser properties={properties} />
    </main>
  );
}
