import { useEffect, useRef } from 'react'

type Star = {
  x: number
  y: number
  radius: number
  alpha: number
  drift: number
  depth: number
}

type CursorSpark = {
  x: number
  y: number
  dx: number
  dy: number
  radius: number
  duration: number
  expiresAt: number
}

function CosmicCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(pointer: fine)')
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const scroll = { y: window.scrollY }
    let width = 0
    let height = 0
    let frame = 0
    let lastFrame = 0
    let stars: Star[] = []
    let sparks: CursorSpark[] = []
    const mobile = window.matchMedia('(max-width: 700px)').matches
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      const count = Math.min(mobile ? 34 : 72, Math.round((width * height) / 15000))
      stars = Array.from({ length: Math.max(24, count) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.15 + 0.2,
        alpha: Math.random() * 0.42 + 0.1,
        drift: Math.random() * 0.11 + 0.015,
        depth: Math.random() * 0.7 + 0.3,
      }))
      draw()
    }

    const draw = (now = performance.now()) => {
      const isLight = document.documentElement.dataset.theme === 'light'
      const starColor = isLight ? '80, 74, 105' : '202, 211, 241'
      const orbitColor = isLight ? '104, 71, 181' : '163, 146, 211'
      const pointerX = (pointer.x - width / 2) * 0.012
      const pointerY = (pointer.y - height / 2) * 0.012
      const depthOffset = (scroll.y / Math.max(height, 1)) * 5

      context.clearRect(0, 0, width, height)
      stars.forEach((star, index) => {
        if (!reducedMotion.matches && document.visibilityState === 'visible') {
          star.y += star.drift * star.depth
          if (star.y > height + 3) {
            star.y = -3
            star.x = Math.random() * width
          }
        }
        const offsetX = pointerX * star.depth
        const offsetY = pointerY * star.depth + depthOffset * star.depth
        const twinkle = reducedMotion.matches ? 1 : 0.82 + Math.sin(lastFrame / 1800 + index) * 0.18
        context.beginPath()
        context.fillStyle = `rgba(${starColor}, ${star.alpha * twinkle})`
        context.arc(star.x + offsetX, star.y + offsetY, star.radius, 0, Math.PI * 2)
        context.fill()
      })

      sparks = sparks.filter((spark) => spark.expiresAt > now)
      sparks.forEach((spark) => {
        const remaining = (spark.expiresAt - now) / spark.duration
        const progress = 1 - remaining
        context.beginPath()
        context.fillStyle = `rgba(${isLight ? '104, 71, 181' : '174, 144, 255'}, ${remaining * 0.72})`
        context.arc(
          spark.x + spark.dx * progress,
          spark.y + spark.dy * progress,
          spark.radius * (1 - progress * 0.45),
          0,
          Math.PI * 2,
        )
        context.fill()
      })

      context.save()
      context.translate(width * 0.74 + pointerX * 0.45, height * 0.43 + pointerY * 0.45 - depthOffset)
      context.rotate(-0.28)
      context.strokeStyle = `rgba(${orbitColor}, ${isLight ? 0.09 : 0.14})`
      context.lineWidth = 1
      context.beginPath()
      context.ellipse(0, 0, Math.min(width * 0.31, 430), Math.min(height * 0.25, 240), 0, 0, Math.PI * 2)
      context.stroke()
      context.beginPath()
      context.ellipse(0, 0, Math.min(width * 0.24, 330), Math.min(height * 0.34, 290), 0.6, 0, Math.PI * 2)
      context.stroke()
      context.restore()

      const glowRadius = mobile ? 130 : 210
      const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, glowRadius)
      glow.addColorStop(0, isLight ? 'rgba(104, 71, 181, 0.055)' : 'rgba(174, 144, 255, 0.09)')
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
      context.fillStyle = glow
      context.fillRect(pointer.x - glowRadius, pointer.y - glowRadius, glowRadius * 2, glowRadius * 2)
    }

    const animate = (now: number) => {
      if (reducedMotion.matches || document.visibilityState !== 'visible') return
      frame = window.requestAnimationFrame(animate)
      const interval = mobile ? 1000 / 30 : 1000 / 45
      if (now - lastFrame < interval) return
      lastFrame = now
      draw(now)
    }

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!finePointer.matches || reducedMotion.matches) return
      pointer.x = event.clientX
      pointer.y = event.clientY

      const now = performance.now()
      const burst = Array.from({ length: 6 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 6 + Math.random() * 0.2
        const distance = 14 + Math.random() * 10
        const duration = 360

        return {
          x: pointer.x,
          y: pointer.y,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance,
          radius: 1 + Math.random(),
          duration,
          expiresAt: now + duration,
        }
      })
      sparks.push(...burst)
      if (sparks.length > 36) sparks.splice(0, sparks.length - 36)
    }
    const onScroll = () => {
      scroll.y = window.scrollY
    }
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        window.cancelAnimationFrame(frame)
      } else if (!reducedMotion.matches) {
        frame = window.requestAnimationFrame(animate)
      } else {
        draw()
      }
    }
    const onMotionPreference = () => {
      window.cancelAnimationFrame(frame)
      if (reducedMotion.matches) {
        sparks = []
        draw()
      }
      else frame = window.requestAnimationFrame(animate)
    }
    const themeObserver = new MutationObserver(() => draw())
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    reducedMotion.addEventListener('change', onMotionPreference)
    if (!reducedMotion.matches) frame = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
      reducedMotion.removeEventListener('change', onMotionPreference)
      themeObserver.disconnect()
    }
  }, [])

  return (
    <div className="cosmic-canvas-layer" aria-hidden="true">
      <canvas ref={canvasRef} className="cosmic-canvas" />
    </div>
  )
}

export default CosmicCanvas
