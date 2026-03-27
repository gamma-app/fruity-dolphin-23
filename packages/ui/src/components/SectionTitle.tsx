import { Box, TextProps, useStyleConfig } from '@chakra-ui/react'
import React from 'react'

export const SectionTitle = (props: TextProps) => {
  const { variant, ...rest } = props

  const styles = useStyleConfig('SectionTitle', { variant })
  return <Box as="p" __css={styles} {...rest} />
}
