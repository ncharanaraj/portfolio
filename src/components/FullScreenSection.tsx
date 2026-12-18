import { VStack, type StackProps } from "@chakra-ui/react";

const FullScreenSection = ({
  children,
  backgroundColor,
  ...boxProps
}: StackProps) => {
  return (
    <VStack backgroundColor={backgroundColor} color="var(--color-ink)">
      <VStack maxWidth="1280px" minHeight="100vh" {...boxProps}>
        {children}
      </VStack>
    </VStack>
  );
};

export default FullScreenSection;
