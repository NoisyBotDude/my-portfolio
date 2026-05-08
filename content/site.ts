export const siteConfig = {
  name: "Ashish Sarmah",
  title: "Ashish Sarmah | Full-Stack Developer",
  description:
    "Full-stack developer building AI-powered SaaS platforms, CRM systems, APIs, dashboards, and production-ready web applications.",
  email: "ashishsarmah11@gmail.com",
  phone: "+91 6001087322",
  phoneHref: "tel:+916001087322",
  linkedin: "https://www.linkedin.com/in/ashishsarmah",
  github: "https://github.com/NoisyBotDude",
  location: "Tezpur, Assam, India",
  resumePdfUrl: null as string | null,
};

export const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/resume", label: "Resume" },
  { href: "/lab", label: "Lab" },
];

export const socialLinks = [
  { href: siteConfig.linkedin, label: "LinkedIn" },
  { href: siteConfig.github, label: "GitHub" },
  { href: `mailto:${siteConfig.email}`, label: "Email" },
];

export const heroMetrics = [
  "2+ Years Remote Product Engineering",
  "5 Featured Production Systems",
  "Full-Stack + AI / LLM Workflows",
  "Next.js / Node.js / FastAPI / GraphQL",
];

export const aboutPreview =
  "I'm Ashish Sarmah, a full-stack developer from Assam, India, with a B.Tech in Electronics and Communication Engineering from Tezpur University. I work across frontend, backend, APIs, databases, AI workflows, and integrations to build practical production systems for real businesses.";

export const engineeringPrinciples = [
  {
    title: "Build complete systems",
    description:
      "I like working across product layers so the interface, API, data model, and integrations land as one cohesive experience.",
  },
  {
    title: "Keep workflows usable",
    description:
      "Business software should feel clear even when the logic underneath is operationally complex.",
  },
  {
    title: "Make APIs dependable",
    description:
      "Clean contracts, predictable data handling, authentication, and observability make products easier to ship and maintain.",
  },
  {
    title: "Use AI with purpose",
    description:
      "LLM workflows should produce structured, useful outcomes instead of feeling like an isolated demo feature.",
  },
  {
    title: "Ship production-ready features",
    description:
      "Implementation quality includes debugging, edge cases, teamwork, and getting the last 20% across the line.",
  },
];

export const education = [
  {
    school: "Tezpur University",
    degree: "B.Tech in Electronics and Communication Engineering",
    period: "Dec. 2020 - June 2024",
    detail: "CGPA: 7.86",
    location: "Tezpur, Assam, India",
  },
  {
    school: "B. Borooah College",
    degree: "Higher Secondary Education",
    period: "Aug. 2018 - Mar. 2020",
    detail: "Score: 81%",
    location: "Guwahati, Assam, India",
  },
  {
    school: "Ramswaroop Agarwala M.E School",
    degree: "HSLC",
    period: "Jan. 2006 - Feb. 2018",
    detail: "Score: 92%",
    location: "Udalguri, Assam, India",
  },
];

export const responsibility = {
  organization: "IEEE Tezpur University Student Branch",
  role: "Executive Member",
  period: "2022 - 2023",
  location: "Tezpur University, Tezpur, India",
  bullets: [
    "Served as an Executive Member.",
    "Updated and managed the IEEE student branch website.",
    "Improved web development skills through website maintenance and updates.",
  ],
};
