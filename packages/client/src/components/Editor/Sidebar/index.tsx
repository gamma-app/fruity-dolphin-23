import React, { useState } from 'react'
import { Box, Tabs, TabList, TabPanels, TabPanel, Tab } from '@chakra-ui/react'
import { Editor } from '@tiptap/react'
import CommentsTab from './CommentsTab'
import HistoryTab from './HistoryTab'
import InfoTab from './InfoTab'

interface DocMeta {
  createdAt: string
  updatedAt: string
  createdBy: { id: string; name: string; avatarUrl: string | null }
  updatedBy: { id: string; name: string; avatarUrl: string | null }
}

interface SidebarProps {
  doc: DocMeta | null
  editor: Editor | null
}

const Sidebar: React.FC<SidebarProps> = ({ doc, editor }) => {
  return (
    <Box h="100%" bg="white" borderLeft="1px solid" borderColor="gray.100" overflowY="auto">
      <Tabs size="sm" variant="line" colorScheme="brand">
        <TabList px={2}>
          <Tab fontSize="xs">Comments</Tab>
          <Tab fontSize="xs">History</Tab>
          <Tab fontSize="xs">Info</Tab>
        </TabList>
        <TabPanels>
          <TabPanel p={0}>
            <CommentsTab />
          </TabPanel>
          <TabPanel p={0}>
            <HistoryTab />
          </TabPanel>
          <TabPanel p={0}>
            <InfoTab doc={doc} editor={editor} />
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Box>
  )
}

export default Sidebar
