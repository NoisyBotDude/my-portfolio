import type { Metadata } from "next";

import { SkillMatrix } from "@/components/skills/SkillMatrix";
import { SkillsConstellation } from "@/components/skills/SkillsConstellation";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  capabilityCards,
  highlightedSkills,
  skillMatrixProjects,
  skillGroups,
} from "@/content/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "A project-linked skill map for Ashish Sarmah across frontend, backend, AI, integrations, and cloud delivery.",
};

export default function SkillsPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="eyebrow">SKILL.MATRIX</span>
        <h1>Capabilities connected to real project work</h1>
        <p>
          This stack is strongest when it&apos;s tied to the products it powered:
          AI workflows, SaaS operations, CRM logic, search, payments, auth, and
          delivery across frontend and backend.
        </p>
      </section>

      <section className="page-section">
        <SkillsConstellation />
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="CAPABILITY.CARDS"
          title="How the stack shows up in practice"
          description="Short descriptions of the main capability areas I work across most often."
        />
        <div className="feature-grid">
          {capabilityCards.map((card, index) => (
            <GlassCard key={card.title} glow={index % 2 === 0}>
              <span className="eyebrow">{card.title.toUpperCase()}</span>
              <h3>{card.title}</h3>
              <p className="project-rich-text">{card.copy}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="PROJECT.SKILL.MAP"
          title="Hover a capability to highlight where it was used"
          description="A quick way to see how specific tools and workflows connect across the project portfolio."
        />
        <SkillMatrix rows={skillMatrixProjects} skills={highlightedSkills} />
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="CATEGORY.BREAKDOWN"
          title="Category-by-category view"
          description="The same work from another angle: grouped by discipline instead of project."
        />
        <div className="detail-grid">
          {skillGroups.map((group) => (
            <GlassCard key={group.title}>
              <span className="eyebrow">{group.title.toUpperCase()}</span>
              <h3>{group.title}</h3>
              <p className="project-rich-text">{group.description}</p>
              <div className="tech-pill-list">
                {group.skills.map((skill) => (
                  <span key={skill} className="tech-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
