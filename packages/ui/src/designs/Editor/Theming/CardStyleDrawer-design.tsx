import { CheckIcon } from '@chakra-ui/icons'
import React, { useState, useEffect, useRef } from 'react'

import {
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
  Menu,
  MenuButton,
  MenuList,
  MenuItemOption,
  MenuOptionGroup,
  DrawerHeader,
  DrawerCloseButton,
} from '@chakra-ui/react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Background } from './Background-design'
import { ColorPicker } from './ColorPicker-design'

const baseElementColor = 'currentColor'
const baseElementLightColor = 'currentColor'
const baseElementBorderRadius = 'sm'
const baseElementLgHeight = '6px'
const baseElementSmHeight = '3px'
const baseCardStackHeight = '28px'

const bases = {
  body: {
    name: 'Body',
    children: (
      <Stack spacing={1} h={baseCardStackHeight}>
        <Box
          h={baseElementLgHeight}
          w="50%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
        ></Box>

        <Box
          h={baseElementSmHeight}
          w="100%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
        ></Box>
        <Box
          h={baseElementSmHeight}
          w="100%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
        ></Box>
        <Box
          h={baseElementSmHeight}
          w="30%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
        ></Box>
      </Stack>
    ),
  },
  title: {
    name: 'Title',
    children: (
      <Stack align="center" spacing={1} h={baseCardStackHeight}>
        <Box
          h={baseElementLgHeight}
          w="70%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
        ></Box>
        <Box
          h={baseElementSmHeight}
          w="30%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
          opacity={0.5}
        ></Box>
      </Stack>
    ),
  },
  sectionTitle: {
    name: 'Section Title',
    children: (
      <Stack spacing={1} h={baseCardStackHeight}>
        <Box
          h={baseElementLgHeight}
          w="70%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
        ></Box>
        <Box
          h={baseElementSmHeight}
          w="30%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
        ></Box>
      </Stack>
    ),
  },
  media: {
    name: 'Media',
    children: (
      <Stack align="center" spacing={1} h={baseCardStackHeight}>
        <Flex
          h="30px"
          w="70%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
          justifyContent="center"
          align="center"
        >
          <Box
            sx={{
              filter: 'invert(1)',
            }}
          >
            <FontAwesomeIcon icon={faPlayCircle} />
          </Box>
        </Flex>
      </Stack>
    ),
  },
  emphasis: {
    name: 'Emphasis',
    children: (
      <Stack spacing={1} ml={4} h={baseCardStackHeight}>
        <Box
          h={baseElementSmHeight}
          w="70%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
        ></Box>
        <Box
          h={baseElementSmHeight}
          w="70%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
        ></Box>
        <Box
          h={baseElementSmHeight}
          w="70%"
          bg={baseElementColor}
          borderRadius={baseElementBorderRadius}
        ></Box>
        <Box
          h={baseElementSmHeight}
          w="20%"
          bg={baseElementLightColor}
          borderRadius={baseElementBorderRadius}
          opacity={0.5}
        ></Box>
      </Stack>
    ),
  },
}

const themes = {
  lightGlass: {
    name: 'Light Glass',
    isDark: false,
    isGlass: true,
    bg: 'rgba(255,255,255,.5)',
    color: 'gray.800',
    fontFamily: 'Inter',
  },
  darkGlass: {
    name: 'Dark Glass',
    isDark: true,
    isGlass: true,
    bg: 'rgba(40,40,40,.5)',
    color: 'white',
    fontFamily: 'Inter',
  },
  solid: {
    name: 'Solid Color',
    isDark: false,
    bg: 'indigo.400',
    color: 'white',
    fontFamily: 'Inter',
  },
  gradient: {
    name: 'Gradient',
    isDark: false,
    bg: 'white',
    bgGradient: 'linear(to-b, green.200, pink.500)',
    color: 'gray.800',
    fontFamily: 'Inter',
  },
}

