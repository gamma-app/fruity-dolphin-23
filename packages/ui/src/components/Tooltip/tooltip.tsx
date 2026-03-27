/**
 * This file has been forked from ChakraUI for the removal of the `useEventListener('keydown')`
 * listening for the escape keypress.  The implementation in chakra is very inefficient and causes
 * hundreds / thousands of keydown listeners on document.
 *
 * https://github.com/chakra-ui/chakra-ui/issues/5156
 */
import {
  Portal,
  PortalProps,
  popperCSSVars,
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  chakra,
  getCSSVar,
  HTMLChakraProps,
  forwardRef,
  useStyleConfig,
  useTheme,
  VisuallyHidden,
} from '@chakra-ui/react'
import { omitThemingProps, ThemingProps } from '@chakra-ui/styled-system'
import { isString, omit, pick } from '@chakra-ui/utils'
import { AnimatePresence, motion, Variants } from 'framer-motion'
import * as React from 'react'

import { isMobileDevice } from '../../utils/deviceDetection'
import { ShortcutText } from '../ShortcutText'
import { useSubscribeToGammaTooltipHider } from './useGammaTooltipHider'
import { useTooltip, UseTooltipProps } from './useTooltip'

export const scale: Variants = {
  exit: {
    scale: 0.85,
    opacity: 0,
    transition: {
      opacity: { duration: 0.15, easings: 'easeInOut' },
      scale: { duration: 0.2, easings: 'easeInOut' },
    },
  },
  enter: {
    scale: 1,
    opacity: 1,
    transition: {
      opacity: { easings: 'easeOut', duration: 0.2 },
      scale: { duration: 0.2, ease: [0.175, 0.885, 0.4, 1.1] },
    },
  },
}

export interface TooltipProps
  extends HTMLChakraProps<'div'>,
    ThemingProps<'Tooltip'>,
    UseTooltipProps {
  /**
   * The react component to use as the
   * trigger for the tooltip
   */
  children: React.ReactNode
  /**
   * The label of the tooltip
   */
  label?: React.ReactNode
  /*
   * The shortcut key. "Mod" will be replaced by the platform-appropriate symvol
   */
  shortcut?: string
  /**
   * The accessible, human friendly label to use for
   * screen readers.
   *
   * If passed, tooltip will show the content `label`
   * but expose only `aria-label` to assistive technologies
   */
  'aria-label'?: string
  /**
   * If `true`, the tooltip will wrap its children
   * in a `<span/>` with `tabIndex=0`
   */
  shouldWrapChildren?: boolean
  /**
   * If `true`, the tooltip will show an arrow tip
   */
  hasArrow?: boolean
  /**
   * Props to be forwarded to the portal component
   */
  portalProps?: Pick<PortalProps, 'appendToParentPortal' | 'containerRef'>

  isFocusable?: boolean
}

const StyledTooltip = chakra(motion.div)

interface GammaTooltipProps extends TooltipProps {
  allowMobileTouch?: boolean
}

/**
 * Tooltips display informative text when users hover, focus on, or tap an element.
 *
 * @see Docs     https://chakra-ui.com/docs/overlay/tooltip
 * @see WAI-ARIA https://www.w3.org/TR/wai-aria-practices/#tooltip
 */
export const GammaTooltip = forwardRef<GammaTooltipProps, 'div'>(
  (props, ref) => {
    const styles = useStyleConfig('Tooltip', props)
    const ownProps = omitThemingProps(props)
    const theme = useTheme()

    const {
      children,
      label,
      shortcut,
      shouldWrapChildren,
      'aria-label': ariaLabel,
      hasArrow,
      bg,
      portalProps,
      allowMobileTouch,
      // If the children of the tooltip are focusable, this should be set to
      // `false` so it doesn't steal the focus from them.
      isFocusable = true,
      ...rest
    } = ownProps

    const disallowMobiletouch = isMobileDevice() && !allowMobileTouch
    const showPopoverOnMobileTouch = isMobileDevice() && allowMobileTouch

    if (bg) {
      styles.bg = bg
      styles[popperCSSVars.arrowBg.var] = getCSSVar(theme, 'colors', bg)
    }

    const tooltip = useTooltip({ ...rest, direction: theme.direction })
    useSubscribeToGammaTooltipHider(tooltip)

    const shouldWrap = isString(children) || shouldWrapChildren

    let trigger: React.ReactElement<any>

    if (shouldWrap) {
      trigger = (
        // @ts-ignore
        <chakra.span
          tabIndex={isFocusable ? 0 : undefined}
          display="inline-block"
          {...tooltip.getTriggerProps()}
        >
          {children}
        </chakra.span>
      )
    } else {
      /**
       * Ensure tooltip has only one child node
       */
      const child = React.Children.only(children) as React.ReactElement<any> & {
        ref?: React.Ref<any>
      }
      trigger = React.cloneElement(
        child,
        tooltip.getTriggerProps(child.props, child.ref),
      )
    }

    const hasAriaLabel = !!ariaLabel

    const _tooltipProps = tooltip.getTooltipProps({}, ref)

    const tooltipProps = hasAriaLabel
      ? omit(_tooltipProps, ['role', 'id'])
      : _tooltipProps

    const hiddenProps = pick(_tooltipProps, ['role', 'id'])

    /**
     * If the `label` is empty, there's no
     * point showing the tooltip. Let's simply return back the children
     */
    if (!label || disallowMobiletouch) {
      return <>{children}</>
    }

    if (showPopoverOnMobileTouch) {
      return (
        <Popover variant="tooltip">
          <PopoverTrigger>{trigger}</PopoverTrigger>
          <Portal appendToParentPortal={false}>
            <PopoverContent>
              <PopoverBody>{label}</PopoverBody>
            </PopoverContent>
          </Portal>
        </Popover>
      )
    }

    return (
      <>
        {trigger}
        <AnimatePresence>
          {tooltip.isOpen && (
            <Portal {...portalProps}>
              {/* @ts-ignore */}
              <chakra.div
                {...tooltip.getTooltipPositionerProps()}
                __css={{
                  zIndex: styles.zIndex,
                  pointerEvents: 'none',
                }}
              >
                <StyledTooltip
                  variants={scale}
                  {...(tooltipProps as any)}
                  initial="exit"
                  animate="enter"
                  exit="exit"
                  __css={styles}
                >
                  {label}
                  {shortcut && <ShortcutText shortcut={shortcut} />}
                  {hasAriaLabel && (
                    <VisuallyHidden {...hiddenProps}>
                      {ariaLabel}
                    </VisuallyHidden>
                  )}
                  {hasArrow && (
                    <chakra.div
                      data-popper-arrow
                      className="chakra-tooltip__arrow-wrapper"
                    >
                      <chakra.div
                        data-popper-arrow-inner
                        className="chakra-tooltip__arrow"
                        __css={{ bg: styles.bg }}
                      />
                    </chakra.div>
                  )}
                </StyledTooltip>
              </chakra.div>
            </Portal>
          )}
        </AnimatePresence>
      </>
    )
  },
)

GammaTooltip.displayName = 'GammaTooltip'
