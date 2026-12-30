import { SectionHeading } from "@/components/SectionHeading";
import { SkillExplorer } from "@/components/SkillExplorer";
import { SkillPit } from "@/components/SkillPit";
import { coreSkills } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="bg-[#ece7ff] py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading id="skills" intro="The core stack is in the box: pick one up and throw it. The full list is below, and you can filter it by where I used each skill.">
          Technical Skills
        </SectionHeading>
        <SkillPit skills={coreSkills} />
        <SkillExplorer />
      </div>
    </section>
  );
}
