import { profile } from "./profile";

/** The hero's request panel: Maneesh's profile, answered the way his APIs would. */
export type Json = string | number | boolean | Json[] | { [key: string]: Json };

export const endpoints: { path: string; label: string; response: Json }[] = [
  {
    path: "/profile",
    label: "Who I am",
    response: {
      name: profile.name,
      role: "Software Engineer",
      focus: "Backend development",
      domain: "FinTech",
      experience: "3 years",
      location: profile.location,
      open_to_work: true,
    },
  },
  {
    path: "/experience",
    label: "Where I worked",
    response: [
      { company: "Value Research", role: "Software Development Engineer", from: "2023-02", to: "2025-12" },
      { company: "MSL Tech", role: "RPA Developer Intern", from: "2022-11", to: "2023-01" },
    ],
  },
  {
    path: "/impact",
    label: "What changed",
    response: { rest_apis: "50+", pdf_generation: "~85% faster", api_response: "0.5–2 seconds", rpa_workflow: { before: "2–3 days", after: "~5–10 minutes" } },
  },
  {
    path: "/stack",
    label: "What I use",
    response: { languages: ["PHP", "Go", "SQL", "JavaScript"], frameworks: ["Laravel", "CodeIgniter", "Node.js"], data: ["PostgreSQL", "Redis"], payments: ["Razorpay", "PayU"] },
  },
];

