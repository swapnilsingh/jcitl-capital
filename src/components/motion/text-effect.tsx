"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  type Transition,
  type Variants,
} from "motion/react";
import React, { useRef } from "react";

type PresetType = "blur" | "fade-in-blur" | "scale" | "fade" | "slide";
type PerType = "word" | "char" | "line";

type TextEffectProps = {
  children: string;
  per?: PerType;
  as?: keyof React.JSX.IntrinsicElements;
  variants?: { container?: Variants; item?: Variants };
  className?: string;
  preset?: PresetType;
  delay?: number;
  speedReveal?: number;
  speedSegment?: number;
  segmentWrapperClassName?: string;
  style?: React.CSSProperties;
  // Words listed here (matched ignoring case/punctuation) get highlightClassName.
  highlight?: string;
  // Exact contiguous phrase to highlight, even if its words repeat elsewhere.
  highlightPhrase?: string;
  highlightClassName?: string;
  // Multiple highlight rules, each with its own class — for headlines that need
  // more than one accent colour. Combined with the single-highlight props above;
  // first matching rule wins.
  highlights?: { phrase?: string; words?: string; className: string }[];
};

const normalizeWord = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const defaultStaggerTimes: Record<PerType, number> = {
  char: 0.03,
  word: 0.05,
  line: 0.1,
};

const defaultContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const defaultItemVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const presetVariants: Record<
  PresetType,
  { container: Variants; item: Variants }
> = {
  blur: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(12px)" },
      visible: { opacity: 1, filter: "blur(0px)" },
    },
  },
  "fade-in-blur": {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 20, filter: "blur(12px)" },
      visible: { opacity: 1, y: 0, filter: "blur(0px)" },
    },
  },
  scale: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, scale: 0 },
      visible: { opacity: 1, scale: 1 },
    },
  },
  fade: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
  },
  slide: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    },
  },
};

const AnimationComponent = React.memo(function AnimationComponent({
  segment,
  variants,
  per,
  segmentWrapperClassName,
  itemClassName,
}: {
  segment: string;
  variants: Variants;
  per: PerType;
  segmentWrapperClassName?: string;
  itemClassName?: string;
}) {
  const content =
    per === "line" ? (
      <motion.span variants={variants} className={`block ${itemClassName ?? ""}`}>
        {segment}
      </motion.span>
    ) : per === "word" ? (
      <motion.span
        aria-hidden="true"
        variants={variants}
        className={`inline-block whitespace-pre ${itemClassName ?? ""}`}
      >
        {segment}
      </motion.span>
    ) : (
      <motion.span className="inline-block whitespace-pre">
        {segment.split("").map((char, charIndex) => (
          <motion.span
            key={`char-${charIndex}`}
            aria-hidden="true"
            variants={variants}
            className="inline-block whitespace-pre"
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    );

  if (!segmentWrapperClassName) return content;

  const defaultWrapperClassName = per === "line" ? "block" : "inline-block";
  return (
    <span className={`${defaultWrapperClassName} ${segmentWrapperClassName}`}>
      {content}
    </span>
  );
});

export function TextEffect({
  children,
  per = "word",
  as = "p",
  variants,
  className,
  preset = "fade",
  delay = 0,
  speedReveal = 1,
  speedSegment = 1,
  segmentWrapperClassName,
  style,
  highlight,
  highlightPhrase,
  highlightClassName = "text-red",
  highlights,
}: TextEffectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -15% 0px" });

  const segments =
    per === "line"
      ? children.split("\n")
      : per === "word"
        ? children.split(/(\s+)/)
        : children.split("");

  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;
  const selectedVariants = preset
    ? presetVariants[preset]
    : { container: defaultContainerVariants, item: defaultItemVariants };

  const containerVariants = variants?.container || selectedVariants.container;
  const itemVariants = variants?.item || selectedVariants.item;

  // Highlight rules: the `highlights` array plus the legacy single-highlight
  // props, folded together for backward compatibility. First match wins.
  const highlightRules: { phrase?: string; words?: string; className: string }[] =
    [
      ...(highlights ?? []),
      ...(highlightPhrase
        ? [{ phrase: highlightPhrase, className: highlightClassName }]
        : []),
      ...(highlight
        ? [{ words: highlight, className: highlightClassName }]
        : []),
    ];

  const segmentOffsets = segments.map((_, i) =>
    segments.slice(0, i).reduce((sum, s) => sum + s.length, 0),
  );

  // Precompute each rule's phrase char-range, or its normalized word set.
  const compiledRules = highlightRules.map((r) => {
    const start = r.phrase ? children.indexOf(r.phrase) : -1;
    return {
      className: r.className,
      start,
      end: start >= 0 && r.phrase ? start + r.phrase.length : -1,
      words: r.words
        ? new Set(r.words.split(/\s+/).map(normalizeWord).filter(Boolean))
        : null,
    };
  });

  // The highlight class for a given segment, or undefined.
  const classForSegment = (index: number, norm: string) => {
    if (norm.length === 0) return undefined;
    const offset = segmentOffsets[index];
    for (const r of compiledRules) {
      if (r.start >= 0) {
        if (offset >= r.start && offset < r.end) return r.className;
      } else if (r.words && r.words.size > 0 && r.words.has(norm)) {
        return r.className;
      }
    }
    return undefined;
  };

  const stagger = defaultStaggerTimes[per] / speedReveal;
  const baseDuration = 0.3 / speedSegment;

  const computedContainerVariants: Variants = {
    hidden: containerVariants.hidden,
    visible: {
      ...containerVariants.visible,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const computedItemVariants: Variants = {
    hidden: itemVariants.hidden,
    visible: {
      ...itemVariants.visible,
      transition: { duration: baseDuration } as Transition,
    },
  };

  return (
    <MotionTag
      ref={ref}
      initial={inView ? "hidden" : "visible"}
      animate="visible"
      variants={computedContainerVariants}
      className={className}
      style={style}
      aria-label={children}
    >
      <AnimatePresence>
        {segments.map((segment, index) => {
          // Plain inline spaces collapse at line breaks; inline-block ones would indent wrapped lines.
          if (per === "word" && /^\s+$/.test(segment)) {
            return (
              <span aria-hidden="true" key={`${per}-${index}-space`}>
                {segment}
              </span>
            );
          }
          const norm = normalizeWord(segment);
          return (
            <AnimationComponent
              key={`${per}-${index}-${segment}`}
              segment={segment}
              variants={computedItemVariants}
              per={per}
              segmentWrapperClassName={segmentWrapperClassName}
              itemClassName={classForSegment(index, norm)}
            />
          );
        })}
      </AnimatePresence>
    </MotionTag>
  );
}
