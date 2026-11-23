"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ignore iOS URL-bar resizes so pinned/scrubbed triggers don't jump.
    ScrollTrigger.config({ ignoreMobileResize: true });

    const setBar = (p: number) => {
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    setLenis(lenis);

    lenis.on("scroll", (e: Lenis) => {
      ScrollTrigger.update();
      setBar(e.progress ?? 0);
    });

    // Drive Lenis from GSAP's ticker so it stays in sync with ScrollTrigger.
    const ticker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    // Hand in-page anchor clicks to Lenis for a smooth scroll to the target.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>(
        "a[href]",
      );
      const href = anchor?.getAttribute("href");
      if (!href) return;

      let hash: string | null = null;
      if (href.startsWith("#")) {
        hash = href;
      } else if (href.includes("#")) {
        const [path, id] = href.split("#");
        if (id && (path === "" || path === window.location.pathname)) {
          hash = `#${id}`;
        }
      }
      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      // Lenis applies the target's scroll-margin itself; only offset for the
      // fixed nav when the target has none.
      const margin =
        Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.scrollTo(target as HTMLElement, { offset: margin ? 0 : -90 });
      window.history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(ticker);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px]">
      <div
        ref={bar}
        style={{ transform: "scaleX(0)" }}
        className="h-full origin-left bg-accent shadow-[0_0_10px_rgba(194,160,106,0.6)]"
      />
    </div>
  );
}
