import { Box, Container, Heading, Image, Link, Stack, Tag, Text, VStack, Wrap } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';

const skills = [
  'TypeScript',
  'React',
  'Node.js',
  'Swift & SwiftUI',
  'PostgreSQL',
  'Cloudflare Workers',
  'MCP servers',
  'Git',
];

const About = () => (
  <Box as="section" py={20}>
    <Container maxW="container.lg">
      <VStack spacing={12} align="stretch">
        <Heading as="h1" size="xl">
          About Me
        </Heading>
        <Stack direction={{ base: 'column', md: 'row' }} spacing={8} align={{ base: 'center', md: 'start' }}>
          <Image
            src="/assets/profile.jpg"
            alt="Cyd Villavicencio"
            borderRadius="full"
            boxSize="200px"
            objectFit="cover"
            boxShadow="lg"
            border="4px solid"
            borderColor="brand.500"
          />
          <VStack align="start" spacing={4} flex={1} fontSize="lg" color="gray.600">
            <Text>
              I'm a full-stack developer in Boston. I build and run my own products, including{' '}
              <Link href="https://cooketario.app" isExternal color="brand.700">
                Cooketario
              </Link>
              , a family cookbook app for iPhone, and{' '}
              <Link href="https://stellaframe.com" isExternal color="brand.700">
                StellaFrame
              </Link>
              , which makes widgets for websites. I also build websites for small businesses.
            </Text>
            <Text>
              Away from the keyboard I shoot portraits, events and close-up work with a Canon EOS
              M6 Mark II.{' '}
              <Link as={RouterLink} to="/photography" color="brand.700">
                See the gallery
              </Link>
              .
            </Text>
          </VStack>
        </Stack>
        <Box>
          <Heading as="h2" size="lg" mb={6}>
            Skills
          </Heading>
          <Wrap spacing={3}>
            {skills.map((skill) => (
              <Tag key={skill} size="lg" colorScheme="brand">
                {skill}
              </Tag>
            ))}
          </Wrap>
        </Box>
      </VStack>
    </Container>
  </Box>
);

export default About;
