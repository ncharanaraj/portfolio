# Charanaraj N · Front-End Developer Portfolio

[Live portfolio](https://ncharanaraj.vercel.app/) · [Sitemap](https://ncharanaraj.vercel.app/sitemap.xml)

This portfolio showcases React and Angular work, with MERN stack projects as a secondary focus. The app runs on React 19, TypeScript and Vite. Tailwind CSS supplies the reset and design tokens.

## Redesign progress

- **Steps 1–3 complete.** The homepage, case study and responsive designs have been reviewed structurally. Rendered layouts still need visual verification. The existing app has been audited.
- **Step 4 complete.** The approved stack is React 19, TypeScript, Vite, Tailwind CSS 4 and React Router. The site will use local assets and static content files without external API integrations.
- **Step 5 complete.** The annotated tag [cra-baseline](https://github.com/ncharanaraj/portfolio/tree/cra-baseline) preserves the committed React 18 app and lockfile at `9f07ea8`.
- **Step 6 complete.** Migrated the app and tests to TypeScript, replaced Create React App with Vite and added Vitest. The contact section now opens an email draft instead of simulating delivery.
- **Step 7 complete.** Connected Tailwind CSS 4 to Vite and applied the V2 typography to the existing layout.
- **Step 8 complete.** The header switches between light and dark themes. The footer restores the system preference.
- **Step 9 complete.** Added the sticky V2 header, reading progress, active links and full-screen mobile navigation.
- **Step 10 complete.** Added the responsive hero and About section, local portrait, profile links and project shortcut.
- **Step 11 complete.** Added a responsive professional timeline and Experience navigation.
- **Step 12 complete.** Replaced the coursework gallery with five filterable projects, dedicated case studies and source links.
- **Step 13 complete.** Added technical skills, education and a link to the Meta Front-End Developer credential.
- **Step 14 complete.** Added direct email and copy actions, social links, a shared footer and recovery links for unknown pages and projects. Configure the static host to serve `dist/404.html` for missing paths with HTTP status 404.
- **Step 15 complete.** Removed Chakra UI and its supporting dependencies, optimized project covers, added keyboard skip navigation and generated route-specific search and sharing metadata.
- **Step 16 complete.** Deployed on Vercel and connected the GitHub repository. Verified all six sitemap URLs, canonical links, HTTP 404 handling and contact actions in both themes on desktop and mobile.
- **Step 17 complete.** Added a one-page React and Angular résumé with links to three case studies.

The homepage uses an optimized 800 x 800 JPEG of the LinkedIn portrait without the platform frame.

## Production deployment

The Vercel project `ncharanaraj` builds the Vite app using [vercel.json](vercel.json). Project pages use trailing slashes. Fingerprinted assets are cached for one year. Check the production deployment after each push to `master`.

1. Use a static host with HTTPS and serve this app at the domain root. A repository subpath such as /portfolio/ needs separate routing and asset configuration.
2. Vercel supplies `VERCEL_PROJECT_PRODUCTION_URL` for canonical links, Open Graph URLs and the sitemap. For another host or a custom domain, set `VITE_SITE_URL` to the public HTTPS origin without a path and rebuild. Leave it unset during local development. The homepage and each project get distinct titles and descriptions either way.
3. Run `npm ci`, `npm test` and `npm run build`. Publish only `dist/`. Serve directory index files for project routes and return `404.html` with HTTP 404 for unknown URLs. Revalidate HTML on each visit and cache fingerprinted files under `/assets/` long term.
4. Verify the homepage, a direct project URL, a missing path and the sitemap on the live domain. Test keyboard navigation, theme switching and email actions on mobile and desktop.

### Step 15 checks

The minified JS bundle fell from 625 kB to 353 kB (114 kB gzip). The three WebP covers total 290 kB, down from 4.8 MB. Original PNGs remain in the repository for editing. All 20 tests passed. The production build passed local Chrome checks for keyboard skip links and horizontal overflow. Automated axe scans covered the homepage, CareFlow, 404 and the mobile menu. Manual screen reader testing remains outstanding.

## Skills and credentials

Edit [skills.ts](src/data/skills.ts) to update the six core skills and supporting groups. Supporting technologies and tools start collapsed on narrow screens and can be toggled with Enter or Space. [credentials.ts](src/data/credentials.ts) holds the degree and certification details, including the public [Coursera credential](https://www.coursera.org/account/accomplishments/professional-cert/5QFN8K4D7ULP). These sections use local data and require no API keys.

## Featured projects

CareFlow, Employee Directory and DevTinder appear first. Show more reveals BloomPlan AI and Interactive Dashboard. Filters apply to the full collection. The Angular directory links to local setup instructions. DevTinder links to both its client and API repositories.

- Edit [projects.ts](src/data/projects.ts) to change order, filters, repository names and case study text. Keep slugs unique.
- [ProjectParts](src/components/ProjectParts.tsx) uses local covers from [my GitHub profile](https://github.com/ncharanaraj/ncharanaraj) and labeled illustrations for Employee Directory and Interactive Dashboard.
- React Router renders each case study at `/projects/<slug>/`. The [Vite configuration](vite.config.ts) emits an HTML entry for each route so direct visits work on static hosts serving `dist/` from the domain root. Each entry loads the React app. No API keys or portfolio backend are required.

## Professional experience

Edit [experience.ts](src/data/experience.ts) in reverse chronological order. Entries are static summaries based on [LinkedIn](https://www.linkedin.com/in/ncharanaraj/). The first entry stays visible and is labeled Most recent. On desktop, the next two entries start expanded. Visitors can use Enter or Space on a role title to show or hide its details.

## Introduction

[LandingSection](src/components/LandingSection.tsx) uses the local [portrait](src/images/profile.jpg) and the same résumé download as the header. [AboutSection](src/components/AboutSection.tsx) describes the development approach and technical focus. The introduction omits unverified totals and project metrics.

## Navigation

[Header](src/components/Header.tsx) uses one section list for desktop and mobile. Home, About, Experience, Projects, Skills and Contact link to existing content. Add entries as the remaining sections are built. Below 1024px, a modal menu supports Escape, keyboard focus containment and internal scrolling. Motion follows the device preference.

The header, mobile menu, hero and experience section download the [public PDF](public/Charanaraj_N_Frontend_Developer.pdf). Replace that file with the same filename to update all four links. Keep private contact details out of the public version. GitHub, LinkedIn, Medium and email remain accessible from the footer and mobile menu.

## Theme behavior

The page follows the device color scheme until you choose a theme. The header button shows the mode it will switch to. A manual choice is saved under `portfolio-theme` in local storage and shared across tabs. Select **Use system theme** in the footer to remove the override. With storage blocked, a manual choice lasts until reload.

The small script in [index.html](index.html) applies the initial theme before React loads. Keep its storage key and fallback behavior aligned with [usePortfolioTheme](src/usePortfolioTheme.ts), which handles live changes and updates the document color scheme.

## Design system

[Global styles](src/index.css) define the Stitch V2 tokens. Tailwind Preflight provides the CSS reset.

- Use `font-display` for Instrument Serif, `font-sans` for Inter and `font-mono` for Source Code Pro. Vite bundles the Latin WOFF2 files locally.
- Pair `text-display-lg-mobile` with `md:text-display-lg` for the hero. The type scale includes line height, tracking and weight.
- Use `bg-surface text-ink`, `text-muted`, `border-line` and `bg-accent text-on-accent`. Adding the `dark` class to the HTML element switches these tokens.
- Use `page-shell` for a centered layout capped at 1200px and `py-section` for 64px vertical spacing. At a 16px base, sm, md, lg, xl and 2xl start at 480, 768, 1024, 1280 and 1440px respectively.

## Restore the original app

From the repository root, check out the baseline in a separate directory to keep the current working tree intact.

```sh
git fetch origin tag cra-baseline
git worktree add --detach ../portfolio-cra cra-baseline
cd ../portfolio-cra
npm ci --legacy-peer-deps
npm start
```

With npm 11.20.0, a default clean install dry run reported Babel dependency mismatches in the original lockfile. The dry run passed with `--legacy-peer-deps`. This flag is specific to restoring the old app.

## Local development

Use Node.js 22.22.2+, 24.15+ or 26.x and npm. Run these commands at the repository root.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the locked dependencies |
| `npm run dev` or `npm start` | Start Vite, normally at http://localhost:5173 |
| `npm run typecheck` | Check TypeScript without emitting files |
| `npm test` | Run project, introduction, experience, skills, credentials, navigation, contact and theme tests |
| `npm run build` | Type-check and build into `dist/` |
| `npm run preview` | Serve the production build locally |

The [entry point](src/main.tsx) mounts [App](src/App.tsx). The [original assignment](INSTRUCTIONS.md) is retained for context.

## Step 6 verification

On Node.js 26.13.1, the production build and both Vitest tests passed. The Vite development server returned HTTP 200 for the root page and entry modules. The migration audit reported zero known vulnerabilities. Vite flagged the 562 kB minified JavaScript bundle (180 kB gzip).
