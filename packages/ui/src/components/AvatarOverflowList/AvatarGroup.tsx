import {
  Avatar,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupProps,
} from '@chakra-ui/react'
import React from 'react'

import { TooltipAvatar } from '../TooltipAvatar'
import { AvatarOverflowList } from './AvatarOverflowList'
import { AvatarItem } from './types'

const MAX_AVATARS_DEFAULT = 25

type AvatarGroupAutoOverflowProps = Omit<AvatarGroupProps, 'children'> & {
  avatars: AvatarItem[]
  useTooltipAvatar?: boolean
  shouldAnimate?: boolean
  overflowTooltipLabel: string
}

export const AvatarGroupAutoOverflow = (
  props: AvatarGroupAutoOverflowProps,
) => {
  const {
    max = MAX_AVATARS_DEFAULT,
    avatars,
    useTooltipAvatar = true,
    shouldAnimate = true,
    overflowTooltipLabel,
    ...rest
  } = props
  const Component = useTooltipAvatar ? TooltipAvatar : Avatar
  const overflowCount = avatars.length - max

  return (
    <AvatarGroup
      {...rest}
      sx={
        !shouldAnimate
          ? {}
          : {
              '& .avatar-overflow-activator': {
                ml: 1.5,
              },
            }
      }
    >
      {avatars
        .slice(0, max)
        .map(({ id, color, displayName, name, profileImageUrl, badge }) => {
          return (
            <Component
              key={id}
              name={name || displayName}
              src={profileImageUrl}
              color={color}
              shadow="md"
            >
              {badge && <AvatarBadge boxSize={badge.size} bg={badge.color} />}
            </Component>
          )
        })}
      {overflowCount > 0 && (
        <AvatarOverflowList
          menuListProps={{
            zIndex: 'modal',
          }}
          tooltipLabel={overflowTooltipLabel}
          size={props.size}
          count={overflowCount}
          avatars={avatars.map(
            ({ id, color, displayName, name, profileImageUrl }) => ({
              id,
              name: name || displayName || '',
              profileImageUrl: profileImageUrl || '',
              color,
            }),
          )}
          disabled={true}
        />
      )}
    </AvatarGroup>
  )
}
