import type { Project } from "../data/projects";
import careflow from "../images/projects/CareFlow.webp";
import devtinder from "../images/projects/DevTinder.webp";
import bloomplan from "../images/projects/BloomPlan.webp";

const images: Record<string, string> = { careflow, devtinder, bloomplan };

export function ProjectPreview({
  project,
  eager = false,
}: {
  project: Project;
  eager?: boolean;
}) {
  const directory = project.slug === "employee-directory";
  if (images[project.slug])
    return (
      <img
        className="work-preview"
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        src={images[project.slug]}
        alt={project.title + " project cover"}
      />
    );
  return (
    <div
      className="work-preview illustration"
      role="img"
      aria-label={project.title + " illustration"}
    >
      <div className="sample-window" aria-hidden="true">
        <div>
          <span>
            {directory ? "Employee directory" : "Activity by category"}
          </span>
          <span>•••</span>
        </div>
        {directory ? (
          ["Engineering", "Design", "Operations"].map((name) => (
            <div className="sample-row" key={name}>
              <i />
              {name}
              <span>View →</span>
            </div>
          ))
        ) : (
          <div className="sample-bars">
            {[36, 68, 40, 89, 55, 74, 49, 67, 98, 80, 46, 75].map((v, i) => (
              <i key={i} style={{ height: v + "%" }} />
            ))}
          </div>
        )}
      </div>
      <small>Illustration</small>
    </div>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  const base = "https://github.com/ncharanaraj/";
  return (
    <div className="work-links">
      {project.demo ? (
        <a href={project.demo}>Live demo ↗</a>
      ) : (
        <a href={base + project.repo + "#run-locally"}>Local setup ↗</a>
      )}
      <a href={base + project.repo}>
        {project.server ? "GitHub client" : "GitHub"} ↗
      </a>
      {project.server && <a href={base + project.server}>API source ↗</a>}
    </div>
  );
}
export function ProjectTags({ project }: { project: Project }) {
  return (
    <ul className="work-tags" aria-label="Technologies">
      {project.tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
