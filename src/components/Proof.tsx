"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { proof } from "@/content/site";
import { Kicker } from "./Kicker";
import { SectionHeader } from "./SectionHeader";
import { SlideIn } from "./motion/slide-in";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Proof() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Rows hidden until the section scrolls into view — set before paint, no flash.
      gsap.set(".proof-reveal", { opacity: 0, y: 20 });

      ScrollTrigger.create({
        trigger: section.current,
        start: "top 72%",
        once: true,
        onEnter: () => {
          gsap.to(".proof-reveal", {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
          });
        },
      });

      const refresh = () => ScrollTrigger.refresh();
      if (document.fonts) document.fonts.ready.then(refresh);
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      id="proof"
      className="relative z-10 border-t border-line"
    >
      <div className="mx-auto max-w-5xl px-6 py-28 sm:py-36 lg:px-8">
        <SectionHeader
          className="proof-reveal max-w-2xl"
          kicker={proof.kicker}
          title={proof.title}
          showAccentLine={false}
          highlights={[{ phrase: "one discipline.", className: "text-red" }]}
        />

        {/* Two-column contrast, split by a gold rule. */}
        <div className="mt-16 grid gap-y-8 lg:grid-cols-2 lg:gap-0">
          {proof.columns.map((col, ci) => (
            <SlideIn
              key={col.label}
              from={ci === 0 ? "left" : "right"}
              className={
                ci === 0
                  ? "flex flex-col lg:pr-10 xl:pr-14"
                  : "flex flex-col border-t border-accent-dim/40 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 xl:pl-14"
              }
            >
              <div className="proof-reveal">
                <Kicker variant="eyebrow">{col.label}</Kicker>
              </div>

              <div className="mt-8 flex flex-1 flex-col gap-10">
                {col.points.map((point) => (
                  <div key={point.value} className="proof-reveal">
                    <p className="display text-4xl leading-none text-fg sm:text-5xl">
                      {point.value}
                    </p>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-muted">
                      {point.label}
                    </p>
                  </div>
                ))}
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
}
