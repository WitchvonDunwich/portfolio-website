import type { ReactNode } from "react";

// Small mono label, as in the moodboard.
export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-[11px] uppercase tracking-[0.04em] text-muted ${className}`}>{children}</p>;
}
