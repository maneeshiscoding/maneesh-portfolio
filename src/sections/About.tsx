import Image from "next/image";
import type { CSSProperties } from "react";
import { Hang } from "@/components/Hang";
import { SectionHeading } from "@/components/SectionHeading";
import { toneVars } from "@/components/tones";
import { about, profile } from "@/data/profile";

const LEAN = ["-1.5deg", "1deg", "-0.75deg", "1.5deg", "-1deg"];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="overflow-clip pb-20 sm:pb-28">
      <div className="wrap grid gap-x-20 lg:grid-cols-[7fr_5fr]">
        <div className="pt-12 sm:pt-20">
          <SectionHeading id="about">About Me</SectionHeading>
          <div className="mt-8 max-w-[65ch] space-y-5 text-lg leading-relaxed text-quiet">
            {about.paragraphs.map((p, i) => (
              <p key={p} className={i === 0 ? "text-xl leading-relaxed font-medium text-ink" : undefined}>
                {p}
              </p>
            ))}
          </div>
        </div>
        <Hang rope={80} rest={2.5} className="mx-auto w-full max-w-80 max-lg:mt-14 max-lg:border-t-4 max-lg:border-ink lg:max-w-96">
          <figure className="rounded-[2rem] bg-sun p-4 pt-9 shadow-[0_30px_50px_-24px_rgb(0_0_0/0.55)]">
            <Image src={profile.photo} alt="Maneesh Kumar" width={400} height={400} sizes="(min-width: 1024px) 352px, 288px" draggable={false} className="aspect-square w-full rounded-3xl object-cover" />
            <figcaption className="px-2 pt-4 pb-2">
              <span className="block text-3xl leading-none font-black tracking-tight uppercase">{profile.name}</span>
              <span className="mt-2 block font-semibold">3 years of professional experience</span>
              <span className="block font-semibold">{profile.location}</span>
            </figcaption>
          </figure>
        </Hang>
      </div>
      <div className="wrap mt-16">
        <h3 className="display text-[clamp(1.7rem,6.5vw,2.75rem)]">Where I work in a product</h3>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {about.layers.map((l, i) => (
            <div key={l.name} style={{ ...toneVars(i), "--lean": LEAN[i] } as CSSProperties} className="lean rounded-3xl bg-(--ink) p-6 text-white last:sm:max-xl:col-span-2 xl:min-h-52 xl:p-5">
              <dt className="text-2xl leading-none font-black tracking-tight uppercase xl:text-[1.35rem]">{l.name}</dt>
              <dd className="mt-3 text-lg leading-snug">{l.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
