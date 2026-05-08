import type { CSSProperties } from "react";

const orbitLabels = [
  "Next.js",
  "React",
  "Node.js",
  "FastAPI",
  "GraphQL",
  "PostgreSQL",
  "MongoDB",
  "LangChain",
  "Pinecone",
  "Docker",
  "AWS",
  "GCP",
];

export function TechOrbit() {
  return (
    <div className="tech-orbit" aria-label="Technology orbit">
      <div className="tech-orbit__core">
        <span className="eyebrow">CORE.SYSTEM</span>
        <strong>Full-Stack</strong>
        <p>Frontend, backend, data, automation, and AI workflows.</p>
      </div>
      {orbitLabels.map((label, index) => (
        <span
          key={label}
          className="tech-orbit__node"
          style={
            {
              "--angle": `${(360 / orbitLabels.length) * index}deg`,
              "--delay": `${index * 120}ms`,
            } as CSSProperties
          }
        >
          {label}
        </span>
      ))}
    </div>
  );
}
