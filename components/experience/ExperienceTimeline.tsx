import type { Experience } from "@/content/experience";
import { Reveal } from "@/components/effects/Reveal";
import { TechPill } from "@/components/ui/TechPill";

type ExperienceTimelineProps = {
  items: Experience[];
};

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <Reveal key={`${item.company}-${item.period}`} delay={index * 120}>
          <article className="timeline-card glass-card">
            <div className="timeline-card__marker" />
            <div className="timeline-card__header">
              <div>
                <span className="eyebrow">{item.period}</span>
                <h3>{item.company}</h3>
                <p className="timeline-card__role">
                  {item.role} · {item.location}
                </p>
              </div>
            </div>
            <p className="timeline-card__summary">{item.summary}</p>
            <p className="timeline-card__context">{item.companyContext}</p>
            <ul className="timeline-card__list">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="tech-pill-list">
              {item.stack.map((tech) => (
                <TechPill key={tech}>{tech}</TechPill>
              ))}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
