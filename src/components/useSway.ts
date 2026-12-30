import { useEffect, type RefObject } from "react";

/** Lets every `[data-tag]` inside `root` swing from its top edge: scrolling shakes them all, the pointer pushes one.
 *  Runs only while something is moving, and never for visitors who prefer reduced motion. */
export function useSway(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tags = [...el.querySelectorAll<HTMLElement>("[data-tag]")].map((node) => ({ node, angle: 0, speed: 0 }));
    let frame = 0;
    let last = 0;
    let lastY = scrollY;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      let moving = false;
      for (const t of tags) {
        t.speed += (-95 * t.angle - 3.2 * t.speed) * dt;
        t.angle = Math.max(-15, Math.min(15, t.angle + t.speed * dt));
        if (Math.abs(t.angle) > 0.05 || Math.abs(t.speed) > 0.5) moving = true;
        else t.angle = t.speed = 0;
        t.node.style.rotate = t.angle ? `${t.angle.toFixed(2)}deg` : "";
      }
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const push = (t: (typeof tags)[number], by: number) => {
      t.speed = Math.max(-130, Math.min(130, t.speed + by));
    };
    const onScroll = () => {
      const dy = scrollY - lastY;
      lastY = scrollY;
      tags.forEach((t, i) => push(t, dy * (i % 2 ? -0.5 : 0.5) * (0.7 + ((i * 7) % 5) / 8)));
      start();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const node = (e.target as Element).closest("[data-tag]");
      const t = tags.find((x) => x.node === node);
      // Hanging from the top, so pushing right turns it anticlockwise.
      if (t && e.movementX) {
        push(t, -e.movementX * 5);
        start();
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointermove", onMove);
    return () => {
      removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [root]);
}
