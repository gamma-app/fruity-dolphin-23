import {
  Avatar,
  AvatarProps,
  Box,
  BoxProps,
  TooltipProps,
} from '@chakra-ui/react'
import React from 'react'

import { GammaTooltip } from '../Tooltip'

const NUBBIN_WIDTH = 8
type TooltipAvatarProps = {
  children?: React.ReactNode
  nubbin?: boolean
  label?: TooltipProps['label']
  tooltipProps?: Omit<TooltipProps, 'children'>
  boxProps?: Omit<BoxProps, 'children'>
} & AvatarProps

export const TooltipAvatar = ({
  children,
  nubbin,
  label,
  tooltipProps,
  boxProps,
  ...props
}: TooltipAvatarProps) => (
  <GammaTooltip label={label || props.name} {...tooltipProps}>
    <Box position="relative" {...boxProps}>
      <Avatar {...props}>{children}</Avatar>
      <Box
        bg={props.bg}
        pointerEvents="none"
        pos="absolute"
        left={`calc(50% - ${NUBBIN_WIDTH / 2}px)`}
        top="-9px"
        w={`${NUBBIN_WIDTH}px`}
        h={`${NUBBIN_WIDTH}px`}
        transform="rotate(45deg)"
        opacity={nubbin ? 1 : 0}
        transitionProperty="common"
        transitionDuration="normal"
        transitionTimingFunction="ease"
      />
    </Box>
  </GammaTooltip>
)
