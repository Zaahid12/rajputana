'use client'

import { useRef, ReactNode, useState } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  glow?: boolean
  tilt?: boolean
}

export function GlassCard({ children, className = '', glow = false, tilt = true }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)

  const handleMove = (e: React.PointerEvent) => {
    if (!tilt) return
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.setProperty('--rx', `${y * -8}deg`)
    card.style.setProperty('--ry', `${x * 8}deg`)
  }

  const handleLeave = () => {
    setHover(false)
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={handleLeave}
      className={`relative overflow-hidden rounded-2xl border transition-all duration-500 ${
        hover
          ? 'border-amber-400/20 bg-white/[0.04]'
          : 'border-white/[0.06] bg-white/[0.02]'
      } ${className}`}
      style={{
        transform: tilt ? 'perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))' : 'none',
        willChange: tilt ? 'transform' : 'auto',
      }}
    >
      {glow && (
        <div
          className={`absolute inset-0 bg-gradient-to-br from-amber-500/[0.04] via-transparent to-transparent pointer-events-none transition-opacity duration-500 ${
            hover ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      {children}
    </div>
  )
}
