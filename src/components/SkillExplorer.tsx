"use client";

import { useState } from "react";
import { toneVars } from "./tones";
import { skillFilters, skillGroups } from "@/data/skills";

export function SkillExplorer() {
  const [filter, setFilter] = useState(skillFilters[0]);
  const isOn = (s: string) => !filter.skills || filter.skills.includes(s);
  return (
    <div className="mt-10">
      <div role="group" aria-label="Show skills by where they were used" className="flex flex-wrap gap-2.5">
        {skillFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
            className={`min-h-11 cursor-pointer rounded-full border-2 border-ink px-4 py-1.5 text-left font-semibold transition-colors ${f === filter ? "bg-ink text-white" : "bg-white hover:bg-sun"}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <dl className="mt-10 border-t-2 border-ink">
        {skillGroups.map((g, i) => (
          <div key={g.name} style={toneVars(i)} className="grid gap-4 border-b-2 border-ink py-6 md:grid-cols-[17rem_1fr] md:items-center">
            <dt className="text-xl font-extrabold tracking-tight">{g.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2.5">
                {g.skills.map((s) => (
                  <li
                    key={s}
                    className={`rounded-xl border-2 px-3.5 py-1.5 font-semibold transition-[background-color,color,rotate] sm:text-lg ${isOn(s) ? "border-(--ink) bg-(--ink) text-white even:-rotate-2 odd:rotate-1" : "border-transparent text-quiet line-through decoration-1"}`}
                  >
                    {s}
                    {!isOn(s) && <span className="sr-only"> (not in this selection)</span>}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
