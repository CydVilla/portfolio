import { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Icon,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { FaCamera, FaLeaf, FaUserFriends } from 'react-icons/fa';
import usePageMeta from '../hooks/usePageMeta';
import PhotoGrid from '../components/PhotoGrid';
import PhotoLightbox from '../components/PhotoLightbox';
import { photoCategories, photos, type PhotoCategory } from '../data/photos';

const services = [
  {
    name: 'Portraits & Headshots',
    icon: FaUserFriends,
    detail:
      'Natural light sessions for individuals, couples and professional headshots, on location or at home.',
  },
  {
    name: 'Events',
    icon: FaCamera,
    detail:
      'Unobtrusive documentary coverage of gatherings, parties and nights out, including low light venues.',
  },
  {
    name: 'Nature & Detail',
    icon: FaLeaf,
    detail:
      'Close focus work on wildlife, plants and small objects, useful for product listings and prints alike.',
  },
];

type Filter = 'All' | PhotoCategory;

/** How many photos to render before the "Show More" button appears. */
const PAGE_SIZE = 9;

const Photography = () => {
  usePageMeta(
    'Cyd Villavicencio | Photography',
    'Photography by Cyd Villavicencio: portraits, event coverage, and close focus work. Sessions and prints can be booked directly.'
  );
  const [filter, setFilter] = useState<Filter>('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);


  const filteredPhotos = useMemo(
    () => (filter === 'All' ? photos : photos.filter((photo) => photo.category === filter)),
    [filter],
  );

  // The rendered grid is a prefix of filteredPhotos, so grid indexes and
  // lightbox indexes line up and the lightbox can page through the whole filter.
  const visiblePhotos = filteredPhotos.slice(0, visibleCount);
  const hasMore = filteredPhotos.length > visiblePhotos.length;

  const countFor = (option: Filter) =>
    option === 'All'
      ? photos.length
      : photos.filter((photo) => photo.category === option).length;

  const handleFilter = (next: Filter) => {
    setActiveIndex(null);
    setVisibleCount(PAGE_SIZE);
    setFilter(next);
  };

  return (
    <Box>
      {/* Intro Section */}
      <Box as="section" bg="white" py={20}>
        <Container maxW="container.xl">
          <VStack spacing={8} align="center" textAlign="center">
            <Heading
              as="h1"
              size="2xl"
              bgGradient="linear(to-r, brand.500, brand.700)"
              bgClip="text"
            >
              Photography
            </Heading>
            <Text fontSize="xl" color="gray.600" maxW="2xl">
              Portraits, events and the small details most people walk past, all shot on a Canon
              EOS M6 Mark II.
            </Text>
            <Button as={RouterLink} to="/contact" size="lg" colorScheme="brand">
              Book a Shoot
            </Button>
          </VStack>
        </Container>
      </Box>

      {/* Gallery Section */}
      <Box as="section" py={20} bg="gray.50">
        <Container maxW="container.xl">
          <VStack spacing={10}>
            <Heading as="h2" size="xl" textAlign="center">
              Selected Work
            </Heading>

            <HStack spacing={3} flexWrap="wrap" justify="center">
              {(['All', ...photoCategories] as Filter[])
                .filter((option) => countFor(option) > 0)
                .map((option) => (
                  <Button
                    key={option}
                    size="sm"
                    variant={filter === option ? 'solid' : 'outline'}
                    colorScheme="brand"
                    onClick={() => handleFilter(option)}
                    aria-pressed={filter === option}
                    mb={2}
                  >
                    {option} ({countFor(option)})
                  </Button>
                ))}
            </HStack>

            <PhotoGrid photos={visiblePhotos} onSelect={setActiveIndex} />

            {hasMore && (
              <Button
                size="lg"
                variant="outline"
                colorScheme="brand"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              >
                Show More ({filteredPhotos.length - visiblePhotos.length} left)
              </Button>
            )}

            <Text fontSize="sm" color="gray.600">
              Select a photo to view it larger, then use the arrow keys to move through the set.
            </Text>
          </VStack>
        </Container>
      </Box>

      {/* Services Section */}
      <Box as="section" py={20}>
        <Container maxW="container.xl">
          <VStack spacing={12}>
            <VStack spacing={4} textAlign="center">
              <Heading as="h2" size="xl">
                What I Shoot
              </Heading>
              <Text color="gray.600" maxW="2xl">
                Every set is edited and delivered in full resolution. Prints are available too.
              </Text>
            </VStack>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} w="100%">
              {services.map((service) => (
                <Box
                  key={service.name}
                  p={8}
                  bg="white"
                  borderRadius="lg"
                  boxShadow="md"
                  textAlign="center"
                >
                  <Icon as={service.icon} w={10} h={10} color="brand.500" mb={4} />
                  <Heading as="h3" size="md" mb={3}>
                    {service.name}
                  </Heading>
                  <Text color="gray.600">{service.detail}</Text>
                </Box>
              ))}
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      <PhotoLightbox
        photos={filteredPhotos}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </Box>
  );
};

export default Photography;
