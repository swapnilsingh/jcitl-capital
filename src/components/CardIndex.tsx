import type { ReactNode } from "react";

// Card number with a trailing hairline rule.
export function CardIndex({ n }: { n: ReactNode }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-mono text-xs text-accent">{n}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
