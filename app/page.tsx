import { ParticleField } from "@/components/effects/ParticleField";
import { Reveal } from "@/components/effects/Reveal";
import { TechOrbit } from "@/components/effects/TechOrbit";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { ProjectCard } from "@/components/project/ProjectCard";
import { SkillsConstellation } from "@/components/skills/SkillsConstellation";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TerminalBlock } from "@/components/ui/TerminalBlock";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import {
  aboutPreview,
  heroMetrics,
  socialLinks,
  siteConfig,
} from "@/content/site";
import { skillGroups } from "@/content/skills";

const terminalLines = [
  "> whoami",
  "Ashish Sarmah - Full Stack Developer",
  "",
  "> focus",
  "AI platforms, SaaS dashboards, CRM systems, API integrations, LLM workflows",
  "",
  "> stack",
  "Next.js | React | TypeScript | Node.js | FastAPI | GraphQL | PostgreSQL | MongoDB | LangChain",
  "",
  "> status",
  "shipping production-ready features",
];

export default function Home() {
  return (
    <div className="page-shell">
      <section className="hero-surface">
        <ParticleField />
        <div className="hero-layout">
          <Reveal className="hero-copy">
            <span className="status-pill">
              AVAILABLE FOR FULL-STACK / AI / SAAS ROLES
            </span>
            <h1>
              Hi, I&apos;m Ashish Sarmah.
              <br />
              I build intelligent full-stack systems.
            </h1>
            <p className="hero-support">
              Full-stack developer experienced in AI-powered SaaS platforms, CRM
              systems, legal-tech workflows, APIs, databases, and modern web
              applications using Next.js, React, Node.js, FastAPI, GraphQL,
              LangChain, MongoDB, PostgreSQL, and cloud deployments.
            </p>
            <div className="hero-actions">
              <GlowButton href="/projects">Explore Projects</GlowButton>
              <GlowButton href="/resume" variant="secondary">
                View Resume
              </GlowButton>
              <GlowButton href="/contact" variant="ghost">
                Contact Me
              </GlowButton>
            </div>
            <div className="social-row">
              {socialLinks.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
            <div className="metric-strip">
              {heroMetrics.map((metric) => (
                <GlassCard key={metric} className="metric-card">
                  <span>{metric}</span>
                </GlassCard>
              ))}
            </div>
          </Reveal>

          <Reveal className="hero-visual" delay={120}>
            <TechOrbit />
            <div className="hero-card-stack">
              {projects.slice(0, 3).map((project) => (
                <article key={project.slug} className="hero-mini-card glass-card">
                  <span className="eyebrow">{project.category[0]}</span>
                  <strong>{project.title}</strong>
                  <p>{project.subtitle}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-section">
        <Reveal>
          <TerminalBlock
            title="command.center"
            lines={terminalLines}
            className="homepage-terminal"
          />
        </Reveal>
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="FEATURED.SYSTEMS"
          title="Selected systems I&apos;ve helped build"
          description="Detailed case studies across AI products, legal-tech, CRM workflows, inventory systems, and institutional software."
        />
        <div className="card-grid">
          {projects.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="CAREER.TIMELINE"
          title="Remote product engineering across SaaS, CRM, AI, and operations"
          description="A progression through client-facing systems where the interface, APIs, data layer, and integrations all needed to work together."
        />
        <ExperienceTimeline items={experiences} />
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="SKILL.CONSTELLATION"
          title="A stack built around product systems, not isolated tools"
          description="Hover-rich sections, backend services, data workflows, and AI features all show up repeatedly across the same body of work."
        />
        <SkillsConstellation />
      </section>

      <section className="page-section page-section--split">
        <Reveal>
          <SectionHeading
            eyebrow="ABOUT.PREVIEW"
            title="Systems thinking with product instincts"
            description={aboutPreview}
          />
          <div className="inline-chip-list">
            {skillGroups.slice(0, 4).map((group) => (
              <span key={group.title} className="tech-pill">
                {group.title}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <GlassCard className="about-preview-card" glow>
            <span className="eyebrow">SYSTEM.STATUS</span>
            <h3>Practical builder across product layers</h3>
            <p>
              From responsive frontend flows to backend APIs, databases,
              integrations, and LLM workflows, I like shipping software that
              solves an actual operational problem.
            </p>
            <p>
              Based in {siteConfig.location}, I&apos;ve worked across legal-tech,
              entrepreneurship assessment, CRM, inventory, and university-facing
              systems.
            </p>
            <GlowButton href="/about" variant="secondary">
              Read More About Me
            </GlowButton>
          </GlassCard>
        </Reveal>
      </section>

      <section className="page-section">
        <GlassCard className="final-cta" glow>
          <span className="eyebrow">NEXT.BUILD</span>
          <h2>
            Have a product, SaaS idea, CRM workflow, or AI feature to build?
          </h2>
          <p>
            Let&apos;s turn it into a working system with a clear frontend,
            dependable backend, and production-ready integrations.
          </p>
          <div className="hero-actions">
            <GlowButton href="/contact">Email Me</GlowButton>
            <GlowButton href={siteConfig.linkedin} external variant="secondary">
              LinkedIn
            </GlowButton>
            <GlowButton href={siteConfig.github} external variant="ghost">
              GitHub
            </GlowButton>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
