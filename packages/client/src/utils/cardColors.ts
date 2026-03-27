// Gamma theme colors (50/100 shades from the real palette)
export const cardColors = [
  '#ebf3fe', // deepocean.50
  '#eff4fe', // periwinkle.50
  '#f1f6fd', // lake.50
  '#eefffd', // seafoam.50
  '#f8f6ff', // aurora.50
  '#faf9f5', // moonbeam.50
  '#d0e6fe', // deepocean.100
  '#e2eafd', // periwinkle.100
]

export const getCardColor = (index: number): string =>
  cardColors[index % cardColors.length]
