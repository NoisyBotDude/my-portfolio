import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { ParticleField } from "@/components/effects/ParticleField";
import { Reveal } from "@/components/effects/Reveal";
import { ProjectArchitecture } from "@/components/project/ProjectArchitecture";
import { ProjectSidebar } from "@/components/project/ProjectSidebar";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { TechPill } from "@/components/ui/TechPill";
import { getProjectBySlug, projects } from "@/content/projects";

export const dynamicParams = false;

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((entry) => entry.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="page-shell">
      <section className="project-hero hero-surface">
        <ParticleField />
        <div className="project-hero__topline">
          <span className="eyebrow">{project.category.join(" / ")}</span>
          <span className="status-pill">{project.role}</span>
        </div>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <div className="project-hero__meta">
          {project.techStack.map((tech) => (
            <TechPill key={tech}>{tech}</TechPill>
          ))}
        </div>
        <div className="hero-actions">
          <GlowButton href="/projects" variant="secondary">
            Back to Projects
          </GlowButton>
          {project.liveUrl ? (
            <GlowButton href={project.liveUrl} external>
              Visit Live App
            </GlowButton>
          ) : null}
        </div>
      </section>

      <section className="page-section project-layout">
        <div className="project-page__body">
          <Reveal>
            <GlassCard id="overview" className="project-page__section">
              <span className="eyebrow">OVERVIEW</span>
              <h2>{project.subtitle}</h2>
              <p>{project.summary}</p>
            </GlassCard>
          </Reveal>

          <Reveal>
            <GlassCard id="problem" className="project-page__section">
              <span className="eyebrow">CONTEXT / PROBLEM</span>
              <h2>The product need</h2>
              <p>{project.problem}</p>
            </GlassCard>
          </Reveal>

          <Reveal>
            <GlassCard id="solution" className="project-page__section">
              <span className="eyebrow">SOLUTION</span>
              <h2>The full-stack approach</h2>
              <p>{project.solution}</p>
            </GlassCard>
          </Reveal>

          <Reveal>
            <GlassCard id="role" className="project-page__section">
              <span className="eyebrow">ROLE / CONTRIBUTION</span>
              <h2>What I worked on</h2>
              <ul className="detail-list">
                {project.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>

          <Reveal>
            <GlassCard id="features" className="project-page__section">
              <span className="eyebrow">KEY.FEATURES</span>
              <h2>Capabilities that mattered most</h2>
              <div className="feature-grid">
                {project.features.map((feature) => (
                  <GlassCard key={feature.title}>
                    <h3>{feature.title}</h3>
                    <p className="project-rich-text">{feature.description}</p>
                  </GlassCard>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          <Reveal>
            <GlassCard id="architecture" className="project-page__section">
              <span className="eyebrow">ARCHITECTURE</span>
              <h2>Technical flow</h2>
              <ProjectArchitecture steps={project.architecture} />
            </GlassCard>
          </Reveal>

          <Reveal>
            <GlassCard id="stack" className="project-page__section">
              <span className="eyebrow">STACK / INTEGRATIONS</span>
              <h2>Technology and service surface area</h2>
              <div className="tech-pill-list">
                {project.techStack.map((tech) => (
                  <TechPill key={tech}>{tech}</TechPill>
                ))}
              </div>
              <div className="tech-pill-list">
                {project.integrations.map((integration) => (
                  <TechPill key={integration}>{integration}</TechPill>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          <Reveal>
            <GlassCard id="outcomes" className="project-page__section">
              <span className="eyebrow">CHALLENGES / OUTCOMES</span>
              <h2>What this case study demonstrates</h2>
              <ul className="detail-list">
                {project.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
              <ul className="detail-list">
                {project.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
              <p>{project.proof}</p>
            </GlassCard>
          </Reveal>
        </div>

        <ProjectSidebar project={project} nextProject={nextProject} />
      </section>
    </div>
  );
}
