import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { toneVars } from "@/components/tones";
import { internship, valueResearch } from "@/data/experience";

const LEAN = ["-0.8deg", "0.9deg", "0.6deg", "-1deg", "-0.6deg", "0.8deg"];

function JobHeading({ job }: { job: { role: string; company: string; place: string; period: string } }) {
  return (
    <header>
      <p className="w-fit -rotate-2 rounded-xl border-2 border-ink bg-sun px-4 py-1.5 font-bold text-ink">{job.period}</p>
      <h3 className="display mt-5 text-[clamp(1.8rem,7.5vw,3.5rem)]">{job.company}</h3>
      <p className="mt-3 text-xl font-bold text-pretty">
        {job.role}, {job.place}
      </p>
    </header>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="overflow-clip bg-[#fdeed2] py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading id="experience">Professional Experience</SectionHeading>
        <article className="mt-14">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
            <JobHeading job={valueResearch} />
            <p className="text-lg leading-relaxed font-medium">{valueResearch.summary}</p>
          </div>
          <div className="mt-10 gap-6 lg:columns-2">
            {valueResearch.groups.map((g, i) => (
              <div key={g.title} style={{ ...toneVars(i), "--lean": LEAN[i] } as CSSProperties} className="lean mb-6 break-inside-avoid overflow-hidden rounded-3xl bg-white">
                <h4 className="bg-(--ink) px-6 py-4 text-2xl leading-none font-black tracking-tight text-white uppercase sm:px-8">{g.title}</h4>
                <ul className="space-y-3.5 px-6 py-6 leading-relaxed marker:text-(--ink) sm:px-8">
                  {g.points.map((p) => (
                    <li key={p} className="ml-4 list-disc pl-1">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
        <article className="mt-12 grid gap-10 rounded-[2rem] bg-[#6d28d9] p-6 text-white sm:p-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <JobHeading job={internship} />
            <ul className="mt-6 space-y-3 text-lg leading-relaxed">
              {internship.points.map((p) => (
                <li key={p} className="ml-5 list-disc pl-1">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <dl className="lean self-center rounded-3xl bg-white p-6 text-ink sm:p-8" style={{ "--lean": "1.5deg" } as CSSProperties}>
            {[internship.before, internship.after].map((t, i) => (
              <div key={t.label} className={i ? "mt-7" : undefined}>
                <dt className="font-semibold text-quiet">{t.label}</dt>
                <dd>
                  <span className="mt-1 block text-3xl leading-none font-black tracking-tight">{t.value}</span>
                  <span aria-hidden="true" className={`mt-3 block h-7 rounded-lg ${i ? "w-2.5 bg-emerald" : "w-full bg-[#be185d]"}`} />
                </dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  );
}
