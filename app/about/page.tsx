import type { Metadata } from "next";
import AboutIntro from "@/app/components/About/AboutIntro/AboutIntro";
import AboutStats from "@/app/components/About/AboutStats/AboutStats";
import AboutValues from "@/app/components/About/AboutValues/AboutValues";
import AboutProcess from "@/app/components/About/AboutProcess/AboutProcess";
import AboutTeam from "@/app/components/About/AboutTeam/AboutTeam";
import AboutPartners from "@/app/components/About/AboutPartners/AboutPartners";
import AboutCta from "@/app/components/About/AboutCta/AboutCta";

export const metadata: Metadata = {
  title: "About | Cala Mira",
  description:
    "Cala Mira curates architectural residences in the world's most remarkable locations.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutIntro />
      <AboutStats />
      <AboutValues />
      <AboutProcess />
      <AboutTeam />
      <AboutPartners />
      <AboutCta />
    </main>
  );
}
