import { Divider, Flex, Image, SimpleGrid, Stack, Text } from '@chakra-ui/react'
import React from 'react'

import { MarketingContainer } from '../MarketingContainer'
import { StarfieldAnimation } from './StarfieldAnimation'

export const MarketingFooter = ({
  children,
  languageSwitcher,
  bg = 'gradient.deepocean-blue',
}: {
  children: React.ReactNode
  languageSwitcher?: React.ReactNode
  bg?: string
}) => {
  const currentYear: number = new Date().getFullYear()
  const numCols = React.Children.count(children)

  return (
    <Flex py={{ base: 12, lg: 24 }} bg={bg} position="relative">
      <Flex
        display={{ base: 'flex', md: 'block' }}
        height="33%"
        w="100%"
        position="absolute"
        zIndex={0}
        top={0}
        opacity={0.5}
        transform="translateY(-50%)"
        sx={{
          maskImage: 'linear-gradient(to top, transparent, black 50%)',
          mixBlendMode: 'lighten',
        }}
        bgImage="https://static.gamma.app/images/ui/footer-stars-82521177.jpg"
      />
      <StarfieldAnimation
        height="50%"
        position="absolute"
        zIndex={0}
        sx={{
          maskImage: 'linear-gradient(to top, transparent, black 50%)',
          mixBlendMode: 'lighten',
          pointerEvents: 'none',
        }}
      />
      <MarketingContainer>
        <Stack w="100%" spacing={12}>
          <Image
            src="https://static.gamma.app/images/ui/footer-logo-gradient-565fc8e9.svg"
            alt="Footer Logo Gradient"
            opacity={0.9}
            blendMode="soft-light"
          />
          <Divider borderColor="sky.300" />
          <SimpleGrid columns={{ base: 2, lg: numCols }} spacing={12} w="100%">
            {children}
          </SimpleGrid>
          <Stack
            direction={{ base: 'column' }}
            alignItems="flex-end"
            w="100%"
            spacing={12}
          >
            <Text fontSize="sm" color="moonbeam.50">
              © {currentYear} Gamma Tech, Inc.
            </Text>
            {languageSwitcher && languageSwitcher}
          </Stack>
        </Stack>
      </MarketingContainer>
    </Flex>
  )
}
