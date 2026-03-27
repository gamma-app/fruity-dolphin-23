import { Heading, Link, ListItem, Stack, UnorderedList } from '@chakra-ui/react'

import { MarketingSiteLinkKey } from 'i18n'

export type FooterLinkGroupData = {
  category: React.ReactNode
  url?: string
  items: {
    text: React.ReactNode
    url?: string
    onClick?: () => void
    target?: '_blank'
    id?: MarketingSiteLinkKey
  }[]
}

export const FooterLinkGroup = ({
  linkGroup,
}: {
  linkGroup: FooterLinkGroupData
}) => {
  const categoryContent = linkGroup.url ? (
    <Link href={linkGroup.url} color="moonbeam.50">
      {linkGroup.category}
    </Link>
  ) : (
    linkGroup.category
  )

  return (
    <Stack spacing={5} color="moonbeam.50" fontSize="md">
      <Heading as="h3" size="md" fontWeight="bold" color="moonbeam.50">
        {categoryContent}
      </Heading>
      <UnorderedList listStyleType="none" margin={0} spacing={2}>
        {linkGroup.items.map((item, index) => (
          <ListItem key={index}>
            <Link
              href={item?.url}
              color="moonbeam.50"
              onClick={item?.onClick}
              target={item?.target}
              {...(item?.id && {
                'data-id': `footer-link-${item.id}`,
              })}
            >
              {item.text}
            </Link>
          </ListItem>
        ))}
      </UnorderedList>
    </Stack>
  )
}
