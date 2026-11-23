import Image from "next/image";
import Link from "next/link";
import { hero } from "@/content/site";
import { Kicker } from "./Kicker";
import { TextEffect } from "./motion/text-effect";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* Background clamped to one viewport so the image crop never shifts. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[100svh] overflow-hidden lg:bottom-0 lg:h-auto"
      >
        {/* unoptimized: serve the original PNG untouched, matching the Loader's preload URL. */}
        <Image
          src="/jcitl_office.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />

        {/* Darker on mobile (text sits over the image); lighter on desktop. */}
        <div className="absolute inset-0 bg-bg/45 lg:bg-bg/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/45 to-bg/15 lg:via-bg/20 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg lg:from-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Mobile: heading centered with CTAs at the bottom; desktop: vertically centered column. */}
        <div className="flex min-h-[100svh] flex-col pb-10 pt-28 sm:pb-12 sm:pt-32 lg:justify-center lg:py-28">
          <div className="relative flex flex-1 flex-col items-center justify-center text-center lg:block lg:max-w-3xl lg:flex-none lg:border-l lg:border-line lg:pl-10 lg:text-left">
            <span
              aria-hidden
              className="absolute left-0 top-1 hidden h-16 w-px bg-gradient-to-b from-accent to-transparent lg:block"
            />

            <Kicker variant="section">{hero.kicker}</Kicker>

            <TextEffect
              as="h1"
              per="word"
              preset="blur"
              highlightPhrase="Specialist businesses."
              highlightClassName="text-accent"
              className="display mt-8 text-[2.1rem] leading-[1.1] text-fg sm:text-5xl sm:leading-[1.04] lg:mt-6 lg:text-[3.5rem]"
            >
              {hero.title}
            </TextEffect>

            <p className="mt-8 font-mono text-[0.7rem] uppercase tracking-[0.25em] leading-relaxed text-fg lg:mt-5">
              Elevating <span className="text-red">Value.</span> Leading with{" "}
              <span className="text-red">Integrity.</span>
            </p>

            <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-fg-muted">
              {hero.lede}
            </p>

            {/* Desktop CTAs — inline in the text column. */}
            <div className="mt-10 hidden flex-wrap items-center gap-x-5 gap-y-4 lg:flex">
              <a
                href={hero.primary.href}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg hover:bg-accent"
              >
                {hero.primary.label}
              </a>
              <Link
                href={hero.secondary.href}
                className="group inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg"
              >
                <span className="border-b border-line-strong pb-1 transition-colors group-hover:border-fg">
                  {hero.secondary.label}
                </span>
                <span className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile CTAs — stacked full-width at the bottom of the first screen. */}
          <div className="mt-8 flex flex-col gap-3 lg:hidden">
            <a
              href={hero.primary.href}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg hover:bg-accent"
            >
              {hero.primary.label}
            </a>
            <Link
              href={hero.secondary.href}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm text-fg-muted transition-colors hover:border-fg hover:text-fg"
            >
              {hero.secondary.label}
              <span className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
