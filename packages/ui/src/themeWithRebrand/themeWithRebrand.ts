import {
  extendTheme,
  ThemeOverride,
  ToastProviderProps,
  withDefaultColorScheme,
  withDefaultVariant,
} from '@chakra-ui/react'
import { SystemStyleObject } from '@chakra-ui/styled-system'

import { colors } from './colors'
import { Accordion } from './components/Accordion'
import { Alert } from './components/Alert'
import { Avatar } from './components/Avatar'
import { Badge } from './components/Badge'
import { Breadcrumb } from './components/Breadcrumb'
import { Button } from './components/Button'
import { Card } from './components/Card'
import { CloseButton } from './components/CloseButton'
import { Divider } from './components/Divider'
import { Drawer } from './components/Drawer'
import { FormError } from './components/FormError'
import { Heading } from './components/Heading'
import { IconButton } from './components/IconButton'
import { Input } from './components/Input'
import { Kbd } from './components/Kbd'
import { Menu } from './components/Menu'
import { Modal } from './components/Modal'
import { Popover } from './components/Popover'
import { SectionTitle } from './components/SectionTitle'
import { Switch } from './components/Switch'
import { Table } from './components/Table'
import { Tabs } from './components/Tabs'
import { Text } from './components/Text'
import { Textarea } from './components/Textarea'
import { Tooltip } from './components/Tooltip'

const globalStyles: SystemStyleObject = {
  'html, body': {
    fontFamily: 'body',
    fontWeight: 500,
  },
  '#__next': {
    height: '100%',
  },
  ':not(.chakra-dont-set-collapse) > .chakra-collapse': {
    overflow: 'initial !important',
  },
}

// to set toast defaults, toastOptions is passed into <ChakraProvider />
export const toastOptions: ToastProviderProps = {
  defaultOptions: {
    variant: 'subtle',
    // when we update bottom toasts to explicitly set to bottom, we want to update default to top
    position: 'bottom',
  },
}

// marketing site extends these overrides
export const themeOverrides = extendTheme({
  colors, // includes color palette and gradients
  zIndices: {
    tooltip: 5600, // Force this to be higher than the toast manager
    modal: 1800, // Force this to go over popovers
    dropdown: 1600, // Force this to go over popovers
    modalPopover: 1900, // For dropdowns/popovers inside of modals and drawers
  },
  styles: {
    global: globalStyles,
  },
  fonts: {
    body: "'PPMori', sans-serif",
    heading: "'ESBuild', sans-serif",
  },
  fontSizes: {
    xxs: '11px',
  },
  components: {
    Accordion,
    Alert,
    Avatar,
    Badge,
    Breadcrumb,
    Button,
    Card,
    CloseButton,
    Divider,
    Drawer,
    FormError,
    Heading,
    IconButton,
    Input,
    Kbd,
    Menu,
    Modal,
    Popover,
    SectionTitle,
    Switch,
    Table,
    Tabs,
    Text,
    Textarea,
    Tooltip,
  },
  breakpoints: {
    sm: '30em',
    md: '46em',
    lg: '62em',
    xl: '78em',
    '2xl': '96em',
    '3xl': '112em',
    '4xl': '128em',
  },
} as ThemeOverride)

export const themeWithRebrand = extendTheme(
  themeOverrides,
  withDefaultColorScheme({ colorScheme: 'deepocean' }),
  withDefaultVariant({
    variant: 'plain',
    components: ['Button'],
  }),
)

/**
 * These default values from Chakra are used in the themeWithRebrand:
const defaults = {
  fontSizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
    "6xl": "3.75rem",
    "7xl": "4.5rem",
    "8xl": "6rem",
    "9xl": "8rem",
  },
  fontWeights: {
    hairline: 100,
    thin: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },
  lineHeights: {
    normal: "normal",
    none: 1,
    shorter: 1.25,
    short: 1.375,
    base: 1.5,
    tall: 1.625,
    taller: "2",
    "3": ".75rem",
    "4": "1rem",
    "5": "1.25rem",
    "6": "1.5rem",
    "7": "1.75rem",
    "8": "2rem",
    "9": "2.25rem",
    "10": "2.5rem",
  },
  letterSpacings: {
    tighter: "-0.05em",
    tight: "-0.025em",
    normal: "0",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em",
  },
  space: {
    px: '1px',
    0.5: '0.125rem',
    1: '0.25rem',
    1.5: '0.375rem',
    2: '0.5rem',
    2.5: '0.625rem',
    3: '0.75rem',
    3.5: '0.875rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    7: '1.75rem',
    8: '2rem',
    9: '2.25rem',
    10: '2.5rem',
    12: '3rem',
    14: '3.5rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    28: '7rem',
    32: '8rem',
    36: '9rem',
    40: '10rem',
    44: '11rem',
    48: '12rem',
    52: '13rem',
    56: '14rem',
    60: '15rem',
    64: '16rem',
    72: '18rem',
    80: '20rem',
    96: '24rem',
  },
  sizes: {
    ...theme.space,
    max: 'max-content',
    min: 'min-content',
    full: '100%',
    '3xs': '14rem',
    '2xs': '16rem',
    xs: '20rem',
    sm: '24rem',
    md: '28rem',
    lg: '32rem',
    xl: '36rem',
    '2xl': '42rem',
    '3xl': '48rem',
    '4xl': '56rem',
    '5xl': '64rem',
    '6xl': '72rem',
    '7xl': '80rem',
    '8xl': '90rem',
    container: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
  },
  radii: {
    none: '0',
    sm: '0.125rem',
    base: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px',
  },
}
 */
