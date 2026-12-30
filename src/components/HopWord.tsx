import type { CSSProperties } from "react";

const COLOURS = ["#34d399", "#fdd34d", "#7dd3fc", "#c4b5fd", "#f9a8d4"];

/** The oversized name in the footer. Each letter hops and takes a colour under the pointer. Decorative. */
export function HopWord({ text }: { text: string }) {
  return (
    <p aria-hidden="true" className="flex justify-between text-[11cqw] leading-none font-black tracking-[-0.04em] uppercase select-none">
      {[...text].map((c, i) => (
        <span
          key={i}
          className="inline-block transition-[translate,rotate,color] duration-500 ease-out hover:text-(--c) hover:duration-75 motion-safe:hover:-translate-y-[0.16em] motion-safe:hover:-rotate-6"
          style={{ "--c": COLOURS[i % COLOURS.length] } as CSSProperties}
        >
          {c === " " ? "\u00a0" : c}
        </span>
      ))}
    </p>
  );
}
