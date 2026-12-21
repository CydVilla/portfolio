import { Box, Container, Heading, SimpleGrid } from '@chakra-ui/react';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

const Projects = () => (
  <Box as="section" py={20}>
    <Container maxW="container.xl">
      <Heading as="h1" size="xl" textAlign="center" mb={12}>
        Projects
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </SimpleGrid>
    </Container>
  </Box>
);

export default Projects;
