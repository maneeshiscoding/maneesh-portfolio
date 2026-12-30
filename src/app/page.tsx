import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Tapes } from "@/components/Tapes";
import { education, profile } from "@/data/profile";
import { site } from "@/data/site";
import { About } from "@/sections/About";
import { Contact } from "@/sections/Contact";
import { Education } from "@/sections/Education";
import { Experience } from "@/sections/Experience";
import { Hero } from "@/sections/Hero";
import { Highlights } from "@/sections/Highlights";
import { IndustrialProject } from "@/sections/IndustrialProject";
import { Learning } from "@/sections/Learning";
import { Projects } from "@/sections/Projects";
import { Skills } from "@/sections/Skills";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: "Software Engineer",
    description: site.description,
    url: site.url,
    image: `${site.url}${profile.photo}`,
    sameAs: Object.values(profile.links),
    alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
    knowsAbout: ["Backend development", "REST APIs", "FinTech", "PHP", "Laravel", "CodeIgniter", "PostgreSQL"],
  },
};

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-ink px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Tapes />
        <About />
        <Experience />
        <IndustrialProject />
        <Projects />
        <Skills />
        <Highlights />
        <Learning />
        <Education />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
