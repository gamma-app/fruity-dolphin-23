import {
  Avatar,
  Box,
  ButtonProps,
  Button,
  Menu,
  MenuListProps,
  MenuButton,
  MenuList,
  MenuItem,
  Portal,
} from '@chakra-ui/react'
import React, { ReactNode } from 'react'
import tinycolor from 'tinycolor2'

import { GammaTooltip } from '../Tooltip'
import { AvatarItem } from './types'

const sortByName = (a: AvatarItem, b: AvatarItem) => {
  if (!a.name || !b.name) return 0
  return a.name.localeCompare(b.name)
}

type AvatarOverflowListProps = {
  count: number
  onClick?: (avatar: AvatarItem) => void
  avatars: AvatarItem[]
  size?: ButtonProps['size']
  disabled: boolean
  children?: ReactNode
  tooltipLabel: string
  menuListProps?: Omit<MenuListProps, 'children'>
}

export const AvatarOverflowList = ({
  count,
  onClick,
  avatars,
  size = 'sm',
  disabled,
  menuListProps = {},
  tooltipLabel,
  children,
}: AvatarOverflowListProps) => {
  return (
    <Menu direction="ltr">
      <GammaTooltip label={tooltipLabel} aria-label={tooltipLabel}>
        <MenuButton
          className="avatar-overflow-activator"
          colorScheme="gray"
          borderRadius="full"
          as={Button}
          size={size}
          fontWeight="bold"
          fontSize="xxs"
          transitionProperty="margin"
          transitionDuration="normal"
          shadow="base"
          px={1.5}
        >
          +{count}
        </MenuButton>
      </GammaTooltip>
      <Portal>
        <MenuList
          maxH="500px"
          overflowX="hidden"
          overflowY="auto"
          {...menuListProps}
        >
          {children}
          {[...avatars].sort(sortByName).map((a) => {
            const color = a.color || 'white'
            return (
              <MenuItem
                key={a.id}
                pointerEvents={disabled ? 'none' : 'auto'}
                onClick={onClick ? () => onClick(a) : () => {}}
                isDisabled={disabled}
                style={{ opacity: 1 }}
                icon={
                  <Avatar
                    size={size}
                    name={a.name || a.displayName}
                    src={a.profileImageUrl}
                    border={`solid 2px ${color}`}
                    bg={color}
                    shadow="base"
                    color={tinycolor(color).isDark() ? 'white' : 'black'}
                  />
                }
              >
                {a.name}
              </MenuItem>
            )
          })}
        </MenuList>
      </Portal>
    </Menu>
  )
}
