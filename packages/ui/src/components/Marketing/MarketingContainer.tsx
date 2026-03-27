import { Container, ContainerProps } from '@chakra-ui/react'

import { MARKETING_CONTAINER_WIDTH } from './constants'

export const MarketingContainer = ({
  children,
  ...props
}: {
  children: React.ReactNode
} & ContainerProps) => {
  return (
    <Container maxW={MARKETING_CONTAINER_WIDTH} {...props}>
      {children}
    </Container>
  )
}
