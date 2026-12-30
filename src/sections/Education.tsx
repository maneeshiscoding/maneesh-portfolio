import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { toneVars } from "@/components/tones";
import { education } from "@/data/profile";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="overflow-clip py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading id="education">Education</SectionHeading>
        <ul className="mt-12 grid gap-6 lg:grid-cols-[7fr_5fr] lg:gap-8">
          {education.map((e, i) => (
            <li key={e.degree} style={{ ...toneVars([2, 1][i]), "--lean": ["-1.2deg", "1.5deg"][i] } as CSSProperties} className="lean flex flex-col justify-between gap-10 rounded-[2rem] bg-(--ink) p-7 text-white sm:p-10">
              <div>
                <h3 className="display text-[clamp(1.9rem,7.5vw,3.25rem)]">{e.degree}</h3>
                <p className="mt-4 text-xl font-bold text-pretty">{e.school}</p>
                <p className="text-lg">{e.place}</p>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <p className="font-semibold">{e.period}</p>
                <p className="rotate-2 rounded-2xl bg-sun px-5 py-3 text-ink">
                  <span className="block text-sm font-bold">{e.result.label}</span>
                  <span className="block text-4xl leading-none font-black tracking-tight">{e.result.value}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
