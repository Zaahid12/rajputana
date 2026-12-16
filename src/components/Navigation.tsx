'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { hotel } from '@/data/hotel'

interface NavigationProps {
  visible: boolean
}

export function Navigation({ visible }: NavigationProps) {
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = navRef.current
    if (!el) return

    if (visible) {
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
      })
    } else {
      gsap.set(el, { y: -40, opacity: 0 })
    }
  }, [visible])

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50"
      style={{ opacity: 0, transform: 'translateY(-40px)' }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20 px-6 lg:px-8 mt-3 rounded-2xl bg-[rgba(17,17,17,0.75)] backdrop-blur-xl border border-[rgba(200,169,106,0.06)]">
          <a href="#" className="text-ivory font-serif text-lg tracking-[0.15em]">
            <span className="text-gold">R</span>ajputana
          </a>

          <div className="hidden md:flex items-center gap-8">
            {hotel.nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative text-sm font-light tracking-[0.1em] uppercase transition-colors duration-300"
                style={{ color: item.primary ? 'rgba(200, 169, 106, 0.7)' : 'rgba(247, 244, 238, 0.4)' }}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold/40 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <button className="md:hidden flex flex-col gap-1.5 p-2">
            <span className="block w-5 h-px bg-ivory/40" />
            <span className="block w-5 h-px bg-ivory/40" />
            <span className="block w-5 h-px bg-ivory/40" />
          </button>
        </div>
      </div>
    </nav>
  )
}
