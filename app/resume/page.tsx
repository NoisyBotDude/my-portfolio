import type { Metadata } from "next";

import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { education, siteConfig } from "@/content/site";
import { skillGroups } from "@/content/skills";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Web-formatted resume for Ashish Sarmah covering experience, projects, education, and technical skills.",
};

export default function ResumePage() {
  return (
    <div className="page-shell">
      <section className="resume-hero">
        <div className="resume-hero__topline">
          <span className="eyebrow">WEB.RESUME</span>
          <span className="status-pill">Full-Stack Developer</span>
        </div>
        <h1>{siteConfig.name}</h1>
        <p>
          Full-stack developer building AI-powered SaaS platforms, CRM systems,
          dashboards, APIs, databases, and production-ready web applications.
        </p>
        <div className="hero-actions">
          {siteConfig.resumePdfUrl ? (
            <GlowButton href={siteConfig.resumePdfUrl} download>
              Download PDF Resume
            </GlowButton>
          ) : (
            <GlowButton
              href={`mailto:${siteConfig.email}?subject=Requesting%20Ashish%20Sarmah%20Resume%20PDF`}
            >
              Request PDF Resume
            </GlowButton>
          )}
          <GlowButton href="/contact" variant="secondary">
            Contact Me
          </GlowButton>
        </div>
      </section>

      <section className="page-section">
        <div className="resume-grid">
          <GlassCard className="resume-section" glow>
            <span className="eyebrow">CONTACT</span>
            <h3>Direct details</h3>
            <ul className="resume-list">
              <li>{siteConfig.email}</li>
              <li>{siteConfig.phone}</li>
              <li>{siteConfig.location}</li>
              <li>{siteConfig.linkedin}</li>
              <li>{siteConfig.github}</li>
            </ul>
          </GlassCard>
          <GlassCard className="resume-section">
            <span className="eyebrow">TECHNICAL.FOCUS</span>
            <h3>Primary capability areas</h3>
            <div className="tech-pill-list">
              {skillGroups.flatMap((group) => group.skills).slice(0, 18).map((skill) => (
                <span key={skill} className="tech-pill">
                  {skill}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="page-section">
        <div className="resume-grid">
          <GlassCard className="resume-section">
            <span className="eyebrow">EXPERIENCE</span>
            <h3>Professional timeline</h3>
            <div className="detail-grid">
              {experiences.map((experience) => (
                <div key={`${experience.company}-${experience.period}`}>
                  <strong>{experience.company}</strong>
                  <p className="resume-copy">
                    {experience.role} · {experience.period}
                  </p>
                  <p className="resume-copy">{experience.summary}</p>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="resume-section">
            <span className="eyebrow">PROJECTS</span>
            <h3>Selected systems</h3>
            <div className="detail-grid">
              {projects.map((project) => (
                <div key={project.slug}>
                  <strong>{project.title}</strong>
                  <p className="resume-copy">{project.subtitle}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="page-section">
        <GlassCard className="resume-section" glow>
          <span className="eyebrow">EDUCATION</span>
          <h3>Academic background</h3>
          <div className="detail-grid">
            {education.map((entry) => (
              <div key={`${entry.school}-${entry.period}`}>
                <strong>{entry.school}</strong>
                <p className="resume-copy">{entry.degree}</p>
                <p className="resume-copy">
                  {entry.period} · {entry.detail}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
