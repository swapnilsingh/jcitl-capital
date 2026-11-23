import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ArrowLink } from "@/components/ArrowLink";
import { JsonLd } from "@/components/JsonLd";
import { SITE, pageMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  absoluteTitle: `Careers | ${SITE.name}`,
  description: "Explore career opportunities across the JCiTL group.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Careers", path: "/careers" }])} />
      <PageHero
        kicker="Careers"
        title="Want to be part of JCiTL?"
        lede="We're a small group covering Advisory, Venture Capital, Private Equity, and M&A — and we hire deliberately, not on a schedule. If that sounds like a fit, tell us where."
        titlePer="char"
        highlights={[{ phrase: "i", className: "text-red" }]}
      />
      <section>
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24 lg:px-8">
          <div className="rounded-2xl border border-line-strong bg-bg-elev/40 p-8 sm:p-12">
            <h2 className="display text-2xl text-fg sm:text-3xl">
              No open roles listed right now.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-muted">
              We don&apos;t run a standing job board — mandates get staffed as
              they come in, across every business in the group. If you
              think you&apos;d be useful to any JCiTL business, including
              our upcoming IT services venture, write to us directly with a
              short note on what you&apos;d bring.
            </p>
            <div className="mt-8">
              <ArrowLink href="mailto:careers@jcitl.com">
                Write to careers@jcitl.com
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
