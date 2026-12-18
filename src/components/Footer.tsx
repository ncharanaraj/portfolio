import ProfileLinks from "./ProfileLinks";
import { Box, Flex } from "@chakra-ui/react";

const Footer = ({
  reset,
  followsSystem,
}: {
  reset: () => void;
  followsSystem: boolean;
}) => {
  return (
    <Box backgroundColor="var(--color-panel)">
      <footer>
        <Flex
          margin="0 auto"
          px={2}
          color="var(--color-ink)"
          gap={3}
          justifyContent="center"
          alignItems="center"
          maxWidth="1024px"
          minHeight={16}
          wrap="wrap"
          py={2}
        >
          <p>Charan • © {new Date().getFullYear()}</p>
          <ProfileLinks />
          <button
            type="button"
            className="theme-control"
            onClick={reset}
            disabled={followsSystem}
          >
            {followsSystem ? "System theme" : "Use system theme"}
          </button>
        </Flex>
      </footer>
    </Box>
  );
};
export default Footer;
