import { Heading, Link } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";

export default function ContactMeSection() {
  return (
    <FullScreenSection
      isDarkBackground
      backgroundColor="#512DA8"
      justifyContent="center"
      spacing={8}
    >
      <Heading as="h2" id="contactme-section">
        Contact me
      </Heading>
      <Link href="mailto:ncharanaraj@gmail.com">ncharanaraj@gmail.com</Link>
    </FullScreenSection>
  );
}
