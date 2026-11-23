import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Businesses } from "@/components/Businesses";
import { About, Leadership } from "@/components/About";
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
      <Businesses />
      <About />
      <Leadership />
      <CloserCTA />
    </main>
  );
}
