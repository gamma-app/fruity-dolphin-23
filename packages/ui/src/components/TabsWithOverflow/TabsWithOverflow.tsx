import {
  Box,
  Button,
  Flex,
  Menu,
  MenuButton,
  MenuItem,
  MenuItemOption,
  MenuList,
  MenuOptionGroup,
  Portal,
  Stack,
  TabsProps,
  Text,
  useMultiStyleConfig,
} from '@chakra-ui/react'
import { faChevronDown, faEllipsis } from '@fortawesome/pro-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type JSX,
} from 'react'

import { useThrottled } from '../../hooks/useThrottled'
import { isMobileDevice } from '../../utils/deviceDetection'

// Constants
const TAB_GAP = 8 // marginEnd={2} equivalent
const APPROX_OVERFLOW_BUTTON_WIDTH = 40
const THROTTLE_DURATION = 200
const MENU_MIN_WIDTH = 240
const INITIAL_CALCULATION_DELAY = 0
const CONTAINER_MAX_WIDTH_OFFSET = 10

export interface TabItem {
  key: string
  label: JSX.Element
  ariaLabel?: string
  icon?: JSX.Element
  isDisabled?: boolean
  isActive?: boolean
}

const DropdownWithAllTabs = ({
  activeTab,
  tabs,
  onTabClick,
  size = 'sm',
  dropdownMenuTitle,
  dropdownButtonLeftIcon,
}: {
  tabs: TabItem[]
  onTabClick: (tab: TabItem) => void
  activeTab: TabItem
  size?: TabsProps['size']
  dropdownMenuTitle?: string
  // In the collapsed state, this icon will be shown on the left of the dropdown activator.
  // If not provided, the active tab's icon will be shown.
  dropdownButtonLeftIcon?: JSX.Element
}) => {
  return (
    <Menu closeOnSelect={true} variant="tabDropdown">
      <MenuButton
        as={Button}
        alignItems="center"
        variant="ghost"
        size={size}
        rightIcon={<FontAwesomeIcon icon={faChevronDown} />}
        data-testid="tab-dropdown-menu"
        width="fit-content"
        leftIcon={dropdownButtonLeftIcon || activeTab?.icon}
      >
        <Text textOverflow="ellipsis" overflow="hidden" whiteSpace="nowrap">
          {activeTab?.label}
        </Text>
      </MenuButton>
      <MenuList minWidth={`${MENU_MIN_WIDTH}px`}>
        <MenuOptionGroup
          defaultValue={activeTab?.key}
          title={dropdownMenuTitle}
          type="radio"
          onChange={(newSelectedKey) => {
            const newSelectedOption = tabs.find(
              (tab) => tab.key === newSelectedKey,
            )
            newSelectedOption && onTabClick?.(newSelectedOption)
          }}
          value={activeTab?.key}
        >
          {tabs.map((option) => {
            return (
              <MenuItemOption value={option.key} key={option.key} gap={2}>
                <Stack gap={2} direction="row" alignItems="center">
                  {option.icon}
                  <Text>{option.label}</Text>
                </Stack>
              </MenuItemOption>
            )
          })}
        </MenuOptionGroup>
      </MenuList>
    </Menu>
  )
}
export interface TabsWithOverflowProps {
  tabs: TabItem[]
  onTabClick: (tab: TabItem) => void
  activeTabKey: string
  size?: TabsProps['size']
  variant?: TabsProps['variant']
  // If true, will either show all tabs, OR dropdown; will not show overflow button
  noOverflow?: boolean
  dropdownMenuTitle?: string
  dropdownButtonLeftIcon?: JSX.Element
}

