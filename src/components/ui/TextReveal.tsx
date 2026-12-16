'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface TextRevealProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div'
  children: string
  className?: string
  delay?: number
  stagger?: number
  threshold?: number
}

export function TextReveal({
  as: Tag = 'p',
  children,
  className = '',
  delay = 0,
  stagger = 0.015,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.innerHTML = children
      .split('')
      .map((c) => `<span class="inline-block" style="opacity:0">${c === ' ' ? '\u00A0' : c}</span>`)
      .join('')

    const spans = el.querySelectorAll('span')
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { y: 60, opacity: 0, rotateX: -90 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.7,
          stagger,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    })
    return () => ctx.revert()
  }, [children, delay, stagger])

  return (
    <Tag ref={ref as never} className={className} style={{ perspective: 1200 }}>
      {children}
    </Tag>
  )
}
