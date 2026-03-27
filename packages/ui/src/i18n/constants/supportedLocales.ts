export const DEFAULT_GAMMA_LOCALE = 'en'
export const PSEUDO_LOCALE_KEY = 'pseudo-LOCALE'

/**
 * All locales supported by the marketing site.
 * This is the single source of truth for marketing site locales.
 * Both the marketing site and client site use this for generating links.
 */
export type MarketingSiteLocaleKey = (typeof MARKETING_SITE_LOCALE_KEYS)[number]
export const MARKETING_SITE_LOCALE_KEYS = [
  DEFAULT_GAMMA_LOCALE,
  'ar',
  'de',
  'es',
  'fr',
  'ja',
  'ko',
  'pt-br',
  'zh-cn',
  'zh-tw',
  'ru',
  'id',
  'vi',
  'it',
  'th',
  'uk',
  'fa',
  'he',
  'tr',
  'pl',
  'uz',
  'ro',
  'nl',
  'cs',
] as const

/**
 * Locales that are publicly available on the marketing site.
 * This is the single source of truth for which marketing locales are visible to end users.
 * Used by both marketing site and client site for:
 * - Routing and middleware
 * - Language switcher
 * - SEO alternates
 * - Link generation
 *
 * This controls which locales are visible to end users.
 * Only add locales here after verifying:
 * - Contentful content is translated and published
 * - Lingui strings are translated (via Lokalise) and compiled
 * - Content is ready for public consumption
 */
export const PUBLIC_MARKETING_SITE_LOCALES: readonly MarketingSiteLocaleKey[] =
  [
    'en',
    'ar',
    'de',
    'es',
    'fr',
    'ja',
    'ko',
    'pt-br',
    'zh-cn',
    'zh-tw',
    'ru',
    'id',
    'vi',
    'it',
    'th',
    'uk',
    'fa',
    'he',
    'tr',
    'pl',
    'uz',
    'ro',
    'nl',
    'cs',
  ] as const

export type SupportedLocaleKey = (typeof ALL_SUPPORTED_LOCALE_KEYS)[number]

// Locales for which we have translations.
export const ALL_SUPPORTED_LOCALE_KEYS = [
  DEFAULT_GAMMA_LOCALE,
  // 'af',
  'ar',
  'bg',
  // 'bn',
  'bs',
  // 'ca',
  'cs',
  // 'cy',
  'da',
  'de',
  'el',
  'es',
  'et',
  'fa',
  'fi',
  'fr',
  // 'gu',
  // 'ha',
  'he',
  'hi',
  'hr',
  'hu',
  'id',
  // 'is',
  'it',
  'ja',
  // 'kk',
  'kn',
  'ko',
  'lt',
  'lv',
  // 'mk',
  // 'ml',
  // 'mr',
  // 'ms',
  'nl',
  'no',
  'pl',
  'pt-br',
  'ro',
  'ru',
  'sl',
  'sq',
  'sr',
  'sv',
  // 'sw',
  // 'ta',
  // 'te',
  'th',
  'tl',
  'tr',
  'ur',
  'uk',
  'uz',
  'vi',
  // 'yo',
  'zh-cn',
  'zh-tw',
  PSEUDO_LOCALE_KEY,
] as const
