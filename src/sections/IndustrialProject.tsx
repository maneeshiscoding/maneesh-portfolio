import { PlatformMap } from "@/components/PlatformMap";
import { SectionHeading } from "@/components/SectionHeading";
import { industrialProject } from "@/data/projects";

export function IndustrialProject() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="overflow-clip bg-[#e0edff] py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading id="projects" intro={industrialProject.summary}>
          {industrialProject.name}
          <span className="mt-3 block text-[0.52em] leading-[1.02] text-[#1d4ed8]">{industrialProject.subtitle}</span>
        </SectionHeading>
        <div className="mt-8 grid gap-6 lg:grid-cols-[19rem_1fr] lg:gap-12">
          <p>
            <span className="block font-bold">My role</span>
            {industrialProject.role}
          </p>
          <div>
            <h3 className="font-bold">Technologies across the platform</h3>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {industrialProject.technologies.map((t) => (
                <li key={t} className="rounded-lg bg-white px-2.5 py-1 text-sm font-bold">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <PlatformMap />
      </div>
    </section>
  );
}