function StyleCard(props) {
  const { getInputProps, getCheckboxProps } = useRadio(props)

  const input = getInputProps()
  const checkbox = getCheckboxProps()

  const theme = themes[props.value]
  const isDark = theme.isDark

  const baseChildren = bases[props.base].children

  let containerBackground
  if (props.value === 'solid') {
    containerBackground = theme.bg
  } else if (theme.isGlass) {
    containerBackground =
      'url(https://images.unsplash.com/photo-1498429089284-41f8cf3ffd39?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80)'
  } else if (props.value === 'transparent') {
    containerBackground =
      'url(https://images.unsplash.com/photo-1579547621706-1a9c79d5c9f1?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80)'
  } else {
    containerBackground = 'white'
  }
  return (
    <Box
      as="label"
      onClick={() => {
        props.setStyle(props.value)
      }}
      p={2}
      borderRadius="md"
      transitionProperty="common"
      transitionDuration="normal"
      _hover={{
        bg: useColorModeValue('gray.200', 'gray.600'),
      }}
      cursor="pointer"
    >
      <input {...input} />
      <Box
        {...checkbox}
        cursor="pointer"
        borderWidth="1px"
        borderRadius="md"
        boxShadow="sm"
        _checked={{
          borderColor: isDark ? 'indigo.200' : 'indigo.400',
        }}
        bg={containerBackground}
        backgroundSize="cover"
        backgroundPosition="center"
        _focus={{
          boxShadow: 'outline',
        }}
        p={2}
        transitionProperty="common"
        transitionDuration="normal"
        bgGradient={theme.bgGradient}
      >
        <Box
          p={2}
          py={3}
          bg={props.value === 'transparent' ? 'none' : theme.bg}
          borderRadius="md"
          style={
            theme.isGlass
              ? {
                  backdropFilter: 'blur(5px)',
                }
              : {}
          }
          color={theme.color}
        >
          {baseChildren}
        </Box>
      </Box>
      <Flex align="center" mt={1}>
        {props.isChecked && <CheckIcon w={3} mr={1} />}
        <Text fontSize="sm">{themes[props.value].name}</Text>
      </Flex>
    </Box>
  )
}

function StylePicker({ setColorMode, setStyle, base }) {
  const { getRootProps, getRadioProps } = useRadioGroup({
    name: 'theme',
    defaultValue: 'lightGlass',
  })

  const group = getRootProps()

  return (
    <SimpleGrid {...group} columns={2} spacing={0}>
      {Object.keys(themes).map((value) => {
        const radio = getRadioProps({ value })
        return (
          <StyleCard
            base={base}
            setStyle={setStyle}
            setColorMode={setColorMode}
            key={value}
            {...radio}
          >
            {value}
          </StyleCard>
        )
      })}
    </SimpleGrid>
  )
}

export const CardStyleDrawer = ({
  background,
  setBackground,
  isOpen,
  onOpen,
  onClose,
}) => {
  const [backgroundMode, setBackgroundMode] = useState('Solid color')
  const [base, setBase] = useState('body')
  const [style, setStyle] = useState('lightGlass')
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
        <DrawerHeader>Card style</DrawerHeader>
        <DrawerBody>
          <Tabs variant="soft-rounded" size="sm" isFitted defaultIndex={1}>
            <TabList>
              <Tab>
                <Box mr={2}>
                  <FontAwesomeIcon icon={faBorderStyle} />
                </Box>{' '}
                Container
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
                <StylePicker base={base} setStyle={setStyle} style={style} />
                <FormControl display="flex" alignItems="center" mt={4}>
                  <FormLabel htmlFor="stretch" flex="1" fontSize="sm">
                    Stretch to fill width
                  </FormLabel>
                  <Switch id="stretch" />
                </FormControl>
              </TabPanel>
              <TabPanel p={0} pb={1} mt={4}>
                <Menu closeOnSelect={true} closeOnBlur={true}>
                  <MenuButton
                    w="100%"
                    borderRadius="base"
                    textAlign="left"
                    as={Button}
                    size="md"
                    variant="plain"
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
