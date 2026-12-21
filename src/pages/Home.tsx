import {
  Box,
  Button,
  Container,
  Heading,
  Image,
  Link,
  SimpleGrid,
  Stack,
  Text,
  VStack,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import StellaFrameWidget from '../components/StellaFrameWidget';
import { photos } from '../data/photos';
import { projects } from '../data/projects';

const services = [
  {
    title: 'Business Websites',
    description: 'Mobile-friendly sites for small businesses, with your reviews and contact details up front.',
  },
  {
    title: 'Portfolio Sites',
    description: 'Personal sites for creatives, freelancers and professionals.',
  },
  {
    title: 'Custom Web Apps',
    description: 'Web apps, landing pages and redesigns.',
  },
];

const Home = () => (
  <Box>
    <Box as="section" bg="white" py={20}>
      <Container maxW="container.xl">
        <VStack spacing={8} textAlign="center">
          <Heading
            as="h1"
            size="2xl"
            bgGradient="linear(to-r, brand.500, brand.700)"
            bgClip="text"
          >
            Hi, I'm Cyd Villavicencio
          </Heading>
          <Text fontSize="xl" color="gray.600" maxW="2xl">
            I'm a full-stack developer in Boston. I build iPhone apps, web products and developer
            tools, and websites for small businesses.
          </Text>
          <Stack direction={{ base: 'column', sm: 'row' }} spacing={4}>
            <Button as={RouterLink} to="/projects" size="lg" colorScheme="brand">
              View My Work
            </Button>
            <Button as={RouterLink} to="/contact" size="lg" variant="outline" colorScheme="brand">
              Get in Touch
            </Button>
          </Stack>
        </VStack>
      </Container>
    </Box>

    <Box as="section" py={20}>
      <Container maxW="container.xl">
        <VStack spacing={12}>
          <Heading as="h2" size="xl" textAlign="center">
            Featured Projects
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </SimpleGrid>
          <Button as={RouterLink} to="/projects" size="lg" colorScheme="brand" variant="outline">
            See All Projects
          </Button>
        </VStack>
      </Container>
    </Box>

    <Box as="section" bg="white" py={20}>
      <Container maxW="container.xl">
        <VStack spacing={10}>
          <VStack spacing={4} textAlign="center" maxW="3xl">
            <Heading as="h2" size="xl">
              StellaFrame, Live
            </Heading>
            <Text fontSize="lg" color="gray.600">
              This is a real{' '}
              <Link href="https://stellaframe.com" isExternal color="brand.700">
                StellaFrame
              </Link>{' '}
              widget, the same one that shows Get Morganized's Google reviews on{' '}
              <Link href="https://getmorganizedtoday.com/" isExternal color="brand.700">
                their website
              </Link>
              .
            </Text>
          </VStack>
          <StellaFrameWidget id="wgt_gcf177fbll0q" kind="reviews" />
        </VStack>
      </Container>
    </Box>

    <Box as="section" py={20}>
      <Container maxW="container.xl">
        <VStack spacing={12}>
          <Heading as="h2" size="xl" textAlign="center">
            Websites I Can Build for You
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} width="100%">
            {services.map((service) => (
              <Box
                key={service.title}
                bg="white"
                border="1px"
                borderColor="gray.200"
                borderRadius="lg"
                p={8}
              >
                <Heading as="h3" size="md" mb={4}>
                  {service.title}
                </Heading>
                <Text color="gray.600">{service.description}</Text>
              </Box>
            ))}
          </SimpleGrid>
          <Button as={RouterLink} to="/contact" size="lg" colorScheme="brand">
            Start a Project
          </Button>
        </VStack>
      </Container>
    </Box>

    <Box as="section" bg="white" py={20}>
      <Container maxW="container.xl">
        <VStack spacing={12}>
          <VStack spacing={4} textAlign="center" maxW="3xl">
            <Heading as="h2" size="xl">
              Photography
            </Heading>
            <Text fontSize="lg" color="gray.600">
              I also shoot portraits, events and close-up detail.
            </Text>
          </VStack>
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={6} width="100%">
            {photos.slice(0, 4).map((photo) => (
              <Image
                key={photo.id}
                src={photo.thumb}
                alt={photo.alt}
                width="100%"
                height="220px"
                objectFit="cover"
                borderRadius="lg"
                boxShadow="md"
                loading="lazy"
              />
            ))}
          </SimpleGrid>
          <Button as={RouterLink} to="/photography" size="lg" colorScheme="brand" variant="outline">
            View the Gallery
          </Button>
        </VStack>
      </Container>
    </Box>
  </Box>
);

export default Home;
