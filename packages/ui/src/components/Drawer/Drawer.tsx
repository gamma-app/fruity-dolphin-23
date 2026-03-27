import {
  Modal,
  ModalFocusScope,
  ModalProps,
  useModalContext,
  useTheme,
  chakra,
  forwardRef,
  HTMLChakraProps,
  shouldForwardProp as defaultShouldForwardProp,
  useMultiStyleConfig,
  Slide,
  SlideOptions,
} from '@chakra-ui/react'
import { SystemStyleObject, ThemingProps } from '@chakra-ui/styled-system'
import { cx, createContext } from '@chakra-ui/utils'
import { MotionProps } from 'framer-motion'
export {
  ModalBody as DrawerBody,
  ModalCloseButton as DrawerCloseButton,
  ModalFooter as DrawerFooter,
  ModalHeader as DrawerHeader,
  ModalOverlay as DrawerOverlay,
} from '@chakra-ui/react'

const [DrawerContextProvider, useDrawerContext] = createContext<DrawerOptions>({
  strict: true,
  name: 'DrawerContext',
  errorMessage:
    'useDrawerContext: `context` is undefined. Seems you forgot to wrap modal components in `<Drawer />`',
})

const [DrawerStylesProvider, useDrawerStyles] = createContext<
  Record<string, SystemStyleObject>
>({
  name: `DrawerStylesContext`,
  errorMessage: `useDrawerStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Drawer />" `,
})

type LogicalPlacement = 'start' | 'end'
type LogicalPlacementMap = Record<
  LogicalPlacement,
  { ltr: SlideOptions['direction']; rtl: SlideOptions['direction'] }
>
type DrawerPlacement = SlideOptions['direction'] | LogicalPlacement

const placementMap: LogicalPlacementMap = {
  start: { ltr: 'left', rtl: 'right' },
  end: { ltr: 'right', rtl: 'left' },
}

function getDrawerPlacement(placement: DrawerPlacement, dir: 'ltr' | 'rtl') {
  if (!placement) return
  return placementMap[placement]?.[dir] ?? placement
}

interface DrawerOptions {
  /**
   * The placement of the drawer
   */
  placement?: DrawerPlacement
  /**
   * If `true` and drawer's placement is `top` or `bottom`,
   * the drawer will occupy the viewport height (100vh)
   */
  isFullHeight?: boolean
}

export interface DrawerProps
  extends DrawerOptions,
    ThemingProps<'Drawer'>,
    Omit<
      ModalProps,
      'scrollBehavior' | 'motionPreset' | 'isCentered' | keyof ThemingProps
    > {}

export function Drawer(props: DrawerProps) {
  const {
    isOpen,
    onClose,
    placement: placementProp = 'right',
    children,
    ...rest
  } = props

  const theme = useTheme()
  const drawerStyleConfig = theme.components?.Drawer
  const placement = getDrawerPlacement(placementProp, theme.direction)
  const styles = useMultiStyleConfig('Drawer', props)

  return (
    <DrawerContextProvider value={{ placement }}>
      <DrawerStylesProvider value={styles}>
        <Modal
          isOpen={isOpen}
          onClose={onClose}
          styleConfig={drawerStyleConfig}
          {...rest}
        >
          {children}
        </Modal>
      </DrawerStylesProvider>
    </DrawerContextProvider>
  )
}

// FORK begins here
// https://github.com/chakra-ui/chakra-ui/issues/5883#issuecomment-1130515323
// https://github.com/chakra-ui/chakra-ui/issues/4423
const propsToForward = ['transition', 'onAnimationComplete']
const StyledSlide = chakra(Slide, {
  shouldForwardProp: (prop: string) => {
    return propsToForward.includes(prop) ? true : defaultShouldForwardProp(prop)
  },
})
export interface DrawerContentProps
  extends Pick<MotionProps, 'transition' | 'onAnimationComplete'>,
    Omit<HTMLChakraProps<'section'>, 'transition'> {}
// FORK ends here

/**
 * ModalContent is used to group modal's content. It has all the
 * necessary `aria-*` properties to indicate that it is a modal
 */
export const DrawerContent = forwardRef<DrawerContentProps, 'section'>(
  (props, ref) => {
    const { className, children, ...rest } = props

    const { getDialogProps, getDialogContainerProps, isOpen } =
      useModalContext()

    const dialogProps = getDialogProps(rest, ref) as any
    const containerProps = getDialogContainerProps()

    const _className = cx('chakra-modal__content', className)

    const styles = useDrawerStyles()

    const dialogStyles: SystemStyleObject = {
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      width: '100%',
      outline: 0,
      ...styles.dialog,
    }

    const dialogContainerStyles: SystemStyleObject = {
      display: 'flex',
      width: '100vw',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      ...styles.dialogContainer,
    }

    const { placement } = useDrawerContext()

    return (
      // @ts-ignore
      <chakra.div
        {...containerProps}
        className="chakra-modal__content-container"
        __css={dialogContainerStyles}
      >
        <ModalFocusScope>
          <StyledSlide
            direction={placement}
            in={isOpen}
            className={_className}
            {...dialogProps}
            __css={dialogStyles}
          >
            {children}
          </StyledSlide>
        </ModalFocusScope>
      </chakra.div>
    )
  },
)

DrawerContent.displayName = 'DrawerContent'
