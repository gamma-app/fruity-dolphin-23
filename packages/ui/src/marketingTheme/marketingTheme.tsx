import {
  extendTheme,
  ThemeOverride,
  withDefaultColorScheme,
} from '@chakra-ui/react'

import { themeOverrides } from '../themeWithRebrand'

// CAUTION: WHEN YOU SPREAD STUFF IN HERE, make sure you're not spreading a function.
// We changed a lot of configs into functions that use `defineStyle` to support dark mode;
// e.g. Heading.baseStyle. See the UI package for more.
export const marketingThemeExtensions: ThemeOverride = {
  components: {
    ...themeOverrides.components,
    Heading: {
      ...themeOverrides.components.Heading,
      sizes: {
        ...themeOverrides.components.Heading.sizes,
        xs: {
          ...themeOverrides.components.Heading.sizes['xs'],
          lineHeight: '1.1',
        },
        sm: {
          ...themeOverrides.components.Heading.sizes['sm'],
          lineHeight: '1.1',
          letterSpacing: 'normal',
        },
        md: {
          ...themeOverrides.components.Heading.sizes['md'],
          lineHeight: '1.1',
        },
        lg: {
          ...themeOverrides.components.Heading.sizes['lg'],
          lineHeight: '1.1',
        },
        xl: {
          ...themeOverrides.components.Heading.sizes['xl'],
          lineHeight: '1.1',
        },
        '2xl': {
          ...themeOverrides.components.Heading.sizes['2xl'],
          lineHeight: '1',
        },
        '3xl': {
          ...themeOverrides.components.Heading.sizes['3xl'],
          lineHeight: '1',
        },
        '4xl': {
          ...themeOverrides.components.Heading.sizes['4xl'],
          lineHeight: '1',
        },
      },
      baseStyle: (props) => ({
        ...themeOverrides.components.Heading.baseStyle(props),
        textWrap: 'pretty',
        letterSpacing: '-0.02em !important',
      }),
    },
  },
  shadows: {
    ...themeOverrides.shadows,
    'blue-shadow':
      '0px 83.8503px 33.5401px rgba(71, 123, 245, 0.01), 0px 47.5152px 28.8818px rgba(71, 123, 245, 0.05), 0px 21.4284px 21.4284px rgba(71, 123, 245, 0.09), 0px 5.59002px 11.18px rgba(71, 123, 245, 0.1)',
  },
  colors: {
    ...themeOverrides.colors,
    'gradient.sky-purplish':
      'linear-gradient(180deg, #FFFFFF 4%, #AFE7FC 40%, #A8D1FF 100%)',
    'gradient.deepocean-blue':
      'linear-gradient(180deg, #122547 0%, #31347A 33%, #405199 50%, #6CAEEE 100%)',
    'gradient.deeperocean-blue':
      'linear-gradient(180deg, #030F27 0%, #01247B 43%, #66ABEE 84%, #B9D8F5 100%)',
    'gradient.white-to-blue':
      'linear-gradient(180deg,rgb(250, 249, 245, 0.92) 0%,rgb(132, 193, 250, 0.92) 100%)',
    bordeaux: {
      50: '#fdf2f9',
      100: '#fce7f5',
      200: '#fbcfec',
      300: '#f9a8db',
      400: '#f373c1',
      500: '#eb49a7',
      600: '#da2887',
      700: '#bd196c',
      800: '#921653', // bordeaux
      900: '#83184d',
      950: '#50072a',
    },
    snowcap: {
      50: '#e8eefc', // snowcap
      100: '#dbe5fe',
      200: '#bfd2fe',
      300: '#93b6fd',
      400: '#6090fa',
      500: '#3b68f6',
      600: '#2548eb',
      700: '#1d34d8',
      800: '#1e2caf',
      900: '#1e2b8a',
      950: '#171d54',
    },
    ultramarine: {
      50: '#eff8ff',
      100: '#daefff',
      200: '#bee4ff',
      300: '#91d3ff',
      400: '#5dbafd',
      500: '#379bfa',
      600: '#217cef',
      700: '#1862d4', // ultramarine
      800: '#1b52b2',
      900: '#1c488c',
      950: '#162c55',
    },
    blog: {
      body: themeOverrides.colors.gray[950],
    },
  },
  // https://github.com/chakra-ui/chakra-ui/discussions/5093
  styles: {
    global: {
      ...themeOverrides.styles.global,
      body: {
        ...themeOverrides.styles.global.body,
        color: 'titanium.900',
      },
    },
  },
}

export const marketingTheme = extendTheme(
  { ...themeOverrides, ...marketingThemeExtensions },
  withDefaultColorScheme({ colorScheme: 'deepocean' }),
)
