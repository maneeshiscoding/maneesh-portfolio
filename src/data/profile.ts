/** Personal details, links and short copy. Change them here and every section follows. */
export const profile = {
  name: "Maneesh Kumar",
  title: "Software Engineer | Backend Development | FinTech",
  location: "Saharanpur, India",
  headline: "Software Engineer focused on Backend Development",
  subheadline: "Building reliable backend systems, APIs and FinTech products.",
  intro:
    "I'm Maneesh Kumar, a Software Engineer with 3 years of professional experience building backend systems and financial technology platforms. My work spans PHP, Laravel, CodeIgniter, PostgreSQL, REST APIs, financial data processing, portfolio analytics, payment integrations and automation.",
  availability: "Open to Software Engineer / SDE opportunities",
  email: "maneeshiscoding@gmail.com",
  phone: { label: "+91 73809 27206", href: "tel:+917380927206" },
  links: {
    linkedin: "https://linkedin.com/in/maneeshiscoding",
    github: "https://github.com/maneeshiscoding",
    leetcode: "https://leetcode.com/maneeshiscoding",
  },
  photo: "/images/maneesh-kumar.webp",
  /** Put the PDF in public/documents under this name. */
  resumeFile: "Maneesh-Kumar-Resume.pdf",
};

export const about = {
  paragraphs: [
    "I'm a Software Engineer with 3 years of professional experience developing backend systems and FinTech applications. At Value Research, I worked across investment research and advisory products, contributing to backend services, REST APIs, financial calculations, portfolio analytics, payment and subscription workflows, PDF automation and platform integrations.",
    "My core backend stack includes PHP, Laravel, CodeIgniter, PostgreSQL and Node.js, with experience in Go-based financial processing and tools such as Redis, Docker, Linux and AWS. Alongside backend development, I have also implemented frontend functionality using JavaScript and jQuery, including API-driven interfaces, interactive charts, dynamic HTML and cookie-based UI behaviour.",
    "I enjoy understanding how a product works end to end: from data models and APIs to user-facing workflows, performance, integrations and deployment environments. I'm currently continuing to strengthen my problem-solving skills through DSA practice and building my software engineering fundamentals.",
  ],
  /** What the work covered, from the data up to the screen. */
  layers: [
    { name: "Interfaces", detail: "JavaScript and jQuery screens, interactive charts" },
    { name: "APIs", detail: "REST APIs for investment research platforms" },
    { name: "Business logic", detail: "Financial calculations, portfolio analytics" },
    { name: "Integrations", detail: "Payments, subscriptions, automation" },
    { name: "Data", detail: "PostgreSQL, Redis, structured imports" },
  ],
};

export const learning = {
  text: "I'm actively practicing Data Structures and Algorithms to improve problem-solving, coding efficiency and interview readiness. I use LeetCode to work through problems and maintain my solutions and learning progress on GitHub. I'm also strengthening my understanding of software engineering fundamentals and system design.",
  profiles: [
    { id: "leetcode", name: "LeetCode", detail: "Where I work through problems", href: profile.links.leetcode },
    { id: "github", name: "GitHub", detail: "Solutions, learning progress and projects", href: profile.links.github },
    { id: "linkedin", name: "LinkedIn", detail: "Experience and professional updates", href: profile.links.linkedin },
  ] as const,
};

export const education = [
  {
    degree: "B.Tech, Computer Science",
    school: "Dr. K. N. Modi Institute of Engineering & Technology",
    place: "Modinagar, Ghaziabad",
    period: "August 2018 – June 2022",
    result: { label: "CGPA", value: "7.48" },
  },
  {
    degree: "Intermediate (PCM)",
    school: "Guru Nanak Inter College",
    place: "Saharanpur",
    period: "August 2017 – May 2018",
    result: { label: "Percentage", value: "75.4%" },
  },
];

export const contact = {
  heading: "Let's Build Something Meaningful",
  text: "I'm open to Software Engineer and SDE opportunities focused on backend development. If you're hiring, have an interesting engineering challenge, or would like to connect, feel free to reach out.",
};

/** The header menu. `id` is the section's id on the page. */
export const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "highlights", label: "Highlights" },
  { id: "learning", label: "Learning" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/** The words on the two moving tapes under the hero. */
export const tapes = {
  work: ["Backend development", "FinTech products", "REST APIs", "Portfolio analytics", "Payment integrations", "PDF automation"],
  stack: ["PHP", "Laravel", "CodeIgniter", "PostgreSQL", "Go", "Node.js", "Redis", "Docker", "Linux", "AWS"],
};
