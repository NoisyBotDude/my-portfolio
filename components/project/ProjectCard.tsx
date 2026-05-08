"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useRef } from "react";

import Link from "next/link";

import type { Project } from "@/content/projects";
import { TechPill } from "@/components/ui/TechPill";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  compact?: boolean;
};

export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 12;
    const rotateX = ((y / rect.height) - 0.5) * -12;

    element.style.setProperty("--pointer-x", `${x}px`);
    element.style.setProperty("--pointer-y", `${y}px`);
    element.style.setProperty("--rotate-x", `${rotateX}deg`);
    element.style.setProperty("--rotate-y", `${rotateY}deg`);
  };

  const handlePointerLeave = () => {
    const element = ref.current;

    if (!element) {
      return;
    }

    element.style.setProperty("--rotate-x", "0deg");
    element.style.setProperty("--rotate-y", "0deg");
  };

  return (
    <article
      ref={ref}
      className={cn("project-card", compact && "project-card--compact")}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--project-primary": project.accent.primary,
          "--project-secondary": project.accent.secondary,
          "--project-surface": project.accent.surface,
        } as CSSProperties
      }
    >
      <div className="project-card__topline">
        <span className="eyebrow">{project.category.join(" / ")}</span>
        <span className="project-card__role">{project.role}</span>
      </div>
      <div className="project-card__body">
        <h3>{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__summary">{project.summary}</p>
      </div>
      <div className="project-card__stack">
        {project.techStack.slice(0, compact ? 4 : 6).map((tech) => (
          <TechPill key={tech}>{tech}</TechPill>
        ))}
      </div>
      <div className="project-card__actions">
        <Link href={`/projects/${project.slug}`} className="text-link">
          View Case Study
        </Link>
        {project.liveUrl ? (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link">
            Live App
          </a>
        ) : null}
      </div>
    </article>
  );
}
