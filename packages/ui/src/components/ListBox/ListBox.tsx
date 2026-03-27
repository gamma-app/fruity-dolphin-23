/**
 * This component is the popup associated with an input widget that comprise a ComboBox*
 *
 * It's a slimmed-down version of the presentational bits of the chakra-ui Menu component:
 * https://github.com/chakra-ui/chakra-ui/blob/78d9c30e6b9477080c75b2e601394a21ed93fcf2/packages/menu/src/menu.tsx
 * https://github.com/chakra-ui/chakra-ui/blob/172847d26a70e84cecbce402e4c16c26457c6ab8/packages/menu/src/use-menu.ts#L196
 *
 * *From https://www.w3.org/TR/wai-aria-practices-1.2/#combobox:
 * A combobox is an input widget with an associated popup that enables users to select a value for
 * the combobox from a collection of possible values. In some implementations, the popup presents
 * allowed values, while in other implementations, the popup presents suggested values, and users may
 * either select one of the suggestions or type a value. The popup may be a listbox, grid, tree, or
 * dialog. Many implementations also include a third optional element -- a graphical Open button
 * adjacent to the combobox, which indicates availability of the popup. Activating the Open button
 * displays the popup if suggestions are available.
 *
 */
import {
  Box,
  chakra,
  forwardRef,
  HTMLChakraProps,
  MenuCommandProps,
  MenuItemProps,
  MenuListProps,
  MenuProps,
  PropsOf,
  SystemStyleObject,
  useColorModeValue,
  useMergeRefs,
  useMultiStyleConfig,
} from '@chakra-ui/react'
import { cx, runIfFn, createContext } from '@chakra-ui/utils'
import { CustomDomComponent, motion, Variants } from 'framer-motion'
import React, { Children, cloneElement, isValidElement, useRef } from 'react'

// https://github.com/chakra-ui/chakra-ui/blob/80971001d7b77d02d5f037487a37237ded315480/packages/components/menu/src/menu.tsx
const [MenuStylesProvider, useMenuStyles] = createContext<
  Record<string, SystemStyleObject>
>({
  name: `MenuStylesContext`,
  errorMessage: `useMenuStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Menu />" `,
})

// Thin version of chakra-ui Menu component, stripped of all state except Styles config
// https://github.com/chakra-ui/chakra-ui/blob/80971001d7b77d02d5f037487a37237ded315480/packages/components/menu/src/menu.tsx#L37-L64
const Menu = (props: MenuProps) => {
  const styles = useMultiStyleConfig('Menu', props)
  const { children } = props
  return (
    <MenuStylesProvider value={styles}>{runIfFn(children)}</MenuStylesProvider>
  )
}

const MENU_LIST_HEIGHT = '264px'

// Menulist: https://github.com/chakra-ui/chakra-ui/blob/80971001d7b77d02d5f037487a37237ded315480/packages/components/menu/src/menu-list.tsx
const motionVariants: Variants = {
  enter: {
    visibility: 'visible',
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 0.2, 1],
    },
  },
}

const MenuTransition: CustomDomComponent<PropsOf<typeof chakra.div>> = (
  motion as any
)(chakra.div)

const MenuList = forwardRef<MenuListProps, 'div'>(function MenuList(
  props,
  ref,
) {
  const { rootProps, motionProps, children, ...rest } = props

  const styles = useMenuStyles()
  return (
    <chakra.div __css={{ zIndex: props.zIndex ?? styles.list?.zIndex }}>
      <MenuTransition
        className={cx('chakra-menu__menu-list', props.className)}
        variants={motionVariants}
        initial={false}
        animate={'enter'}
        __css={{
          zIndex: props.zIndex ?? styles.list?.zIndex,
          outline: 0,
          ...styles.list,
        }}
        padding="0"
        overflowY="hidden"
        {...rest}
      >
        <Box
          p={2}
          h="100%"
          maxH={props.maxH ? props.maxH : MENU_LIST_HEIGHT}
          overflowY="auto"
        >
          {children}
        </Box>
      </MenuTransition>
    </chakra.div>
  )
})

