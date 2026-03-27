import React, { useState } from 'react'
import { Box, Flex, Text, VStack, IconButton } from '@chakra-ui/react'
import { FiX, FiList } from 'react-icons/fi'
import { OutlineHeading } from '../../hooks/useDocOutline'
import { Editor } from '@tiptap/react'

interface OutlinePanelProps {
  headings: OutlineHeading[]
  editor: Editor | null
}

const OutlinePanel: React.FC<OutlinePanelProps> = ({ headings, editor }) => {
  const [isOpen, setIsOpen] = useState(true)

  const scrollToHeading = (pos: number) => {
    if (!editor) return
    editor.chain().focus().setTextSelection(pos).run()
    const element = editor.view.domAtPos(pos)
    if (element?.node) {
      const el = element.node instanceof HTMLElement
        ? element.node
        : element.node.parentElement
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  if (!isOpen) {
    return (
      <IconButton
        aria-label="Open outline"
        icon={<FiList />}
        size="sm"
        variant="ghost"
        position="absolute"
        top="50%"
        left="8px"
        transform="translateY(-50%)"
        zIndex={10}
        bg="rgba(249, 250, 251, 0.87)"
        backdropFilter="blur(20px)"
        border="1px solid"
        borderColor="blackAlpha.100"
        shadow="lg"
        borderRadius="md"
        onClick={() => setIsOpen(true)}
        _hover={{ bg: 'rgba(249, 250, 251, 0.95)' }}
      />
    )
  }

  return (
    <Box
      position="absolute"
      top="50%"
      left="8px"
      transform="translateY(-50%)"
      zIndex={10}
      w="200px"
      maxH="60vh"
      overflowY="auto"
      bg="rgba(249, 250, 251, 0.87)"
      backdropFilter="blur(20px)"
      borderRadius="md"
      border="1px solid"
      borderColor="whiteAlpha.600"
      shadow="lg"
      sx={{
        '&::-webkit-scrollbar': {
          width: '5px',
        },
        '&::-webkit-scrollbar-track': {
          opacity: 0,
          width: '5px',
        },
        '&::-webkit-scrollbar-thumb': {
          background: 'var(--chakra-colors-blackAlpha-400)',
          borderRadius: 'full',
        },
      }}
    >
      {/* Header */}
      <Flex
        align="center"
        justify="space-between"
        px={3}
        py={2}
        borderBottomWidth="1px"
        borderColor="blackAlpha.100"
      >
        <Text fontSize="xs" fontWeight="600" color="gray.500" textTransform="uppercase">
          Outline
        </Text>
        <IconButton
          aria-label="Close outline"
          icon={<FiX />}
          size="xs"
          variant="ghost"
          minW="auto"
          h="auto"
          p={0.5}
          onClick={() => setIsOpen(false)}
        />
      </Flex>

      {headings.length === 0 ? (
        <Text fontSize="xs" color="gray.400" px={3} py={2}>
          No cards yet
        </Text>
      ) : (
        <VStack spacing={0} align="stretch" p={2} pt={0}>
          {headings.map((heading, idx) => (
            <Flex
              key={heading.id}
              align="center"
              cursor="pointer"
              py={1.5}
              px={1}
              borderRadius="sm"
              _hover={{ bg: 'blackAlpha.50' }}
              onClick={() => scrollToHeading(heading.pos)}
              transition="background 0.15s"
            >
              <Box
                w={6}
                textAlign="center"
                flexShrink={0}
                fontSize="xs"
                color="gray.400"
                fontWeight="500"
              >
                {idx + 1}
              </Box>
              <Text fontSize="xs" color="gray.700" noOfLines={1} ps="4px">
                {heading.text || 'Untitled'}
              </Text>
            </Flex>
          ))}
        </VStack>
      )}
    </Box>
  )
}

export default OutlinePanel
