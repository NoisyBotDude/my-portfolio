import type { Metadata } from "next";

import { Reveal } from "@/components/effects/Reveal";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional timeline for Ashish Sarmah across BuildWithStack, DaaS, and the production systems built in those environments.",
};

export default function ExperiencePage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="eyebrow">EXPERIENCE.TIMELINE</span>
        <h1>Remote full-stack product engineering with real delivery pressure.</h1>
        <p>
          My experience has been shaped by shipping features across client and
          internal systems where frontend polish, backend reliability,
          integrations, and business workflows all needed to work together.
        </p>
      </section>

      <section className="page-section">
        <ExperienceTimeline items={experiences} />
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="SYSTEMS.BUILT"
          title="Products that grew out of that experience"
          description="The roles above translated directly into hands-on work across SaaS, legal-tech, CRM, inventory, and institutional systems."
        />
        <div className="feature-grid">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 90}>
              <GlassCard glow={index % 2 === 1}>
                <span className="eyebrow">{project.role}</span>
                <h3>{project.title}</h3>
                <p className="project-rich-text">{project.summary}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
