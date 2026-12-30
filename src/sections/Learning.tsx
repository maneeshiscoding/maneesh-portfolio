import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { toneVars } from "@/components/tones";
import { learning } from "@/data/profile";

export function Learning() {
  return (
    <section id="learning" aria-labelledby="learning-heading" className="bg-[#ffe4ec] py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-14">
        <SectionHeading id="learning" intro={learning.text}>
          DSA and Continuous Learning
        </SectionHeading>
        <ul className="self-center">
          {learning.profiles.map((p, i) => (
            <li key={p.id} style={toneVars([4, 3, 2][i])} className="border-b-2 border-ink first:border-t-2">
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="slant group flex items-center gap-5 px-2 py-7 -outline-offset-3 sm:px-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-(--ink) text-white ring-2 ring-white/0 group-hover:ring-white group-focus-visible:ring-white">
                  <BrandIcon name={p.id} className="size-6" />
                </span>
                <span className="flex-1">
                  <span className="block text-3xl leading-none font-black tracking-tight uppercase sm:text-4xl">{p.name}</span>
                  <span className="mt-1.5 block">{p.detail}</span>
                </span>
                <ArrowUpRight className="size-7 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
