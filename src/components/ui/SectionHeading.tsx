'use client'

import { TextReveal } from './TextReveal'
import { ScrollReveal } from './ScrollReveal'

interface SectionHeadingProps {
  label?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'text-center mx-auto' : ''} ${className}`}>
      {label && (
        <ScrollReveal>
          <span className="block text-xs tracking-[0.25em] uppercase text-amber-400/70 font-light mb-4">
            {label}
          </span>
        </ScrollReveal>
      )}
      <TextReveal
        as="h2"
        className="text-4xl lg:text-5xl xl:text-6xl font-serif text-white leading-tight"
      >
        {title}
      </TextReveal>
      {description && (
        <ScrollReveal delay={0.3}>
          <p className="text-white/40 font-light leading-relaxed mt-6 text-base lg:text-lg">
            {description}
          </p>
        </ScrollReveal>
      )}
    </div>
  )
}
