import { Search2Icon, SearchIcon } from '@chakra-ui/icons'

import {
  Box,
  Flex,
  Input,
  InputGroup,
  Button,
  InputLeftElement,
  InputRightElement,
  Tooltip,
  Text,
  HStack,
} from '@chakra-ui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState, useEffect, useRef } from 'react'

import { UnsplashImageGrid } from './UnsplashImageGrid'

export const Background = ({
  changeBackgroundImage,
  currentBackgroundImage,
  defaultQuery = 'wallpapers',
}) => {
  const [searchQuery, setSearchQuery] = useState(defaultQuery)
  const [uploaderVisible, toggleUploaderVisibility] = useState(false)

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      setSearchQuery(event.target.value)
    }
  }

  const showFileBrowser = () => {
    toggleUploaderVisibility(true)
  }

  return (
    <Flex direction="column" flex="1" className="background-image-picker">
      <InputGroup size="md" mb={4}>
        <InputLeftElement
          pointerEvents="none"
          children={<SearchIcon color="gray.500" />}
        />

        <Input placeholder="Find an image" onKeyDown={handleKeyDown} />
        <InputRightElement w="85px">
          <HStack>
            <Tooltip label="Upload image">
              <Button variant="plain" size="xs" onClick={showFileBrowser}>
                <FontAwesomeIcon icon={faUpload} />
              </Button>
            </Tooltip>

            <Tooltip label="Add image from url">
              <Button variant="plain" size="xs">
                <FontAwesomeIcon icon={faLink} />
              </Button>
            </Tooltip>
          </HStack>
        </InputRightElement>
      </InputGroup>
      <Box>
        <UnsplashImageGrid
          onImageClick={changeBackgroundImage}
          currentBackgroundImage={currentBackgroundImage}
          searchQuery={searchQuery}
          maxImages={16}
          columns={2}
        />
      </Box>
      <Box width="100%" textAlign="center" padding="10px" paddingTop="30px">
        <Text fontSize="sm" color="gray.500">
          Photos from{' '}
          <a
            href="https://unsplash.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'underline' }}
          >
            Unsplash
          </a>
        </Text>
      </Box>
    </Flex>
  )
}
