import type { Metadata } from "next";

import { GlassCard } from "@/components/ui/GlassCard";
import { TerminalBlock } from "@/components/ui/TerminalBlock";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "A playful lab area showing how Ashish Sarmah thinks about AI workflows, APIs, system graphs, and product tooling.",
};

const labTerminal = [
  "> projects",
  "yareta | compfox | send-a-lead-crm | illuminated-integration | training-and-placement-cell",
  "",
  "> skills",
  "frontend + backend + data + AI + integrations + delivery",
  "",
  "> contact",
  "ashishsarmah11@gmail.com",
];

export default function LabPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="eyebrow">LAB.MODULE</span>
        <h1>Concept sketches for systems, workflows, and product tooling.</h1>
        <p>
          A lightweight sandbox page to make the portfolio feel more like an
          engineering command center: AI workflow thinking, API surfaces, and
          cross-project system patterns.
        </p>
      </section>

      <section className="page-section">
        <div className="lab-grid">
          <GlassCard className="lab-card" glow>
            <span className="eyebrow">AI.WORKFLOW</span>
            <h3>Input → retrieval → reasoning → output</h3>
            <p className="lab-copy">
              The same pattern shows up in AI products repeatedly: structured
              user input, context gathering, orchestrated reasoning, and a
              product layer that returns something genuinely useful.
            </p>
          </GlassCard>
          <GlassCard className="lab-card">
            <span className="eyebrow">API.PLAYGROUND</span>
            <h3>Contracts between interface and service</h3>
            <p className="lab-copy">
              Whether the transport is REST or GraphQL, the best systems feel
              predictable because the frontend and backend communicate in a way
              that is clear, stable, and observable.
            </p>
          </GlassCard>
          <GlassCard className="lab-card">
            <span className="eyebrow">SKILL.GRAPH</span>
            <h3>Same builder, multiple domains</h3>
            <p className="lab-copy">
              Legal-tech, CRM, AI assessment, inventory, and student platforms
              all point back to the same core habits: system clarity, product
              pragmatism, and end-to-end delivery.
            </p>
          </GlassCard>
          <TerminalBlock title="lab.console" lines={labTerminal} />
        </div>
      </section>
    </div>
  );
}
