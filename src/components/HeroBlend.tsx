// Zero-height seam layer fading the hero image into the page background (--bg) with smoothstep stops.
export function HeroBlend() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-0 -my-32 h-64 w-full lg:-my-48 lg:h-96"
      style={{
        background: `linear-gradient(to bottom,
          rgba(10, 10, 12, 0) 0%,
          rgba(10, 10, 12, 0.104) 9%,
          rgba(10, 10, 12, 0.352) 18%,
          rgba(10, 10, 12, 0.648) 27%,
          rgba(10, 10, 12, 0.896) 36%,
          #0a0a0c 45%,
          #0a0a0c 55%,
          rgba(10, 10, 12, 0.896) 64%,
          rgba(10, 10, 12, 0.648) 73%,
          rgba(10, 10, 12, 0.352) 82%,
          rgba(10, 10, 12, 0.104) 91%,
          rgba(10, 10, 12, 0) 100%)`,
      }}
    />
  );
}
