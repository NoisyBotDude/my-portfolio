import type { Metadata } from "next";

import { Reveal } from "@/components/effects/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  aboutPreview,
  education,
  engineeringPrinciples,
  responsibility,
  siteConfig,
} from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Ashish Sarmah's background, engineering philosophy, education, and approach to building full-stack systems.",
};

const buildAreas = [
  "AI-powered SaaS products",
  "CRM and automation workflows",
  "Frontend systems and dashboards",
  "Backend APIs and integrations",
  "Databases, auth, and operational tooling",
];

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="eyebrow">ABOUT.SYSTEM</span>
        <h1>I build across the complete product stack.</h1>
        <p>
          From interface and API design to databases, integrations, and
          AI-powered workflows, I like building systems that are practical,
          reliable, and useful in the hands of real teams.
        </p>
      </section>

      <section className="page-section page-section--split">
        <Reveal>
          <SectionHeading
            eyebrow="BIO.LOG"
            title="Product-minded engineering with systems depth"
            description={aboutPreview}
          />
          <p className="project-rich-text">
            I&apos;m Ashish Sarmah, a full-stack developer focused on
            production-ready web platforms, SaaS tools, CRM systems, and
            AI-powered product experiences. My work spans responsive frontend
            interfaces, backend APIs, GraphQL and REST integrations,
            authentication, databases, cloud deployment, and LLM-based
            workflows.
          </p>
          <p className="project-rich-text">
            I&apos;ve worked remotely with engineering teams and client-facing
            product teams across legal-tech, entrepreneurship assessment,
            service CRM, inventory management, and university placement
            operations. My background in Electronics and Communication
            Engineering shaped the way I think about systems, while product work
            taught me how to move quickly across layers without losing clarity.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <GlassCard className="about-preview-card" glow>
            <span className="eyebrow">WHAT.I.BUILD</span>
            <h3>Product categories I naturally gravitate toward</h3>
            <div className="inline-chip-list">
              {buildAreas.map((area) => (
                <span key={area} className="tech-pill">
                  {area}
                </span>
              ))}
            </div>
            <p>
              I enjoy work where UX polish, backend logic, integrations, and
              structured data all matter at the same time.
            </p>
            <GlowButton href="/projects" variant="secondary">
              Explore Case Studies
            </GlowButton>
          </GlassCard>
        </Reveal>
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="ENGINEERING.PHILOSOPHY"
          title="How I like to approach product development"
          description="These principles show up consistently in the systems I build and the tradeoffs I make."
        />
        <div className="feature-grid">
          {engineeringPrinciples.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 90}>
              <GlassCard glow={index % 2 === 0}>
                <span className="eyebrow">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{principle.title}</h3>
                <p className="project-rich-text">{principle.description}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="EDUCATION.LOG"
          title="Academic foundation"
          description="A background in engineering, communication systems, and problem-solving that transferred naturally into software."
        />
        <div className="detail-grid">
          {education.map((entry) => (
            <GlassCard key={`${entry.school}-${entry.period}`}>
              <span className="eyebrow">{entry.period}</span>
              <h3>{entry.school}</h3>
              <p className="project-rich-text">{entry.degree}</p>
              <p className="project-rich-text">{entry.detail}</p>
              <p className="project-rich-text">{entry.location}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="LEADERSHIP.NODE"
          title="Position of responsibility"
          description="Early ownership around website maintenance, updates, and hands-on contribution inside a student organization."
        />
        <GlassCard glow>
          <span className="eyebrow">{responsibility.period}</span>
          <h3>
            {responsibility.organization} · {responsibility.role}
          </h3>
          <p className="project-rich-text">{responsibility.location}</p>
          <ul className="detail-list">
            {responsibility.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </GlassCard>
      </section>

      <section className="page-section">
        <GlassCard className="final-cta" glow>
          <span className="eyebrow">OPEN.CONVERSATION</span>
          <h2>Interested in working together?</h2>
          <p>
            Whether it&apos;s a new product build, a full-stack feature set, or a
            system that needs AI, automation, or operational depth, I&apos;m open
            to the conversation.
          </p>
          <div className="hero-actions">
            <GlowButton href="/contact">Start a Conversation</GlowButton>
            <GlowButton href={`mailto:${siteConfig.email}`} variant="secondary">
              Email Directly
            </GlowButton>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
