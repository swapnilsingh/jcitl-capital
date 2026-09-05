import type { Metadata } from "next";
import { contact, footer } from "@/content/site";
import { ContactForm } from "@/components/ContactForm";
import { Kicker } from "@/components/Kicker";
import { TextEffect } from "@/components/motion/text-effect";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a conversation with JCiTL. Tell us which practice fits — Advisory, Venture Capital, Private Equity, or M&A — and a principal will respond personally.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="relative z-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      {/* Header */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-36 sm:pt-44 lg:px-8">
          <Kicker variant="section" className="text-fg">
            {contact.kicker}
          </Kicker>
          <TextEffect
            as="h1"
            per="word"
            preset="blur"
            highlight="conversation"
            className="display mt-4 max-w-3xl text-4xl text-fg sm:text-5xl"
          >
            {contact.title}
          </TextEffect>
          <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
            {contact.lede}
          </p>
        </div>
      </section>

      {/* DOM order = mobile order; on desktop the form takes the right column. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-28 lg:grid-cols-[1fr_1fr] lg:grid-rows-[auto_auto_1fr] lg:gap-x-20 lg:px-8">
          {/* Direct channels */}
          <div className="lg:col-start-1 lg:row-start-1">
            <Kicker variant="eyebrow" className="text-fg-faint">
              Direct channels
            </Kicker>
            <ul className="mt-6 space-y-px overflow-hidden rounded-xl border border-line bg-line">
              {contact.channels.map((c) => (
                <li key={c.value} className="block bg-bg p-6">
                  <p className="text-sm font-medium text-fg">{c.label}</p>
                  <a
                    href={c.href}
                    className="mt-1 block font-serif text-lg text-fg hover:text-accent"
                  >
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-line-strong bg-bg-elev/40 p-8 sm:p-10 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-start">
            <Kicker variant="eyebrow" className="text-fg-faint">
              Send an enquiry
            </Kicker>
            <TextEffect
              as="h2"
              per="word"
              preset="blur"
              className="display mt-4 text-2xl text-fg"
            >
              Write to Us
            </TextEffect>
            <div className="mt-8">
              <ContactForm recipient="info@jcitl.com" />
            </div>
            <p className="mt-6 text-sm leading-relaxed text-fg-faint">
              All enquiries are confidential and scoped directly with a principal
              of the firm.
            </p>
          </div>

          {/* What happens next */}
          <div className="lg:col-start-1 lg:row-start-2">
            <Kicker variant="eyebrow" className="text-fg-faint">
              What happens next
            </Kicker>
            <ol className="mt-6 space-y-6">
              {contact.steps.map((s) => (
                <li key={s.n} className="flex gap-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-bg font-mono text-xs text-accent">
                    {s.n}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-serif text-lg text-fg">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                      {s.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Socials */}
          <div className="lg:col-start-1 lg:row-start-3">
            <Kicker variant="eyebrow" className="text-fg-faint">
              Socials
            </Kicker>
            <ul className="mt-4 flex gap-5">
              {footer.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-fg-muted hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
