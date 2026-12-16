'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import dynamic from 'next/dynamic'

const FramePlayer = dynamic(
  () => import('./FramePlayer').then((m) => ({ default: m.FramePlayer })),
  { ssr: false },
)

const TOTAL_FRAMES = 600
const WHEEL_SENSITIVITY = 2

type HeroPhase = 'idle' | 'playing' | 'outro' | 'done'

interface HeroProps {
  onComplete?: () => void
}

export function Hero({ onComplete }: HeroProps) {
  const [phase, setPhase] = useState<HeroPhase>('idle')
  const [targetFrame, setTargetFrame] = useState(0)

  const overlayRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const scrollYRef = useRef(0)

  const handleStart = useCallback(() => {
    scrollYRef.current = window.scrollY
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollYRef.current}px`
    document.body.style.width = '100%'
    setPhase('playing')
  }, [])

  const handleLastFrame = useCallback(() => {
    setPhase('outro')
  }, [])

  useEffect(() => {
    if (phase !== 'idle') return

    const btn = buttonRef.current
    if (!btn) return

    const handleMove = (e: PointerEvent) => {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      gsap.to(btn, {
        x: x * 0.12,
        y: y * 0.12,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    const handleLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
      })
    }

    btn.addEventListener('pointermove', handleMove)
    btn.addEventListener('pointerleave', handleLeave)

    return () => {
      btn.removeEventListener('pointermove', handleMove)
      btn.removeEventListener('pointerleave', handleLeave)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'playing') return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const delta = e.deltaY > 0 ? WHEEL_SENSITIVITY : -WHEEL_SENSITIVITY
      setTargetFrame((prev) => Math.max(0, Math.min(TOTAL_FRAMES - 1, prev + delta)))
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [phase])

  useEffect(() => {
    if (phase !== 'outro') return

    gsap.to(contentRef.current, { opacity: 0, duration: 0.5, ease: 'power2.in' })
    gsap.to(hintRef.current, { opacity: 0, duration: 0.4, ease: 'power2.in' })

    const timer = setTimeout(() => {
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      setPhase('done')
      onComplete?.()
    }, 800)

    return () => clearTimeout(timer)
  }, [phase, onComplete])

  useEffect(() => {
    if (phase !== 'done') return
    window.scrollTo(0, scrollYRef.current)
  }, [phase])

  return (
    <section className="relative w-full h-dvh bg-charcoal overflow-hidden">
      <FramePlayer targetFrame={targetFrame} onLastFrameReached={handleLastFrame} />

      {phase === 'idle' && (
        <div
          ref={overlayRef}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center"
          style={{ backgroundColor: 'rgba(17, 17, 17, 0.7)', backdropFilter: 'blur(4px)' }}
        >
          <button
            ref={buttonRef}
            onClick={handleStart}
            className="flex flex-col items-center gap-8 group cursor-pointer will-change-transform"
          >
            <div
              className="w-20 h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center transition-all duration-700 group-hover:scale-110"
              style={{ border: '1px solid rgba(200, 169, 106, 0.15)' }}
            >
              <span
                className="text-2xl lg:text-3xl transition-all duration-700"
                style={{ color: 'rgba(200, 169, 106, 0.35)' }}
              >
                ✦
              </span>
            </div>
            <div className="text-center">
              <p className="text-[10px] tracking-[0.35em] uppercase font-light" style={{ color: 'rgba(200, 169, 106, 0.4)' }}>
                Click to Enter
              </p>
              <p className="text-[10px] tracking-[0.3em] uppercase font-light mt-3" style={{ color: 'rgba(247, 244, 238, 0.15)' }}>
                Rajputana Grand Palace
              </p>
            </div>
          </button>
        </div>
      )}

      {phase === 'playing' && (
        <div
          ref={contentRef}
          className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-20 lg:pb-28"
        >
          <div className="text-center">
            <div className="overflow-hidden">
              <p className="font-serif text-4xl lg:text-6xl xl:text-7xl tracking-wider" style={{ color: 'rgba(247, 244, 238, 0.85)' }}>
                Rajputana
              </p>
            </div>
            <div className="overflow-hidden mt-1">
              <p className="text-xs lg:text-sm tracking-[0.35em] uppercase font-light" style={{ color: 'rgba(200, 169, 106, 0.35)' }}>
                Grand Palace
              </p>
            </div>
          </div>
        </div>
      )}

      {phase === 'playing' && (
        <div
          ref={hintRef}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none"
        >
          <p className="text-[10px] tracking-[0.35em] uppercase font-light" style={{ color: 'rgba(247, 244, 238, 0.15)' }}>
            Scroll to explore
          </p>
        </div>
      )}

      {phase === 'outro' && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-20 text-center animate-fade-in pointer-events-none">
          <p className="text-[10px] tracking-[0.35em] uppercase font-light" style={{ color: 'rgba(200, 169, 106, 0.35)' }}>
            Continue to the palace
          </p>
        </div>
      )}
    </section>
  )
}
