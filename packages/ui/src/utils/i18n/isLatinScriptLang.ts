/**
 * Determines if a locale uses Latin script
 * @param {string} locale - The locale string (e.g. 'en', 'zh-cn', 'ar', 'ru')
 * @returns {boolean} - True if the locale uses Latin script, false otherwise
 */
export const isLatinScriptLang = (locale: string) => {
  if (!locale) return false

  // Extract the language code from the locale
  const language = locale.split('-')[0].toLowerCase()

  // Languages that use Latin script
  const latinScriptLanguages = [
    // Western European
    'en',
    'es',
    'fr',
    'it',
    'de',
    'pt',
    'nl',
    'sv',
    'no',
    'da',
    'fi',

    // Eastern/Central European
    'pl',
    'cs',
    'sk',
    'hu',
    'ro',
    'hr',
    'sl',
    'et',
    'lv',
    'lt',

    // Other European
    'ca',
    'gl',
    'eu',
    'is',
    'fo',
    'lb',
    'sq',
    'mt',

    // Americas
    'qu',
    'gn',
    'ay',

    // African
    'sw',
    'ha',
    'yo',
    'ig',
    'rw',
    'mg',
    'so',
    'ny',

    // Southeast Asian with Latin script
    'id',
    'ms',
    'tl',
    'vi',

    // Constructed
    'eo',
    'io',

    // Turkish and related (modified Latin)
    'tr',
    'az',
    'uz',

    // Western (non-English) variants
    'af',
    'cy',
  ]

  // Languages that don't use Latin script
  const nonLatinScriptLanguages = [
    // Cyrillic
    'ru',
    'uk',
    'be',
    'bg',
    'mk',
    'sr',
    'kk',
    'ky',
    'tg',
    'mn',

    // Arabic
    'ar',
    'fa',
    'ur',
    'ps',
    'sd',

    // East Asian
    'zh',
    'ja',
    'ko',

    // South Asian
    'hi',
    'bn',
    'pa',
    'gu',
    'or',
    'ta',
    'te',
    'kn',
    'ml',
    'si',

    // Southeast Asian
    'th',
    'lo',
    'km',
    'my',

    // Other
    'he',
    'yi',
    'am',
    'ti',
    'ka',
    'hy',
    'el',
    'iu',
  ]

  // First check explicit lists
  if (latinScriptLanguages.includes(language)) {
    return true
  }

  if (nonLatinScriptLanguages.includes(language)) {
    return false
  }

  // If the language is not in our explicit lists, use a heuristic
  // Latin-script languages predominantly use Latin alphabet codes in Unicode ranges

  // Default to Latin for unknown languages, as many new or smaller languages
  // adopting writing systems often use Latin as it's widely supported
  return true
}
