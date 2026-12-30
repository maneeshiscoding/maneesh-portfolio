import { ArrowDown, Mail } from "lucide-react";
import { Button } from "@/components/Button";
import { Hang } from "@/components/Hang";
import { RequestPanel } from "@/components/RequestPanel";
import { ResumeButton } from "@/components/ResumeButton";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-heading" className="overflow-clip bg-emerald text-white">
      <div className="wrap grid gap-x-14 pb-16 lg:grid-cols-[11fr_9fr] lg:pb-24">
        <div className="pt-28 sm:pt-32 lg:pt-36">
          <p className="inline-flex -rotate-2 items-center gap-2.5 rounded-full bg-sun px-4 py-2 text-sm font-bold text-ink sm:text-base">
            <span className="size-2.5 shrink-0 rounded-full bg-emerald" aria-hidden="true" />
            {profile.availability}
          </p>
          <h1 id="home-heading" className="display mt-7 text-[clamp(2rem,10.4vw,4rem)] lg:text-[clamp(3rem,5.2vw,4.9rem)]">
            {profile.headline}
          </h1>
          <p className="mt-6 text-xl leading-snug font-bold text-balance sm:text-2xl">{profile.subheadline}</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-white/90">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-x-3 gap-y-4">
            <Button href="#projects" look="ink">
              Explore My Work <ArrowDown aria-hidden="true" />
            </Button>
            <ResumeButton />
            <Button href="#contact">
              <Mail aria-hidden="true" /> Contact Me
            </Button>
          </div>
        </div>
        <Hang rope={150} rest={1.2} limit={7} wide className="max-lg:mt-14 max-lg:border-t-4 max-lg:border-ink max-lg:[--rope-now:3.5rem]">
          <RequestPanel />
        </Hang>
      </div>
    </section>
  );
}
