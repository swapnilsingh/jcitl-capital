import type { Metadata } from "next";
import { businessesHero, businesses } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowLink } from "@/components/ArrowLink";
import { SlideIn } from "@/components/motion/slide-in";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Businesses",
  description:
    "The specialist businesses of the JCiTL group: Advisory, Venture Capital, Private Equity, Mergers & Acquisitions, and the upcoming JCiTL IT Service Private Limited.",
  path: "/businesses",
});

export default function BusinessesPage() {
  return (
    <main className="relative z-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Businesses", path: "/businesses" },
        ])}
      />
      <PageHero
        kicker={businessesHero.kicker}
        title={businessesHero.title}
        lede={businessesHero.lede}
        highlights={[{ phrase: "One parent group.", className: "text-accent" }]}
      />

      {businesses.map((b, i) => {
        const last = i === businesses.length - 1;
        return (
          <section
            key={b.id}
            id={b.id}
            className={`scroll-mt-24 ${last ? "" : "border-b border-line"} ${
              i % 2 === 1 ? "bg-bg-elev/30" : ""
            }`}
          >
            <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                {/* Left — heading, sticky on desktop */}
                <div className="lg:sticky lg:top-28 lg:self-start">
                  {b.status && (
                    <span className="mb-5 inline-flex items-center rounded-full border border-accent-dim/60 px-3 py-1 text-xs uppercase tracking-[0.15em] text-accent">
                      {b.status}
                    </span>
                  )}
                  <SectionHeader
                    kicker={b.kicker}
                    title={b.title}
                    lede={b.lede}
                    showAccentLine={false}
                  />

                  <div className="reveal mt-8">
                    {b.cta.external ? (
                      <a
                        href={b.cta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-bg hover:bg-accent-dim"
                      >
                        {b.cta.label}
                        <span className="transition-transform group-hover:translate-x-0.5">
                          ↗
                        </span>
                      </a>
                    ) : (
                      <ArrowLink href={b.cta.href}>{b.cta.label}</ArrowLink>
                    )}
                  </div>
                </div>

                {/* Right — focus areas, one under the other */}
                <div className="border-t border-line">
                  {b.focus.map((f, fi) => (
                    <SlideIn
                      key={f.title}
                      from="up"
                      className="grid grid-cols-[auto_1fr] items-start gap-5 border-b border-line py-7 sm:gap-7"
                    >
                      <span className="pt-1 font-mono text-sm tabular-nums text-accent">
                        {String(fi + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="display text-xl text-fg sm:text-2xl">
                          {f.title}
                        </h3>
                        <p className="mt-2 text-base leading-relaxed text-fg-muted">
                          {f.body}
                        </p>
                      </div>
                    </SlideIn>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
