import React from "react";
import { Avatar, Heading, VStack } from "@chakra-ui/react";

const greeting = "Hello, I am Pete!";
const bio1 = "A frontend developer";
const bio2 = "specialised in React";

const LandingSection = () => (
  <VStack
    backgroundColor="#2A4365"
    id="landing-section"
    height="100vh"
    alignItems="center"
    justifyContent="center"
    spacing={8} // Space between items
  >
    <Avatar src="https://i.pravatar.cc/150?img=7" size="2xl" />
    <Heading as="h4" size="md" color="white">
      {greeting}
    </Heading>
    <VStack spacing={4}>
      <Heading as="h1" size="3xl" color="white">
        {bio1}
      </Heading>
      <Heading as="h1" size="3xl" color="white">
        {bio2}
      </Heading>
    </VStack>
  </VStack>
);

export default LandingSection;