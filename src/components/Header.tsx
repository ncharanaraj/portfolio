import ThemeToggle, { type ToggleProps } from "./ThemeToggle";
import { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faMedium,
} from "@fortawesome/free-brands-svg-icons";
import { Box, HStack } from "@chakra-ui/react";

const socials = [
  {
    icon: faEnvelope,
    url: "mailto:ncharanaraj@gmail.com",
  },
  {
    icon: faGithub,
    url: "https://github.com/ncharanaraj",
  },
  {
    icon: faLinkedin,
    url: "https://www.linkedin.com/in/ncharanaraj/",
  },
  {
    icon: faMedium,
    url: "https://medium.com/@ncharanaraj",
  },
];

const Header = (props: ToggleProps) => {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let prevScrollPos = window.scrollY;

    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const headerElement = headerRef.current;
      if (!headerElement) {
        return;
      }
      if (
        headerElement.matches(":focus-within") ||
        prevScrollPos > currentScrollPos
      ) {
        headerElement.style.transform = "translateY(0)";
      } else {
        headerElement.style.transform = "translateY(-200px)";
      }
      prevScrollPos = currentScrollPos;
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = (anchor: string) => () => {
    const id = `${anchor}-section`;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex="sticky"
      transitionProperty="transform"
      transitionDuration=".3s"
      transitionTimingFunction="ease-in-out"
      backgroundColor="var(--color-panel)"
      borderBottom="1px solid var(--color-line)"
      ref={headerRef}
      onFocus={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <Box color="var(--color-ink)" maxWidth="1280px" margin="0 auto">
        <HStack
          px={{ base: 3, md: 12 }}
          flexWrap="wrap"
          py={2}
          justifyContent="space-between"
          alignItems="center"
        >
          <nav>
            <HStack spacing={{ base: 3, md: 8 }}>
              {socials.map(({ icon, url }) => (
                <a
                  key={url}
                  href={url}
                  aria-label={icon.iconName}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FontAwesomeIcon icon={icon} size="lg" key={url} />
                </a>
              ))}
            </HStack>
          </nav>
          <nav>
            <HStack spacing={{ base: 3, md: 8 }}>
              <a href="#projects-section" onClick={handleClick("projects")}>
                Projects
              </a>
              <a href="#contactme-section" onClick={handleClick("contactme")}>
                Contact Me
              </a>
            </HStack>
          </nav>
          <ThemeToggle {...props} />
        </HStack>
      </Box>
    </Box>
  );
};
export default Header;
