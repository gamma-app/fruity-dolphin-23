import { SearchIcon, Icon } from '@chakra-ui/icons'

import {
  Box,
  Fade,
  Center,
  Image,
  Grid,
  GridItem,
  Text,
  Link,
  Skeleton,
  Tooltip,
} from '@chakra-ui/react'
import { faExternalLinkAlt } from '@fortawesome/pro-light-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState, useEffect, useRef } from 'react'

const UnsplashImageGridItem = ({
  image,
  imageBaseUrl,
  currentBackgroundImageBaseUrl,
}) => {
  const [hover, setHover] = useState(false)
  return (
    <GridItem key={image.id}>
      <Box
        pos="relative"
        _hover={{ shadow: 'outline' }}
        borderRadius="base"
        transition="box-shadow .2s ease"
        cursor="pointer"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <Fade in={imageBaseUrl === currentBackgroundImageBaseUrl}>
          <Box
            pointerEvents="none"
            color="white"
            pos="absolute"
            inset={0}
            bg="rgba(0,0,0,.5)"
            borderRadius="base"
          >
            <Center h="100%" w="100%">
              <FontAwesomeIcon icon={'check'} />
            </Center>
          </Box>
        </Fade>
        <Image
          src={image.thumbnailUrl}
          borderRadius="base"
          h="80px"
          w="100%"
          fit="cover"
          fallback={
            <GridItem>
              <Skeleton height="80px" borderRadius="base" />
            </GridItem>
          }
          opacity={1}
        ></Image>
        <Box
          left={0}
          right={0}
          bottom={0}
          p={2}
          pos="absolute"
          target="_blank"
          rel="noopener noreferrer"
          href={image.attributionUrl}
          color="white"
          fontSize="xs"
          noOfLines={1}
          bg="linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%)"
          borderBottomRadius="base"
          opacity={hover ? 1 : 0}
          transitionProperty="common"
          transitionDuration="normal"
        >
          <Tooltip label={<Text>View Photo Source</Text>}>
            <Link mr={1} opacity={0} _groupHover={{ opacity: 1 }}>
              <FontAwesomeIcon transform="shrink-4" icon={faExternalLinkAlt} />
            </Link>
          </Tooltip>
          {image.credit}
        </Box>
      </Box>
    </GridItem>
  )
}

export const UnsplashImageGrid = ({
  currentBackgroundImage,
  onImageClick,
  searchQuery,
  maxImages,
  columns,
}) => {
  const [imageResults, setImageResults] = useState([])
  const imageSearchHandler = `https://api.dev.gamma.app/images/search?count=${maxImages}&query=`

  const fetchBackgroundImages = async () => {
    setImageResults('loading')
    const req = await fetch(imageSearchHandler + searchQuery)
    const res = await req.json()
    setImageResults(res.result)
  }

  let currentBackgroundImageBaseUrl
  if (currentBackgroundImage)
    currentBackgroundImageBaseUrl = currentBackgroundImage.split('?')[0]

  const generateImageGrid = () => {
    let gridItems = []
    const templateColumns = 'repeat(' + columns + ', 10fr)'
    if (imageResults !== 'loading') {
      imageResults.map((image) => {
        const imageBaseUrl = image.imageUrl.split('?')[0]
        gridItems.push(
          <UnsplashImageGridItem
            image={image}
            imageBaseUrl={imageBaseUrl}
            currentBackgroundImageBaseUrl={currentBackgroundImageBaseUrl}
          />
        )
      })
    } else {
      gridItems = [...Array(maxImages)].map((e, i) => (
        <GridItem>
          <Skeleton height="80px" borderRadius="base" />
        </GridItem>
      ))
    }

    return (
      <Box>
        {imageResults.length > 0 && (
          <Grid
            gap={4}
            templateColumns={templateColumns}
            style={{ scrollbarColor: 'red yellow' }}
          >
            {gridItems}
          </Grid>
        )}
        {imageResults.length === 0 && (
          <Box width="100%" textAlign="center" padding="10px">
            <Text style={{ color: 'gray' }}>
              No images found for "{searchQuery}"
            </Text>
          </Box>
        )}
      </Box>
    )
  }

  useEffect(() => {
    fetchBackgroundImages()
  }, [searchQuery])

  return generateImageGrid()
}
