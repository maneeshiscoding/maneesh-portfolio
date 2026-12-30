import type { ReactNode } from "react";

export function SectionHeading({ id, children, intro }: { id: string; children: ReactNode; intro?: ReactNode }) {
  return (
    <header className="max-w-5xl">
      <h2 id={`${id}-heading`} className="display text-[clamp(2.1rem,9.5vw,3.25rem)] sm:text-[clamp(3.25rem,6.4vw,5.75rem)]">
        {children}
      </h2>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty">{intro}</p>}
    </header>
  );
}
