import ExperienceSection from "./components/ExperienceSection";
import AboutSection from "./components/AboutSection";
import { usePortfolioTheme } from "./usePortfolioTheme";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import Header from "./components/Header";
import LandingSection from "./components/LandingSection";
import ProjectsSection from "./components/ProjectsSection";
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

function App() {
  const { manager, mode, toggle, reset, followsSystem } = usePortfolioTheme();
  return (
    <ChakraProvider theme={theme} colorModeManager={manager}>
      <Header mode={mode} toggle={toggle} />
      <main id="top" tabIndex={-1}>
        <LandingSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactMeSection />
      </main>
      <Footer reset={reset} followsSystem={followsSystem} />
    </ChakraProvider>
  );
}

export default App;
