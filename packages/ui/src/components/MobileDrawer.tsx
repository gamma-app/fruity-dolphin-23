import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerContentProps,
  DrawerOverlay,
  DrawerProps,
} from '@chakra-ui/react'
import React from 'react'

type MobileDrawerProps = {
  isOpen: boolean
  onClose: () => void
  topMargin?: number
  children: React.ReactNode
  drawerProps?: Partial<DrawerProps>
  drawerContentProps?: Partial<DrawerContentProps>
}

export const MobileDrawer = ({
  isOpen,
  onClose,
  topMargin = 1,
  drawerProps,
  drawerContentProps,
  children,
}: MobileDrawerProps) => {
  return (
    <Drawer
      isOpen={isOpen}
      placement="bottom"
      onClose={onClose}
      {...drawerProps}
    >
      <DrawerOverlay />
      <DrawerContent
        p={0}
        h={`calc(calc(100vh - calc(100vh - 100%)) - ${topMargin}rem)`}
        borderTopRadius="xl"
        {...drawerContentProps}
      >
        <DrawerBody p={0} background="0 none">
          {children}
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
}
