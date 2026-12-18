# Charanaraj N · Front-End Developer Portfolio

This portfolio is being redesigned to showcase React and Angular work, with MERN stack projects as a secondary focus. The current version is a single-page coursework project built with React 18, Create React App and Chakra UI.

## Redesign progress

- **Steps 1–3 complete.** The homepage, case study and responsive designs have been reviewed structurally. Rendered layouts still need visual verification. The existing app has been audited.
- **Step 4 complete.** The approved stack is React 19, TypeScript, Vite, Tailwind CSS 4 and React Router. The site will use local assets and static content files without external API integrations.
- **Next up — Step 5.** Preserve the existing app as a baseline before migrating the build tooling in Step 6.

## Audit baseline

The existing production build passed locally. The [starter test](src/App.test.js) still expects a “Learn React” link and fails. The project cards have no working detail links. The redesign will replace the simulated contact form with email and profile links.

The local dependency audit flagged `react-scripts`. Repeat the audit after the Vite migration.

## Explore the interface

- [Landing section](src/components/LandingSection.js) introduces the developer.
- [Projects](src/components/ProjectsSection.js) uses a reusable [card](src/components/Card.js) for project summaries.
- [Contact form](src/components/ContactMeSection.js) handles input and validation. The [submission hook](src/hooks/useSubmit.js) simulates success and failure. It does not deliver email.

## Local development

With Node.js and npm installed, run `npm ci` followed by `npm start`. Open http://localhost:3000.

Run `npm test` for the interactive test runner and `npm run build` to generate the production bundle. The original [assignment instructions](INSTRUCTIONS.md) are retained for context.
