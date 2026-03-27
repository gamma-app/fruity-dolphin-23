// Styling types for card backgrounds and containers
// Mirrors Gamma's styling system

export enum BackgroundType {
  IMAGE = 'image',
  COLOR = 'color',
  GRADIENT = 'gradient',
  NONE = 'none',
}

export type ColorAttrs = {
  hex: string
}

export type BackgroundPos = {
  x: number
  y: number
}

export type BackgroundImageAttrs = {
  src?: string
  meta?: {
    width?: number
    height?: number
  }
  backgroundPos?: BackgroundPos
  id?: string
}

export type GradientStop = {
  color: string
  position: number
}

export type GradientAttrs = {
  type?: 'linear' | 'radial'
  angle?: number
  stops?: GradientStop[]
  css?: string
}

export type MaskOptions = {
  effect?: 'none' | 'faded' | 'frosted'
  color?: 'black' | 'white'
  intensity?: number // 0-1 range
}

export type BackgroundOptions = {
  type: BackgroundType
  source?: string
  inside?: boolean
  image?: BackgroundImageAttrs
  color?: ColorAttrs
  gradient?: GradientAttrs
  mask?: MaskOptions
}

export enum ContainerEffect {
  SOLID = 'solid',
  FROSTED = 'frosted',
  FADED = 'faded',
  CLEAR = 'clear',
}

export type ContainerOptions = {
  isDark?: boolean
  effect?: ContainerEffect
  width?: 'sm' | 'md' | 'lg' | 'full'
  background?: BackgroundOptions
}
