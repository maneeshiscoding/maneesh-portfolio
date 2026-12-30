import { profile } from "./profile";

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  /** Set NEXT_PUBLIC_SITE_URL to the final domain. Vercel's own address is used until then. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/$/, ""),
  title: `${profile.name} | Software Engineer, Backend Development and FinTech`,
  description: "Software Engineer with 3 years of experience building backend systems, REST APIs and FinTech products with PHP, Laravel, CodeIgniter and PostgreSQL.",
};
