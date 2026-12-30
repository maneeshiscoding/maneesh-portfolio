"use client";

import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { swallowClick } from "./swallowClick";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Props = {
  children: ReactNode;
  /** Rope length in px. A class that sets --rope-now can change it on some screens. */
  rope?: number;
  /** Resting tilt in degrees. */
  rest?: number;
  /** The furthest it swings, in degrees. Wide things need a small one. */
  limit?: number;
  /** Two ropes near the edges, for wide things. */
  wide?: boolean;
  className?: string;
};

/** Hangs its children from a rope. They sway as the page scrolls, and can be pushed or pulled. */
export function Hang({ children, rope = 90, rest = 0, limit = 24, wide, className }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const state = useRef({ angle: 0, speed: 0, held: false, wake: () => {} });
  const length = `var(--rope-now, ${rope}px)`;
  const most = (limit * Math.PI) / 180;

  useEffect(() => {
    const node = el.current;
    if (!node || still()) return;
    const s = state.current;
    let frame = 0;
    let last = 0;
    let seen = false;
    let scroll = window.scrollY;
    // Heavier and lighter things should not swing in step.
    const pull = 26 + (rope % 7) * 2.5;
    const tick = (now: number) => {
      const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
      last = now;
      if (!s.held) {
        s.speed += (-pull * s.angle - 1.5 * s.speed) * dt;
        s.angle = Math.max(-most, Math.min(most, s.angle + s.speed * dt));
      }
      node.style.transform = `rotate(${(rest * Math.PI) / 180 + s.angle}rad)`;
      frame = s.held || Math.abs(s.angle) + Math.abs(s.speed) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    s.wake = () => {
      if (!frame && seen) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };
    const onScroll = () => {
      const moved = window.scrollY - scroll;
      scroll = window.scrollY;
      if (!seen || s.held) return;
      // Gentler on phones, where things hang close to the screen edge.
      const fastest = (window.innerWidth < 640 ? 1.3 : 3.8) * most;
      s.speed = Math.max(-fastest, Math.min(fastest, s.speed + moved * 0.0084 * most));
      s.wake();
    };
    const watch = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) s.wake();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    watch.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      watch.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      s.wake = () => {};
    };
  }, [rest, rope, most]);

  const grab = (e: ReactPointerEvent<HTMLDivElement>) => {
    const node = el.current;
    if (e.button !== 0 || !node || still()) return;
    const s = state.current;
    const box = node.parentElement!.getBoundingClientRect();
    const at = (x: number, y: number) => -Math.atan2(x - box.left - box.width / 2, Math.max(60, y - box.top));
    const offset = at(e.clientX, e.clientY) - s.angle;
    const from = e.clientX;
    let time = performance.now();
    const move = (ev: PointerEvent) => {
      if (!s.held && Math.abs(ev.clientX - from) < 5) return;
      if (!s.held) s.speed = 0;
      s.held = true;
      const now = performance.now();
      const next = Math.max(-most, Math.min(most, at(ev.clientX, ev.clientY) - offset));
      s.speed = Math.max(-5, Math.min(5, s.speed * 0.5 + ((next - s.angle) / Math.max(0.008, (now - time) / 1000)) * 0.5));
      s.angle = next;
      time = now;
      s.wake();
    };
    const drop = () => {
      if (s.held) swallowClick();
      s.held = false;
      s.wake();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", drop);
      window.removeEventListener("pointercancel", drop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", drop);
    window.addEventListener("pointercancel", drop);
  };

  return (
    <div className={className}>
      <div
        ref={el}
        onPointerDown={grab}
        onDragStart={(e) => e.preventDefault()}
        className="relative origin-top touch-pan-y select-none motion-safe:cursor-grab motion-safe:active:cursor-grabbing"
        style={{ paddingTop: length, transform: `rotate(${rest}deg)` }}
      >
        {(wide ? ["14%", "86%"] : ["50%"]).map((left) => (
          <span key={left} aria-hidden="true">
            <span className="absolute top-0 w-0.5 -translate-x-1/2 bg-ink" style={{ left, height: `calc(${length} + 14px)` }} />
            <span className="absolute z-10 size-4 -translate-x-1/2 rounded-full border-[3px] border-ink bg-white" style={{ left, top: `calc(${length} + ${wide ? -8 : 10}px)` }} />
          </span>
        ))}
        {children}
      </div>
    </div>
  );
}
