import { Text, TextProps } from '@chakra-ui/react'
import { faInfoCircle } from '@fortawesome/pro-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

import { GammaTooltip, TooltipProps } from './tooltip'

type InfoTipProps = {
  label: TooltipProps['label']
  tooltipProps?: Partial<TooltipProps>
} & TextProps

export const InfoTip = ({
  label,
  tooltipProps,
  ...infoProps
}: InfoTipProps) => {
  return (
    <GammaTooltip
      placement="top"
      shouldWrapChildren
      {...tooltipProps}
      label={label}
      allowMobileTouch={true}
    >
      <Text
        as="span"
        color="gray.500"
        cursor="help"
        fontSize="sm"
        {...infoProps}
      >
        <FontAwesomeIcon icon={faInfoCircle} />
      </Text>
    </GammaTooltip>
  )
}
