import { useEffect, useState } from 'react'

import * as deviceDetection from '../utils/deviceDetection'

// Wraps around EditorStory
export const MobileStoryWrapper = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [key, setKey] = useState(0)
  useEffect(() => {
    // Store original userAgent getter
    const originalDescriptor = Object.getOwnPropertyDescriptor(
      window.navigator,
      'userAgent',
    )
    const originalUA = window.navigator.userAgent

    // Override userAgent for mobile
    Object.defineProperty(window.navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148',
      configurable: true,
      writable: true,
    })

    // Force UAParser to re-parse with new UA
    deviceDetection.UAParser.setUA(window.navigator.userAgent)

    // Force re-render of children to pick up new mobile detection
    setKey((k) => k + 1)

    // Return cleanup function
    return () => {
      // Restore original descriptor or value
      if (originalDescriptor) {
        Object.defineProperty(window.navigator, 'userAgent', originalDescriptor)
      } else {
        // Fallback: restore with original value
        Object.defineProperty(window.navigator, 'userAgent', {
          value: originalUA,
          configurable: true,
          writable: true,
        })
      }
      // Reset UAParser to the restored UA
      deviceDetection.UAParser.setUA(window.navigator.userAgent)
    }
  }, [])

  return <div key={key}>{children}</div>
}
