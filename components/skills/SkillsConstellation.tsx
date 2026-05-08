import type { CSSProperties } from "react";

import { skillGroups } from "@/content/skills";

export function SkillsConstellation() {
  return (
    <div className="skills-constellation">
      {skillGroups.map((group, groupIndex) => (
        <section
          key={group.title}
          className="skills-constellation__cluster glass-card"
          style={
            {
              "--cluster-delay": `${groupIndex * 120}ms`,
            } as CSSProperties
          }
        >
          <span className="eyebrow">{group.title.toUpperCase()}</span>
          <p>{group.description}</p>
          <div className="skills-constellation__chips">
            {group.skills.map((skill, skillIndex) => (
              <span
                key={skill}
                className="skills-constellation__chip"
                style={
                  {
                    "--chip-delay": `${skillIndex * 80}ms`,
                  } as CSSProperties
                }
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
