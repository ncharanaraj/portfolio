import SkillsSection from "./components/SkillsSection";
import CredentialsSection from "./components/CredentialsSection";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { useLayoutEffect } from "react";
import ProjectDetails from "./components/ProjectDetails";

import ExperienceSection from "./components/ExperienceSection";
import AboutSection from "./components/AboutSection";
import { usePortfolioTheme } from "./usePortfolioTheme";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import Header from "./components/Header";
import LandingSection from "./components/LandingSection";
import ProjectsSection, { useProjectView } from "./components/ProjectsSection";
import ContactMeSection from "./components/ContactMeSection";
import Footer from "./components/Footer";

// Share the V2 fonts with the existing Chakra sections during migration.
const theme = extendTheme({
  fonts: {
    heading: "var(--font-display)",
    body: "var(--font-sans)",
    mono: "var(--font-mono)",
  },
  styles: {
    global: { body: { bg: "var(--color-surface)", color: "var(--color-ink)" } },
  },
});

function RouteFocus() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (pathname === "/") document.title = "Charanaraj N | Front-End Developer";
    const target = hash
      ? document.getElementById(hash.slice(1))
      : document.querySelector("main");
    if (pathname !== "/" || hash) target?.focus({ preventScroll: true });
    target?.scrollIntoView?.({ behavior: "instant" });
  }, [pathname, hash]);
  return null;
}
function App() {
  const view = useProjectView();
  const { manager, mode, toggle, reset, followsSystem } = usePortfolioTheme();
  return (
    <ChakraProvider theme={theme} colorModeManager={manager}>
      <BrowserRouter>
        <RouteFocus />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header mode={mode} toggle={toggle} />
                <main id="top" tabIndex={-1}>
                  <LandingSection />
                  <AboutSection />
                  <ExperienceSection />
                  <ProjectsSection {...view} />
                  <SkillsSection />
                  <CredentialsSection />
                  <ContactMeSection />
                </main>
              </>
            }
          />
          <Route
            path="/projects/:slug"
            element={<ProjectDetails mode={mode} toggle={toggle} />}
          />
          <Route
            path="*"
            element={<ProjectDetails mode={mode} toggle={toggle} />}
          />
        </Routes>
        <Footer reset={reset} followsSystem={followsSystem} />
      </BrowserRouter>
    </ChakraProvider>
  );
}

export default App;
