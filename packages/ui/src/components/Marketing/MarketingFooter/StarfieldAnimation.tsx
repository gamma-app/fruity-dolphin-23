import { Box, useBreakpointValue } from '@chakra-ui/react'
import React, { useEffect, useRef } from 'react'
import tinycolor from 'tinycolor2'

const degreesToRads = (degrees: number): number => (degrees / 180) * Math.PI

const lineToAngle = (
  x1: number,
  y1: number,
  length: number,
  radians: number,
): { x: number; y: number } => {
  const x2 = x1 + length * Math.cos(radians)
  const y2 = y1 + length * Math.sin(radians)
  return { x: x2, y: y2 }
}

const randomInRange = (min: number, max: number): number => {
  return min + Math.random() * (max - min)
}

const settings = {
  layers: [
    { speed: 0.015, scale: 0.2, count: 320 },
    { speed: 0.03, scale: 0.5, count: 50 },
    { speed: 0.05, scale: 0.75, count: 30 },
  ],
  angle: 145, // Angle of star movement, also angle of shooting stars
  shootingStar: {
    speed: { min: 15, max: 20 },
    opacityDelta: 0.01,
    trailLengthDelta: 0.01,
    emittingInterval: 2000, // How often a shooting star shoots
    lifeTime: 500,
    radius: 3,
    starLength: 5,
  },
  stars: {
    baseRadius: 2,
    color: 'rgb(255, 255, 255)',
    twinkle: {
      amount: 1, // 0 = no twinkle, 1 = maximum twinkle
      speed: 0.001, // Lower is slower :shrug:
    },
  },
  maxTrailLength: 500,
}

interface StarfieldAnimationProps {
  width?: string
  height?: string
  position?: string
  zIndex?: number
  sx?: React.CSSProperties
}

class Star {
  x: number = 0
  y: number = 0
  vx: number = 0
  vy: number = 0
  radius: number = 0
  twinkleOffset: number

  constructor(
    x: number,
    y: number,
    speed: number,
    direction: number,
    scale: number = 1,
  ) {
    this.x = x
    this.y = y
    this.vx = Math.cos(direction) * speed
    this.vy = Math.sin(direction) * speed
    this.radius = settings.stars.baseRadius * scale
    this.twinkleOffset = Math.random() * Math.PI * 2
  }

  getSpeed(): number {
    return Math.sqrt(this.vx * this.vx + this.vy * this.vy)
  }

  setSpeed(speed: number): void {
    const heading = this.getHeading()
    this.vx = Math.cos(heading) * speed
    this.vy = Math.sin(heading) * speed
  }

  getHeading(): number {
    return Math.atan2(this.vy, this.vx)
  }

  setHeading(heading: number): void {
    const speed = this.getSpeed()
    this.vx = Math.cos(heading) * speed
    this.vy = Math.sin(heading) * speed
  }

  update(): void {
    this.x += this.vx
    this.y += this.vy
  }

  draw(context: CanvasRenderingContext2D): void {
    let alpha = 1
    if (settings.stars.twinkle.amount > 0) {
      const time = Date.now() * settings.stars.twinkle.speed
      alpha =
        1 -
        (Math.sin(time + this.twinkleOffset) * 0.5 + 0.5) *
          settings.stars.twinkle.amount
    }

    const color = tinycolor(settings.stars.color).setAlpha(alpha).toRgbString()
    context.fillStyle = color
    context.beginPath()
    context.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false)
    context.fill()
  }
}

class ShootingStar extends Star {
  opacity: number = 0
  trailLengthDelta: number = 0
  isSpawning: boolean = true
  isDying: boolean = false
  isDead: boolean = false

  constructor(x: number, y: number, speed: number, direction: number) {
    super(x, y, speed, direction)
    this.radius = settings.shootingStar.radius
  }

  update(): void {
    super.update()

    if (this.isSpawning) {
      this.opacity += settings.shootingStar.opacityDelta
      if (this.opacity >= 1.0) {
        this.isSpawning = false
      }
    }

    if (this.isDying) {
      this.opacity -= settings.shootingStar.opacityDelta
      if (this.opacity <= 0.0) {
        this.isDying = false
        this.isDead = true
      }
    }

    this.trailLengthDelta += settings.shootingStar.trailLengthDelta
  }

