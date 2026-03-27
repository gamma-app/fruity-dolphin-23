import { ChakraProvider } from '@chakra-ui/react'
import { render, screen } from '@testing-library/react'

import * as deviceDetection from '../../utils/deviceDetection'
import { TabItem, TabsWithOverflow } from './TabsWithOverflow'

// Mock the device detection utility
jest.mock('../../utils/deviceDetection', () => ({
  isMobileDevice: jest.fn(() => false),
}))

const mockTabs: TabItem[] = [
  {
    key: 'tab1',
    label: <>Tab 1</>,
    ariaLabel: 'First tab',
    isActive: true,
  },
  {
    key: 'tab2',
    label: <>Tab 2</>,
    ariaLabel: 'Second tab',
    isActive: false,
  },
  {
    key: 'tab3',
    label: <>Tab 3</>,
    ariaLabel: 'Third tab',
    isActive: false,
  },
]

const defaultProps = {
  tabs: mockTabs,
  onTabClick: jest.fn(),
  activeTabKey: 'tab1',
}

const renderWithChakra = (ui: React.ReactElement<any>) => {
  return render(<ChakraProvider>{ui}</ChakraProvider>)
}

describe('TabsWithOverflow', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Mobile Device Behavior', () => {
    beforeEach(() => {
      // Mock mobile device detection
      jest.mocked(deviceDetection.isMobileDevice).mockReturnValue(true)
    })

    it('should render dropdown form with label on mobile devices', () => {
      renderWithChakra(<TabsWithOverflow {...defaultProps} />)

      // Should render the dropdown button
      const dropdownButton = screen.getByTestId('tab-dropdown-menu')
      expect(dropdownButton).toBeInTheDocument()

      // Should display the active tab's label in the dropdown button
      expect(dropdownButton).toHaveTextContent('Tab 1')
    })

    it('should render dropdown with custom menu title', () => {
      const dropdownMenuTitle = 'Select a tab'
      renderWithChakra(
        <TabsWithOverflow
          {...defaultProps}
          dropdownMenuTitle={dropdownMenuTitle}
        />,
      )

      // Dropdown button should be rendered
      const dropdownButton = screen.getByTestId('tab-dropdown-menu')
      expect(dropdownButton).toBeInTheDocument()
    })

    it('should render dropdown with custom left icon when provided', () => {
      const customIcon = <span data-testid="custom-icon">🏠</span>
      renderWithChakra(
        <TabsWithOverflow
          {...defaultProps}
          dropdownButtonLeftIcon={customIcon}
        />,
      )

      const customIconElement = screen.getByTestId('custom-icon')
      expect(customIconElement).toBeInTheDocument()
    })

    it('should render dropdown with active tab icon when no custom icon provided', () => {
      const tabsWithIcons: TabItem[] = [
        {
          key: 'tab1',
          label: <>Tab 1</>,
          icon: <span data-testid="tab-icon">📄</span>,
          isActive: true,
        },
        {
          key: 'tab2',
          label: <>Tab 2</>,
          isActive: false,
        },
      ]

      renderWithChakra(
        <TabsWithOverflow {...defaultProps} tabs={tabsWithIcons} />,
      )

      const tabIcon = screen.getAllByTestId('tab-icon')[0]
      expect(tabIcon).toBeInTheDocument()
    })

    it('should not render desktop tabs when on mobile', () => {
      renderWithChakra(<TabsWithOverflow {...defaultProps} />)

      // Should only render dropdown, not individual tab buttons
      const dropdownButton = screen.getByTestId('tab-dropdown-menu')
      expect(dropdownButton).toBeInTheDocument()

      // Individual tab buttons should not be visible
      const tab1Button = screen.queryByRole('tab', { name: /Tab 1/i })
      const tab2Button = screen.queryByRole('tab', { name: /Tab 2/i })
      const tab3Button = screen.queryByRole('tab', { name: /Tab 3/i })

      expect(tab1Button).not.toBeInTheDocument()
      expect(tab2Button).not.toBeInTheDocument()
      expect(tab3Button).not.toBeInTheDocument()
    })
  })

  describe('Desktop Device Behavior', () => {
    beforeEach(() => {
      // Mock desktop device detection
      jest.mocked(deviceDetection.isMobileDevice).mockReturnValue(false)
    })

    it('should render individual tab buttons on desktop', () => {
      renderWithChakra(<TabsWithOverflow {...defaultProps} />)

      // Should render individual tab buttons
      const tab1Button = screen.getByRole('tab', { name: /Tab 1/i })
      const tab2Button = screen.getByRole('tab', { name: /Tab 2/i })
      const tab3Button = screen.getByRole('tab', { name: /Tab 3/i })

      expect(tab1Button).toBeInTheDocument()
      expect(tab2Button).toBeInTheDocument()
      expect(tab3Button).toBeInTheDocument()
    })

    it('should not render dropdown menu button on desktop', () => {
      renderWithChakra(<TabsWithOverflow {...defaultProps} />)

      // Dropdown button should not be rendered on desktop
      const dropdownButton = screen.queryByTestId('tab-dropdown-menu')
      expect(dropdownButton).not.toBeInTheDocument()
    })
  })

  describe('Error Handling', () => {
    it('should return null when active tab is not found', () => {
      renderWithChakra(
        <TabsWithOverflow {...defaultProps} activeTabKey="nonexistent" />,
      )

      // Should not render any tabs or dropdown
      const dropdownButton = screen.queryByTestId('tab-dropdown-menu')
      const tabButtons = screen.queryAllByRole('tab')

      expect(dropdownButton).not.toBeInTheDocument()
      expect(tabButtons).toHaveLength(0)
    })

    it('should log error when active tab is not found', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      renderWithChakra(
        <TabsWithOverflow {...defaultProps} activeTabKey="nonexistent" />,
      )

      expect(consoleSpy).toHaveBeenCalledWith(
        'Active tab not found',
        'nonexistent',
      )

      consoleSpy.mockRestore()
    })
  })
})
