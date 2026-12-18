import { useState } from "react";
import { Link } from "react-router";
import { projects, filters, projectPath, type Filter } from "../data/projects";
import { ProjectPreview, ProjectLinks, ProjectTags } from "./ProjectParts";
import "./Projects.css";

export function useProjectView() {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  return { filter, setFilter, expanded, setExpanded };
}
export default function ProjectsSection({
  filter,
  setFilter,
  expanded,
  setExpanded,
}: ReturnType<typeof useProjectView>) {
  const matches = projects.filter(
    (p) => filter === "All" || p.filters.includes(filter),
  );
  const visible = expanded ? matches : matches.slice(0, 3);
  return (
    <section
      id="projects-section"
      className="work"
      tabIndex={-1}
      aria-labelledby="projects-title"
    >
      <div className="page-shell">
        <p className="section-label">[03 // Selected work]</p>
        <h2 id="projects-title">Featured Projects.</h2>
        <div className="work-filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              type="button"
              key={f}
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setExpanded(false);
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} of {matches.length} projects
        </p>
        <div className="work-grid" id="project-list">
          {visible.map((p, i) => (
            <article className={i === 0 ? "work-feature" : ""} key={p.slug}>
              <ProjectPreview project={p} />
              <div className="work-copy">
                <p className="section-label">{p.category}</p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ProjectTags project={p} />
                <Link
                  className="study-link"
                  aria-label={"View case study for " + p.title}
                  to={projectPath(p)}
                >
                  View case study →
                </Link>
                <ProjectLinks project={p} />
              </div>
            </article>
          ))}
        </div>
        {matches.length > 3 && (
          <button
            className="work-more"
            aria-controls="project-list"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show fewer projects" : "Show more projects"}
          </button>
        )}
      </div>
    </section>
  );
}
