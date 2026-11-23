import Link from "next/link";
import { verticals } from "@/content/site";
import { SectionHeader } from "./SectionHeader";
import { SlideIn } from "./motion/slide-in";
import { CardIndex } from "./CardIndex";

// Card grid for the group's businesses. Advisory opens its own
// external site (jcitladvisory.com); the rest jump to their section on
// /businesses.
export function Verticals() {
  return (
    <section id="businesses" className="relative z-10 scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-28 sm:py-36 lg:px-8">
        <SectionHeader
          className="max-w-2xl"
          kicker={verticals.kicker}
          title={verticals.intro}
          showAccentLine={false}
          highlights={[{ phrase: "One shared standard.", className: "text-accent" }]}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:items-start">
          {verticals.items.map((v) => {
            const card = (
              <>
                <div className="flex items-start justify-between gap-3">
                  <CardIndex n={v.index} />
                  {v.status && (
                    <span className="shrink-0 rounded-full border border-accent-dim/60 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.15em] text-accent">
                      {v.status}
                    </span>
                  )}
                </div>
                <h3 className="display mt-5 text-xl text-fg sm:text-2xl">
                  {v.name}
                </h3>
                <p className="mt-2 text-sm text-accent">{v.blurb}</p>
                {v.external && (
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-fg-faint">
                    jcitladvisory.com
                    <span aria-hidden>↗</span>
                  </span>
                )}
              </>
            );

            const className =
              "group flex h-full flex-col rounded-2xl border border-line bg-bg-elev p-6 transition-colors hover:border-line-strong hover:border-accent-dim/60 sm:p-7";

            return (
              <SlideIn key={v.id} from="up" className="h-full">
                {v.external ? (
                  <a
                    href={v.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {card}
                  </a>
                ) : (
                  <Link href={v.href} className={className}>
                    {card}
                  </Link>
                )}
              </SlideIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
