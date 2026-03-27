import { BackgroundOptions } from '../../../styles/types'

export type VerticalAlign = 'start' | 'center' | 'end' | null

export type CardLayoutItemIds = 'body' | 'accent'

export type AccentImageFitType = 'fit' | 'fill'

export type CardLayoutItemAttrs = {
  verticalAlign: VerticalAlign
  itemId: CardLayoutItemIds
}

export type CardAccentLayoutItemAttrs = {
  background: BackgroundOptions
  fitType: AccentImageFitType | null
  itemId: CardLayoutItemIds
  id: string | null
}
