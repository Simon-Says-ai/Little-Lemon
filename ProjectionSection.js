import React from "react";
import { Box, Heading, SimpleGrid, Text, VStack, Image, Card, CardBody, CardFooter, Button } from "@chakra-ui/react";

const projects = [
  {
    title: "React Space",
    description: "Handy tool belt to create amazing AR components in a React app.",
    getImageSrc: () => "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
  },
  {
    title: "React Infinite Scroll",
    description: "A scrollable bottom sheet with virtualisation support.",
    getImageSrc: () => "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
  },
  {
    title: "Photo Gallery",
    description: "A One-stop shop for photographers to share and monetize their photos.",
    getImageSrc: () => "https://images.unsplash.com/photo-1554048612-387768052bf7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
  },
  {
    title: "Event Planner",
    description: "A mobile application for leisure seekers to discover unique events and activities.",
    getImageSrc: () => "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
  },
];

const ProjectsSection = () => {
  return (
    <Box backgroundColor="#14532d" p={16} id="projects-section">
      <Heading as="h1" color="white" mb={8}>
        Featured Projects
      </Heading>
      <SimpleGrid columns={[1, null, 2]} spacing={8}>
        {projects.map((project) => (
          <Card key={project.title} borderRadius="xl" overflow="hidden" backgroundColor="white">
             <Image src={project.getImageSrc()} alt={project.title} height="250px" objectFit="cover" />
             <CardBody>
                <Heading size="md" mb={2}>{project.title}</Heading>
                <Text color="gray.600">{project.description}</Text>
             </CardBody>
             <CardFooter>
                 <Text fontWeight="bold" cursor="pointer">See more →</Text>
             </CardFooter>
          </Card>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default ProjectsSection;