"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { navigation, profile } from "@/data/profile";
import { toneVars } from "./tones";
import { useSway } from "./useSway";

/** Tag colours in menu order: background and text (all pass WCAG AA). */
const TAGS: [string, string][] = [
  ["#fdd34d", "#0a0a0a"],
  ["#1d4ed8", "#fff"],
  ["#be185d", "#fff"],
  ["#fb923c", "#0a0a0a"],
  ["#6d28d9", "#fff"],
  ["#34d399", "#0a0a0a"],
  ["#0e7490", "#fff"],
  ["#0a0a0a", "#fff"],
];
const ROPES = [10, 17, 9, 15, 11, 18, 9, 14];

const tag = "pointer-events-auto flex origin-top flex-col items-center font-bold whitespace-nowrap";
const label = "rounded-xl border-2 border-ink transition-[filter] group-hover:brightness-110 group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-ink";
const Rope = ({ length }: { length: number }) => <span aria-hidden="true" className="w-0.5 bg-ink transition-[height] duration-500 ease-out" style={{ height: length }} />;

/** The menu as coloured tags on ropes. The current section's tag hangs lower. Scrolling down tucks them away, scrolling up brings them back. */
export function Header() {
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  useSway(root);

  // The section crossing the upper part of the screen is the current one.
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-25% 0px -70% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => seen.observe(s));
    let last = window.scrollY;
    const onScroll = () => {
      const moved = window.scrollY - last;
      if (Math.abs(moved) < 6) return;
      last = window.scrollY;
      setAway(moved > 0 && window.scrollY > 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      seen.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 72rem)");
    const close = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header ref={root} className={`pointer-events-none fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-out has-[:focus-visible]:translate-y-0 ${away && !open ? "-translate-y-[8rem]" : ""}`}>
      <div className="relative z-10 h-2.5 bg-ink" />
      <nav aria-label="Main" className="wrap relative z-10 flex items-start justify-between gap-4">
        <a href="#home" data-tag onClick={() => setOpen(false)} className={`${tag} group outline-none`}>
          <Rope length={12} />
          <span className={`${label} bg-white px-4 py-2 text-lg font-black max-[22rem]:px-3 max-[22rem]:text-base tracking-tight uppercase`}>
            Maneesh <span className="text-emerald">Kumar</span>
          </span>
        </a>
        <ul className="hidden items-start gap-1.5 min-[72rem]:flex">
          {navigation.map(({ id, label: text }, i) => (
            <li key={id}>
              <a href={`#${id}`} data-tag aria-current={active === id ? "location" : undefined} className={`${tag} group outline-none`}>
                <Rope length={ROPES[i] + (active === id ? 16 : 0)} />
                <span className={`${label} bg-(--tag) px-3 py-2 text-[0.9375rem] text-(--on)`} style={{ "--tag": TAGS[i][0], "--on": TAGS[i][1] } as CSSProperties}>
                  {text}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <button ref={toggle} type="button" data-tag aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className={`${tag} group cursor-pointer outline-none min-[72rem]:hidden`}>
          <Rope length={16} />
          <span className={`${label} flex items-center gap-2 bg-sun px-4 py-2.5`}>
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            {open ? "Close" : "Menu"}
          </span>
        </button>
      </nav>
      <div id="mobile-menu" hidden={!open} className="pointer-events-auto fixed inset-x-0 top-0 h-dvh overflow-y-auto bg-white pt-24">
        <ul>
          {navigation.map(({ id, label: text }, i) => (
            <li key={id} style={toneVars(i)}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="wrap block bg-(--paper) py-3 text-3xl font-black tracking-tight text-(--ink) uppercase active:bg-(--ink) active:text-white">
                {text}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${profile.email}`} className="wrap block py-5 font-bold break-all">
          {profile.email}
        </a>
      </div>
    </header>
  );
}
