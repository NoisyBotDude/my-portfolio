import { GlassCard } from "@/components/ui/GlassCard";

type ProjectArchitectureProps = {
  steps: string[];
};

export function ProjectArchitecture({ steps }: ProjectArchitectureProps) {
  return (
    <div className="architecture-grid">
      {steps.map((step, index) => (
        <GlassCard key={step} className="architecture-step">
          <span className="architecture-step__index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <strong>{step}</strong>
        </GlassCard>
      ))}
    </div>
  );
}
