import SkillsSection from "./components/SkillsSection";
import CredentialsSection from "./components/CredentialsSection";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { useLayoutEffect, useRef } from "react";
import ProjectDetails from "./components/ProjectDetails";

import ExperienceSection from "./components/ExperienceSection";
import AboutSection from "./components/AboutSection";
import { usePortfolioTheme } from "./usePortfolioTheme";
import { updateMetadata } from "./metadata";
import Header from "./components/Header";
import LandingSection from "./components/LandingSection";
import ProjectsSection, { useProjectView } from "./components/ProjectsSection";
import ContactMeSection from "./components/ContactMeSection";
import Footer from "./components/Footer";

function RouteFocus() {
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname);
  useLayoutEffect(() => {
    updateMetadata(pathname);
    const target = hash
      ? document.getElementById(hash.slice(1))
      : document.querySelector("main");
    const changed = previous.current !== pathname;
    previous.current = pathname;
    if (changed || hash) target?.focus({ preventScroll: true });
    target?.scrollIntoView?.({ behavior: "instant" });
  }, [pathname, hash]);
  return null;
}
function App() {
  const view = useProjectView();
  const { mode, toggle, reset, followsSystem } = usePortfolioTheme();
  return (
    <BrowserRouter>
      <a className="skip-link" href="#top">
        Skip to main content
      </a>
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
  );
}

export default App;
