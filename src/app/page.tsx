import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { HeroBlend } from "@/components/HeroBlend";
import { Marquee } from "@/components/Marquee";
import { Proof } from "@/components/Proof";
import { Verticals } from "@/components/Verticals";
import { WhyBangalore } from "@/components/WhyBangalore";
import { CloserCTA } from "@/components/CloserCTA";
import { JsonLd } from "@/components/JsonLd";
import { SITE, pageMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Home",
  absoluteTitle: SITE.title,
  description: SITE.description,
  path: "/",
});

export default function Home() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }])} />
      <Hero />
      <HeroBlend />
      <Marquee />
      <Proof />
      <Verticals />
      <WhyBangalore />
      <CloserCTA />
    </main>
  );
}
