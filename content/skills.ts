export const skillGroups = [
  {
    title: "Languages",
    description:
      "Practical languages used across product interfaces, APIs, automation, and backend services.",
    skills: ["Python", "HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    title: "Frontend Engineering",
    description:
      "Responsive, component-driven UI systems built with product polish and maintainability in mind.",
    skills: [
      "Next.js",
      "React.js",
      "Material UI",
      "Tailwind CSS",
      "Redux",
      "Responsive Design",
    ],
  },
  {
    title: "Backend & APIs",
    description:
      "Server-side services, API design, auth flows, and structured data movement across products.",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "GraphQL",
      "Microservices",
    ],
  },
  {
    title: "AI / LLM",
    description:
      "Workflow-oriented AI features focused on structured analysis, retrieval, and product utility.",
    skills: ["LangChain", "LangGraph", "Prompt Engineering", "LLM Workflows"],
  },
  {
    title: "Data & Search",
    description:
      "Application data, vector retrieval, search workflows, and persistence for operational systems.",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Pinecone",
      "ElasticSearch",
    ],
  },
  {
    title: "Cloud & Delivery",
    description:
      "Deployable systems built with cloud infrastructure, containers, and CI/CD practices.",
    skills: ["AWS EC2", "AWS S3", "Docker", "CI/CD", "GCP Cloud Run"],
  },
  {
    title: "Integrations",
    description:
      "Connecting real-world services into production workflows instead of stopping at a single app boundary.",
    skills: [
      "Firebase Authentication",
      "Stripe",
      "Twilio",
      "WhatsApp",
      "Google Maps",
    ],
  },
];

export const capabilityCards = [
  {
    title: "Frontend Engineering",
    copy:
      "I build responsive, component-based interfaces with Next.js, React, TypeScript, Material UI, Tailwind CSS, Redux, and modern UI patterns.",
  },
  {
    title: "Backend & APIs",
    copy:
      "I develop backend services, REST APIs, GraphQL APIs, authentication workflows, and server-side integrations using Node.js, Express.js, and FastAPI.",
  },
  {
    title: "AI / LLM Workflows",
    copy:
      "I work with LangChain, LangGraph, prompt engineering, and LLM-driven workflows to turn raw inputs into structured insights and product features.",
  },
  {
    title: "Data & Search",
    copy:
      "I work with PostgreSQL, MongoDB, MySQL, Pinecone, and ElasticSearch to support application data, search, retrieval, and scalable feature development.",
  },
  {
    title: "Integrations",
    copy:
      "I integrate services like Stripe, Firebase, Twilio, WhatsApp, and Google Maps into production workflows.",
  },
  {
    title: "Cloud & Delivery",
    copy:
      "I use AWS, GCP Cloud Run, Docker, and CI/CD practices to support deployable, production-oriented systems.",
  },
];

export const skillMatrixProjects = [
  {
    project: "Yareta",
    skills: [
      "Next.js",
      "TypeScript",
      "GraphQL",
      "LangChain",
      "LLM",
      "Material UI",
      "Tailwind CSS",
    ],
  },
  {
    project: "CompFox",
    skills: [
      "Next.js",
      "Redux",
      "REST APIs",
      "MongoDB",
      "Firebase",
      "Stripe",
      "Pinecone",
    ],
  },
  {
    project: "Send A Lead CRM",
    skills: [
      "Next.js",
      "Node.js",
      "Twilio",
      "WhatsApp",
      "Google Maps",
      "Reporting",
      "CRM Workflows",
    ],
  },
  {
    project: "Illuminated Integration",
    skills: [
      "Next.js",
      "GraphQL",
      "Redux",
      "PostgreSQL",
      "OTP Auth",
      "Access Control",
    ],
  },
  {
    project: "T&P Cell Website",
    skills: [
      "React.js",
      "Material UI",
      "FastAPI",
      "Login",
      "Registration",
      "Student Profiles",
    ],
  },
];

export const highlightedSkills = Array.from(
  new Set(skillMatrixProjects.flatMap((entry) => entry.skills)),
);
