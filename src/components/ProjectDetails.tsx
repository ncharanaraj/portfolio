import NotFound from "./NotFound";
import { useLayoutEffect } from "react";
import { Link, useParams } from "react-router";
import { projects, projectPath } from "../data/projects";
import { ProjectLinks, ProjectPreview, ProjectTags } from "./ProjectParts";
import ThemeToggle, { type ToggleProps } from "./ThemeToggle";

export default function ProjectDetails(props: ToggleProps) {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  useLayoutEffect(() => {
    document.title = (project?.title ?? "Page not found") + " | Charanaraj N";
  }, [project]);
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <>
      <header className="site-header">
        <div className="page-shell header-row">
          <Link aria-label="Home" className="brand" to="/">
            <span>
              CN<span>.</span>
            </span>
          </Link>
          {project ? (
            <Link to="/#projects-section">← Back to projects</Link>
          ) : (
            <Link to="/">← Back to Home</Link>
          )}
          <ThemeToggle {...props} />
        </div>
      </header>
      <main
        id="top"
        className={project ? "study page-shell" : undefined}
        tabIndex={-1}
      >
        {project ? (
          <>
            <p className="section-label">
              [Case study 0{index + 1} // {project.category}]
            </p>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            <ProjectTags project={project} />
            <ProjectLinks project={project} />
            <ProjectPreview project={project} eager />
            {Object.entries({
              "The problem": project.problem,
              "What I built": project.implementation,
              "Engineering decisions": project.decision,
              "Try the workflow": project.walkthrough,
            }).map(([title, body]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ))}
            <nav aria-label="Case studies">
              <Link to={projectPath(previous)}>← {previous.title}</Link>
              <Link to={projectPath(next)}>{next.title} →</Link>
            </nav>
          </>
        ) : (
          <NotFound />
        )}
      </main>
    </>
  );
}
