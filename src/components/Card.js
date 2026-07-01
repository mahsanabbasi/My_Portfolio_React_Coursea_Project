import { Box, Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.
  return (
    <VStack      
     align="flex-start"
      backgroundColor="white"
      color="black"
      borderRadius="xl"
      overflow="hidden"
      spacing={4}>
    <Image 
      src= {imageSrc}
      width="100%"
      height="360px"
      objectFit="cover"
      roundedBottom = "xl"
/>

       <VStack
        align="flex-start"
        spacing={3}
        p={4}
      >
        <Heading size="md">{title}</Heading>
        <Text>{description}</Text>     
    
    <HStack spacing = {2}>
      <Text fontWeight = "bold">See More</Text>      
    <FontAwesomeIcon icon={faArrowRight} size="1x" />
    </HStack>
    </VStack>
    </VStack>
  );
};

export default Card;
