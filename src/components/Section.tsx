import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string; // extra classes for the section, e.g. a background colour
};

// Shared layout for each page section: big title on the left, optional small text on the right.
export function Section({ id, title, aside, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-t border-line py-20 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id={`${id}-title`} className="text-3xl font-medium tracking-tight md:text-4xl">
            {title}
          </h2>
          {aside}
        </div>
        {children}
      </div>
    </section>
  );
}
