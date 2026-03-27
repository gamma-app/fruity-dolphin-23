import React, { memo, useCallback, useMemo } from 'react'

import { UseTooltipReturn } from './useTooltip'

type HideFn = () => void

class GammaTooltipHiderEmitter {
  protected hideFns: HideFn[] = []

  hide() {
    this.hideFns.forEach((fn) => fn())
  }

  subscribe(fn: HideFn) {
    this.hideFns.push(fn)

    return () => this.unsubscribe(fn)
  }

  protected unsubscribe(fn: HideFn) {
    const ind = this.hideFns.indexOf(fn)
    if (ind > -1) {
      this.hideFns.splice(ind, 1)
    }
  }
}

export const GammaTooltipHiderContext =
  React.createContext<GammaTooltipHiderEmitter | null>(null)

export const useSubscribeToGammaTooltipHider = (tooltip: UseTooltipReturn) => {
  const tooltipHiderCtx = React.useContext(GammaTooltipHiderContext)
  React.useEffect(() => {
    if (!tooltipHiderCtx) {
      return
    }
    if (!tooltip || !tooltip.hide) {
      return
    }

    const unsubscribe = tooltipHiderCtx.subscribe(() => {
      if (tooltip.isOpen) {
        tooltip.hide()
      }
    })

    return unsubscribe
  }, [tooltipHiderCtx, tooltip])
}

export const useGammaTooltipHider = () => {
  const emitter = useMemo(() => new GammaTooltipHiderEmitter(), [])
  const comp = useMemo(
    () =>
      ({ children }) => {
        return (
          <GammaTooltipHiderContext.Provider value={emitter}>
            {children}
          </GammaTooltipHiderContext.Provider>
        )
      },
    [emitter],
  )
  const hide = useCallback(() => emitter.hide(), [emitter])

  return {
    hideTooltips: hide,
    GammaTooltipHiderContext: comp,
  }
}
