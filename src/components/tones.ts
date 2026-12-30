import type { CSSProperties } from "react";

/** Colour pairs from BraveSyntax. `paper` takes dark text, `ink` takes white text (both pass WCAG AA). */
export const TONES = [
  { paper: "#e3f6ed", ink: "#047857" },
  { paper: "#fdeed2", ink: "#a64a06" },
  { paper: "#e0edff", ink: "#1d4ed8" },
  { paper: "#ece7ff", ink: "#6d28d9" },
  { paper: "#ffe4ec", ink: "#be185d" },
];
export const tone = (i: number) => TONES[i % TONES.length];

/** Sets --paper and --ink, for classes such as bg-(--ink). */
export const toneVars = (i: number) => ({ "--paper": tone(i).paper, "--ink": tone(i).ink }) as CSSProperties;
