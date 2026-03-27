import { Node } from '@tiptap/pm/model'

import { BackgroundOptions, ContainerOptions } from '../../styles/types'

export type CardLayout = 'behind' | 'left' | 'top' | 'right' | 'blank'
export type DisplayLayout = CardLayout | 'mobileLeft' | 'mobileRight'

export type CardSize = 'default' | 'full'
export type CardFormat = 'auto' | '16:9'
export type VerticalAlignment = 'top' | 'center' | 'bottom'

export interface CardAttributes {
  id: string
  background: BackgroundOptions
  container: ContainerOptions
  previewContent: string | null

  cardSize: CardSize
  cardFormat: CardFormat
  layout: CardLayout
  layoutTemplateColumns: string | null
  layoutTemplateRows: string | null
  verticalAlign: VerticalAlignment | null

  fontScale: number | null
  hidden: boolean | null
}

export interface CardNode extends Node {
  attrs: CardAttributes
}
