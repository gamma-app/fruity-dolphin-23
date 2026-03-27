import { Button, Link, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import {
  MarketingSiteLocaleKey,
  SupportedLocaleKey,
} from 'i18n/constants/supportedLocales'

type LocaleOption<T extends string = string> = {
  key: T
  displayName: string
}

type LocaleKey = SupportedLocaleKey | MarketingSiteLocaleKey
export type LocalePickerProps = {
  onLocaleSelect: (key: LocaleKey) => void
  selectedLocale: LocaleOption<LocaleKey>
  renderAsLinks?: boolean
  locales?: LocaleOption<LocaleKey>[]
  getLocalizedUrlFn?: (key: LocaleKey) => void
  numCols?: { base: number; md: number }
}

export const LocalePickerList = ({
  onLocaleSelect,
  selectedLocale,
  renderAsLinks = false,
  locales = [],
  getLocalizedUrlFn,
  numCols = { base: 2, md: 6 },
}: LocalePickerProps) => {
  return (
    <SimpleGrid columns={numCols} spacing={4} p={4} pb={8} overflowY="auto">
      {locales.map((locale) => {
        const url = getLocalizedUrlFn?.(locale.key)
        return (
          <Button
            key={locale.key}
            alignContent="center"
            variant="ghost"
            onClick={() => onLocaleSelect(locale.key)}
            isActive={locale.key === selectedLocale.key}
            {...(renderAsLinks && url
              ? {
                  href: url,
                  as: Link,
                }
              : {})}
          >
            <Stack spacing={0}>
              <Stack direction="row" alignItems="center">
                <Text
                  fontWeight="600"
                  textAlign="center"
                  w="100%"
                  fontSize="sm"
                >
                  {locale.displayName}
                </Text>
              </Stack>
            </Stack>
          </Button>
        )
      })}
    </SimpleGrid>
  )
}
