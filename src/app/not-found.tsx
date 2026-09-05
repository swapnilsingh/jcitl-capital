import type { Metadata } from "next";
import Link from "next/link";
import { TextEffect } from "@/components/motion/text-effect";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you were looking for could not be found. Return to JCiTL — a diversified capital group across Advisory, Venture Capital, Private Equity, and M&A.",
};

export default function NotFound() {
  return (
    <main className="relative z-10 flex min-h-[100svh] items-center overflow-hidden">
      {/* Oversized watermark — the same gold the whole site turns on. */}
      <span
        aria-hidden
        className="display pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none text-[9rem] leading-none text-red/25 sm:text-[16rem] lg:text-[22rem]"
      >
        404
      </span>

      <div className="mx-auto w-full max-w-6xl px-6 py-32 lg:px-8">
        <div className="relative max-w-2xl border-l border-line pl-8 sm:pl-10">
          <span
            aria-hidden
            className="absolute left-0 top-1 h-16 w-px bg-gradient-to-b from-accent to-transparent"
          />

          <TextEffect
            as="h1"
            per="word"
            preset="blur"
            highlightPhrase="right practice."
            highlightClassName="text-accent"
            className="display text-[2.4rem] leading-[1.05] text-fg sm:text-5xl lg:text-6xl"
          >
            {"This page didn't reach the right practice."}
          </TextEffect>

          <p className="mt-8 max-w-md text-base leading-relaxed text-fg-muted">
            The page you were looking for has moved, been retired, or never
            existed. Whatever you were after, the rest of the group is a click
            away.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Link
              href="/"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg hover:bg-accent"
            >
              Back to home
              <span className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg"
            >
              <span className="border-b border-line-strong pb-1 transition-colors group-hover:border-fg">
                Contact the group
              </span>
            </Link>
          </div>

          <p className="mt-14 font-mono text-xs uppercase tracking-[0.18em] text-fg-faint">
            — The principals, JCiTL
          </p>
        </div>
      </div>
    </main>
  );
}
