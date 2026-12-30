"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

/** Tab behaviour shared by the request panel and the platform map: arrow keys, Home and End move between tabs. */
export function useTabs(count: number, first = 0) {
  const id = useId();
  const [active, setActive] = useState(first);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const next = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: count - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = (next + count) % count;
    setActive(i);
    refs.current[i]?.focus();
  };

  return {
    active,
    tab: (i: number) => ({
      ref: (el: HTMLButtonElement | null) => {
        refs.current[i] = el;
      },
      type: "button" as const,
      role: "tab",
      id: `${id}-tab-${i}`,
      "aria-selected": i === active,
      "aria-controls": `${id}-panel`,
      tabIndex: i === active ? 0 : -1,
      onClick: () => setActive(i),
      onKeyDown,
    }),
    panel: { role: "tabpanel", id: `${id}-panel`, "aria-labelledby": `${id}-tab-${active}`, tabIndex: 0 },
  };
}
