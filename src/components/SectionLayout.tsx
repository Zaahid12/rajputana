'use client'

import { useRef, useEffect, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SectionLayoutProps {
  id?: string
  className?: string
  children: ReactNode
  background?: 'charcoal' | 'alt' | 'walnut'
  bleed?: boolean
}

export function SectionLayout({ id, className = '', children, background = 'charcoal', bleed = false }: SectionLayoutProps) {
  const bgMap = {
    charcoal: 'bg-charcoal',
    alt: 'bg-charcoal-alt',
    walnut: 'bg-[#1A1512]',
  }

  return (
    <section id={id} className={`relative py-28 lg:py-36 xl:py-40 overflow-hidden ${bgMap[background]} ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,169,106,0.008)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(200,169,106,0.012)_0%,transparent_50%)]" />
      <div className={`relative ${bleed ? '' : 'max-w-7xl mx-auto px-6 lg:px-12'}`}>
        {children}
      </div>
    </section>
  )
}

interface SectionHeadingProps {
  label?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
  titleSize?: 'default' | 'large'
}

export function SectionHeading({ label, title, description, align = 'left', className = '', titleSize = 'default' }: SectionHeadingProps) {
  const headingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = headingRef.current
    if (!el) return

    const chars = el.querySelectorAll('.reveal-char')
    const fadeEls = el.querySelectorAll('.reveal-fade')

    const ctx = gsap.context(() => {
      if (chars.length) {
        gsap.fromTo(
          chars,
          { y: 50, opacity: 0, rotateX: -20 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.9,
            stagger: 0.015,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' },
          },
        )
      }

      if (fadeEls.length) {
        gsap.fromTo(
          fadeEls,
          { y: 15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' },
          },
        )
      }
    })

    return () => ctx.revert()
  }, [])

  const sizeClass = titleSize === 'large' ? 'text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl' : 'text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl'

  return (
    <div ref={headingRef} className={`max-w-3xl ${align === 'center' ? 'text-center mx-auto' : ''} ${className}`}>
      {label && (
        <div className="reveal-fade mb-4 lg:mb-5" style={{ opacity: 0 }}>
          <span className="inline-block text-[10px] lg:text-xs tracking-[0.25em] uppercase font-light" style={{ color: 'rgba(200, 169, 106, 0.5)' }}>
            — {label}
          </span>
        </div>
      )}
      <h2 className={`${sizeClass} font-serif leading-[1.08] tracking-tight`} style={{ color: 'rgba(247, 244, 238, 0.92)' }}>
        {title.split('').map((char, i) => (
          <span key={i} className="reveal-char inline-block" style={{ opacity: 0 }}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h2>
      {description && (
        <div className="reveal-fade mt-6 lg:mt-7" style={{ opacity: 0 }}>
          <p className="font-light leading-relaxed text-sm lg:text-base max-w-2xl mx-auto" style={{ color: 'rgba(247, 244, 238, 0.35)' }}>
            {description}
          </p>
        </div>
      )}
    </div>
  )
}

interface FadeInProps {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}

export function FadeIn({ children, delay = 0, className = '', y = 24 }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
        },
      )
    })
    return () => ctx.revert()
  }, [delay, y])

  return <div ref={ref} className={className} style={{ opacity: 0 }}>{children}</div>
}

export function Divider() {
  return (
    <div className="relative h-px max-w-7xl mx-auto px-6 lg:px-12">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(200,169,106,0.06)] to-transparent" />
    </div>
  )
}

interface ImageShowcaseProps {
  src: string
  alt: string
  className?: string
  aspect?: string
}

export function ImageShowcase({ src, alt, className = '', aspect = 'aspect-[4/3]' }: ImageShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const img = imgRef.current
    const container = containerRef.current
    if (!img || !container) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.15 },
        {
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: container, start: 'top 85%', toggleActions: 'play none none none' },
        },
      )
      gsap.fromTo(
        container,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.4,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: container, start: 'top 85%', toggleActions: 'play none none none' },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className={`overflow-hidden rounded-2xl ${aspect} ${className}`} style={{ clipPath: 'inset(0 100% 0 0)' }}>
      <img ref={imgRef} src={src} alt={alt} loading="lazy" className="w-full h-full object-cover" />
    </div>
  )
}

interface StatProps {
  value: string
  label: string
  description?: string
}

export function StatItem({ value, label, description }: StatProps) {
  return (
    <div className="text-center p-6 lg:p-8">
      <p className="text-4xl lg:text-5xl font-serif" style={{ color: 'rgba(200, 169, 106, 0.75)' }}>{value}</p>
      <p className="text-[10px] tracking-[0.2em] uppercase mt-3 mb-2" style={{ color: 'rgba(247, 244, 238, 0.35)' }}>{label}</p>
      {description && (
        <p className="text-sm font-light leading-relaxed max-w-xs mx-auto" style={{ color: 'rgba(247, 244, 238, 0.2)' }}>{description}</p>
      )}
    </div>
  )
}
