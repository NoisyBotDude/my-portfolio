"use client";

import { useState } from "react";

import {
  highlightedSkills,
  skillMatrixProjects,
} from "@/content/skills";
import { cn } from "@/lib/utils";

type SkillMatrixProps = {
  rows: typeof skillMatrixProjects;
  skills: typeof highlightedSkills;
};

export function SkillMatrix({ rows, skills }: SkillMatrixProps) {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  return (
    <div className="skill-matrix">
      <div className="skill-matrix__skillbar">
        {skills.map((skill) => (
          <button
            key={skill}
            type="button"
            className={cn(
              "filter-chip",
              activeSkill === skill && "filter-chip--active",
            )}
            onMouseEnter={() => setActiveSkill(skill)}
            onMouseLeave={() => setActiveSkill(null)}
            onFocus={() => setActiveSkill(skill)}
            onBlur={() => setActiveSkill(null)}
          >
            {skill}
          </button>
        ))}
      </div>
      <div className="skill-matrix__rows">
        {rows.map((row) => {
          const active = activeSkill ? row.skills.includes(activeSkill) : true;

          return (
            <article
              key={row.project}
              className={cn("skill-matrix__row glass-card", !active && "skill-matrix__row--dim")}
            >
              <h3>{row.project}</h3>
              <div className="skill-matrix__row-chips">
                {row.skills.map((skill) => (
                  <span
                    key={skill}
                    className={cn(
                      "tech-pill",
                      activeSkill === skill && "tech-pill--active",
                    )}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
