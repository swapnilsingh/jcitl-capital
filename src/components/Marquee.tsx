import { Kicker } from "./Kicker";
import { partners } from "@/content/site";

export function Marquee() {
  const track = [...partners.items, ...partners.items];

  return (
    <section className="relative z-10 pb-16 pt-20 sm:pb-20 sm:pt-28">
      <div className="mb-8 text-center">
        <Kicker variant="eyebrow" className="text-fg-faint">
          {partners.label}
        </Kicker>
      </div>

      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          {track.map((item, i) => (
            <div key={i} className="flex shrink-0 items-center gap-12 pr-12">
              <span className="whitespace-nowrap font-serif text-xl tracking-tight text-fg-muted">
                {item}
              </span>
              <span className="h-1 w-1 rounded-full bg-accent/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
