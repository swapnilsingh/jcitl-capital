import { closerCta } from "@/content/site";
import { SectionHeader } from "./SectionHeader";
import { ArrowLink } from "./ArrowLink";

export function CloserCTA() {
  return (
    <section id="closer" className="relative z-10 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-28 sm:py-36 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-line-strong bg-bg-elev/40 px-6 py-16 text-center sm:px-12 sm:py-24">
          <SectionHeader
            align="center"
            title={closerCta.headline}
            showAccentLine={false}
            titleClassName="mx-auto max-w-2xl text-3xl sm:text-4xl lg:text-5xl"
            highlights={[{ phrase: "One standard of care.", className: "text-red" }]}
          />

          <div className="mt-10 flex justify-center">
            <ArrowLink href={closerCta.cta.href}>{closerCta.cta.label}</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
