"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function StoryReveal({ paragraphs }: { paragraphs: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1px)", () => {
        const words = gsap.utils.toArray<HTMLElement>(
          ref.current!.querySelectorAll(".word"),
        );

        // Faint start state, applied immediately so there's no flash on load.
        gsap.set(words, { opacity: 0.18 });

        const tween = gsap.to(words, {
          opacity: 1,
          ease: "none",
          stagger: { each: 0.5 },
          scrollTrigger: {
            trigger: ref.current,
            // Generous range so the words reveal gradually, not all at once.
            start: "top 80%",
            end: "bottom 55%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        // Refresh once fonts settle so positions match the final layout.
        const refresh = () => ScrollTrigger.refresh();
        if (document.fonts) document.fonts.ready.then(refresh);

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="max-w-2xl space-y-6 text-lg leading-relaxed text-fg">
      {paragraphs.map((p, i) => (
        <p key={i}>
          {p.split(" ").map((word, j) => (
            <span key={j} className="word">
              {word}{" "}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
