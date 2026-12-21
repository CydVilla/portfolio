import { Box, Button, Container, Heading, Stack, Text, VStack } from '@chakra-ui/react';
import { FaEnvelope, FaLinkedin } from 'react-icons/fa';

const Contact = () => (
  <Box as="section" py={20}>
    <Container maxW="container.md">
      <VStack spacing={8} textAlign="center">
        <Heading as="h1" size="xl">
          Get in Touch
        </Heading>
        <Text fontSize="lg" color="gray.600">
          For a website, an app or a photo shoot, send me a message with what you need and when you
          need it.
        </Text>
        <Stack direction={{ base: 'column', sm: 'row' }} spacing={4}>
          <Button as="a" href="mailto:villacv@gmail.com" leftIcon={<FaEnvelope />} size="lg" colorScheme="brand">
            villacv@gmail.com
          </Button>
          <Button
            as="a"
            href="https://www.linkedin.com/in/cyd-villa/"
            target="_blank"
            rel="noopener noreferrer"
            leftIcon={<FaLinkedin />}
            size="lg"
            variant="outline"
            colorScheme="brand"
          >
            LinkedIn
          </Button>
        </Stack>
      </VStack>
    </Container>
  </Box>
);

export default Contact;
