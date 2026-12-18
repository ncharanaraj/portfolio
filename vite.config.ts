import { projects } from "./src/data/projects.ts";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "static-case-studies",
      enforce: "post",
      generateBundle(_, bundle) {
        const page = bundle["index.html"];
        if (page?.type !== "asset" || typeof page.source !== "string")
          this.error("Missing HTML entry");
        for (const project of projects) {
          this.emitFile({
            type: "asset",
            fileName: "projects/" + project.slug + "/index.html",
            source: page.source.replace(
              "Charanaraj N | Front-End Developer",
              project.title + " | Charanaraj N",
            ),
          });
        }
      },
    },
  ],
  test: { environment: "jsdom" },
});
