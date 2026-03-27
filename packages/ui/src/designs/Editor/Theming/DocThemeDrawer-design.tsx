import { CheckIcon } from '@chakra-ui/icons'
import React, { useState, useEffect, useRef } from 'react'

import {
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
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItemOption,
  MenuOptionGroup,
  DrawerHeader,
  DrawerCloseButton,
  SimpleGrid,
  Flex,
  Text,
  Link,
  FormControl,
} from '@chakra-ui/react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Background } from './Background-design'
import { ColorPicker } from './ColorPicker-design'
import { isDecorator } from 'typescript'

export const ThemePreview = ({
  themeKey,
  theme,
  name,
  isChecked,
  isDark,
  setTheme,
  isContained,
}) => {
  return (
    <Box
      tabIndex={0}
      p={2}
      borderRadius="md"
      transitionProperty="common"
      transitionDuration="normal"
      _focus={{
        boxShadow: 'outline',
      }}
      outline="none"
      onClick={() => setTheme(themeKey)}
      _hover={{
        bg: 'orchid.50',
      }}
    >
      <Box
        cursor="pointer"
        borderWidth="1px"
        borderRadius="md"
        boxShadow="sm"
        _checked={{
          bg: isDark ? 'indigo.700' : 'indigo.50',
          borderColor: isDark ? 'indigo.200' : 'indigo.400',
        }}
        _focus={{
          boxShadow: 'outline',
        }}
        p={2}
        transitionProperty="common"
        transitionDuration="normal"
        {...theme}
      >
        <Box
          bg={isContained ? 'rgba(255,255,255,.85)' : ''}
          p={2}
          borderRadius="base"
        >
          <Text noOfLines={1} fontSize="md" fontWeight="bold">
            Heading
          </Text>
          <Text fontSize="sm" noOfLines="3">
            Paragraph
          </Text>
        </Box>
      </Box>
      <Flex align="center" mt={1}>
        {isChecked && <CheckIcon w={3} mr={1} />}
        <Text fontSize="sm">{name}</Text>
      </Flex>
    </Box>
  )
}

const themes = {
  basicLight: {
    name: 'Simple Light',
    isDark: false,
    bg: 'white',
    color: 'gray.800',
  },
  basicDark: {
    name: 'Simple Dark',
    isDark: true,
    bg: 'gray.800',
    color: 'white',
  },
  textBook: {
    name: 'Textbook',
    isDark: false,
    bg: 'linen.300',
    color: 'gray.700',
    fontFamily: 'Georgia, sans-serif',
  },
  flora: {
    name: 'Monstera',
    isDark: false,
    isContained: true,
    bg: 'url(https://images.unsplash.com/photo-1525498128493-380d1990a112?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1575&q=80)',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    color: 'linen.800',
    fontFamily: 'Gill Sans',
  },
}

export const ThemePicker = () => {
  const [theme, setTheme] = useState('basicLight')

  return (
    <SimpleGrid columns={1} spacing={0}>
      {Object.entries(themes).map(([key, value]) => {
        return (
          <ThemePreview
            themeKey={key}
            name={themes[key].name}
            isDark={themes[key].isDark}
            isContained={themes[key].isContained}
            theme={themes[key]}
            isChecked={theme === key}
            setTheme={setTheme}
          ></ThemePreview>
        )
      })}
    </SimpleGrid>
  )
}

export const DocThemeDrawer = ({
  background,
  setBackground,
  isOpen,
  onOpen,
  onClose,
}) => {
  const [backgroundMode, setBackgroundMode] = useState('Solid color')
  const btnRef = React.useRef(undefined)

  return (
    <Drawer
      trapFocus={false}
      isOpen={true}
      placement="right"
      onClose={onClose}
      finalFocusRef={btnRef}
      size="xs"
    >
      <DrawerContent>
        <DrawerCloseButton />
        <DrawerHeader>Theme</DrawerHeader>
        <DrawerBody>
          <Tabs variant="soft-rounded" size="sm" isFitted defaultIndex={0}>
            <TabList>
              <Tab>
                <Box mr={2}>
                  <FontAwesomeIcon icon={faSwatchbook} />
                </Box>{' '}
                Themes
              </Tab>
              <Tab>
                <Box mr={2} d="inline-block">
                  <FontAwesomeIcon icon={faFillDrip} />
                </Box>{' '}
                Background
              </Tab>
            </TabList>
            <TabPanels>
              <TabPanel p={0} pb={1} mt={4}>
                <ThemePicker />
              </TabPanel>
              <TabPanel p={0} pb={1} mt={4}>
                <Menu closeOnSelect={true} closeOnBlur={true}>
                  <MenuButton
                    w="100%"
                    borderRadius="base"
                    textAlign="left"
                    as={Button}
                    size="md"
                    variant="outline"
                    rightIcon={<FontAwesomeIcon icon={faChevronDown} />}
                  >
                    {backgroundMode}
                  </MenuButton>
                  <MenuList zIndex="99">
                    <MenuOptionGroup
                      title="Background"
                      type="radio"
                      onChange={(value) => {
                        setBackgroundMode(value)
                      }}
                      defaultValue={backgroundMode}
                    >
                      <MenuItemOption value="Solid color">
                        Solid color
                      </MenuItemOption>
                      <MenuItemOption value="Image">Image</MenuItemOption>
                      <MenuItemOption value="None">None</MenuItemOption>
                    </MenuOptionGroup>
                  </MenuList>
                </Menu>
                <Box my={4} h="1px" bg="gray.200" mx={-6} />
                {backgroundMode === 'Solid color' && <ColorPicker />}
                {backgroundMode === 'Image' && <Background />}
              </TabPanel>
            </TabPanels>
          </Tabs>
        </DrawerBody>

        <DrawerFooter>
          <Button w="100%" variant="solid" onClick={onClose}>
            Done
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