  draw(context: CanvasRenderingContext2D): void {
    if (this.opacity <= 0) return

    const x = this.x
    const y = this.y
    const currentTrailLength = settings.maxTrailLength * this.trailLengthDelta
    const pos = lineToAngle(x, y, -currentTrailLength, this.getHeading())
    const color = tinycolor(settings.stars.color)
      .setAlpha(this.opacity)
      .toRgbString()

    context.fillStyle = color
    const starLength = settings.shootingStar.starLength
    context.beginPath()
    context.moveTo(x - 1, y + 1)
    context.lineTo(x, y + starLength)
    context.lineTo(x + 1, y + 1)
    context.lineTo(x + starLength, y)
    context.lineTo(x + 1, y - 1)
    context.lineTo(x, y + 1)
    context.lineTo(x, y - starLength)
    context.lineTo(x - 1, y - 1)
    context.lineTo(x - starLength, y)
    context.lineTo(x - 1, y + 1)
    context.lineTo(x - starLength, y)
    context.closePath()
    context.fill()

    context.fillStyle = color
    context.beginPath()
    context.moveTo(x - 1, y - 1)
    context.lineTo(pos.x, pos.y)
    context.lineTo(x + 1, y + 1)
    context.closePath()
    context.fill()
  }

  kill(): void {
    this.isDying = true
  }
}

class Starfield {
  private canvas: HTMLCanvasElement
  private context: CanvasRenderingContext2D
  private stars: Star[] = []
  private shootingStars: ShootingStar[] = []
  private animationFrameId: number = 0
  private shootingStarIntervalId: number | null = null

  constructor(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
    this.canvas = canvas
    this.context = context

    this.handleResize = this.handleResize.bind(this)
    this.update = this.update.bind(this)
    this.createShootingStar = this.createShootingStar.bind(this)
  }

  initialize(): void {
    this.handleResize()
    window.addEventListener('resize', this.handleResize)
    this.animationFrameId = requestAnimationFrame(this.update)

    this.shootingStarIntervalId = window.setInterval(
      this.createShootingStar,
      settings.shootingStar.emittingInterval,
    ) as unknown as number
  }

  cleanup(): void {
    window.removeEventListener('resize', this.handleResize)
    if (this.shootingStarIntervalId) {
      clearInterval(this.shootingStarIntervalId)
    }
    cancelAnimationFrame(this.animationFrameId)
  }

  handleResize(): void {
    this.canvas.width = this.canvas.offsetWidth
    this.canvas.height = this.canvas.offsetHeight
    this.initStars()
  }

  initStars(): void {
    this.stars = []
    this.shootingStars = []

    const canvasWidth = this.canvas.width
    const canvasHeight = this.canvas.height

    settings.layers.forEach((layer) => {
      for (let i = 0; i < layer.count; i++) {
        const star = new Star(
          randomInRange(0, canvasWidth),
          randomInRange(0, canvasHeight),
          layer.speed,
          degreesToRads(settings.angle),
          layer.scale,
        )
        this.stars.push(star)
      }
    })
  }

  createShootingStar(): void {
    const canvasWidth = this.canvas.width
    const canvasHeight = this.canvas.height

    const shootingStar = new ShootingStar(
      randomInRange(canvasWidth / 2, canvasWidth),
      randomInRange(0, canvasHeight / 2),
      randomInRange(
        settings.shootingStar.speed.min,
        settings.shootingStar.speed.max,
      ),
      degreesToRads(settings.angle),
    )

    this.shootingStars.push(shootingStar)

    setTimeout(() => {
      shootingStar.kill()
    }, settings.shootingStar.lifeTime)
  }

  update(): void {
    const canvasWidth = this.canvas.width
    const canvasHeight = this.canvas.height

    this.context.clearRect(0, 0, canvasWidth, canvasHeight)
    this.context.fillStyle = 'rgba(40, 42, 58, 0)'
    this.context.fillRect(0, 0, canvasWidth, canvasHeight)

    this.stars.forEach((star) => {
      star.update()
      star.draw(this.context)

      if (star.x > canvasWidth) star.x = 0
      if (star.x < 0) star.x = canvasWidth
      if (star.y > canvasHeight) star.y = 0
      if (star.y < 0) star.y = canvasHeight
    })

    this.shootingStars.forEach((shootingStar) => {
      shootingStar.update()
      shootingStar.draw(this.context)
    })

    this.shootingStars = this.shootingStars.filter(
      (shootingStar) => !shootingStar.isDead,
    )

    this.animationFrameId = requestAnimationFrame(this.update)
  }
}
export const StarfieldAnimation = ({
  width = '100%',
  height = '50%',
  position = 'absolute',
  zIndex = 0,
  sx,
}: StarfieldAnimationProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const starfieldRef = useRef<Starfield | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const starfield = new Starfield(canvas, context)
    starfieldRef.current = starfield
    starfield.initialize()

    return () => {
      if (starfieldRef.current) {
        starfieldRef.current.cleanup()
      }
    }
  }, [])

  return (
    <Box
      display={{ base: 'none', md: 'block' }}
      as="canvas"
      ref={canvasRef}
      w={width}
      h={height}
      position={position as React.CSSProperties['position']}
      zIndex={zIndex}
      top={0}
      left={0}
      sx={sx}
    />
  )
}
