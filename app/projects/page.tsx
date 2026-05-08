import type { Metadata } from "next";

import { ProjectsExplorer } from "@/components/project/ProjectsExplorer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectCategories, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore selected systems Ashish Sarmah has helped build across AI, SaaS, CRM, legal-tech, inventory, and university workflows.",
};

export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="eyebrow">PROJECTS.INDEX</span>
        <h1>Selected systems I&apos;ve helped build</h1>
        <p>
          Case studies across AI assessment products, legal-tech research
          workflows, service-business CRM, inventory systems, and student-facing
          institutional software.
        </p>
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="PROJECT.EXPLORER"
          title="Filter by domain, stack, or workflow"
          description="Each project page goes beyond a card summary and breaks down the role, architecture, integrations, and product value."
        />
        <ProjectsExplorer projects={projects} categories={projectCategories} />
      </section>
    </div>
  );
}
