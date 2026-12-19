import { loadEnv } from "vite";
import { projects, projectPath } from "./src/data/projects.ts";
import { metadata } from "./src/metadata.ts";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

const escapeHtml = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "static-pages",
      enforce: "post",
      generateBundle(_, bundle) {
        const page = bundle["index.html"];
        if (page?.type !== "asset" || typeof page.source !== "string")
          this.error("Missing HTML entry");
        const template = page.source;
        const config = this.environment.config;
        const { VERCEL_PROJECT_PRODUCTION_URL: domain } = loadEnv(
          config.mode,
          config.root,
          "VERCEL_PROJECT_PRODUCTION_URL",
        );
        const site =
          config.env.VITE_SITE_URL || (domain ? "https://" + domain : "");
        const origin = site ? new URL(site).origin : "";
        if (
          site &&
          (site.replace(/\/$/, "") !== origin || !origin.startsWith("https://"))
        )
          this.error("VITE_SITE_URL must be an HTTPS origin without a path");
        function render(path: string) {
          const { title, url, tags } = metadata(path, origin);
          const head = Object.entries(tags)
            .filter(([, value]) => value)
            .map(
              ([key, value]) =>
                `<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${escapeHtml(value)}">`,
            );
          if (url)
            head.push(`<link rel="canonical" href="${escapeHtml(url)}">`);
          return template
            .replace(
              '<html lang="en">',
              `<html lang="en" data-site="${escapeHtml(origin)}">`,
            )
            .replace(
              /<title>.*?<\/title>/,
              () => `<title>${escapeHtml(title)}</title>\n${head.join("\n")}`,
            );
        }
        // Only the homepage uses the portrait above the fold.
        const portrait = Object.values(bundle).find(
          (asset) =>
            asset.type === "asset" &&
            asset.originalFileNames.includes("src/images/profile.jpg"),
        );
        page.source = portrait
          ? render("/").replace(
              "</head>",
              `<link rel="preload" as="image" fetchpriority="high" href="/${portrait.fileName}"></head>`,
            )
          : render("/");
        const paths = projects.map(projectPath);
        for (const path of paths)
          this.emitFile({
            type: "asset",
            fileName: path.slice(1) + "index.html",
            source: render(path),
          });
        this.emitFile({
          type: "asset",
          fileName: "404.html",
          source: render("/404.html"),
        });
        if (origin)
          this.emitFile({
            type: "asset",
            fileName: "sitemap.xml",
            source:
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
              ["/", ...paths]
                .map((path) => "<url><loc>" + origin + path + "</loc></url>")
                .join("") +
              "</urlset>",
          });
      },
    },
  ],
  test: { environment: "jsdom" },
});
