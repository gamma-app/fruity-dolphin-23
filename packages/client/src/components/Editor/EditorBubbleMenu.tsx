import React, { useCallback, useState } from 'react'
import { Editor } from '@tiptap/react'
import { BubbleMenu } from '@tiptap/react/menus'
import {
  HStack,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
  Input,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverBody,
  useDisclosure,
} from '@chakra-ui/react'
import {
  FiBold,
  FiItalic,
  FiCode,
  FiLink,
  FiList,
} from 'react-icons/fi'
import { FiMinus } from 'react-icons/fi'

interface EditorBubbleMenuProps {
  editor: Editor
}

const textTypes = [
  { label: 'Normal text', action: (e: Editor) => e.chain().focus().setParagraph().run() },
  { label: 'Heading 1', action: (e: Editor) => e.chain().focus().toggleHeading({ level: 1 }).run() },
  { label: 'Heading 2', action: (e: Editor) => e.chain().focus().toggleHeading({ level: 2 }).run() },
  { label: 'Heading 3', action: (e: Editor) => e.chain().focus().toggleHeading({ level: 3 }).run() },
]

const getCurrentTextType = (editor: Editor): string => {
  if (editor.isActive('heading', { level: 1 })) return 'Heading 1'
  if (editor.isActive('heading', { level: 2 })) return 'Heading 2'
  if (editor.isActive('heading', { level: 3 })) return 'Heading 3'
  return 'Normal text'
}

const EditorBubbleMenu: React.FC<EditorBubbleMenuProps> = ({ editor }) => {
  const linkPopover = useDisclosure()
  const [linkUrl, setLinkUrl] = useState('')

  const setLink = useCallback(() => {
    if (!linkUrl) {
      editor.chain().focus().unsetLink().run()
    } else {
      editor.chain().focus().setLink({ href: linkUrl }).run()
    }
    setLinkUrl('')
    linkPopover.onClose()
  }, [editor, linkUrl, linkPopover])

  const btnProps = (isActive: boolean) => ({
    size: 'xs' as const,
    variant: isActive ? 'solid' : 'ghost' as const,
    colorScheme: isActive ? 'brand' : 'gray' as const,
  })

  return (
    <BubbleMenu editor={editor}>
      <HStack
        bg="white"
        border="1px solid"
        borderColor="gray.200"
        borderRadius="md"
        shadow="lg"
        p={1}
        spacing={0.5}
      >
        <Menu>
          <MenuButton
            as={Button}
            size="xs"
            variant="ghost"
            fontWeight="400"
            fontSize="xs"
          >
            {getCurrentTextType(editor)}
          </MenuButton>
          <MenuList minW="140px">
            {textTypes.map(({ label, action }) => (
              <MenuItem key={label} fontSize="sm" onClick={() => action(editor)}>
                {label}
              </MenuItem>
            ))}
          </MenuList>
        </Menu>

        <IconButton
          aria-label="Bold"
          icon={<FiBold />}
          onClick={() => editor.chain().focus().toggleBold().run()}
          {...btnProps(editor.isActive('bold'))}
        />
        <IconButton
          aria-label="Italic"
          icon={<FiItalic />}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          {...btnProps(editor.isActive('italic'))}
        />
        <IconButton
          aria-label="Strikethrough"
          icon={<FiMinus />}
          onClick={() => editor.chain().focus().toggleStrike().run()}
          {...btnProps(editor.isActive('strike'))}
        />
        <IconButton
          aria-label="Code"
          icon={<FiCode />}
          onClick={() => editor.chain().focus().toggleCode().run()}
          {...btnProps(editor.isActive('code'))}
        />

        <Popover
          isOpen={linkPopover.isOpen}
          onClose={linkPopover.onClose}
          placement="bottom"
        >
          <PopoverTrigger>
            <IconButton
              aria-label="Link"
              icon={<FiLink />}
              onClick={() => {
                const existing = editor.getAttributes('link').href
                setLinkUrl(existing || '')
                linkPopover.onOpen()
              }}
              {...btnProps(editor.isActive('link'))}
            />
          </PopoverTrigger>
          <PopoverContent w="250px">
            <PopoverBody>
              <HStack>
                <Input
                  size="xs"
                  placeholder="https://..."
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setLink()
                  }}
                />
                <Button size="xs" colorScheme="brand" onClick={setLink}>
                  Set
                </Button>
              </HStack>
            </PopoverBody>
          </PopoverContent>
        </Popover>

        <IconButton
          aria-label="Bullet list"
          icon={<FiList />}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          {...btnProps(editor.isActive('bulletList'))}
        />
        <IconButton
          aria-label="Ordered list"
          icon={<FiList />}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          {...btnProps(editor.isActive('orderedList'))}
        />
      </HStack>
    </BubbleMenu>
  )
}

export default EditorBubbleMenu
