import React, { useMemo, useState } from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Box,
  Text,
  HStack,
  IconButton,
  Switch,
  Flex,
  Divider,
} from '@chakra-ui/react'
import {
  FiCopy,
  FiImage,
  FiMaximize2,
  FiMonitor,
  FiAlignCenter,
  FiArrowUp,
  FiArrowDown,
  FiMinimize2,
} from 'react-icons/fi'
import { Editor } from '@tiptap/react'
import { CardFormat, VerticalAlignment } from '../../modules/tiptap_editor/extensions/Card/types'

export const setAllCardsFormat = (editor: Editor, format: CardFormat) => {
  const { tr } = editor.state
  editor.state.doc.descendants((node, pos) => {
    if (node.type.name === 'card') {
      tr.setNodeMarkup(pos, undefined, { ...node.attrs, cardFormat: format })
    }
  })
  editor.view.dispatch(tr)
}

export const getCurrentCardFormat = (editor: Editor | null): CardFormat | null => {
  if (!editor) return null
  let format: CardFormat | null = null
  editor.state.doc.descendants((node) => {
    if (node.type.name === 'card' && format === null) {
      format = node.attrs.cardFormat ?? '16:9'
      return false
    }
  })
  return format
}

const setAllCardsVerticalAlign = (editor: Editor, align: VerticalAlignment) => {
  const { tr } = editor.state
  editor.state.doc.descendants((node, pos) => {
    if (node.type.name === 'card') {
      tr.setNodeMarkup(pos, undefined, { ...node.attrs, verticalAlign: align })
    }
  })
  editor.view.dispatch(tr)
}

const getCurrentVerticalAlign = (editor: Editor | null): VerticalAlignment => {
  if (!editor) return 'top'
  let align: VerticalAlignment = 'top'
  editor.state.doc.descendants((node) => {
    if (node.type.name === 'card') {
      align = node.attrs.verticalAlign ?? 'top'
      return false
    }
  })
  return align
}

interface FormatOption {
  format: CardFormat
  icon: React.ElementType
  label: string
  sublabel: string
}

const FORMAT_OPTIONS: FormatOption[] = [
  { format: 'auto', icon: FiMaximize2, label: 'Default', sublabel: 'Fluid' },
  { format: '16:9', icon: FiMonitor, label: 'Traditional', sublabel: '16:9' },
]

const ALIGNMENT_OPTIONS: { value: VerticalAlignment; icon: React.ElementType; label: string }[] = [
  { value: 'top', icon: FiArrowUp, label: 'Top' },
  { value: 'center', icon: FiAlignCenter, label: 'Center' },
  { value: 'bottom', icon: FiArrowDown, label: 'Bottom' },
]

interface PageSetupModalProps {
  isOpen: boolean
  onClose: () => void
  editor: Editor | null
}

const PageSetupModal: React.FC<PageSetupModalProps> = ({ isOpen, onClose, editor }) => {
  const [scaleToFit, setScaleToFit] = useState(false)
  const [showBackdrops, setShowBackdrops] = useState(true)

  const currentFormat = useMemo(() => getCurrentCardFormat(editor), [editor?.state.doc])
  const currentAlign = useMemo(() => getCurrentVerticalAlign(editor), [editor?.state.doc])

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md" isCentered>
      <ModalOverlay />
      <ModalContent maxW="450px">
        <ModalHeader fontSize="md" fontWeight="bold" pb={2}>
          Page setup
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <Tabs variant="unstyled" defaultIndex={0}>
            <TabList mb={4} gap={1}>
              <Tab
                fontSize="sm"
                fontWeight="500"
                borderRadius="md"
                px={3}
                py={1.5}
                _selected={{ bg: 'deepocean.500', color: 'white' }}
                _hover={{ bg: 'gray.100' }}
              >
                <Box as={FiCopy} mr={1.5} />
                Cards
              </Tab>
              <Tab
                fontSize="sm"
                fontWeight="500"
                borderRadius="md"
                px={3}
                py={1.5}
                _selected={{ bg: 'deepocean.500', color: 'white' }}
                _hover={{ bg: 'gray.100' }}
              >
                <Box as={FiImage} mr={1.5} />
                Background
              </Tab>
            </TabList>

            <TabPanels>
              {/* Cards tab */}
              <TabPanel p={0}>
                {/* Format section */}
                <Text fontSize="sm" color="gray.500" mb={2}>
                  Format
                </Text>
                <HStack spacing={3} mb={5}>
                  {FORMAT_OPTIONS.map((opt) => {
                    const isSelected = currentFormat === opt.format
                    return (
                      <Box
                        key={opt.format}
                        w="120px"
                        h="80px"
                        border="2px solid"
                        borderColor={isSelected ? 'deepocean.500' : 'gray.200'}
                        borderRadius="md"
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                        justifyContent="center"
                        cursor="pointer"
                        _hover={{ borderColor: isSelected ? 'deepocean.500' : 'gray.300' }}
                        onClick={() => editor && setAllCardsFormat(editor, opt.format)}
                      >
                        <Box
                          as={opt.icon}
                          size={20}
                          color={isSelected ? 'deepocean.500' : 'gray.500'}
                          mb={1}
                        />
                        <Text
                          fontSize="xs"
                          fontWeight="600"
                          color={isSelected ? 'deepocean.500' : 'gray.700'}
                        >
                          {opt.label}
                        </Text>
                        <Text
                          fontSize="xs"
                          color={isSelected ? 'deepocean.400' : 'gray.400'}
                        >
                          {opt.sublabel}
                        </Text>
                      </Box>
                    )
                  })}
                </HStack>

                {/* Content alignment */}
                <Flex align="center" mb={1}>
                  <Box as={FiAlignCenter} color="gray.500" mr={1.5} />
                  <Text fontSize="sm" color="gray.500">
                    Content alignment
                  </Text>
                </Flex>
                <HStack spacing={1} mb={5}>
                  {ALIGNMENT_OPTIONS.map((opt) => {
                    const isActive = currentAlign === opt.value
                    return (
                      <IconButton
                        key={opt.value}
                        aria-label={opt.label}
                        icon={<opt.icon />}
                        size="sm"
                        variant={isActive ? 'solid' : 'ghost'}
                        colorScheme={isActive ? 'deepocean' : 'gray'}
                        onClick={() => editor && setAllCardsVerticalAlign(editor, opt.value)}
                      />
                    )
                  })}
                </HStack>

                <Divider mb={4} />

                {/* Scale content to fit */}
                <Flex align="center" justify="space-between" mb={3}>
                  <Flex align="center">
                    <Box as={FiMinimize2} color="gray.500" mr={2} />
                    <Text fontSize="sm">Scale content to fit</Text>
                  </Flex>
                  <Switch
                    size="sm"
                    colorScheme="deepocean"
                    isChecked={scaleToFit}
                    onChange={(e) => setScaleToFit(e.target.checked)}
                  />
                </Flex>

                {/* Show card backdrops */}
                <Flex align="center" justify="space-between">
                  <Flex align="center">
                    <Box as={FiImage} color="gray.500" mr={2} />
                    <Text fontSize="sm">Show card backdrops</Text>
                  </Flex>
                  <Switch
                    size="sm"
                    colorScheme="deepocean"
                    isChecked={showBackdrops}
                    onChange={(e) => setShowBackdrops(e.target.checked)}
                  />
                </Flex>
              </TabPanel>

              {/* Background tab (stub) */}
              <TabPanel p={0}>
                <Text fontSize="sm" color="gray.400">
                  Background settings coming soon.
                </Text>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default PageSetupModal
