import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/ContactForm";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { TerminalBlock } from "@/components/ui/TerminalBlock";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Ashish Sarmah about SaaS dashboards, CRM workflows, AI features, backend work, or full-stack product development.",
};

const contactTerminal = [
  "> ready_to_build_next_system()",
  "true",
  "",
  "> preferred_work",
  "SaaS dashboards | CRM workflows | AI features | APIs | full-stack platforms",
  "",
  "> reach_out",
  siteConfig.email,
];

export default function ContactPage() {
  return (
    <div className="page-shell">
      <section className="contact-intro">
        <span className="eyebrow">CONTACT.NODE</span>
        <h1>Let&apos;s build something production-ready.</h1>
        <p>
          Whether it&apos;s a SaaS dashboard, CRM workflow, API integration, AI
          feature, or full-stack platform, I&apos;m open to conversations around
          building useful software.
        </p>
      </section>

      <section className="page-section">
        <div className="contact-grid">
          <GlassCard className="contact-card" glow>
            <span className="eyebrow">DIRECT.CONTACT</span>
            <h3>Email</h3>
            <p>{siteConfig.email}</p>
            <GlowButton href={`mailto:${siteConfig.email}`} variant="secondary">
              Send Email
            </GlowButton>
          </GlassCard>
          <GlassCard className="contact-card">
            <span className="eyebrow">CALL / MESSAGE</span>
            <h3>Phone</h3>
            <p>{siteConfig.phone}</p>
            <GlowButton href={siteConfig.phoneHref} variant="secondary">
              Call Now
            </GlowButton>
          </GlassCard>
          <GlassCard className="contact-card">
            <span className="eyebrow">PROFESSIONAL.NETWORK</span>
            <h3>LinkedIn</h3>
            <p>Best for professional outreach, role discussions, and collaborations.</p>
            <GlowButton href={siteConfig.linkedin} external variant="secondary">
              Open LinkedIn
            </GlowButton>
          </GlassCard>
          <GlassCard className="contact-card">
            <span className="eyebrow">CODE / PROFILE</span>
            <h3>GitHub</h3>
            <p>Explore public work, repositories, and engineering interests.</p>
            <GlowButton href={siteConfig.github} external variant="secondary">
              Open GitHub
            </GlowButton>
          </GlassCard>
        </div>
      </section>

      <section className="page-section page-section--split">
        <ContactForm />
        <TerminalBlock title="handoff.protocol" lines={contactTerminal} />
      </section>
    </div>
  );
}
