'use client'

import { useEffect, useRef, useCallback } from 'react'
import Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface LenisInstance {
  start: () => void
  stop: () => void
  destroy: () => void
  scrollTo: (target: string | number, options?: { offset?: number; immediate?: boolean; duration?: number }) => void
}

export function useLenis(): LenisInstance {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1 - Math.pow(1 - t, 3)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis
    lenis.stop()

    lenis.on('scroll', ScrollTrigger.update)

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const start = useCallback(() => {
    lenisRef.current?.start()
  }, [])

  const stop = useCallback(() => {
    lenisRef.current?.stop()
  }, [])

  const destroy = useCallback(() => {
    lenisRef.current?.destroy()
    lenisRef.current = null
  }, [])

  const scrollTo = useCallback(
    (target: string | number, options?: { offset?: number; immediate?: boolean; duration?: number }) => {
      lenisRef.current?.scrollTo(target, options)
    },
    [],
  )

  return { start, stop, destroy, scrollTo }
}
