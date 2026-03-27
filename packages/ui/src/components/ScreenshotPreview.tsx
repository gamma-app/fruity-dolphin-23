import { Badge, Box, BoxProps, Image } from '@chakra-ui/react'
import { AnimatePresence, motion } from 'framer-motion'
import React, { forwardRef } from 'react'

import { GammaTooltip } from './Tooltip'

const MotionBox = motion(Box)

type ScreenshotPreviewProps = {
  src: string | undefined
  fallbackSrc: string
  shouldShow?: boolean
  isDark?: boolean
  onClick?: (e: React.MouseEvent) => void
  tooltip?: string | React.ReactNode
  label?: string | React.ReactNode
} & BoxProps

export const ScreenshotPreview = forwardRef<any, ScreenshotPreviewProps>(
  (
    {
      src,
      fallbackSrc,
      shouldShow = true,
      isDark = false,
      onClick,
      tooltip,
      label,
      ...rest
    },
    ref,
  ) => {
    const inner = (
      <MotionBox
        ref={ref}
        position="relative"
        zIndex="tooltip"
        cursor={onClick ? 'pointer' : undefined}
        pointerEvents={onClick ? undefined : 'none'}
        onClick={onClick ? onClick : undefined}
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { delay: 0.25, duration: 0.2 },
        }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        {...rest}
      >
        <Image
          src={src}
          fallbackSrc={fallbackSrc}
          w="300px"
          shadow="lg"
          border="1px solid"
          borderColor={isDark ? 'gray.600' : 'gray.200'}
          borderRadius="md"
        />
        {label && (
          <Badge position="absolute" bottom={5} right={5} colorScheme="gray">
            {label}
          </Badge>
        )}
      </MotionBox>
    )

    return (
      <AnimatePresence>
        {shouldShow &&
          (tooltip ? (
            <GammaTooltip label={tooltip}>{inner}</GammaTooltip>
          ) : (
            inner
          ))}
      </AnimatePresence>
    )
  },
)

ScreenshotPreview.displayName = 'ScreenshotPreview'
