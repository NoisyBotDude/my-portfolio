import Link from "next/link";

import type { Project } from "@/content/projects";
import { GlowButton } from "@/components/ui/GlowButton";
import { TechPill } from "@/components/ui/TechPill";

type ProjectSidebarProps = {
  project: Project;
  nextProject: Project;
};

const sections = [
  { href: "#overview", label: "Overview" },
  { href: "#problem", label: "Problem" },
  { href: "#solution", label: "Solution" },
  { href: "#role", label: "Role" },
  { href: "#features", label: "Features" },
  { href: "#architecture", label: "Architecture" },
  { href: "#stack", label: "Stack" },
  { href: "#outcomes", label: "Outcomes" },
];

export function ProjectSidebar({ project, nextProject }: ProjectSidebarProps) {
  return (
    <aside className="project-sidebar glass-card">
      <div className="project-sidebar__block">
        <span className="eyebrow">PROJECT.NAV</span>
        <nav className="project-sidebar__nav" aria-label="Project sections">
          {sections.map((section) => (
            <a key={section.href} href={section.href}>
              {section.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="project-sidebar__block">
        <span className="eyebrow">STACK.SNAPSHOT</span>
        <div className="tech-pill-list">
          {project.techStack.map((tech) => (
            <TechPill key={tech}>{tech}</TechPill>
          ))}
        </div>
      </div>
      {project.liveUrl ? (
        <GlowButton href={project.liveUrl} external variant="secondary">
          Visit Live Project
        </GlowButton>
      ) : null}
      <div className="project-sidebar__block">
        <span className="eyebrow">NEXT.SYSTEM</span>
        <Link className="project-sidebar__next" href={`/projects/${nextProject.slug}`}>
          <strong>{nextProject.title}</strong>
          <span>{nextProject.subtitle}</span>
        </Link>
      </div>
    </aside>
  );
}
