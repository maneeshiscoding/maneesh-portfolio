export const valueResearch = {
  role: "Software Development Engineer / Software Engineer",
  company: "Value Research India Pvt. Ltd.",
  place: "Noida, India",
  period: "February 2023 – December 2025",
  summary:
    "Worked on Value Research's FinTech and investment research ecosystem, contributing to backend development, financial APIs, portfolio workflows, payment systems, automation and product-facing functionality.",
  groups: [
    {
      title: "Backend and APIs",
      points: [
        "Developed and maintained 50+ REST APIs across investment platforms, covering mutual fund and stock data, NAV, returns, financial metrics, portfolio analytics, transactions and investment workflows.",
        "Built and enhanced backend functionality for Value Research Web, Fund Advisor, Stock Advisor, Advisor App and related digital products using PHP (Laravel and CodeIgniter), PostgreSQL and supporting technologies.",
        "Contributed to Ask Value Research AI-related development and platform enhancements.",
      ],
    },
    {
      title: "Financial and portfolio workflows",
      points: [
        "Implemented workflows involving SIP, SWP, mandates, investment transactions, portfolio performance, asset allocation, risk analysis and tax-related reporting.",
        "Worked with external investment data and transaction integrations, including NSDL, CAMS, KFintech and MFC, using structured data processing and XML-based imports.",
      ],
    },
    {
      title: "Performance and data",
      points: [
        "Optimized complex SQL queries and data retrieval for financial information and portfolio analysis, improving API response times to approximately 0.5–2 seconds in relevant workflows.",
        "Improved PDF and report generation using FPDI, TCPDF, mPDF, PDFTK and JpGraph, making selected workflows around 85% faster.",
        "Implemented Redis caching and modular code improvements, following MVC and object-oriented programming practices.",
      ],
    },
    {
      title: "Payments and access",
      points: [
        "Integrated subscription and payment workflows using Razorpay and PayU, including product access, coupon handling, renewals and related user journeys.",
        "Built cross-domain authentication and login workflows for a consistent experience across multiple Value Research platforms.",
      ],
    },
    {
      title: "Automation and internal tools",
      points: [
        "Built CLI jobs and automation workflows for data synchronization and communication operations using Mautic and ListMonk.",
        "Enhanced admin panels with coupon generation, product and user assignment, subscription controls, banner management and dynamic SEO fields, and contributed to sitemap automation.",
      ],
    },
    {
      title: "Product interfaces",
      points: [
        "Developed frontend functionality using JavaScript, jQuery and dynamic HTML, including API-driven UI updates, interactive charts, and cookie-based display controls for modals, banners and notifications.",
      ],
    },
  ],
};

export const internship = {
  role: "RPA Developer Intern",
  company: "MSL Tech",
  place: "Delhi, India",
  period: "November 2022 – January 2023",
  points: [
    "Built an Automation Anywhere bot to automate a weekly forecasting workflow for a China-focused automotive business process.",
    "Automated portal login, report and Excel download, data processing, revenue calculations and report upload.",
  ],
  before: { label: "By hand", value: "2–3 days" },
  after: { label: "With the bot", value: "Approximately 5–10 minutes" },
};

export const highlights = [
  { value: "50+", label: "REST APIs", detail: "Developed and maintained across financial and investment platforms." },
  { value: "~85%", label: "faster PDF generation", detail: "In selected report workflows." },
  { value: "0.5–2 seconds", label: "API response times", detail: "Approximate, in relevant financial workflows." },
  { value: "2–3 days to 5–10 minutes", label: "through RPA automation", detail: "Approximate time for a weekly forecasting process." },
  { value: "Cross-platform", label: "authentication", detail: "One consistent login across connected Value Research products." },
];
