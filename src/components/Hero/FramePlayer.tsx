'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'

const TOTAL_FRAMES = 600
const PRELOAD_RANGE = 30
const UNLOAD_THRESHOLD = 80
const LERP_SPEED = 0.06
const PARALLAX_FACTOR = 0.02
const COMPLETION_THRESHOLD = TOTAL_FRAMES - 2

function pad(n: number) {
  return String(n + 1).padStart(4, '0')
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function path(i: number) {
  return `/frames/frame${pad(i)}.webp`
}

interface FramePlayerProps {
  targetFrame: number
  onLastFrameReached?: () => void
}

export function FramePlayer({ targetFrame, onLastFrameReached }: FramePlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map())
  const loadingRef = useRef<Set<number>>(new Set())
  const targetRef = useRef(targetFrame)
  const displayRef = useRef(0)
  const parallaxRef = useRef(0)
  const mouseTarget = useRef({ x: 0 })
  const completedRef = useRef(false)
  const onLastFrameRef = useRef(onLastFrameReached)

  useEffect(() => {
    targetRef.current = targetFrame
  }, [targetFrame])

  useEffect(() => {
    onLastFrameRef.current = onLastFrameReached
  }, [onLastFrameReached])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: false })
    if (!ctx) return
    const c = ctx
    const cache = cacheRef.current
    const loading = loadingRef.current
    const mouseTarget_ = mouseTarget.current

    const dpr = window.devicePixelRatio || 1
    const dims = { w: window.innerWidth, h: window.innerHeight }
    let raf = 0
    let lastCenter = -1

    function loadFrame(i: number) {
      if (i < 0 || i >= TOTAL_FRAMES) return
      if (cache.has(i) || loading.has(i)) return
      loading.add(i)
      const img = new Image()
      img.onload = () => { cache.set(i, img); loading.delete(i) }
      img.onerror = () => loading.delete(i)
      img.src = path(i)
    }

    function manage(center: number) {
      if (Math.abs(center - lastCenter) < 5) return
      lastCenter = center
      const s = Math.max(0, Math.floor(center) - PRELOAD_RANGE)
      const e = Math.min(TOTAL_FRAMES - 1, Math.ceil(center) + PRELOAD_RANGE)
      for (let i = s; i <= e; i++) {
        if (!cache.has(i) && !loading.has(i)) loadFrame(i)
      }
      for (const k of cache.keys()) {
        if (Math.abs(k - center) > UNLOAD_THRESHOLD) cache.delete(k)
      }
    }

    function resize() {
      const w = window.innerWidth
      const h = window.innerHeight
      canvas!.width = w * dpr
      canvas!.height = h * dpr
      canvas!.style.width = w + 'px'
      canvas!.style.height = h + 'px'
      c.scale(dpr, dpr)
      dims.w = w
      dims.h = h
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      gsap.to(mouseTarget_, {
        x: x * PARALLAX_FACTOR,
        duration: 1.6,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    function preloadImmediate(idx: number) {
      const s = Math.max(0, Math.floor(idx) - PRELOAD_RANGE)
      const e = Math.min(TOTAL_FRAMES - 1, Math.ceil(idx) + PRELOAD_RANGE)
      for (let i = s; i <= e; i++) {
        if (!cache.has(i) && !loading.has(i)) loadFrame(i)
      }
    }

    loadFrame(0)
    loadFrame(1)

    function render() {
      displayRef.current = lerp(displayRef.current, targetRef.current, LERP_SPEED)
      parallaxRef.current = lerp(parallaxRef.current, mouseTarget_.x, LERP_SPEED)

      const { w, h } = dims
      const idx = Math.round(displayRef.current)
      const img = cache.get(idx)

      if (img) {
        const iw = img.naturalWidth
        const ih = img.naturalHeight
        const aspect = iw / ih
        const ca = w / h
        let sx: number, sy: number, sw: number, sh: number

        if (aspect > ca) {
          sh = ih; sw = sh * ca; sx = (iw - sw) / 2 + parallaxRef.current * iw; sy = 0
        } else {
          sw = iw; sh = sw / ca; sx = parallaxRef.current * iw; sy = (ih - sh) / 2
        }

        c.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)
      } else {
        c.fillStyle = '#000'
        c.fillRect(0, 0, w, h)
        loadFrame(idx)
      }

      manage(idx)
      preloadImmediate(idx + PRELOAD_RANGE)

      if (!completedRef.current && displayRef.current >= COMPLETION_THRESHOLD) {
        completedRef.current = true
        onLastFrameRef.current?.()
      }

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      cache.clear()
      gsap.killTweensOf(mouseTarget_)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 block"
      style={{ width: '100vw', height: '100vh', imageRendering: 'auto' }}
    />
  )
}
