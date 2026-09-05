import { TextEffect } from "./motion/text-effect";
import { Kicker } from "./Kicker";

type Highlight = { phrase?: string; words?: string; className: string };

// Shared hero for the About/Investors/Founders pages: kicker, blur word-reveal
// headline, lede, and an optional jump-link CTA.
export function PageHero({
  id,
  kicker,
  title,
  highlights,
  lede,
  cta,
  titlePer = "word",
}: {
  id?: string;
  kicker: string;
  title: string;
  highlights?: Highlight[];
  lede: string;
  cta?: { href: string; label: string };
  titlePer?: "word" | "char";
}) {
  return (
    <section id={id} className={`border-b border-line${id ? " scroll-mt-24" : ""}`}>
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-36 sm:pt-44 lg:px-8">
        <Kicker variant="section">{kicker}</Kicker>

        <TextEffect
          as="h1"
          per={titlePer}
          preset="blur"
          highlights={highlights}
          className="display mt-7 max-w-4xl text-4xl leading-[1.1] text-fg sm:text-5xl sm:leading-[1.06]"
        >
          {title}
        </TextEffect>

        <p className="reveal mt-7 max-w-2xl text-lg leading-relaxed text-fg-muted">
          {lede}
        </p>

        {cta && (
          <div className="reveal mt-9">
            <a
              href={cta.href}
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm text-fg-muted transition-colors hover:border-fg hover:text-fg"
            >
              {cta.label}
              <span className="transition-transform group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
