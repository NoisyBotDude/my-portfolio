export type ProjectFeature = {
  title: string;
  description: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string[];
  role: string;
  liveUrl?: string;
  techStack: string[];
  summary: string;
  problem: string;
  solution: string;
  contributions: string[];
  features: ProjectFeature[];
  architecture: string[];
  integrations: string[];
  highlights: string[];
  challenges: string[];
  outcomes: string[];
  proof: string;
  accent: {
    primary: string;
    secondary: string;
    tertiary: string;
    surface: string;
  };
};

export const projects: Project[] = [
  {
    slug: "yareta",
    title: "Yareta",
    subtitle: "AI-powered entrepreneurial potential assessment platform.",
    category: ["AI / LLM", "SaaS", "Full Stack"],
    role: "Full Stack Developer",
    liveUrl: "https://www.yareta.ai/",
    techStack: [
      "Next.js",
      "TypeScript",
      "GraphQL",
      "Material UI",
      "Tailwind CSS",
      "LangChain",
      "LLM",
    ],
    summary:
      "A full-stack AI platform combining assessment workflows, user response handling, GraphQL APIs, and LLM-driven analysis to support structured insights around entrepreneurial potential.",
    problem:
      "Founder and entrepreneurial potential assessment involves more than collecting form responses. The product needed to capture structured inputs, process them through backend services, and surface AI-assisted insights in a clear product experience.",
    solution:
      "I contributed to a responsive assessment platform with GraphQL-backed data flows and LangChain-powered LLM analysis, connecting user responses, backend services, and structured recommendations into one system.",
    contributions: [
      "Worked on full-stack development for the AI-driven platform.",
      "Built responsive frontend modules using Next.js, TypeScript, Material UI, and Tailwind CSS.",
      "Connected assessment flows with GraphQL APIs.",
      "Managed assessment data, user responses, and AI-generated outputs.",
      "Integrated LLM workflows using LangChain for structured insights and recommendation logic.",
    ],
    features: [
      {
        title: "Assessment Engine UI",
        description:
          "Built responsive interface modules for structured assessment flows, helping users move through complex inputs smoothly.",
      },
      {
        title: "GraphQL Data Flow",
        description:
          "Connected frontend modules with GraphQL APIs to manage assessment data, user responses, and AI-generated outputs.",
      },
      {
        title: "LangChain Workflows",
        description:
          "Integrated LLM workflows with LangChain to support intelligent analysis, structured insights, and recommendation logic.",
      },
      {
        title: "Responsive Product Experience",
        description:
          "Delivered a modern user experience with Next.js, TypeScript, Material UI, and Tailwind CSS.",
      },
    ],
    architecture: [
      "User Assessment UI",
      "Next.js + TypeScript Frontend",
      "GraphQL API Layer",
      "Assessment / User Response Data",
      "LangChain LLM Workflow",
      "Structured Insights + Recommendations",
      "Dashboard / Results UI",
    ],
    integrations: ["GraphQL", "LangChain", "LLM Services"],
    highlights: [
      "AI-driven assessment experience",
      "User response capture",
      "Structured analysis and recommendations",
      "Responsive UI for complex workflows",
    ],
    challenges: [
      "Balancing structured assessment flows with a UX that still feels lightweight.",
      "Keeping AI-generated outputs grounded in predictable data and product states.",
      "Connecting frontend steps, API contracts, and analysis workflows without breaking continuity.",
    ],
    outcomes: [
      "Created a cleaner bridge between assessment interfaces and AI-backed insight generation.",
      "Strengthened the product’s full-stack architecture across UI, data flows, and intelligent workflows.",
    ],
    proof:
      "This project shows Ashish's ability to work on AI-enabled full-stack products where frontend UX, API contracts, user data, and LLM workflows need to work together as one experience.",
    accent: {
      primary: "#8B5CF6",
      secondary: "#06B6D4",
      tertiary: "#FACC15",
      surface: "rgba(139, 92, 246, 0.12)",
    },
  },
  {
    slug: "compfox",
    title: "CompFox",
    subtitle:
      "AI legal research and analytics platform for workers' compensation workflows.",
    category: ["Legal Tech", "AI / LLM", "SaaS", "Full Stack"],
    role: "Full Stack Developer",
    liveUrl: "https://www.compfox.io/",
    techStack: [
      "Next.js",
      "TypeScript",
      "Redux",
      "Material UI",
      "MongoDB",
      "Firebase",
      "Stripe",
      "Pinecone",
    ],
    summary:
      "A legal-tech platform combining search, data retrieval, authentication, payments, vector search, and responsive product UI to support AI-powered legal analytics.",
    problem:
      "Workers' compensation legal workflows require fast access to relevant case information, secure account access, payment flows, search, retrieval, and a UI that can handle dense legal data without becoming overwhelming.",
    solution:
      "I helped build the platform across the stack with REST APIs, MongoDB data handling, Firebase authentication, Stripe billing, Pinecone-powered retrieval, Redux state management, and responsive Next.js interfaces.",
    contributions: [
      "Developed full-stack features for an AI-powered legal analytics platform.",
      "Designed and implemented REST APIs for real-time data processing, retrieval, and frontend integration.",
      "Integrated MongoDB for application data handling.",
      "Integrated Firebase authentication and Stripe payment workflows.",
      "Connected Pinecone-based search functionality.",
      "Used Redux for scalable state management and built responsive frontend components using Next.js and Material UI.",
    ],
    features: [
      {
        title: "Real-Time API Workflows",
        description:
          "Designed REST API flows for processing, retrieval, and frontend integration across legal analytics features.",
      },
      {
        title: "Auth + Payments",
        description:
          "Integrated Firebase authentication and Stripe billing workflows to support secure SaaS access.",
      },
      {
        title: "Search Layer",
        description:
          "Connected Pinecone-based search functionality to support intelligent retrieval inside the platform.",
      },
      {
        title: "Scalable Frontend State",
        description:
          "Used Redux to manage product state predictably across complex dashboard and data-heavy workflows.",
      },
    ],
    architecture: [
      "Legal Research UI / Dashboard",
      "Next.js + Material UI Frontend",
      "Redux State Layer",
      "REST API Layer",
      "MongoDB Application Data",
      "Firebase Auth + Stripe Payments",
      "Pinecone Search / Retrieval Layer",
      "AI-powered Legal Insights",
    ],
    integrations: ["Firebase Authentication", "Stripe", "Pinecone", "REST APIs"],
    highlights: [
      "Workers' compensation research context",
      "Secure authentication and subscription flows",
      "Vector search and retrieval",
      "Responsive legal-tech dashboards",
    ],
    challenges: [
      "Keeping complex legal data approachable through clear interaction patterns.",
      "Supporting multiple SaaS concerns at once: auth, billing, retrieval, and application state.",
      "Making search and research workflows feel immediate across a data-rich interface.",
    ],
    outcomes: [
      "Strengthened the platform’s SaaS foundations across security, billing, search, and frontend workflows.",
      "Improved the reliability of data retrieval and state handling for a serious legal-tech product.",
    ],
    proof:
      "This project shows Ashish's ability to work on serious SaaS products with authentication, payments, search, APIs, data retrieval, and responsive frontend architecture.",
    accent: {
      primary: "#60A5FA",
      secondary: "#8B5CF6",
      tertiary: "#CBD5E1",
      surface: "rgba(96, 165, 250, 0.12)",
    },
  },
  {
    slug: "send-a-lead-crm",
    title: "Send A Lead CRM",
    subtitle:
      "Service-business CRM for job management, client workflows, messaging, maps, geofencing, and reporting.",
    category: ["CRM", "Operations", "Integrations", "Full Stack"],
    role: "Full Stack Developer",
    liveUrl: "https://webuilducrm.store/",
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "APIs",
      "Twilio",
      "WhatsApp",
      "Google Maps",
    ],
    summary:
      "A service-business operations platform supporting house cleaning and other service-based businesses across the USA, built around jobs, clients, communication, mapping, and reporting.",
    problem:
      "Service businesses need a central system to manage clients, jobs, service activity, communication history, location-based operations, and reporting without losing operational visibility.",
    solution:
      "I helped build the CRM's core job and client workflows, Twilio and WhatsApp communication integrations, Google Maps and geofencing features, and reporting modules for operational oversight.",
    contributions: [
      "Built job creation workflows and client management modules.",
      "Developed service tracking and operational workflow features.",
      "Implemented Twilio and WhatsApp integrations for customer communication and automated messaging.",
      "Integrated Google Maps features for location handling and geofencing.",
      "Developed reporting features to track jobs, clients, service activity, and business performance.",
    ],
    features: [
      {
        title: "Job Operations",
        description:
          "Built job creation, service tracking, and operational workflow modules for service-based businesses.",
      },
      {
        title: "Customer Communication",
        description:
          "Implemented Twilio and WhatsApp integrations for customer communication, job updates, and automated messaging flows.",
      },
      {
        title: "Location Intelligence",
        description:
          "Integrated Google Maps features for location handling and geofencing to support service-area-based job management.",
      },
      {
        title: "Reporting",
        description:
          "Developed reporting features to help teams track jobs, clients, service activity, and overall business performance.",
      },
    ],
    architecture: [
      "Admin / Franchisee CRM Dashboard",
      "Next.js + TypeScript Frontend",
      "Node.js API Layer",
      "CRM Data Modules",
      "Jobs / Clients / Services / Reports",
      "Twilio + WhatsApp + Google Maps / Geofencing",
      "Operational Insights Dashboard",
    ],
    integrations: ["Twilio", "WhatsApp", "Google Maps", "Geofencing"],
    highlights: [
      "Job creation and service tracking",
      "Messaging and notification workflows",
      "Map-aware CRM behavior",
      "Operational reporting",
    ],
    challenges: [
      "Coordinating operational workflows with external communication systems.",
      "Translating map and geofence logic into product features teams can act on quickly.",
      "Keeping CRM data visible across jobs, clients, services, and reports.",
    ],
    outcomes: [
      "Improved operational control by connecting communication, mapping, and reporting in one workflow.",
      "Built business-critical CRM functionality grounded in real service operations.",
    ],
    proof:
      "This project shows Ashish's ability to build business-critical CRM workflows with real-world integrations, operational logic, maps, messaging, and reporting.",
    accent: {
      primary: "#22C55E",
      secondary: "#06B6D4",
      tertiary: "#A7F3D0",
      surface: "rgba(34, 197, 94, 0.12)",
    },
  },
  {
    slug: "illuminated-integration-inventory-management",
    title: "Illuminated Integration",
    subtitle:
      "Inventory and CRM system for resource tracking and operational workflows.",
    category: ["Inventory", "CRM", "Operations", "Full Stack"],
    role: "Full Stack Developer",
    techStack: [
      "Next.js",
      "TypeScript",
      "GraphQL",
      "Redux",
      "PostgreSQL",
      "OTP Authentication",
    ],
    summary:
      "A CRM and inventory management system focused on resource tracking and operational workflows, built around GraphQL, PostgreSQL, predictable state, and secure access.",
    problem:
      "Inventory and resource operations require accurate data, clear workflows, secure access, and reliable backend APIs so teams can manage resources without losing visibility or control.",
    solution:
      "I contributed to a full-stack architecture with a Next.js frontend, Redux state management, GraphQL APIs, PostgreSQL persistence, OTP authentication, and access-control flows for protected operational data.",
    contributions: [
      "Developed CRM and inventory management features.",
      "Built and integrated GraphQL APIs.",
      "Used PostgreSQL to manage inventory, user data, and system operations.",
      "Implemented OTP-based authentication and secure access control mechanisms.",
      "Contributed to full-stack feature development using Next.js, TypeScript, and Redux.",
    ],
    features: [
      {
        title: "Inventory Workflows",
        description:
          "Built inventory and resource tracking workflows to manage operational data in one system.",
      },
      {
        title: "GraphQL + PostgreSQL",
        description:
          "Integrated GraphQL APIs with PostgreSQL to manage inventory, user data, and system operations.",
      },
      {
        title: "Secure Access",
        description:
          "Implemented OTP-based authentication and access-control mechanisms for protected workflows.",
      },
      {
        title: "Predictable State",
        description:
          "Used Redux with Next.js and TypeScript to keep frontend state stable across system interactions.",
      },
    ],
    architecture: [
      "Inventory / CRM Dashboard",
      "Next.js + TypeScript Frontend",
      "Redux State Management",
      "GraphQL API Layer",
      "PostgreSQL Database",
      "Inventory / User / Operations Data",
      "OTP Authentication + Access Control",
    ],
    integrations: ["GraphQL", "PostgreSQL", "OTP Authentication"],
    highlights: [
      "Inventory tracking and resource management",
      "Secure access control",
      "GraphQL-backed operational data",
      "Predictable frontend state",
    ],
    challenges: [
      "Maintaining strong data visibility across inventory, user, and system workflows.",
      "Designing secure access patterns without slowing down operational usage.",
      "Keeping GraphQL and Redux state aligned for high-signal product behavior.",
    ],
    outcomes: [
      "Delivered a more secure and operationally reliable internal business system.",
      "Reinforced product architecture where data modeling, auth, and workflows all mattered together.",
    ],
    proof:
      "This project shows Ashish's ability to build internal business systems where data modeling, APIs, authentication, security, and operational workflows all matter.",
    accent: {
      primary: "#F59E0B",
      secondary: "#60A5FA",
      tertiary: "#FDE68A",
      surface: "rgba(245, 158, 11, 0.12)",
    },
  },
  {
    slug: "training-and-placement-cell",
    title: "T&P Cell Website",
    subtitle:
      "Placement-cell web platform for students and institutional workflows.",
    category: ["University", "Student Portal", "Full Stack"],
    role: "Full Stack Developer / Contributor",
    liveUrl: "https://t-and-p-tezu.onrender.com/",
    techStack: [
      "ReactJS",
      "Material UI",
      "FastAPI",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    summary:
      "A university-facing web platform for the Training and Placement Cell at Tezpur University, including login, registration, student profile flows, and other core modules.",
    problem:
      "Training and placement workflows require student-facing forms, authentication, profile data, and institution-specific information to be accessible through one centralized website.",
    solution:
      "I helped build the student-facing and backend foundations of the platform with React, Material UI, and FastAPI, covering login, registration, student profile functionality, and supporting modules.",
    contributions: [
      "Helped build the Training and Placement Cell website for Tezpur University.",
      "Built login functionality.",
      "Built registration functionality.",
      "Built student profile features.",
      "Contributed to other core website features using ReactJS, Material UI, and FastAPI.",
    ],
    features: [
      {
        title: "Login + Registration",
        description:
          "Built entry-point workflows for students to access and join the platform.",
      },
      {
        title: "Student Profiles",
        description:
          "Implemented student profile features to support institution-facing workflows and information management.",
      },
      {
        title: "Frontend Foundations",
        description:
          "Used ReactJS and Material UI to deliver a clean, accessible frontend for the placement-cell product.",
      },
      {
        title: "FastAPI Backend",
        description:
          "Contributed to backend development with FastAPI to support core application flows.",
      },
    ],
    architecture: [
      "Student / Admin UI",
      "ReactJS + Material UI Frontend",
      "FastAPI Backend",
      "Authentication + Student Profile Data",
      "Training & Placement Cell Workflows",
    ],
    integrations: ["FastAPI", "Authentication Flows", "Student Profile Management"],
    highlights: [
      "Login and registration workflows",
      "Student profile management",
      "Institutional use case",
      "Frontend + backend collaboration",
    ],
    challenges: [
      "Balancing institutional clarity with a still-modern user experience.",
      "Building practical student workflows that worked for real operational usage.",
      "Supporting both frontend and backend responsibilities on a live university platform.",
    ],
    outcomes: [
      "Contributed to a usable, centralized web platform for placement-cell workflows.",
      "Strengthened experience building practical full-stack products for real organizations.",
    ],
    proof:
      "This project shows Ashish's ability to build practical web applications with frontend and backend components for real institutional use cases.",
    accent: {
      primary: "#2563EB",
      secondary: "#93C5FD",
      tertiary: "#E0F2FE",
      surface: "rgba(37, 99, 235, 0.12)",
    },
  },
];

export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.flatMap((project) => project.category))),
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
