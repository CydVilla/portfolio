import {
  Box,
  Button,
  Code,
  Container,
  Heading,
  HStack,
  Link,
  ListItem,
  Tag,
  Text,
  UnorderedList,
} from '@chakra-ui/react';
import { Fragment } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { Navigate, Link as RouterLink, useParams } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import formatDate from '../utils/formatDate';
import { articles, type ArticleBlock } from '../data/articles';

// Renders **bold** spans inside article text
const renderInline = (text: string) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <Text as="strong" key={i}>
        {part.slice(2, -2)}
      </Text>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );

const ArticleBlockView = ({ block }: { block: ArticleBlock }) => {

  switch (block.type) {
    case 'heading':
      return (
        <Heading as="h2" size="md" mt={10} mb={4}>
          {block.text}
        </Heading>
      );
    case 'paragraph':
      return (
        <Text color="gray.700" fontSize="lg" lineHeight="tall" mb={5}>
          {renderInline(block.text)}
        </Text>
      );
    case 'list':
      return (
        <UnorderedList spacing={3} mb={5} pl={4}>
          {block.items.map((item, i) => (
            <ListItem key={i} color="gray.700" fontSize="lg" lineHeight="tall">
              {renderInline(item)}
            </ListItem>
          ))}
        </UnorderedList>
      );
    case 'code':
      return (
        <Code
          display="block"
          whiteSpace="pre"
          overflowX="auto"
          p={4}
          mb={5}
          borderRadius="md"
          bg="gray.100"
          fontSize="sm"
        >
          {block.code}
        </Code>
      );
    case 'quote':
      return (
        <Box
          as="blockquote"
          borderLeft="4px solid"
          borderColor="brand.500"
          pl={4}
          mb={5}
          fontStyle="italic"
        >
          <Text color="gray.700" fontSize="lg" lineHeight="tall">
            {renderInline(block.text)}
          </Text>
        </Box>
      );
    case 'cta':
      return (
        <Button
          as={Link}
          href={block.href}
          isExternal
          size="lg"
          mb={5}
          _hover={{ textDecoration: 'none', bg: 'brand.600' }}
        >
          {block.text}
        </Button>
      );
  }
};

// Clamps text to a meta-description-friendly length at a word boundary
const clampDescription = (text: string, max = 155) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

const BlogPost = () => {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);
  usePageMeta(
    article ? `${article.title} | Cyd Villavicencio` : 'Cyd Villavicencio | Blog & Writing',
    article ? clampDescription(article.excerpt) : undefined
  );

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <Box as="section" py={20}>
      <Container maxW="container.md">
        <Button
          as={RouterLink}
          to="/blog"
          leftIcon={<FaArrowLeft />}
          variant="ghost"
          size="sm"
          mb={8}
        >
          All posts
        </Button>
        <Box as="article">
          <HStack spacing={2} mb={4} flexWrap="wrap">
            {article.tags.map((tag) => (
              <Tag key={tag} size="sm" colorScheme="blue" variant="subtle">
                {tag}
              </Tag>
            ))}
          </HStack>
          <Heading as="h1" size="xl" mb={4}>
            {article.title}
          </Heading>
          <Text fontSize="xl" color="gray.600" mb={4}>
            {article.subtitle}
          </Text>
          <Text fontSize="sm" color="gray.500" mb={10}>
            {formatDate(article.date)}
            {article.updated && ` (updated ${formatDate(article.updated)})`} &middot;{' '}
            {article.readTime} &middot; Cyd Villavicencio
          </Text>
          {article.content.map((block, i) => (
            <ArticleBlockView key={i} block={block} />
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default BlogPost;
