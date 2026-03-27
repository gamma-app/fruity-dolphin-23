import { Button, Flex, Heading, Image, Link, Stack } from '@chakra-ui/react'
import type { JSX } from 'react'

import { MarketingContainer } from './MarketingContainer'

export const BigFooterCTA = ({
  heading,
  ctaText,
  ctaLink,
}: {
  heading: JSX.Element
  ctaText: JSX.Element
  ctaLink: string
}) => {
  return (
    <Flex
      w="100%"
      minH="max(30vh, 300px)"
      direction="column"
      bg={`url(https://static.gamma.app/images/ui/nightsky-bg-0cbb9393.jpg)`}
      backgroundSize="cover"
      backgroundPosition="center"
      backgroundRepeat="no-repeat"
      pt={{ base: 12, lg: 16 }}
      gap={12}
      justifyContent="space-between"
    >
      <MarketingContainer alignContent="center">
        <Stack alignItems="center" spacing={{ base: 6, lg: 10 }}>
          <Heading
            textAlign="center"
            color="white"
            fontSize={{ base: '4xl', lg: '6xl' }}
            fontWeight="medium"
          >
            {heading}
          </Heading>
          <Button
            data-id="bottom-cta-button"
            variant="plain"
            px={12}
            size="lg"
            as={Link}
            href={ctaLink}
          >
            {ctaText}
          </Button>
        </Stack>
      </MarketingContainer>
      <Image
        srcSet={`https://static.gamma.app/images/ui/imagine@1x-dbbe651c.png 1441w, https://static.gamma.app/images/ui/imagine@2x-6cf456c9.png 2881w, https://static.gamma.app/images/ui/imagine@3x-77cd08e5.png 4000w`}
        sizes="100vw"
        objectFit="contain"
      />
    </Flex>
  )
}
