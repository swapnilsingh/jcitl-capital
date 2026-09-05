import { SlideIn } from "./motion/slide-in";

type Principle = { title: string; body: string };

// Editorial numbered list: a large ghost index, a clear title, and a readable
// body per row, separated by hairlines. Rows slide up on mobile.
export function PrincipleList({ items }: { items: readonly Principle[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item, i) => (
        <SlideIn
          key={item.title}
          from="up"
          className="group grid grid-cols-[auto_1fr] items-start gap-5 border-b border-line py-8 sm:gap-8 sm:py-10 lg:grid-cols-[auto_1fr_1.3fr] lg:items-center lg:gap-10"
        >
          <span className="display text-3xl leading-none tabular-nums text-fg-faint transition-colors duration-300 group-hover:text-accent sm:text-4xl">
            {String(i + 1).padStart(2, "0")}
          </span>

          <h3 className="display text-xl leading-snug text-fg sm:text-2xl">
            {item.title}
          </h3>

          {item.body && (
            <p className="col-start-2 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg lg:col-start-3">
              {item.body}
            </p>
          )}
        </SlideIn>
      ))}
    </div>
  );
}
