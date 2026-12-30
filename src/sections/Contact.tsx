import { Mail, Phone } from "lucide-react";
import { Hang } from "@/components/Hang";
import { BrandIcon } from "@/components/BrandIcon";
import { Button } from "@/components/Button";
import { ResumeButton } from "@/components/ResumeButton";
import { SectionHeading } from "@/components/SectionHeading";
import { contact, profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="overflow-clip bg-emerald pb-20 text-white sm:pb-28">
      <div className="wrap grid lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="pt-20 sm:pt-28">
        <SectionHeading id="contact" intro={contact.text}>
          {contact.heading}
        </SectionHeading>
        <div className="mt-10 grid gap-3">
          <a href={`mailto:${profile.email}`} className="w-fit text-[clamp(1.1rem,5.4vw,2.75rem)] font-extrabold tracking-tight underline decoration-leaf decoration-4 underline-offset-8 hover:decoration-sun">
            {profile.email}
          </a>
          <a href={profile.phone.href} className="mt-3 w-fit text-[clamp(1.1rem,5.4vw,2rem)] font-bold hover:underline hover:underline-offset-8">
            {profile.phone.label}
          </a>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-3 gap-y-4">
          <Button href={`mailto:${profile.email}`} look="sun">
            <Mail aria-hidden="true" /> Email Me
          </Button>
          <Button href={profile.phone.href}>
            <Phone aria-hidden="true" /> Call Me
          </Button>
          <Button href={profile.links.linkedin}>
            <BrandIcon name="linkedin" /> LinkedIn
          </Button>
          <Button href={profile.links.github}>
            <BrandIcon name="github" /> GitHub
          </Button>
          <Button href={profile.links.leetcode}>
            <BrandIcon name="leetcode" /> LeetCode
          </Button>
          <ResumeButton />
        </div>
        </div>
        <Hang rope={130} rest={-3} className="hidden w-72 lg:block xl:w-80">
          <a href={`mailto:${profile.email}`} draggable={false} className="grid aspect-square place-items-center rounded-[18%] bg-sun text-ink shadow-[0_30px_50px_-20px_rgb(0_0_0/0.6)]">
            <Mail className="size-[52%]" strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only">Email {profile.name}</span>
          </a>
        </Hang>
      </div>
    </section>
  );
}
