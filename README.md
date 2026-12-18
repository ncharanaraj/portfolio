# React portfolio · UI coursework

A single-page portfolio built with React and Chakra UI. This coursework project demonstrates section navigation, project cards and a validated contact form.

## Explore the interface

- [Landing section](src/components/LandingSection.js) introduces the developer.
- [Projects](src/components/ProjectsSection.js) uses a reusable [card](src/components/Card.js) for project summaries.
- [Contact form](src/components/ContactMeSection.js) handles input and validation. The [submission hook](src/hooks/useSubmit.js) simulates success and failure. It does not deliver email.

## Local development

With Node.js and npm installed, run `npm ci` followed by `npm start`. Open http://localhost:3000.

Run `npm test` for the interactive test runner and `npm run build` to generate the production bundle. The original [assignment instructions](INSTRUCTIONS.md) are retained for context.
