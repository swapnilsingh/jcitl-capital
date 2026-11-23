import Image from "next/image";
import { about } from "@/content/site";
import { Kicker } from "./Kicker";
import { TextEffect } from "./motion/text-effect";
import { SlideIn } from "./motion/slide-in";

// Group-level about: mission, a short story, and the values grid.
export function About() {
  return (
    <section id="about" className="relative z-10 scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
        <Kicker variant="section">{about.kicker}</Kicker>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <TextEffect
            as="p"
            per="word"
            preset="blur"
            className="display text-2xl leading-snug text-fg sm:text-3xl lg:text-[2.2rem] lg:leading-[1.25]"
          >
            {about.mission}
          </TextEffect>
          <p className="text-lg leading-relaxed text-fg-muted lg:pt-2">
            {about.summary}
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((v, i) => (
            <SlideIn key={v.title} from="up" className="h-full">
              <div className="h-full rounded-2xl border border-line bg-bg-elev p-6 sm:p-7">
                <span className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-4 text-lg leading-snug text-fg sm:text-xl">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {v.body}
                </p>
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// Leadership: the group's principal, compact photo + bio.
export function Leadership() {
  return (
    <section
      id="leadership"
      className="relative z-10 scroll-mt-24 border-t border-line bg-bg-elev/30"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:px-8">
        <Kicker variant="section">{about.leadership.kicker}</Kicker>

        <div className="mt-10 grid gap-10 sm:grid-cols-[220px_1fr] sm:items-end lg:grid-cols-[260px_1fr] lg:gap-14">
          {about.team.map((m) => (
            <div key={m.name} className="contents">
              <div className="relative aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-2xl border border-line bg-bg">
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div>
                <TextEffect
                  as="h2"
                  per="word"
                  preset="blur"
                  className="display text-2xl leading-snug text-fg sm:text-3xl"
                >
                  {about.leadership.title}
                </TextEffect>
                <h3 className="display mt-8 text-xl text-fg sm:text-2xl">{m.name}</h3>
                <p className="mt-1 text-sm text-accent">{m.role}</p>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg-muted">
                  {m.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
