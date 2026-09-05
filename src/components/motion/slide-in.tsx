"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type SlideInProps = {
  children: ReactNode;
  className?: string;
  from?: "left" | "right" | "up";
  /** Animate only below this viewport width (px). */
  below?: number;
};

// Scroll-scrubbed slide-in for stacked mobile layouts; reverses on scroll-up.
export function SlideIn({
  children,
  className,
  from = "up",
  below = 1024,
}: SlideInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(max-width: ${below - 1}px)`, () => {
        gsap.from(ref.current, {
          x: from === "left" ? -36 : from === "right" ? 36 : 0,
          y: from === "up" ? 48 : 0,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 92%",
            end: "top 60%",
            scrub: 0.6,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
