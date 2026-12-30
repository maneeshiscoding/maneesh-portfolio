export const industrialProject = {
  name: "Value Research",
  subtitle: "FinTech & Investment Research Ecosystem",
  role: "Software Engineer, contributing across backend services and product-facing functionality",
  summary:
    "A connected suite of financial research, investment advisory and digital subscription products. The ecosystem includes Value Research Web, Fund Advisor, Stock Advisor, Advisor App, Value Research Shop and supporting tools.",
  technologies: ["PHP", "Laravel", "CodeIgniter", "PostgreSQL", "Go", "Node.js", "JavaScript", "jQuery", "Redis", "Highcharts", "Puppeteer", "FPDI", "mPDF", "TCPDF", "PDFTK", "JpGraph"],
};

export type Module = {
  id: string;
  name: string;
  summary: string;
  work: string[];
  /** What goes in, what happens to it, and what comes out. */
  flow: [string, string, string];
  technologies: string[];
};

/** The first one is the shared layer that the other five hang from. */
export const modules: Module[] = [
  {
    id: "shared",
    name: "Shared Platform Capabilities & Internal Tools",
    summary: "The common layer beneath the products, and the tools the team runs them with.",
    work: [
      "Cross-domain login and watchlists",
      "SIP/SWP management, portfolio planner and risk assessment tools",
      "Fund and stock cards, admin-panel workflows",
      "SEO metadata and sitemap automation",
      "Bulk email and SMS-related data synchronization, CLI automation",
    ],
    flow: ["Admin panels and CLI jobs", "Login, tools and data sync", "Every connected product"],
    technologies: ["PHP", "PostgreSQL", "Mautic", "ListMonk", "CLI automation"],
  },
  {
    id: "fund-advisor",
    name: "Fund Advisor & Advisor App",
    summary: "Mutual fund research and investor portfolio functionality, served through APIs and application workflows.",
    work: [
      "Fund details, NAV history, SIP returns, and discrete, rolling and trailing returns",
      "Fund holdings, asset allocation and portfolio-level insights",
      "Portfolio analysis: quality, valuation and liquidity scores, geographic and sector diversification, direct-stock exposure",
      "Transactions and tax reports",
      "Fund comparison, portfolio planning, risk assessment and SIP calculator",
    ],
    flow: ["Fund and transaction data", "Returns and portfolio analysis", "APIs for Fund Advisor and the app"],
    technologies: ["PHP", "Laravel", "CodeIgniter", "PostgreSQL", "REST APIs"],
  },
  {
    id: "stock-advisor",
    name: "Stock Advisor",
    summary: "Stock research modules, screeners and the interactive charts investors read them through.",
    work: [
      "Stock overview, key ratios, valuation, price charts and PE/PB charts",
      "Financial statements, shareholding patterns, peer comparisons and recommendations",
      "Screener APIs and filters: seasonal screens, investment ideas, Value Guru screens and momentum picks",
      "Interactive charting and API-driven frontend components",
    ],
    flow: ["Stock and financial data", "Screener and research APIs", "Interactive charts"],
    technologies: ["PHP", "PostgreSQL", "REST APIs", "JavaScript", "jQuery", "Highcharts"],
  },
  {
    id: "reports",
    name: "Stock Reports & Financial PDFs",
    summary: "Downloadable reports that bring a company's numbers and charts together in one document.",
    work: [
      "Reports combining financial statements, key ratios, valuation, price and PE/PB charts, and peer comparisons",
      "Node.js and Puppeteer-based flows alongside PHP PDF libraries",
      "Form-based templates: application data mapped into fields, charts generated and merged into the final PDF",
      "A more direct PHP-based PDF workflow that improved generation performance",
    ],
    flow: ["Statements, ratios and charts", "PDF templates and libraries", "Downloadable report"],
    technologies: ["PHP", "Node.js", "Puppeteer", "FPDI", "mPDF", "TCPDF", "PDFTK", "JpGraph"],
  },
  {
    id: "web-search",
    name: "Value Research Web & Search",
    summary: "The central Value Research platform and its search experience.",
    work: [
      "Search across stocks, mutual funds, NPS, stories, news and newsletters",
      "Watchlists and favourites",
      "Newsletter workflows",
      "Login, signup and cross-platform authentication",
    ],
    flow: ["Funds, stocks, NPS and stories", "Search across every type", "Value Research Web"],
    technologies: ["PHP", "Laravel", "CodeIgniter", "PostgreSQL"],
  },
  {
    id: "shop",
    name: "Value Research Shop & Digital Publications",
    summary: "The digital product and subscription side: advisory plans, investment guides and magazines such as Wealth Insight and Mutual Fund Insight.",
    work: [
      "Coupon and product access workflows",
      "Subscription management, payment integrations and renewals",
      "Administrative controls",
      "Automated generation of downloadable financial books and reports",
    ],
    flow: ["Plans, guides and magazines", "Coupons and payments", "Product access and renewals"],
    technologies: ["PHP", "PostgreSQL", "Razorpay", "PayU"],
  },
];

export type Project = {
  name: string;
  subtitle?: string;
  category: string;
  description: string;
  note?: string;
  technologies: string[];
  links: { label: string; href: string }[];
  upcoming?: boolean;
};

export const projects: Project[] = [
  {
    name: "FYNH",
    subtitle: "Find Your Next Home",
    category: "Academic / Personal Project",
    description:
      "A property-discovery concept that helps students and travellers find PGs and homestays by city, pricing and amenities. It includes user authentication, property listings, likes and dislikes, reviews and booking-related functionality, with Gmail and WhatsApp-based communication.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    links: [
      { label: "View demo", href: "https://maneeshiscoding.github.io/FYNH/" },
      { label: "View code", href: "https://github.com/maneeshiscoding/FYNH" },
    ],
  },
  {
    name: "Hotel The Grand",
    category: "Client Project",
    description: "A static website developed as a paid client project and delivered to Hotel The Grand.",
    note: "The client made changes after delivery, so their live site may differ from this demo.",
    technologies: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "View demo", href: "https://maneeshiscoding.github.io/hotal-the-grand-and-restaurant/" },
      { label: "View code", href: "https://github.com/maneeshiscoding/hotal-the-grand-and-restaurant" },
    ],
  },
  {
    name: "GNIC",
    subtitle: "Guru Nanak Inter College Website",
    category: "Personal Project",
    description:
      "A static informational website about the institution, its facilities and teachers, with contact options including Gmail and WhatsApp.",
    note: "Completed, and shown as a demo rather than the college's live website.",
    technologies: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "View demo", href: "https://maneeshiscoding.github.io/GNIC/" },
      { label: "View code", href: "https://github.com/maneeshiscoding/GNIC" },
    ],
  },
  {
    name: "Developer Portfolio",
    category: "Personal Developer Portfolio",
    description:
      "A portfolio with a terminal-inspired first visit: explore through an introductory command interface, then use the exit command to move to the standard site. It also shows an open-to-work status.",
    technologies: ["Next.js"],
    links: [
      { label: "View site", href: "https://maneesh-portfolio-mauve.vercel.app" },
      { label: "View code", href: "https://github.com/maneeshiscoding/maneesh-portfolio" },
    ],
  },
  {
    name: "Aura Ribbon",
    category: "Upcoming, planning stage",
    description:
      "A planned gift e-commerce and gift-delivery project. Its scope, features and technology have not been finalized, and development has not started.",
    technologies: [],
    links: [],
    upcoming: true,
  },
];
