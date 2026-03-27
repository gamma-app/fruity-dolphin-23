import UAParserJS from 'ua-parser-js'

// SSR Safe Memoize - See this lodash issue for why: https://github.com/lodash/lodash/issues/5525
// This is a simple memoize function that uses the user agent as the key
const memoizeByUserAgent = (fn: () => boolean | undefined) => {
  const cache = new Map<string, boolean | undefined>()
  return () => {
    const key = UAParser.getUA()

    // The result of the function can be `false` that's why we need to check
    // for existance rather than checking the actual value.
    if (!cache.has(key)) {
      cache.set(key, fn())
    }

    return cache.get(key)!
  }
}

export const UAParser = new UAParserJS()

// Opera mobile may not have a 'mobile' type
const isOperaMobile = memoizeByUserAgent(
  () =>
    UAParser.getBrowser().name === 'Opera Mobi' &&
    UAParser.getOS().name === 'Android',
)

export const isMobileDevice = memoizeByUserAgent(
  () => UAParser.getDevice().type === 'mobile' || isOperaMobile(),
)

export const isWindows = UAParser.getOS().name?.includes('Windows')
