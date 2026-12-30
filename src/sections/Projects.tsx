import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { toneVars } from "@/components/tones";
import { projects, type Project } from "@/data/projects";

/** The first two are wide, the next three share a row. */
const SPAN = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];
const TONE = [0, 4, 2, 3, 1];
const LEAN = ["-1.2deg", "1deg", "0.9deg", "-1.2deg", "1.4deg"];

function Card({ project: p, index }: { project: Project; index: number }) {
  return (
    <article style={{ ...toneVars(TONE[index]), "--lean": LEAN[index] } as CSSProperties} className={`lean flex flex-col overflow-hidden rounded-[2rem] ${p.upcoming ? "border-3 border-dashed border-(--ink)" : "bg-(--paper)"} ${SPAN[index]}`}>
      <div className={`flex min-h-44 flex-col justify-between gap-8 p-6 sm:p-8 ${p.upcoming ? "text-(--ink)" : "bg-(--ink) text-white"}`}>
        <p className="font-semibold">{p.category}</p>
        <h3 className={`display ${index < 2 ? "text-5xl sm:text-6xl" : "text-4xl"}`}>{p.name}</h3>
      </div>
      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${p.upcoming ? "pt-0 sm:pt-0" : ""}`}>
        {p.subtitle && <p className="mb-2 text-lg font-bold">{p.subtitle}</p>}
        <p className="leading-relaxed">{p.description}</p>
        {p.note && <p className="mt-3 leading-relaxed font-semibold">{p.note}</p>}
        {p.technologies.length > 0 && (
          <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
            {p.technologies.map((t) => (
              <li key={t} className="rounded-lg bg-white px-2.5 py-1 text-sm font-bold text-(--ink)">
                {t}
              </li>
            ))}
          </ul>
        )}
        {p.links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-7 sm:gap-3">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="slant inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-(--ink) bg-white px-4 font-bold sm:px-5 text-(--ink)">
                {l.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">
                  : {p.name} (opens in a new tab)
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="more-projects" aria-labelledby="more-projects-heading" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading id="more-projects">Personal and Client Projects</SectionHeading>
        <div className="mt-12 grid gap-6 lg:grid-cols-6">
          {projects.map((p, i) => (
            <Card key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
