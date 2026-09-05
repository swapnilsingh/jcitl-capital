import type { Metadata } from "next";
import { about } from "@/content/site";
import { AboutHero } from "@/components/AboutHero";
import { Kicker } from "@/components/Kicker";
import { StoryReveal } from "@/components/StoryReveal";
import { PrincipleList } from "@/components/PrincipleList";
import { TeamCard } from "@/components/TeamCard";
import { TextEffect } from "@/components/motion/text-effect";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowLink } from "@/components/ArrowLink";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "JCiTL is a diversified capital group operating across Advisory, Venture Capital, Private Equity, and M&A. The group, our principles, and our leadership.",
  path: "/about",
});

export default function AboutPage() {
  const s = about.sections;

  return (
    <main className="relative z-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutHero />

      {/* Our Mission */}
      <section id="mission" className="scroll-mt-24 border-b border-line">
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-36 sm:pb-28 sm:pt-44 lg:px-8">
          <Kicker variant="section">{s.mission.kicker}</Kicker>
          <TextEffect
            as="p"
            per="word"
            preset="blur"
            className="display mt-4 max-w-4xl text-2xl leading-snug text-fg sm:text-3xl lg:text-[2.4rem] lg:leading-[1.28]"
          >
            {about.mission}
          </TextEffect>
        </div>
      </section>

      {/* Our Story */}
      <section id="story" className="scroll-mt-24 border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 sm:py-28 lg:grid-cols-[280px_1fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Kicker variant="section">{s.story.title}</Kicker>
          </div>
          <StoryReveal paragraphs={about.story} />
        </div>
      </section>

      {/* What We Hold To */}
      <section id="standard" className="scroll-mt-24 border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:px-8">
          <Kicker variant="section">{s.standard.title}</Kicker>
          <div className="mt-12">
            <PrincipleList items={about.values} />
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section id="philosophy" className="scroll-mt-24 border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:px-8">
          <Kicker variant="section">{s.philosophy.title}</Kicker>
          <div className="mt-12">
            <PrincipleList items={about.philosophy} />
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section
        id="team"
        className="scroll-mt-24 border-b border-line bg-bg-elev/30"
      >
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:px-8">
          <Kicker variant="section">{s.team.title}</Kicker>

          <div className="mt-12 grid w-full gap-8 lg:grid-cols-2">
            {about.team.map((m) => (
              <TeamCard
                key={m.name}
                name={m.name}
                role={m.role}
                image={m.image}
                bio={m.bio}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Engage CTA */}
      <section id="get-in-touch" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center sm:py-28 lg:px-8">
          <SectionHeader
            align="center"
            title={s.cta.title}
            showAccentLine={false}
          />
          <div className="mt-9 flex justify-center">
            <ArrowLink href="/contact">Talk to us</ArrowLink>
          </div>
        </div>
      </section>
    </main>
  );
}