MenuList.displayName = 'MenuList'

const MenuCommand = forwardRef<MenuCommandProps, 'span'>((props, ref) => {
  const styles = useMenuStyles()
  return (
    <chakra.span
      ref={ref}
      {...props}
      __css={styles.command}
      className="chakra-menu__command"
    />
  )
})

// https://github.com/chakra-ui/chakra-ui/blob/80971001d7b77d02d5f037487a37237ded315480/packages/components/menu/src/styled-menu-item.tsx
// eslint-disable-next-line react/display-name
const StyledMenuItem = forwardRef<MenuItemProps, 'button'>((props, ref) => {
  // @ts-ignore
  const { type, ...rest } = props
  const styles = useMenuStyles()

  /**
   * Given another component, use its type if present
   * Else, use no type to avoid invalid html, e.g. <a type="button" />
   * Else, fall back to "button"
   */
  const btnType = rest.as ? type ?? undefined : 'button'

  const buttonStyles: SystemStyleObject = {
    textDecoration: 'none',
    color: 'inherit',
    userSelect: 'none',
    display: 'flex',
    width: '100%',
    alignItems: 'center',
    textAlign: 'start',
    flex: '0 0 auto',
    outline: 0,
    ...styles.item,
  }

  return (
    <chakra.button ref={ref} type={btnType} {...rest} __css={buttonStyles} />
  )
})

// https://github.com/chakra-ui/chakra-ui/blob/80971001d7b77d02d5f037487a37237ded315480/packages/components/menu/src/menu-item.tsx
// eslint-disable-next-line react/display-name
const MenuItem = forwardRef<MenuItemProps, 'button'>((props, ref) => {
  const internalRef = useRef(null)
  const hoverBgColor = useColorModeValue('sky.100', 'elevation.4')

  const {
    icon,
    iconSpacing = '0.75rem',
    command,
    commandSpacing = '0.75rem',
    children,
    ...rest
  } = props

  const finalRef = useMergeRefs(internalRef, ref)

  const shouldWrap = icon || command
  const isFocused = rest.tabIndex === 0
  const _children = shouldWrap ? (
    <span style={{ pointerEvents: 'none', flex: 1 }}>{children}</span>
  ) : (
    children
  )

  return (
    <StyledMenuItem
      {...rest}
      ref={finalRef}
      bgColor={isFocused ? hoverBgColor : undefined}
      _hover={{
        bgColor: hoverBgColor,
      }}
      className={cx('chakra-menu__menuitem', rest.className)}
    >
      {icon && (
        <MenuIcon fontSize="0.8em" marginEnd={iconSpacing}>
          {icon}
        </MenuIcon>
      )}
      {_children}
      {command && (
        <MenuCommand marginStart={commandSpacing}>{command}</MenuCommand>
      )}
    </StyledMenuItem>
  )
})

const MenuIcon: React.FC<HTMLChakraProps<'span'>> = (props) => {
  const { className, children, ...rest } = props

  const styles = useMenuStyles()

  const child = Children.only(children)

  const clone = isValidElement(child)
    ? cloneElement<any>(child, {
        focusable: 'false',
        'aria-hidden': true,
        className: cx('chakra-menu__icon', (child.props as any)?.className),
      })
    : null

  const _className = cx('chakra-menu__icon-wrapper', className)

  return (
    <chakra.span className={_className} {...rest} __css={styles.icon}>
      {clone}
    </chakra.span>
  )
}

export const ListBox = Menu
export const ListBoxList = MenuList
export const ListBoxItem = MenuItem

export type ListBoxProps = MenuProps
export type ListBoxListProps = MenuListProps
export type ListBoxItemProps = MenuItemProps
