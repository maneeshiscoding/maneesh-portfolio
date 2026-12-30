import { industrialProject, modules, projects } from "./projects";

/** The ones that drop into the box. */
export const coreSkills = ["PHP", "C++", "Laravel", "PostgreSQL", "REST APIs", "CodeIgniter", "Go", "Node.js", "Redis", "JavaScript", "Docker", "Linux", "AWS"];

export const skillGroups = [
  { name: "Programming languages", skills: ["PHP", "Go", "C++", "Python", "SQL", "JavaScript"] },
  { name: "Backend and frameworks", skills: ["Laravel", "CodeIgniter", "Node.js", "REST APIs", "MVC", "Object-oriented programming"] },
  { name: "Databases and caching", skills: ["PostgreSQL", "MySQL", "Redis"] },
  { name: "PDF and reporting", skills: ["FPDI", "mPDF", "TCPDF", "PDFTK", "JpGraph", "Puppeteer"] },
  { name: "Integrations and automation", skills: ["Razorpay", "PayU", "Mautic", "ListMonk", "XML processing", "CLI automation"] },
  { name: "Frontend", skills: ["JavaScript", "jQuery", "HTML", "CSS", "Bootstrap", "Highcharts"] },
  { name: "Tools and platforms", skills: ["Git", "Postman", "Linux", "Docker", "AWS", "Ghost Inspector", "Automation Anywhere"] },
];

/** Where each skill was used, taken from the experience and project details. */
export const skillFilters = [
  { id: "all", label: "All skills", skills: null },
  {
    id: "value-research",
    label: "Used at Value Research",
    skills: [...industrialProject.technologies, ...modules.flatMap((m) => m.technologies), "SQL", "MVC", "Object-oriented programming", "XML processing", "HTML"],
  },
  { id: "msl", label: "Used at MSL Tech", skills: ["Automation Anywhere"] },
  { id: "projects", label: "Used in personal and client projects", skills: projects.flatMap((p) => p.technologies) },
];
