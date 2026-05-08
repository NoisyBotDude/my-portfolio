"use client";

import { useDeferredValue, useMemo, useState } from "react";

import type { Project } from "@/content/projects";
import { ProjectCard } from "@/components/project/ProjectCard";
import { cn } from "@/lib/utils";

type ProjectsExplorerProps = {
  projects: Project[];
  categories: string[];
};

export function ProjectsExplorer({
  projects,
  categories,
}: ProjectsExplorerProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category.includes(activeCategory);

      const queryValue = deferredQuery.trim().toLowerCase();

      const matchesQuery =
        queryValue.length === 0 ||
        [
          project.title,
          project.subtitle,
          project.summary,
          ...project.techStack,
          ...project.category,
        ]
          .join(" ")
          .toLowerCase()
          .includes(queryValue);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, deferredQuery, projects]);

  return (
    <div className="projects-explorer">
      <div className="projects-explorer__controls glass-card">
        <label className="projects-explorer__search">
          <span className="eyebrow">PROJECT.SEARCH</span>
          <input
            aria-label="Search projects"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by stack, domain, workflow, or system..."
          />
        </label>
        <div className="projects-explorer__filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={cn(
                "filter-chip",
                activeCategory === category && "filter-chip--active",
              )}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="card-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
