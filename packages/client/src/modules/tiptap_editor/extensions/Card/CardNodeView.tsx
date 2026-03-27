import React from 'react'
import { NodeViewContent, NodeViewProps, NodeViewWrapper } from '@tiptap/react'
import { Box } from '@chakra-ui/react'

import { BackgroundType } from '../../styles/types'
import { CardAttributes } from './types'
import { CARD_CONTENT_CLASS, CARD_WRAPPER_CLASS } from './constants'
import { LAYOUT_PRESETS } from './CardLayout/layoutPresets'

const getBackgroundStyles = (attrs: CardAttributes): React.CSSProperties => {
  const { background, container } = attrs

  // Use the card-level background for the backdrop area
  const styles: React.CSSProperties = {}

  if (background?.type === BackgroundType.COLOR && background.color?.hex) {
    styles.backgroundColor = background.color.hex
  } else if (background?.type === BackgroundType.GRADIENT && background.gradient?.css) {
    styles.background = background.gradient.css
  } else if (background?.type === BackgroundType.IMAGE && background.image?.src) {
    styles.backgroundImage = `url(${background.image.src})`
    styles.backgroundSize = 'cover'
    styles.backgroundPosition = background.image.backgroundPos
      ? `${background.image.backgroundPos.x}% ${background.image.backgroundPos.y}%`
      : 'center'
  }

  // Container background (inner area)
  if (container?.background?.type === BackgroundType.COLOR && container.background.color?.hex) {
    styles.backgroundColor = container.background.color.hex
  }

  return styles
}

const getLayoutGridStyles = (attrs: CardAttributes): React.CSSProperties | undefined => {
  const { layout, layoutTemplateColumns, layoutTemplateRows } = attrs

  // For blank layout (no body/accent split), skip grid entirely.
  // Grid is only needed for layouts with cardLayoutItems (left, right, top, etc.)
  if (!layout || layout === 'blank') {
    return undefined
  }

  const preset = LAYOUT_PRESETS[layout] || LAYOUT_PRESETS.blank

  const gridStyles: React.CSSProperties = {
    display: 'grid',
    ...Object.fromEntries(
      Object.entries(preset.grid).map(([key, value]) => [
        key,
        Array.isArray(value) ? value[0] : value,
      ]),
    ),
  }

  // Override with custom template if specified
  if (layoutTemplateColumns) {
    gridStyles.gridTemplateColumns = layoutTemplateColumns
  }
  if (layoutTemplateRows) {
    gridStyles.gridTemplateRows = layoutTemplateRows
  }

  return gridStyles
}

const VERTICAL_ALIGN_MAP: Record<string, string> = {
  top: 'flex-start',
  center: 'center',
  bottom: 'flex-end',
}

/**
 * The React Component TipTap uses to render a card node view.
 * Simplified version of Gamma's CardNodeView.
 */
export const CardNodeView: React.FC<NodeViewProps> = ({ node }) => {
  const attrs = node.attrs as CardAttributes
  const backgroundStyles = getBackgroundStyles(attrs)
  const layoutGridStyles = getLayoutGridStyles(attrs)
  const is16x9 = attrs.cardFormat === '16:9'

  return (
    <NodeViewWrapper>
      <Box
        className={CARD_WRAPPER_CLASS}
        data-card-id={attrs.id}
        position="relative"
        my={6}
        borderRadius="lg"
        bg="white"
        style={{
          ...backgroundStyles,
          ...(is16x9 ? { aspectRatio: '16 / 9' } : {}),
        }}
        minH={is16x9 ? undefined : '120px'}
        overflow="hidden"
        boxShadow="0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)"
        border="1px solid"
        borderColor="gray.100"
        transition="box-shadow 0.2s"
        _hover={{
          boxShadow: '0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)',
        }}
      >
        <Box
          className={CARD_CONTENT_CLASS}
          style={layoutGridStyles}
          p={8}
          minH={is16x9 ? undefined : '120px'}
          h={is16x9 ? '100%' : undefined}
        >
          <NodeViewContent className="card-node-content" />
        </Box>
      </Box>
    </NodeViewWrapper>
  )
}