export const TabsWithOverflow = ({
  tabs,
  onTabClick,
  size = 'sm',
  activeTabKey,
  variant = 'soft-rounded',
  noOverflow = true,
  dropdownMenuTitle,
  dropdownButtonLeftIcon,
}: TabsWithOverflowProps) => {
  const activeTab = useMemo(
    () => tabs.find((tab) => tab.key === activeTabKey),
    [tabs, activeTabKey],
  )
  if (!activeTab) {
    console.error('Active tab not found', activeTabKey)
    return null
  }
  if (isMobileDevice()) {
    return (
      <DropdownWithAllTabs
        tabs={tabs}
        onTabClick={onTabClick}
        size={size}
        activeTab={activeTab}
        dropdownMenuTitle={dropdownMenuTitle}
        dropdownButtonLeftIcon={dropdownButtonLeftIcon}
      />
    )
  }
  return (
    <DesktopTabsWithOverflow
      tabs={tabs}
      onTabClick={onTabClick}
      size={size}
      variant={variant}
      activeTab={activeTab}
      noOverflow={noOverflow}
      dropdownMenuTitle={dropdownMenuTitle}
      dropdownButtonLeftIcon={dropdownButtonLeftIcon}
    />
  )
}
export const DesktopTabsWithOverflow = ({
  tabs,
  onTabClick,
  size = 'sm',
  activeTab,
  variant = 'soft-rounded',
  noOverflow = true,
  dropdownMenuTitle,
  dropdownButtonLeftIcon,
}: Omit<TabsWithOverflowProps, 'activeTabKey'> & {
  activeTab: TabItem
}) => {
  const tabsKey = useId()
  const tabStyles = useMultiStyleConfig('Tabs', { variant, size })

  const overflowButtonRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const lastCalculationInputs = useRef<{
    containerWidth: number
    tabsLength: number
    tabsKeys: string
    maybeTabGapPx: number
  }>({
    containerWidth: 0,
    tabsLength: 0,
    tabsKeys: '',
    maybeTabGapPx: 0,
  })
  const [visibleCount, setVisibleCount] = useState(tabs.length)
  const shouldOnlyRenderTabsInDropdown = useMemo(() => {
    return noOverflow ? visibleCount !== tabs.length : visibleCount === 1
  }, [noOverflow, visibleCount, tabs.length])
  const variantHasGaps =
    variant === 'soft-rounded' || variant === 'solid-rounded'
  const maybeTabGapPx = variantHasGaps ? TAB_GAP : 0

  const tabsKeys = useMemo(() => tabs.map((t) => t.key).join(','), [tabs])

  const calculateVisible = useCallback(() => {
    const container = containerRef.current
    if (!container) {
      // We don't need to calculate visible tabs on mobile, because we'll always show the dropdown
      return
    }

    const containerWidth = container.offsetWidth
    const currentInputs = {
      containerWidth,
      tabsLength: tabs.length,
      tabsKeys,
      maybeTabGapPx,
    }

    // Only recalculate if meaningful inputs have changed
    const lastInputs = lastCalculationInputs.current
    const widthDifference = Math.abs(containerWidth - lastInputs.containerWidth)
    const hasSignificantChanges =
      widthDifference >= 1 ||
      currentInputs.tabsLength !== lastInputs.tabsLength ||
      currentInputs.tabsKeys !== lastInputs.tabsKeys ||
      currentInputs.maybeTabGapPx !== lastInputs.maybeTabGapPx

    if (!hasSignificantChanges) {
      return
    }

    lastCalculationInputs.current = currentInputs

    const buttons = container.querySelectorAll('button[data-tab]')
    // Measure actual overflow button width, with fallback
    const overflowButtonWidth =
      overflowButtonRef?.current?.offsetWidth || APPROX_OVERFLOW_BUTTON_WIDTH
    let accumulatedWidth = 0
    let count = 0

    // Calculate how many tabs fit
    for (let i = 0; i < tabs.length; i++) {
      const button = buttons[i] as HTMLElement
      if (!button) break

      const buttonWidth = button.offsetWidth
      const widthWithGap =
        buttonWidth + (i < tabs.length - 1 ? maybeTabGapPx : 0)
      // Check if this tab + overflow button would exceed container
      const totalWithOverflow =
        accumulatedWidth + widthWithGap + overflowButtonWidth + maybeTabGapPx

      if (totalWithOverflow > containerWidth && i > 0) {
        break
      }

      accumulatedWidth += widthWithGap
      count++
    }

    // Always show at least one tab
    const visibleTabCount = Math.max(1, count)

    setVisibleCount(visibleTabCount)
  }, [tabs.length, tabsKeys, maybeTabGapPx])

  const throttledCalculate = useThrottled(calculateVisible, THROTTLE_DURATION)

  useEffect(() => {
    if (!containerRef.current) return

    const resizeObserver = new ResizeObserver(throttledCalculate)
    resizeObserver.observe(containerRef.current)

    // Initial calculation after DOM is ready
    const timeoutId = setTimeout(calculateVisible, INITIAL_CALCULATION_DELAY)

    return () => {
      resizeObserver.disconnect()
      clearTimeout(timeoutId)
    }
  }, [throttledCalculate])

  const showOverflowMenu = useMemo(
    () => visibleCount < tabs.length,
    [visibleCount, tabs.length],
  )
  const overflowTabs = useMemo(
    () => tabs.slice(visibleCount),
    [tabs, visibleCount],
  )

  return (
    <Flex
      align="flex-start"
      justifyContent="flex-start"
      w="100%"
      ref={containerRef}
      key={tabsKey}
      data-testid="tabs-with-overflow"
    >
      <Box
        aria-hidden={shouldOnlyRenderTabsInDropdown}
        maxW={`calc(100% - ${CONTAINER_MAX_WIDTH_OFFSET}px)`}
        __css={tabStyles.tablist}
        position={shouldOnlyRenderTabsInDropdown ? 'absolute' : 'relative'}
        visibility={shouldOnlyRenderTabsInDropdown ? 'hidden' : 'visible'}
        opacity={shouldOnlyRenderTabsInDropdown ? 0 : 1}
        w={shouldOnlyRenderTabsInDropdown ? 0 : '100%'}
        // Render the hidden tabs in outer space
        textIndent={shouldOnlyRenderTabsInDropdown ? '-9999px' : '0'}
      >
        <Flex align="flex-start" flexWrap="nowrap" w="fit-content">
          {tabs.map((tab, index) => {
            const isActive = tab.key === activeTab?.key
            const isVisible = index < visibleCount
            return (
              <Button
                key={tab.key}
                {...(!isVisible ? { left: 0, top: 0, right: 'auto' } : {})}
                role="tab"
                aria-selected={isActive}
                aria-controls={tab.key}
                data-tab
                visibility={isVisible ? 'visible' : 'hidden'}
                position={isVisible ? 'relative' : 'absolute'}
                aria-hidden={!isVisible}
                tabIndex={isVisible ? 0 : -1}
                leftIcon={tab.icon}
                onClick={() => onTabClick(tab)}
                whiteSpace="nowrap"
                __css={tabStyles.tab}
                alignContent="center"
                minHeight={0}
                height="fit-content"
                display="flex"
                {...(variantHasGaps
                  ? {
                      me: isVisible ? 2 : 0,
                      _last: {
                        me: 0,
                      },
                    }
                  : {})}
              >
                {tab.label}
              </Button>
            )
          })}

          {showOverflowMenu && (
            <Menu>
              <MenuButton
                data-id="overflow-button"
                ref={overflowButtonRef}
                as={Button}
                p={size === 'sm' ? 1.5 : 2}
                height="fit-content"
                __css={tabStyles.tab}
                position={
                  shouldOnlyRenderTabsInDropdown ? 'absolute' : 'relative'
                }
                visibility={
                  shouldOnlyRenderTabsInDropdown ? 'hidden' : 'visible'
                }
                opacity={shouldOnlyRenderTabsInDropdown ? 0 : 1}
              >
                <FontAwesomeIcon icon={faEllipsis} fixedWidth />
              </MenuButton>
              <Portal>
                <MenuList
                  zIndex="modalPopover"
                  minWidth={`${MENU_MIN_WIDTH}px`}
                >
                  {overflowTabs.map((overflowTab) => {
                    return (
                      <MenuItem
                        key={overflowTab.key}
                        icon={overflowTab.icon}
                        onClick={() => onTabClick(overflowTab)}
                      >
                        {overflowTab.label}
                      </MenuItem>
                    )
                  })}
                </MenuList>
              </Portal>
            </Menu>
          )}
        </Flex>
      </Box>

      {/* Show dropdown menu when only 1 tab is visible */}
      {shouldOnlyRenderTabsInDropdown && (
        <DropdownWithAllTabs
          tabs={tabs}
          onTabClick={onTabClick}
          size={size}
          activeTab={activeTab}
          dropdownMenuTitle={dropdownMenuTitle}
          dropdownButtonLeftIcon={dropdownButtonLeftIcon}
        />
      )}
    </Flex>
  )
}
