"use client";

import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { useRef } from "react";
import { modules } from "@/data/projects";
import { toneVars } from "./tones";
import { useSway } from "./useSway";
import { useTabs } from "./useTabs";

const ROPES = [34, 54, 28, 48, 38];
const SHARED = 0;

/** Five products hanging from the platform layer they share. The rail and every tag open their own details. */
export function PlatformMap() {
  const root = useRef<HTMLDivElement>(null);
  const { active, tab, panel } = useTabs(modules.length, 1);
  const current = modules[active];
  useSway(root);

  return (
    <div className="mt-12">
      <div ref={root} role="tablist" aria-label="Parts of the Value Research platform" className="grid grid-cols-2 gap-x-3 sm:gap-x-4 lg:grid-cols-5">
        <button {...tab(SHARED)} className={`relative z-10 col-span-full cursor-pointer rounded-2xl border-2 border-ink px-5 py-4 text-left text-lg leading-snug font-extrabold transition-colors sm:text-center lg:text-xl ${active === SHARED ? "bg-sun" : "bg-ink text-white hover:bg-panel"}`}>
          {modules[SHARED].name}
        </button>
        {modules.slice(1).map((m, i) => (
          <div key={m.id} data-tag role="presentation" className={`flex origin-top flex-col items-center ${i === 4 ? "col-span-2 lg:col-span-1" : ""}`} style={toneVars(i)}>
            <span aria-hidden="true" className="w-0.5 bg-ink transition-[height] duration-500 ease-out" style={{ height: ROPES[i] + (active === i + 1 ? 14 : 0) }} />
            <button {...tab(i + 1)} className={`relative flex min-h-28 w-full flex-1 cursor-pointer items-end rounded-3xl border-2 border-ink p-4 pt-9 text-left text-lg leading-[1.1] font-extrabold tracking-tight text-balance transition-colors lg:min-h-44 lg:flex-none lg:p-5 lg:text-xl ${active === i + 1 ? "bg-(--ink) text-white" : "bg-white hover:bg-(--paper)"}`}>
              <span aria-hidden="true" className="absolute top-2.5 left-1/2 size-4 -translate-x-1/2 rounded-full border-[3px] border-ink bg-white" />
              {m.name}
            </button>
          </div>
        ))}
      </div>

      <div {...panel} style={toneVars(active === SHARED ? 1 : active - 1)} className="mt-8 rounded-[2rem] border-2 border-ink bg-white">
        <div key={current.id} className="panel-in grid gap-8 p-6 sm:p-10 lg:grid-cols-[5fr_6fr] lg:gap-14">
          <div>
            <h3 className="text-3xl leading-none font-black tracking-tight text-balance text-(--ink) uppercase sm:text-4xl">{current.name}</h3>
            <p className="mt-4 text-lg leading-relaxed text-quiet">{current.summary}</p>
            <h4 className="mt-8 font-bold">Technologies</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {current.technologies.map((t) => (
                <li key={t} className="rounded-lg bg-(--paper) px-2.5 py-1 text-sm font-bold text-(--ink)">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold">What I worked on</h4>
            <ul className="mt-4 space-y-3.5">
              {current.work.map((w) => (
                <li key={w} className="flex gap-3 leading-relaxed">
                  <Check className="mt-1 size-5 shrink-0 text-(--ink)" strokeWidth={3.5} aria-hidden="true" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <ol aria-label="How the work flows" className="flex flex-col items-stretch gap-2 md:flex-row md:items-center lg:col-span-2">
            {current.flow.map((step, i) => (
              <li key={step} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
                {i > 0 && (
                  <>
                    <ArrowRight className="hidden size-6 shrink-0 text-(--ink) md:block" strokeWidth={3} aria-hidden="true" />
                    <ArrowDown className="size-6 shrink-0 text-(--ink) md:hidden" strokeWidth={3} aria-hidden="true" />
                  </>
                )}
                <span className={`flex min-h-20 w-full items-center justify-center rounded-2xl px-4 py-3 text-center text-lg leading-tight font-bold ${i === 2 ? "bg-(--ink) text-white" : "bg-(--paper)"}`}>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
