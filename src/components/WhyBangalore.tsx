"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { whyBangalore } from "@/content/site";
import { Kicker } from "./Kicker";
import { TextEffect } from "./motion/text-effect";

const { chart } = whyBangalore;

// --- 2D donut geometry (pure layout constants) ---
const CX = 100;
const CY = 100;
const RO = 80; // outer radius
const RI = 50; // inner radius (the hole)
const RO_HI = 85; // the highlighted slice reaches a little further out
const POP = 9; // how far Bengaluru is pulled out of the ring
const GAP = 1.4; // angular gap between slices, in degrees

const rad = (d: number) => (d * Math.PI) / 180;
// Round trig output so SSR/client SVG paths match (avoids hydration mismatch).
const round = (n: number) => Math.round(n * 1000) / 1000;
const pt = (cx: number, cy: number, r: number, a: number) => [
  round(cx + r * Math.cos(rad(a))),
  round(cy + r * Math.sin(rad(a))),
];

// Annular-sector (donut wedge) path from angle a0 to a1.
function wedge(cx: number, cy: number, ro: number, a0: number, a1: number) {
  const [x0, y0] = pt(cx, cy, ro, a0);
  const [x1, y1] = pt(cx, cy, ro, a1);
  const [ix1, iy1] = pt(cx, cy, RI, a1);
  const [ix0, iy0] = pt(cx, cy, RI, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${x0},${y0} A${ro},${ro} 0 ${large} 1 ${x1},${y1} L${ix1},${iy1} A${RI},${RI} 0 ${large} 0 ${ix0},${iy0} Z`;
}

export function WhyBangalore() {
  const [active, setActive] = useState<number | null>(null);
  // Mobile slides the chart up; desktop keeps the scale-in reveal.
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  const slices = chart.slices;
  const focus = active ?? 0; // default readout is Bengaluru

  // Centre Bengaluru on the upper-right so it pops out diagonally.
  const HERO_MID = -35;
  const start0 = HERO_MID - (slices[0].pct / 100) * 180;
  const seg = slices.map((s, i) => {
    const before = slices.slice(0, i).reduce((t, x) => t + x.pct, 0);
    const a0 = start0 + (before / 100) * 360 + GAP / 2;
    const a1 = start0 + ((before + s.pct) / 100) * 360 - GAP / 2;
    return { ...s, a0, a1, mid: (a0 + a1) / 2, i };
  });

  const dim = (i: number) => (active !== null && active !== i ? 0.4 : 1);

  return (
    <section id="bangalore" className="relative z-10 scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-28 sm:py-36 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Left — the argument. */}
          <div>
            <Kicker variant="section">{whyBangalore.kicker}</Kicker>

            <TextEffect
              as="h2"
              per="word"
              preset="blur"
              highlightPhrase="epicentre"
              highlightClassName="text-accent"
              className="display mt-4 text-3xl leading-tight text-fg sm:text-4xl"
            >
              {whyBangalore.title}
            </TextEffect>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
              {whyBangalore.subline}
            </p>

            <ul className="mt-10 space-y-5">
              {whyBangalore.points.map((point) => {
                const [lead, ...tail] = point.split(/, (.+)/);
                return (
                  <li key={point} className="flex items-start gap-4">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <p className="text-base leading-relaxed text-fg-muted">
                      <span className="text-fg">{lead}</span>
                      {tail.length ? `, ${tail[0]}` : ""}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right — the 2D donut. */}
          <motion.figure
            initial={{ opacity: 0, ...(isMobile ? { y: 48 } : { scale: 0.94 }) }}
            whileInView={{ opacity: 1, ...(isMobile ? { y: 0 } : { scale: 1 }) }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-line bg-bg-elev-2/60 p-8 sm:p-10"
          >
            <div className="flex flex-col items-center gap-10 sm:flex-row sm:gap-10">
              {/* Donut */}
              <div className="relative aspect-square w-52 shrink-0 sm:w-56">
                <svg
                  viewBox="0 0 200 200"
                  className="h-full w-full"
                  role="img"
                  aria-label={chart.caption}
                >
                  <defs>
                    <radialGradient id="goldSlice" cx="0.4" cy="0.3" r="1">
                      <stop offset="0%" stopColor="#F3DEA6" />
                      <stop offset="60%" stopColor="#E7C88A" />
                      <stop offset="100%" stopColor="#C2A06A" />
                    </radialGradient>
                    <filter
                      id="goldGlow"
                      x="-40%"
                      y="-40%"
                      width="180%"
                      height="180%"
                    >
                      <feGaussianBlur stdDeviation="2.6" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Body — the non-highlighted slices */}
                  {seg
                    .filter((s) => !s.highlight)
                    .map((s) => (
                      <path
                        key={s.city}
                        d={wedge(CX, CY, RO, s.a0, s.a1)}
                        fill={s.color}
                        onMouseEnter={() => setActive(s.i)}
                        onMouseLeave={() => setActive(null)}
                        className="cursor-pointer transition-opacity duration-300"
                        style={{ opacity: dim(s.i) }}
                      />
                    ))}

                  {/* Bengaluru — popped out of the ring and highlighted */}
                  {seg
                    .filter((s) => s.highlight)
                    .map((s) => {
                      const ox = round(Math.cos(rad(s.mid)) * POP);
                      const oy = round(Math.sin(rad(s.mid)) * POP);
                      return (
                        <path
                          key={s.city}
                          d={wedge(CX + ox, CY + oy, RO_HI, s.a0, s.a1)}
                          fill="url(#goldSlice)"
                          filter="url(#goldGlow)"
                          onMouseEnter={() => setActive(s.i)}
                          onMouseLeave={() => setActive(null)}
                          className="cursor-pointer transition-opacity duration-300"
                          style={{ opacity: dim(s.i) }}
                        />
                      );
                    })}
                </svg>

                {/* Centre readout */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="display text-3xl leading-none text-fg tabular-nums">
                    {seg[focus].pct}%
                  </span>
                  <span className="mt-1.5 max-w-[6.5rem] text-xs leading-tight text-fg-muted">
                    {seg[focus].city}
                  </span>
                </div>
              </div>

              {/* Legend */}
              <ul className="flex-1 space-y-2.5">
                {seg.map((s) => (
                  <li
                    key={s.city}
                    onMouseEnter={() => setActive(s.i)}
                    onMouseLeave={() => setActive(null)}
                    className="flex cursor-pointer items-center gap-3 transition-opacity duration-200"
                    style={{ opacity: dim(s.i) }}
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-sm"
                      style={{ backgroundColor: s.color }}
                    />
                    <span
                      className={`flex-1 text-sm ${
                        s.highlight ? "text-fg" : "text-fg-muted"
                      }`}
                    >
                      {s.city}
                    </span>
                    <span className="text-sm tabular-nums text-fg-muted">
                      {s.pct}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <figcaption className="mt-8 border-t border-line pt-5">
              <p className="text-sm text-fg-muted">{chart.caption}</p>
              <p className="mt-1.5 font-mono text-[0.7rem] text-fg-faint">
                {chart.source}
              </p>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
