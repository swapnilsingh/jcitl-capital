import { TextEffect } from "./motion/text-effect";
import { Kicker } from "./Kicker";

type Highlight = { phrase?: string; words?: string; className: string };

// The one section-header standard: eyebrow → heading → description.
export function SectionHeader({
  kicker,
  title,
  lede,
  highlights,
  as = "h2",
  align = "left",
  showAccentLine = true,
  className = "",
  titleClassName = "display text-2xl leading-snug text-fg sm:text-3xl lg:text-[2.4rem] lg:leading-[1.28]",
}: {
  kicker?: string;
  title: string;
  lede?: string;
  highlights?: Highlight[];
  as?: "h1" | "h2";
  align?: "left" | "center";
  showAccentLine?: boolean;
  className?: string;
  titleClassName?: string;
}) {
  const centered = align === "center";
  const showAccent = showAccentLine ?? true;

  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      {kicker && <Kicker variant="section">{kicker}</Kicker>}

      {showAccent ? (
        <div className={`flex items-center gap-4 ${centered ? "justify-center" : ""}`}>
          <span
            className="block h-10 w-0.5 rounded-full bg-accent"
            aria-hidden="true"
          />
          <TextEffect
            as={as}
            per="word"
            preset="blur"
            highlights={highlights}
            className={`display leading-tight text-fg ${kicker ? "mt-0" : ""} ${titleClassName}`}
          >
            {title}
          </TextEffect>
        </div>
      ) : (
        <TextEffect
          as={as}
          per="word"
          preset="blur"
          highlights={highlights}
          className={`display leading-tight text-fg ${kicker ? "mt-6" : ""} ${titleClassName}`}
        >
          {title}
        </TextEffect>
      )}

      {lede && (
        <p
          className={`mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted ${
            centered ? "mx-auto" : ""
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
