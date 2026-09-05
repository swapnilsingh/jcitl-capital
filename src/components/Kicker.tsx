import type { HTMLAttributes } from "react";

export function Kicker({
  className = "",
  variant = "eyebrow",
  ...props
}: {
  className?: string;
  variant?: "eyebrow" | "section";
} & HTMLAttributes<HTMLParagraphElement>) {
  const baseClass = variant === "section" ? "section-kicker" : "kicker";

  return <p className={`${baseClass} ${className}`.trim()} {...props} />;
}
