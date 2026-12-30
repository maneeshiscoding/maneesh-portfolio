# Maneesh Kumar: Developer Portfolio

A single-page portfolio for Maneesh Kumar, Software Engineer focused on backend development and FinTech. The design follows the BraveSyntax visual identity (emerald, mint, black ink, heavy Geist headings, coloured paper, tags on ropes) with its own layout and interactions.

## What is on the page

Home, About, Professional Experience, Featured Industrial Project (Value Research), Personal and Client Projects, Technical Skills, Engineering Highlights, DSA and Continuous Learning, Education, Contact.

These parts are interactive:

- **Request panel** in the hero: pick a request and read Maneesh's profile as a JSON response. It shows data from this project and calls no server.
- **Platform map** in the featured project: five products hanging from the layer they share, each with its details.
- **Skill box**: the core skills drop in as balls and can be thrown around.
- **Skill filter**: shows which skills were used where.

The menu, the hero panel, the photo and the highlight tags swing while scrolling and can be pushed. All of this stops for visitors who prefer reduced motion.

## Technologies

Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide icons, Geist font. No database, no API keys, no animation library.

## Install and run

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

Checks: `npm run lint` and `npm run typecheck`.

## Folders

```
public/
  documents/     resume PDF goes here
  icons/         site icon
  images/        photo
src/
  app/           page, metadata, share image, sitemap, robots
  components/    buttons, header, footer and the interactive parts
  sections/      one file for each section of the page
  data/          all the text and links
  styles/        colours, type and base styles
```

## Add or replace the resume

1. Save the PDF as `public/documents/Maneesh-Kumar-Resume.pdf`.
2. Build again (on Vercel, commit the file and it rebuilds).

The buttons say "Request Resume" and open an email until that file exists. After that they say "Download Resume" and download it. To use another file name, change `resumeFile` in `src/data/profile.ts`.

## Update the content

| To change | Edit |
|---|---|
| Name, email, phone, links, About text, learning, education, contact, menu | `src/data/profile.ts` |
| Jobs and highlight numbers | `src/data/experience.ts` |
| Value Research modules and other projects | `src/data/projects.ts` |
| Skill groups and the filter | `src/data/skills.ts` |
| Hero request panel | `src/data/api-demo.ts` |
| Page title and search description | `src/data/site.ts` |
| Photo | Replace `public/images/maneesh-kumar.webp` (square) |
| Words on the moving tapes | `tapes` in `src/data/profile.ts` |
| Colours | `src/components/tones.ts` and the `@theme` block in `src/styles/globals.css` |

To add a project, copy an entry in the `projects` list. Leave `links` empty when there is no public link, and set `upcoming: true` for something not built yet. The grid is laid out for five projects: adjust `SPAN`, `TONE` and `LEAN` in `src/sections/Projects.tsx` when the number changes.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New > Project** and import the repository. The defaults are right for Next.js.
3. Press **Deploy**.
4. With a custom domain, add `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) under **Settings > Environment Variables**, then redeploy. It sets the address used by search engines and the share image.

## Before publishing

Maneesh should confirm: the email and phone may be public, the numbers in Engineering Highlights, the technologies listed for GNIC and Hotel The Grand, and that the linked GitHub repositories are fine to share.
