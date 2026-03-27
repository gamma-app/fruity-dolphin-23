import React, { useState, useEffect, useRef } from 'react'

import {
  Divider,
  InputGroup,
  InputRightElement,
  Fade,
  FormControl,
  FormLabel,
  Switch,
  SimpleGrid,
  useRadioGroup,
  useRadio,
  useColorModeValue,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerContent,
  Box,
  Flex,
  Text,
  Stack,
  Button,
  Tooltip,
  Spacer,
  Menu,
  MenuButton,
  MenuList,
  MenuItemOption,
  MenuOptionGroup,
  Input,
  DrawerHeader,
  DrawerCloseButton,
} from '@chakra-ui/react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { ColorCollections } from './ColorCollections-design'

const ColorButton = ({
  hex,
  name,
  scheme,
  collection,
  setBackground,
  isSelected,
}) => {
  const hexCode = '#' + hex

  return (
    <Flex
      as={Button}
      align="center"
      w="100%"
      bg={hexCode}
      cursor="pointer"
      borderRadius={4}
      _hover={{ shadow: 'outline', bg: hexCode }}
      transition="box-shadow .2s ease"
      color="white"
      p={3}
      py={6}
      onClick={() => {
        setBackground({ color: hexCode, scheme, collection })
      }}
    >
      <Text
        fontSize="xs"
        fontWeight="bold"
        color={scheme === 'dark' ? 'gray.700' : 'white'}
      >
        {name}
      </Text>
      <Spacer />
      <Fade in={isSelected}>
        <Box color={scheme === 'dark' ? 'gray.700' : 'white'}>
          <FontAwesomeIcon icon={'check'} />
        </Box>
      </Fade>
    </Flex>
  )
}

export const ColorPicker = ({ background, setBackground }) => {
  const [selectedColorCollection, setSelectedColorCollection] = useState(
    background?.collection || 'Monterey Bay'
  )
  const colorList = ColorCollections[selectedColorCollection].map((color) => (
    <ColorButton
      collection={selectedColorCollection}
      setBackground={setBackground}
      {...color}
      isSelected={background?.color === '#' + color.hex}
    />
  ))

  return (
    <>
      <FormLabel fontSize="sm">Custom color</FormLabel>
      <InputGroup size="md" mb={3}>
        <Input
          placeholder="#000000"
          value={background?.color && background.color.slice(1)}
          textTransform="uppercase"
          fontFamily={`"SFMono-Regular",
          Consolas,
          "Liberation Mono",
          Menlo,
          Courier,
          monospace;
      `}
        />
        <InputRightElement>
          <Tooltip label="Color Picker">
            <Button
              size="xs"
              borderRadius="5px"
              bg={`${background?.color}`}
              _hover={{ bg: 'auto' }}
            ></Button>
          </Tooltip>
        </InputRightElement>
      </InputGroup>
      <FormLabel fontSize="sm">Theme swatches</FormLabel>
      <Stack mt={3}>{colorList}</Stack>
    </>
  )
}
