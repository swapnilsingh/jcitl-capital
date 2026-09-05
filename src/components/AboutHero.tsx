import Link from "next/link";
import { about } from "@/content/site";
import { TextEffect } from "./motion/text-effect";
import { Kicker } from "./Kicker";

// Home-hero style reveal, with a businesses jump-link set between the lede halves.
export function AboutHero() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:px-8">
        <Kicker variant="section" className="text-fg">
          {about.kicker}
        </Kicker>

        <TextEffect
          as="h1"
          per="word"
          preset="blur"
          highlights={[
            { phrase: "Four disciplines.", className: "text-accent" },
            { phrase: "single standard.", className: "text-red" },
          ]}
          className="display mt-7 max-w-4xl text-4xl leading-[1.1] text-fg sm:text-5xl sm:leading-[1.06]"
        >
          {about.title}
        </TextEffect>

        <p className="reveal mt-7 max-w-2xl text-lg leading-relaxed text-fg-muted">
          {about.lede}
        </p>

        <div className="reveal mt-6">
          <Link
            href={about.pillarsCta.href}
            className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm text-fg-muted transition-colors hover:border-fg hover:text-fg"
          >
            {about.pillarsCta.label}
            <span className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>

        <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
          {about.ledeClose}
        </p>
      </div>
    </section>
  );
}
