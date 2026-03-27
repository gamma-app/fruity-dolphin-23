import { throttle, ThrottleSettings, DebouncedFunc } from 'lodash'
import { useState, useEffect } from 'react'

export function useThrottled<T extends (...args: any[]) => any | undefined>(
  callback: T,
  delay: number,
  opts?: ThrottleSettings,
) {
  const [fn, setFn] = useState<DebouncedFunc<T>>(() =>
    throttle(callback, delay, opts),
  )

  useEffect(() => {
    const newFn = throttle(callback, delay, opts)
    setFn(() => newFn)
    return () => newFn.cancel()
  }, [callback, delay, opts])

  return fn
}
