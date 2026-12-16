'use client'

import { useRef, useEffect, ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  from?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  duration?: number
  distance?: number
  once?: boolean
  scrub?: boolean
}

export function ScrollReveal({
  children,
  className = '',
  from = 'up',
  delay = 0,
  duration = 1,
  distance = 60,
  once = true,
  scrub = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const offset: Record<string, number> = {}
    if (from === 'up') offset.y = distance
    else if (from === 'down') offset.y = -distance
    else if (from === 'left') offset.x = distance
    else if (from === 'right') offset.x = -distance

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, ...offset },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: once ? 'play none none none' : 'play none none reverse',
            scrub: scrub ? 1.5 : false,
          },
        },
      )
    })

    return () => ctx.revert()
  }, [from, delay, duration, distance, once, scrub])

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  )
}
