import { Hang } from "@/components/Hang";
import { SectionHeading } from "@/components/SectionHeading";
import { toneVars } from "@/components/tones";
import { highlights } from "@/data/experience";

/** Keeps ranges such as 5–10 on one line. */
const unbroken = (s: string) => s.replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2");

/** Three tags on the first line, two on the second. */
const SPAN = ["lg:col-span-2", "lg:col-span-2", "sm:max-lg:col-span-2 lg:col-span-2", "lg:col-span-3", "lg:col-span-3"];
const ROPES = [52, 92, 64, 58, 84];
const REST = [-1.5, 1.2, -1, 0.8, -1];

export function Highlights() {
  return (
    <section id="highlights" aria-labelledby="highlights-heading" className="overflow-clip py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading id="highlights">Engineering Highlights</SectionHeading>
      </div>
      <ul className="mx-auto mt-12 grid max-w-[88rem] gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
        {highlights.map((h, i) => (
          <li key={h.label} className={`border-t-4 border-ink px-5 sm:px-4 ${SPAN[i]}`} style={toneVars(i)}>
            <Hang rope={ROPES[i]} rest={REST[i]} limit={i < 3 ? 14 : 9}>
              <div className="flex min-h-64 flex-col justify-between gap-6 rounded-[2rem] bg-(--ink) p-6 pt-12 text-white shadow-[0_24px_40px_-20px_rgb(0_0_0/0.6)] sm:p-9 sm:pt-14">
                <p>
                  <span className={`block leading-[0.95] font-black tracking-tight text-balance ${i < 2 ? "text-7xl sm:text-8xl lg:text-7xl xl:text-8xl" : "text-4xl sm:text-5xl"}`}>{unbroken(h.value)}</span>
                  <span className="mt-3 block text-2xl leading-tight font-bold">{h.label}</span>
                </p>
                <p className="text-lg leading-snug">{h.detail}</p>
              </div>
            </Hang>
          </li>
        ))}
      </ul>
    </section>
  );
}
