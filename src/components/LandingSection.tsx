import profile from "../images/profile.jpg";

import { Avatar, Heading, VStack } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";

const greeting = "Hello, I am Charan!";
const bio1 = "A frontend developer";
const bio2 = "specialised in React";

const LandingSection = () => (
  <FullScreenSection
    justifyContent="center"
    alignItems="center"
    isDarkBackground
    backgroundColor="#2A4365"
  >
    <VStack spacing={16}>
      <VStack spacing={4} alignItems="center">
        <Avatar src={profile} size="2xl" name="Charan" />

        <Heading as="h4" size="md" noOfLines={1}>
          {greeting}
        </Heading>
      </VStack>
      <h1 className="font-display text-display-lg-mobile md:text-display-lg text-center">
        {bio1}
        <br />
        {bio2}
      </h1>
    </VStack>
  </FullScreenSection>
);

export default LandingSection;
