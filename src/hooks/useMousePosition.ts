'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

export interface MouseState {
  x: number
  y: number
  normX: number
  normY: number
  velocity: number
  deltaX: number
  deltaY: number
}

export function useMousePosition() {
  const [state, setState] = useState<MouseState>({
    x: 0,
    y: 0,
    normX: 0,
    normY: 0,
    velocity: 0,
    deltaX: 0,
    deltaY: 0,
  })

  const prev = useRef({ x: 0, y: 0, t: 0 })
  useEffect(() => { prev.current.t = performance.now() }, [])

  const handle = useCallback((e: PointerEvent) => {
    const now = performance.now()
    const dt = Math.max(now - prev.current.t, 1)
    const dx = e.clientX - prev.current.x
    const dy = e.clientY - prev.current.y
    const dist = Math.sqrt(dx * dx + dy * dy)

    setState({
      x: e.clientX,
      y: e.clientY,
      normX: (e.clientX / window.innerWidth) * 2 - 1,
      normY: -(e.clientY / window.innerHeight) * 2 + 1,
      velocity: Math.min(dist / dt, 8),
      deltaX: dx,
      deltaY: dy,
    })

    prev.current = { x: e.clientX, y: e.clientY, t: now }
  }, [])

  useEffect(() => {
    prev.current = { x: window.innerWidth / 2, y: window.innerHeight / 2, t: performance.now() }
    window.addEventListener('pointermove', handle, { passive: true })
    return () => window.removeEventListener('pointermove', handle)
  }, [handle])

  return state
}
