import {
  CalendarIcon,
  InfoIcon,
  LockIcon,
  RepeatIcon,
  SettingsIcon,
  StarIcon,
  ViewIcon,
} from '@chakra-ui/icons'
import { Box, Text, VStack } from '@chakra-ui/react'
import { faCode, faHome } from '@fortawesome/pro-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { MobileStoryWrapper } from '../../stories/MobileStoryWrapper'
import { TabsWithOverflow } from './TabsWithOverflow'

const meta: Meta<typeof TabsWithOverflow> = {
  title: 'Gamma Components/TabsWithOverflow',
  component: TabsWithOverflow,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['soft-rounded', 'line', 'enclosed', 'unstyled'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    noOverflow: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof TabsWithOverflow>

// Sample data
const basicTabs = [
  { key: 'overview', label: <Text>Overview</Text> },
  { key: 'analytics', label: <Text>Analytics</Text> },
  { key: 'settings', label: <Text>Settings</Text> },
  { key: 'team', label: <Text>Team Management</Text> },
  { key: 'integrations', label: <Text>Integrations</Text> },
  { key: 'billing', label: <Text>Billing & Usage</Text> },
  { key: 'security', label: <Text>Security</Text> },
  { key: 'audit', label: <Text>Audit Logs</Text> },
]

const tabsWithIcons = [
  {
    key: 'home',
    label: <Text>Home</Text>,
    icon: <FontAwesomeIcon icon={faHome} />,
  },
  {
    key: 'code',
    label: <Text>Code</Text>,
    icon: <FontAwesomeIcon icon={faCode} />,
  },
  {
    key: 'issues',
    label: <Text>Issues</Text>,
    icon: <InfoIcon />,
  },
  {
    key: 'actions',
    label: <Text>Actions</Text>,
    icon: <RepeatIcon />,
  },
  {
    key: 'projects',
    label: <Text>Projects</Text>,
    icon: <CalendarIcon />,
  },
  {
    key: 'wiki',
    label: <Text>Wiki</Text>,
    icon: <ViewIcon />,
  },
  {
    key: 'security',
    label: <Text>Security</Text>,
    icon: <LockIcon />,
  },
  {
    key: 'insights',
    label: <Text>Insights</Text>,
    icon: <StarIcon />,
  },
  {
    key: 'settings',
    label: <Text>Settings</Text>,
    icon: <SettingsIcon />,
  },
]

// Interactive wrapper component
const InteractiveTabsWrapper = ({
  tabs,
  initialTab,
  ...props
}: {
  tabs: any[]
  initialTab?: string
  [key: string]: any
}) => {
  const [activeTab, setActiveTab] = useState(initialTab || tabs[0]?.key)

  return (
    <Box>
      <TabsWithOverflow
        {...props}
        tabs={tabs}
        activeTabKey={activeTab}
        onTabClick={(tab) => setActiveTab(tab.key)}
      />
      <Box mt={4} p={3} bg="gray.50" borderRadius="md">
        <Text fontSize="sm" color="gray.600">
          Active tab:{' '}
          <strong>
            {tabs.find((t) => t.key === activeTab)?.label.props.children}
          </strong>
        </Text>
      </Box>
    </Box>
  )
}

export const Default: Story = {
  render: () => (
    <Box>
      <Box mb={4} p={4} bg="blue.50" borderRadius="md">
        <Text fontWeight="semibold" mb={2}>
          Interactive Demo
        </Text>
        <Text fontSize="sm" color="gray.600">
          Resize your browser window to see overflow behavior. Click tabs to
          switch between them.
        </Text>
      </Box>
      <InteractiveTabsWrapper tabs={basicTabs} />
    </Box>
  ),
  args: {
    variant: 'soft-rounded',
    size: 'md',
    noOverflow: false,
  },
}

export const Variants: Story = {
  render: () => (
    <VStack spacing={8} align="stretch">
      <Box>
        <Text fontWeight="semibold" mb={3}>
          Soft Rounded (Default)
        </Text>
        <InteractiveTabsWrapper
          tabs={basicTabs.slice(0, 6)}
          variant="soft-rounded"
        />
      </Box>

      <Box>
        <Text fontWeight="semibold" mb={3}>
          Line Variant
        </Text>
        <InteractiveTabsWrapper tabs={basicTabs.slice(0, 6)} variant="line" />
      </Box>

      <Box>
        <Text fontWeight="semibold" mb={3}>
          Enclosed Variant
        </Text>
        <InteractiveTabsWrapper
          tabs={basicTabs.slice(0, 6)}
          variant="enclosed"
        />
      </Box>

      <Box>
        <Text fontWeight="semibold" mb={3}>
          Unstyled Variant
        </Text>
        <InteractiveTabsWrapper
          tabs={basicTabs.slice(0, 4)}
          variant="unstyled"
        />
      </Box>
    </VStack>
  ),
}

export const SizesAndColors: Story = {
  render: () => (
    <VStack spacing={8} align="stretch">
      <Box>
        <Text fontWeight="semibold" mb={3}>
          Small Size
        </Text>
        <InteractiveTabsWrapper
          tabs={basicTabs.slice(0, 5)}
          size="sm"
          variant="soft-rounded"
        />
      </Box>

      <Box>
        <Text fontWeight="semibold" mb={3}>
          Medium Size
        </Text>
        <InteractiveTabsWrapper
          tabs={basicTabs.slice(0, 5)}
          size="md"
          variant="soft-rounded"
        />
      </Box>

      <Box>
        <Text fontWeight="semibold" mb={3}>
          Large Size
        </Text>
        <InteractiveTabsWrapper
          tabs={basicTabs.slice(0, 5)}
          size="lg"
          variant="soft-rounded"
        />
      </Box>

      <Box>
        <Text fontWeight="semibold" mb={3}>
          Purple Color Scheme
        </Text>
        <InteractiveTabsWrapper
          tabs={basicTabs.slice(0, 5)}
          variant="soft-rounded"
        />
      </Box>

      <Box>
        <Text fontWeight="semibold" mb={3}>
          Green Color Scheme with Line Variant
        </Text>
        <InteractiveTabsWrapper tabs={basicTabs.slice(0, 5)} variant="line" />
      </Box>
    </VStack>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <Box>
      <Box mb={4} p={4} bg="green.50" borderRadius="md">
        <Text fontWeight="semibold" mb={2}>
          Tabs with Icons
        </Text>
        <Text fontSize="sm" color="gray.600">
          Each tab can include an icon alongside the label text.
        </Text>
      </Box>
      <InteractiveTabsWrapper
        tabs={tabsWithIcons}
        variant="soft-rounded"
        size="md"
      />
    </Box>
  ),
}

export const OverflowBehavior: Story = {
  render: () => (
    <VStack spacing={8} align="stretch">
      <Box>
        <Text fontWeight="semibold" mb={2}>
          Default Overflow Behavior
        </Text>
        <Text fontSize="sm" color="gray.600" mb={3}>
          Shows individual tabs until space is very limited, then uses dropdown
          for overflow items
        </Text>
        <Box p={3} border="1px solid" borderColor="blue.200" borderRadius="md">
          <InteractiveTabsWrapper
            tabs={basicTabs}
            noOverflow={false}
            variant="soft-rounded"
          />
        </Box>
      </Box>

      <Box>
        <Text fontWeight="semibold" mb={2}>
          No Overflow Mode
        </Text>
        <Text fontSize="sm" color="gray.600" mb={3}>
          Shows all tabs or switches to dropdown immediately when any tab would
          be hidden
        </Text>
        <Box
          p={3}
          border="1px solid"
          borderColor="purple.200"
          borderRadius="md"
        >
          <InteractiveTabsWrapper
            tabs={basicTabs}
            noOverflow={true}
            variant="soft-rounded"
          />
        </Box>
      </Box>
    </VStack>
  ),
}

export const ResponsiveDemo: Story = {
  render: () => (
    <VStack spacing={6} align="stretch">
      {/* <Box mb={4} p={4} bg="orange.50" borderRadius="md">
        <Text fontWeight="semibold" mb={2}>
          Responsive Behavior
        </Text>
        <Text fontSize="sm" color="gray.600">
          Try resizing the containers below to see how the tabs adapt to different widths.
        </Text>
      </Box>
      
      <Box>
        <Text fontSize="sm" color="gray.600" mb={2}>
          Wide Container (600px) - Most tabs visible
        </Text>
        <Box
          w="600px"
          p={3}
          border="1px solid"
          borderColor="green.200"
          bg="green.50"
          borderRadius="md"
        >
          <InteractiveTabsWrapper tabs={basicTabs} />
        </Box>
      </Box>

      <Box>
        <Text fontSize="sm" color="gray.600" mb={2}>
          Medium Container (400px) - Some overflow
        </Text>
        <Box
          w="400px"
          p={3}
          border="1px solid"
          borderColor="yellow.200"
          bg="yellow.50"
          borderRadius="md"
        >
          <InteractiveTabsWrapper tabs={basicTabs} />
        </Box>
      </Box> */}

      <Box>
        <Text fontSize="sm" color="gray.600" mb={2}>
          Narrow Container (270px ) - Heavy overflow
        </Text>
        <Box
          w="270px"
          p={3}
          border="1px solid"
          borderColor="red.200"
          bg="red.50"
          borderRadius="md"
        >
          <InteractiveTabsWrapper tabs={basicTabs} />
        </Box>
      </Box>
    </VStack>
  ),
}

export const CompleteExample: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('analytics')

    const dashboardTabs = [
      {
        key: 'analytics',
        label: <Text>Advanced Analytics</Text>,
        icon: <StarIcon />,
      },
      {
        key: 'settings',
        label: <Text>System Configuration</Text>,
        icon: <SettingsIcon />,
      },
      {
        key: 'security',
        label: <Text>Security & Permissions</Text>,
        icon: <LockIcon />,
      },
      {
        key: 'integrations',
        label: <Text>Third-party Integrations</Text>,
        icon: <RepeatIcon />,
      },
      {
        key: 'audit',
        label: <Text>Audit & Compliance</Text>,
        icon: <ViewIcon />,
      },
    ]

    return (
      <Box>
        <Box mb={6} p={4} bg="purple.50" borderRadius="md">
          <Text fontWeight="semibold" mb={2}>
            Complete Example - Admin Dashboard
          </Text>
          <Text fontSize="sm" color="gray.600">
            Demonstrates tabs with icons, custom color scheme, dropdown menu
            title, and custom dropdown icon.
          </Text>
        </Box>

        <TabsWithOverflow
          tabs={dashboardTabs}
          activeTabKey={activeTab}
          onTabClick={(tab) => setActiveTab(tab.key)}
          variant="soft-rounded"
          size="md"
          dropdownMenuTitle="Admin Sections"
          dropdownButtonLeftIcon={<SettingsIcon />}
        />

        <Box mt={6} p={4} bg="gray.50" borderRadius="md">
          <Text fontWeight="semibold" mb={2}>
            Current Section:{' '}
            {
              dashboardTabs.find((t) => t.key === activeTab)?.label.props
                .children
            }
          </Text>
          <Text fontSize="sm" color="gray.600">
            This example shows how TabsWithOverflow can be used for complex
            navigation scenarios with icons, custom styling, and helpful
            dropdown labeling.
          </Text>
        </Box>
      </Box>
    )
  },
}

export const Mobile: Story = {
  render: () => (
    <MobileStoryWrapper>
      <TabsWithOverflow
        tabs={tabsWithIcons}
        activeTabKey="home"
        onTabClick={() => {}}
        variant="soft-rounded"
        size="md"
      />
    </MobileStoryWrapper>
  ),
}
