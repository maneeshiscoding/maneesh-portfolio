"use client";

import { useEffect, useRef } from "react";
import { swallowClick } from "./swallowClick";
import { tone } from "./tones";

type Ball = { x: number; y: number; vx: number; vy: number; tilt: number };

const GRAVITY = 2400;

/** The core skills as balls that drop into a box and can be thrown around. Decorative: the full list is next to it. */
export function SkillPit({ skills }: { skills: string[] }) {
  const box = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = [...el.children] as HTMLElement[];
    let W = 0;
    let H = 0;
    let r = 0;
    let balls: Ball[] = [];
    let held = -1;
    const pointer = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;
    let calm = 0;
    let seen = false;

    const step = (dt: number) => {
      for (const [i, b] of balls.entries()) {
        if (i === held) {
          b.vx = (pointer.x - b.x) * 18;
          b.vy = (pointer.y - b.y) * 18;
        } else b.vy += GRAVITY * dt;
        b.vx *= 1 - 0.5 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
      }
      for (let pass = 0; pass < 4; pass++) {
        for (let i = 0; i < balls.length; i++) {
          const a = balls[i];
          for (let j = i + 1; j < balls.length; j++) {
            const b = balls[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const d = Math.hypot(dx, dy) || 0.01;
            const over = 2 * r - d;
            if (over <= 0) continue;
            const nx = dx / d;
            const ny = dy / d;
            // The held ball pushes the others and is not pushed back.
            const share = i === held ? 0 : j === held ? 1 : 0.5;
            a.x -= nx * over * share;
            a.y -= ny * over * share;
            b.x += nx * over * (1 - share);
            b.y += ny * over * (1 - share);
            const hit = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (hit < 0) {
              const k = hit * (hit < -120 ? 1.35 : 1);
              a.vx += k * nx * share;
              a.vy += k * ny * share;
              b.vx -= k * nx * (1 - share);
              b.vy -= k * ny * (1 - share);
            }
          }
          if (a.x < r) {
            a.x = r;
            a.vx = Math.abs(a.vx) * 0.5;
          } else if (a.x > W - r) {
            a.x = W - r;
            a.vx = -Math.abs(a.vx) * 0.5;
          }
          if (a.y > H - r) {
            a.y = H - r;
            a.vy = a.vy > 120 ? -a.vy * 0.42 : 0;
            a.vx *= 0.985;
          }
        }
      }
    };
    const draw = (dt: number) => {
      for (const [i, b] of balls.entries()) {
        // Leans into its movement and stands up again, so the label stays readable.
        b.tilt += (Math.max(-0.5, Math.min(0.5, b.vx / 900)) - b.tilt) * Math.min(1, dt * 8);
        nodes[i].style.transform = `translate(${(b.x - r).toFixed(1)}px, ${(b.y - r).toFixed(1)}px) rotate(${b.tilt.toFixed(3)}rad)`;
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(0.032, last ? (now - last) / 1000 : 0.016);
      last = now;
      step(dt / 2);
      step(dt / 2);
      draw(dt);
      calm = held < 0 && balls.every((b) => Math.hypot(b.vx, b.vy) < 14 && Math.abs(b.tilt) < 0.01) ? calm + 1 : 0;
      frame = calm > 30 ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      calm = 0;
      if (frame || !seen || reduced) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w === W && h === H) return;
      const first = !W;
      W = w;
      H = h;
      r = nodes[0].offsetWidth / 2;
      if (first) {
        const across = Math.max(1, Math.floor(W / (2.3 * r)));
        balls = nodes.map((_, i) => ({ x: ((i % across) + 0.5) * (W / across) + ((i * 37) % 23) - 11, y: -r - Math.floor(i / across) * 2.4 * r - (i % across) * r * 0.5, vx: ((i * 53) % 200) - 100, vy: 0, tilt: 0 }));
        if (reduced) for (let i = 0; i < 900; i++) step(0.008);
      }
      for (const b of balls) b.x = Math.max(r, Math.min(W - r, b.x));
      draw(0.016);
      wake();
    };
    measure();
    el.dataset.live = "true";
    const size = new ResizeObserver(measure);
    size.observe(el);
    const watch = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        if (seen) wake();
        else {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: 0.25 },
    );
    watch.observe(el);

    const place = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      pointer.x = Math.max(r, Math.min(b.width - r, e.clientX - b.left));
      pointer.y = Math.max(-r, Math.min(b.height - r, e.clientY - b.top));
    };
    let start = [0, 0];
    let pick = -1;
    const down = (e: PointerEvent) => {
      if (reduced || e.button !== 0) return;
      pick = nodes.findIndex((n) => n.contains(e.target as Node));
      start = [e.clientX, e.clientY];
    };
    const move = (e: PointerEvent) => {
      if (pick < 0) return;
      if (held < 0 && Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 6) return;
      held = pick;
      place(e);
      wake();
    };
    const up = () => {
      pick = -1;
      if (held < 0) return;
      swallowClick();
      const b = balls[held];
      b.vx = Math.max(-1800, Math.min(1800, b.vx));
      b.vy = Math.max(-1800, Math.min(1800, b.vy));
      held = -1;
      wake();
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      size.disconnect();
      watch.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    // Plain wrapped circles until the script places them.
    <ul ref={box} aria-hidden="true" className="group/pit relative mt-10 flex min-h-[22rem] flex-wrap content-end justify-center overflow-hidden rounded-b-[2.5rem] border-x-4 border-b-4 border-ink data-live:block lg:min-h-[25rem]">
      {skills.map((x, i) => (
        <li key={x} className="size-22 group-data-live/pit:absolute group-data-live/pit:top-0 group-data-live/pit:left-0 sm:size-32 lg:size-40">
          <span
            className="flex size-full touch-pan-y items-center justify-center rounded-full text-center text-xs font-extrabold text-white select-none motion-safe:cursor-grab motion-safe:active:cursor-grabbing sm:text-lg lg:text-xl"
            style={{ background: `radial-gradient(circle at 32% 26%, color-mix(in oklab, ${tone(i).ink}, white 22%), ${tone(i).ink} 58%)` }}
          >
            {x}
          </span>
        </li>
      ))}
    </ul>
  );
}
