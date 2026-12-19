import { projects, projectPath } from "./data/projects.ts";

export function metadata(path: string, origin: string) {
  const project = projects.find(
    (p) => projectPath(p) === path.replace(/\/?$/, "/"),
  );
  const missing = path !== "/" && !project;
  const title = project
    ? project.title + " | Charanaraj N"
    : missing
      ? "Page not found | Charanaraj N"
      : "Charanaraj N | Front-End Developer";
  const description =
    project?.summary ??
    (missing
      ? "Return to Charanaraj N's portfolio or explore projects."
      : "Explore Charanaraj N's React, Angular and TypeScript projects, MERN applications and professional experience in Bengaluru, India.");
  const url =
    origin && !missing ? origin + (project ? projectPath(project) : "/") : "";
  return {
    title,
    url,
    tags: {
      description,
      robots: missing ? "noindex" : "index, follow",
      "og:title": title,
      "og:type": "website",
      "og:description": description,
      "og:url": url,
      "twitter:card": "summary",
    },
  };
}

export function updateMetadata(path: string) {
  const { title, url, tags } = metadata(
    path,
    document.documentElement.dataset.site ?? "",
  );
  document.title = title;
  for (const [key, value] of Object.entries(tags)) {
    const attr = key.startsWith("og:") ? "property" : "name";
    let tag = document.querySelector<HTMLMetaElement>(
      "meta[" + attr + '="' + key + '"]',
    );
    if (!value) {
      tag?.remove();
      continue;
    }
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attr, key);
      document.head.append(tag);
    }
    tag.content = value;
  }
  let canonical = document.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!url) {
    canonical?.remove();
    return;
  }
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.append(canonical);
  }
  canonical.href = url;
}
