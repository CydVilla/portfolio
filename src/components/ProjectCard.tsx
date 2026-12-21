import { Box, Heading, Image, Link, Stack, Tag, Text, Wrap } from '@chakra-ui/react';
import { type Project } from '../data/projects';

const ProjectCard = ({ title, description, image, tags, githubUrl, liveUrl }: Project) => (
  <Box
    bg="white"
    borderRadius="lg"
    overflow="hidden"
    border="1px"
    borderColor="gray.200"
    transition="transform 0.2s"
    _hover={{ transform: 'translateY(-5px)' }}
  >
    <Image
      src={image}
      alt={`${title} screenshot`}
      width="100%"
      sx={{ aspectRatio: '16 / 10' }}
      objectFit="cover"
      loading="lazy"
    />
    <Stack p={6} spacing={4}>
      <Heading as="h3" size="md">
        {title}
      </Heading>
      <Text color="gray.600">{description}</Text>
      <Wrap spacing={2}>
        {tags.map((tag) => (
          <Tag key={tag} size="sm" colorScheme="brand">
            {tag}
          </Tag>
        ))}
      </Wrap>
      <Stack direction="row" spacing={4}>
        {liveUrl && (
          <Link href={liveUrl} isExternal color="brand.700" aria-label={`Visit ${title}`}>
            Visit
          </Link>
        )}
        {githubUrl && (
          <Link href={githubUrl} isExternal color="brand.700" aria-label={`${title} on GitHub`}>
            GitHub
          </Link>
        )}
      </Stack>
    </Stack>
  </Box>
);

export default ProjectCard;
