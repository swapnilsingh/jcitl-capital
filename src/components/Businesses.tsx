import Link from "next/link";
import { businessCards } from "@/content/site";
import type { BusinessCard } from "@/content/site";
import { SectionHeader } from "./SectionHeader";
import { SlideIn } from "./motion/slide-in";
import { CardIndex } from "./CardIndex";

const cardClass =
  "group flex h-full flex-col rounded-2xl border border-line bg-bg-elev p-6 transition-colors sm:p-7";

function CardBody({ b }: { b: BusinessCard }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <CardIndex n={b.index} />
        {b.status && (
          <span className="shrink-0 rounded-full border border-accent-dim/60 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.15em] text-accent">
            {b.status}
          </span>
        )}
      </div>
      <h3 className="display mt-5 text-xl text-fg sm:text-2xl">{b.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-fg-muted">{b.blurb}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {b.tags.map((t) => (
          <li
            key={t}
            className="rounded-full border border-line px-2.5 py-1 text-[11px] text-fg-muted"
          >
            {t}
          </li>
        ))}
      </ul>

      {b.href && (
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs uppercase tracking-[0.15em] text-fg-faint transition-colors group-hover:text-accent">
          {b.external ? "jcitladvisory.com" : "Talk to us"}
          <span
            aria-hidden
            className="transition-transform group-hover:translate-x-0.5"
          >
            {b.external ? "↗" : "→"}
          </span>
        </span>
      )}
    </>
  );
}

// Card grid for the group's businesses. Advisory opens its own site;
// the investment businesses route to /contact; upcoming ones are unlinked.
export function Businesses() {
  return (
    <section
      id="businesses"
      className="relative z-10 scroll-mt-24 border-t border-line"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
        <SectionHeader
          className="max-w-2xl"
          kicker={businessCards.kicker}
          title={businessCards.title}
          showAccentLine={false}
          highlights={[{ phrase: "One shared standard.", className: "text-accent" }]}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {businessCards.items.map((b) => (
            <SlideIn key={b.id} from="up" className="h-full">
              {!b.href ? (
                <div className={`${cardClass} border-dashed`}>
                  <CardBody b={b} />
                </div>
              ) : b.external ? (
                <a
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${cardClass} hover:border-accent-dim/60`}
                >
                  <CardBody b={b} />
                </a>
              ) : (
                <Link
                  href={b.href}
                  className={`${cardClass} hover:border-accent-dim/60`}
                >
                  <CardBody b={b} />
                </Link>
              )}
            </SlideIn>
          ))}

          <SlideIn from="up" className="h-full">
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-line p-6 sm:p-7">
              <p className="display text-xl leading-snug text-fg sm:text-2xl">
                {businessCards.note}
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 self-start text-xs uppercase tracking-[0.15em] text-accent"
              >
                Get in touch
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
