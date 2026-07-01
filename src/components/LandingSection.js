import React from "react";
import { Avatar, Heading, VStack, Text, Image } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";
import myImage from "../images/AhsanAbasi.jpeg";

const greeting = "Hello, I am Ahsan Abbasi!";
const bio1 = "A frontend developer";
const bio2 = "specialised in React";
const imgUrl = "https://i.pravatar.cc/150?img=7"
// Implement the UI for the LandingSection component according to the instructions.
// Use a combination of Avatar, Heading and VStack components.
const LandingSection = () => (
  <FullScreenSection
    justifyContent="center"
    alignItems="center"
    isDarkBackground
    backgroundColor="#2A4365"
  >
     <VStack spacing={4}>

        <Image
    src={myImage}
    boxSize="150px"
    borderRadius="full"
    fit="null"
    alt="Ahsan Abbasi"
  />
            <Heading size="sm">
        {greeting}
      </Heading>
      <Heading size= "3xl">{bio1}</Heading>
      <Heading size= "3xl">{bio2}</Heading>
      </VStack>

  </FullScreenSection>
);

export default LandingSection;

