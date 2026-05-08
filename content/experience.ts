export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  companyContext: string;
  stack: string[];
  bullets: string[];
  accent: {
    primary: string;
    secondary: string;
  };
};

export const experiences: Experience[] = [
  {
    company: "BuildWithStack",
    role: "Full Stack Developer",
    period: "Sept. 2025 - Present",
    location: "Remote",
    summary:
      "Working across client and internal projects, contributing to frontend, backend, APIs, databases, and production-ready features.",
    companyContext:
      "Build With Stack helps businesses automate smarter, integrate systems, and scale faster using custom dashboards, SaaS tools, and workflow automation.",
    stack: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "APIs",
      "Databases",
      "Automation",
    ],
    bullets: [
      "Build and maintain responsive web applications across client and internal projects.",
      "Develop backend APIs and connect them with frontend workflows.",
      "Integrate databases and services to support product features end to end.",
      "Collaborate with project teams to debug issues and ship production-ready features.",
    ],
    accent: {
      primary: "#8B5CF6",
      secondary: "#06B6D4",
    },
  },
  {
    company: "DaaS (Developers as a Service)",
    role: "Full Stack Developer",
    period: "Nov. 2022 - September 2025",
    location: "Atlanta, GA, USA (Remote)",
    summary:
      "Designed and developed full-stack features for CRM and business platforms across frontend, backend, API, authentication, and database layers.",
    companyContext:
      "DaaS provides on-demand senior engineering services for agencies and non-technical founders, including web apps, AI, integrations, CRM, automation, and dedicated teams.",
    stack: [
      "Next.js",
      "React.js",
      "Node.js",
      "FastAPI",
      "MongoDB",
      "PostgreSQL",
      "REST",
      "GraphQL",
      "Material UI",
      "Bootstrap",
    ],
    bullets: [
      "Designed and developed full-stack features for CRM and business platforms.",
      "Built responsive interfaces using React.js, Next.js, Material UI, and Bootstrap.",
      "Developed and integrated REST and GraphQL APIs.",
      "Implemented authentication, user management, and role-based access workflows.",
      "Worked with MongoDB and PostgreSQL for scalable feature development.",
      "Collaborated with engineers and clients to debug and deliver production-ready solutions.",
    ],
    accent: {
      primary: "#60A5FA",
      secondary: "#8B5CF6",
    },
  },
];
