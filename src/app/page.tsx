'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { hotel } from '@/data/hotel'
import { useLenis } from '@/hooks/useLenis'
import { SectionLayout, SectionHeading, FadeIn, Divider, ImageShowcase, StatItem } from '@/components/SectionLayout'
import { Navigation } from '@/components/Navigation'

gsap.registerPlugin(ScrollTrigger)

const Hero = dynamic(
  () => import('@/components/Hero/Hero').then((m) => ({ default: m.Hero })),
  { ssr: false },
)

const IMAGES = {
  palace: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1400&q=85',
  lobby: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1400&q=85',
  room1: 'https://images.unsplash.com/photo-1549638441-b787d2e11f14?w=900&q=85',
  room2: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=900&q=85',
  room3: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=85',
  coffee: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900&q=85',
  dining: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1400&q=85',
  spa: 'https://images.unsplash.com/photo-1562778612-e1e0cda9915c?w=900&q=85',
  pool: 'https://images.unsplash.com/photo-1564501049412-61c2a3793081?w=900&q=85',
  architecture: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1400&q=85',
  restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=85',
  suite: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900&q=85',
  garden: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=700&q=85',
  courtyard: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=700&q=85',
  dessert: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&q=85',
  food: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=85',
  resort: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=85',
}

function AboutSection() {
  return (
    <SectionLayout id="about" className="pb-0">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <FadeIn className="lg:pr-8">
          <SectionHeading
            label="Welcome"
            title="A Legacy Reborn"
            description="Perched on the shores of eternity, Rajputana Grand Palace is a living ode to the valour and grace of Rajasthan's royal dynasties. Every corridor whispers stories of maharajas, every arch frames a masterpiece."
          />
          <div className="mt-10 space-y-5">
            {hotel.heritage.details.map((d, i) => (
              <FadeIn key={d.title} delay={0.2 + i * 0.1}>
                <div className="group">
                  <h3 className="font-serif text-base lg:text-lg transition-colors duration-300" style={{ color: 'rgba(247, 244, 238, 0.8)' }}>
                    {d.title}
                  </h3>
                  <p className="text-sm font-light leading-relaxed mt-1.5" style={{ color: 'rgba(247, 244, 238, 0.3)' }}>
                    {d.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.2} className="lg:-mr-12">
          <div className="relative">
            <ImageShowcase src={IMAGES.palace} alt="Rajputana Grand Palace" aspect="aspect-[4/5]" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 lg:w-24 lg:h-24 rounded-xl border border-[rgba(200,169,106,0.1)] bg-charcoal/80 backdrop-blur-xl flex items-center justify-center">
              <span className="font-serif text-3xl lg:text-4xl" style={{ color: 'rgba(200, 169, 106, 0.4)' }}>✦</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </SectionLayout>
  )
}

function HeritageSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = ref.current?.querySelectorAll('.stat-item')
    if (!items) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: { trigger: ref.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  const stats = [
    { value: '2,000', label: 'Artisans', description: 'Master craftsmen who built the palace over 15 years' },
    { value: '15', label: 'Years', description: 'Dedicated to completing the grand structure' },
    { value: '1887', label: 'Established', description: 'Year the palace first opened its doors' },
  ]

  return (
    <SectionLayout id="heritage" background="alt">
      <SectionHeading
        label="Since 1887"
        title="A Legacy Etched in Stone"
        description="Built over 15 years by 2,000 artisans, the palace blends Rajput and Mughal aesthetics with European detailing."
        align="center"
      />
      <div ref={ref} className="mt-14 lg:mt-16 grid md:grid-cols-3 gap-px rounded-2xl overflow-hidden" style={{ backgroundColor: 'rgba(200, 169, 106, 0.04)' }}>
        {stats.map((s) => (
          <div key={s.label} className="stat-item bg-charcoal" style={{ opacity: 0 }}>
            <StatItem {...s} />
          </div>
        ))}
      </div>
      <FadeIn delay={0.3} className="mt-14 lg:mt-16">
        <div className="relative rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(200, 169, 106, 0.04)' }}>
          <img src={IMAGES.architecture} alt="Palace Architecture" loading="lazy" className="w-full aspect-[21/9] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-charcoal/30" />
        </div>
      </FadeIn>
    </SectionLayout>
  )
}

function SuitesSection() {
  return (
    <SectionLayout id="suites">
      <SectionHeading
        label="Suites & Chambers"
        title="Where Royalty Sleeps"
        description="Each suite is a chapter in the palace story. From the Maharaja's private chambers to garden pavilions overlooking Mughal fountains."
      />
      <div className="mt-14 lg:mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {hotel.rooms.map((room, i) => (
          <FadeIn key={room.id} delay={i * 0.1}>
            <div className="group rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1" style={{ border: '1px solid rgba(200, 169, 106, 0.04)', backgroundColor: 'rgba(247, 244, 238, 0.02)' }}>
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={[IMAGES.room1, IMAGES.room2, IMAGES.room3][i]}
                  alt={room.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 lg:p-7">
                <p className="text-[10px] tracking-[0.2em] uppercase" style={{ color: 'rgba(247, 244, 238, 0.2)' }}>{room.subtitle}</p>
                <h3 className="font-serif text-lg lg:text-xl mt-2 transition-colors duration-300" style={{ color: 'rgba(247, 244, 238, 0.85)' }}>
                  {room.title}
                </h3>
                <p className="text-sm font-light leading-relaxed mt-3 line-clamp-2" style={{ color: 'rgba(247, 244, 238, 0.25)' }}>
                  {room.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {room.features.slice(0, 3).map((f) => (
                    <span key={f} className="px-3 py-1 text-[10px] tracking-[0.1em] uppercase rounded-full" style={{ color: 'rgba(247, 244, 238, 0.25)', backgroundColor: 'rgba(247, 244, 238, 0.03)', border: '1px solid rgba(200, 169, 106, 0.04)' }}>
                      {f}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-5 pt-4" style={{ borderTop: '1px solid rgba(200, 169, 106, 0.04)' }}>
                  <div>
                    <span className="font-serif text-lg" style={{ color: 'rgba(200, 169, 106, 0.65)' }}>{room.price}</span>
                    <span className="text-xs ml-1" style={{ color: 'rgba(247, 244, 238, 0.15)' }}>/ {room.per}</span>
                  </div>
                  <span className="text-xs tracking-[0.15em] uppercase transition-colors duration-300" style={{ color: 'rgba(247, 244, 238, 0.2)' }}>
                    Enquire →
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </SectionLayout>
  )
}

function CafeSection() {
  return (
    <SectionLayout id="cafe" background="alt">
      <SectionHeading
        label="The Marble Arch Café"
        title="Where History Brews"
        description="Tucked beneath the original arched colonnade, serving single-origin coffees and pastries baked in a century-old tandoor."
      />
      <div className="mt-14 lg:mt-16 grid lg:grid-cols-5 gap-8 lg:gap-10 items-start">
        <FadeIn className="lg:col-span-2">
          <div className="relative">
            <ImageShowcase src={IMAGES.coffee} alt="Marble Arch Café" aspect="aspect-[3/4]" />
            <div className="mt-5">
              <p className="text-[10px] tracking-[0.2em] uppercase" style={{ color: 'rgba(200, 169, 106, 0.4)' }}>{hotel.cafe.chef.title}</p>
              <p className="font-serif text-sm mt-1" style={{ color: 'rgba(247, 244, 238, 0.7)' }}>{hotel.cafe.chef.name}</p>
              <p className="text-xs font-light mt-2 leading-relaxed" style={{ color: 'rgba(247, 244, 238, 0.25)' }}>{hotel.cafe.chef.bio}</p>
            </div>
          </div>
        </FadeIn>
        <div className="lg:col-span-3 space-y-px rounded-2xl overflow-hidden" style={{ backgroundColor: 'rgba(200, 169, 106, 0.04)' }}>
          {hotel.cafe.signature.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.08}>
              <div className="p-5 lg:p-6 flex items-center justify-between transition-colors duration-300" style={{ backgroundColor: 'rgba(17, 17, 17, 1)' }}>
                <div className="flex items-start gap-4">
                  <span className="text-xs font-mono mt-0.5" style={{ color: 'rgba(200, 169, 106, 0.3)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-serif text-base lg:text-lg transition-colors duration-300" style={{ color: 'rgba(247, 244, 238, 0.75)' }}>
                      {item.name}
                    </p>
                    <p className="text-sm font-light mt-1" style={{ color: 'rgba(247, 244, 238, 0.25)' }}>{item.desc}</p>
                  </div>
                </div>
                <span className="font-serif text-sm whitespace-nowrap ml-4" style={{ color: 'rgba(200, 169, 106, 0.45)' }}>{item.price}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </SectionLayout>
  )
}

function DiningSection() {
  return (
    <SectionLayout id="dining" background="walnut">
      <SectionHeading
        label="Rang Mahal"
        title="The Golden Thali Experience"
        description="Dine under a 19th-century crystal chandelier in the Hall of Colour. Each thali is a 24-course journey through Rajasthan."
        align="center"
      />
      <div className="mt-14 lg:mt-16 grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
        <FadeIn className="order-2 lg:order-1">
          <ImageShowcase src={IMAGES.dining} alt="Golden Thali Experience" aspect="aspect-[1/1]" />
        </FadeIn>
        <div className="order-1 lg:order-2 flex flex-col justify-center space-y-5">
          {hotel.dining.menus.map((menu, i) => (
            <FadeIn key={menu.name} delay={i * 0.1}>
              <div className="p-6 lg:p-7 rounded-2xl transition-all duration-500" style={{ border: '1px solid rgba(200, 169, 106, 0.06)', backgroundColor: 'rgba(247, 244, 238, 0.02)' }}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-lg" style={{ color: 'rgba(247, 244, 238, 0.8)' }}>{menu.name}</h3>
                  <span className="font-serif" style={{ color: 'rgba(200, 169, 106, 0.55)' }}>{menu.price}</span>
                </div>
                <p className="text-sm font-light" style={{ color: 'rgba(247, 244, 238, 0.25)' }}>{menu.items}</p>
              </div>
            </FadeIn>
          ))}
          <FadeIn delay={0.3}>
            <p className="text-sm font-light leading-relaxed italic" style={{ color: 'rgba(247, 244, 238, 0.2)' }}>
              {hotel.dining.description}
            </p>
          </FadeIn>
        </div>
      </div>
    </SectionLayout>
  )
}

function ExperiencesSection() {
  const icons: Record<string, string> = {
    Spa: '✦',
    Pool: '◈',
    Walk: '◇',
    Music: '♢',
    Event: '✦',
  }

  return (
    <SectionLayout id="experiences" background="alt">
      <SectionHeading
        label="Beyond the Palace"
        title="Curated Experiences"
        description="From Ayurvedic spa treatments in a 200-year-old stepwell to sunset sitar performances on the Jal Mahal terrace."
        align="center"
      />
      <div className="mt-14 lg:mt-16 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5">
        {hotel.experiences.map((exp, i) => (
          <FadeIn key={exp.title} delay={i * 0.08}>
            <div className="group h-full p-6 lg:p-7 rounded-2xl transition-all duration-500 hover:-translate-y-1" style={{ border: '1px solid rgba(200, 169, 106, 0.04)', backgroundColor: 'rgba(247, 244, 238, 0.02)' }}>
              <span className="text-2xl" style={{ color: 'rgba(200, 169, 106, 0.3)' }}>{icons[exp.icon] || '✦'}</span>
              <h3 className="font-serif text-base lg:text-lg mt-4 transition-colors duration-300" style={{ color: 'rgba(247, 244, 238, 0.8)' }}>
                {exp.title}
              </h3>
              <p className="text-sm font-light leading-relaxed mt-2" style={{ color: 'rgba(247, 244, 238, 0.25)' }}>
                {exp.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </SectionLayout>
  )
}

function GallerySection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = ref.current?.querySelectorAll('.gallery-item')
    if (!items) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: { trigger: ref.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  const images = [
    IMAGES.garden, IMAGES.palace, IMAGES.courtyard,
    IMAGES.pool, IMAGES.resort, IMAGES.architecture,
    IMAGES.dessert, IMAGES.restaurant,
  ]

  return (
    <SectionLayout id="gallery">
      <SectionHeading label="Memories" title="A Visual Journey" align="center" />
      <div ref={ref} className="mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-3 auto-rows-[200px] lg:auto-rows-[240px]">
        {images.map((src, i) => (
          <div
            key={i}
            className={`gallery-item rounded-xl overflow-hidden`}
            style={{
              opacity: 0,
              border: '1px solid rgba(200, 169, 106, 0.04)',
              gridColumn: i === 0 || i === 7 ? 'span 2' : undefined,
              gridRow: i === 0 || i === 7 ? 'span 2' : undefined,
            }}
          >
            <img src={src} alt={`Gallery ${i + 1}`} loading="lazy" className="w-full h-full object-cover transition-all duration-700 hover:scale-105" />
          </div>
        ))}
      </div>
    </SectionLayout>
  )
}

function TestimonialsSection() {
  return (
    <SectionLayout id="testimonials" background="alt">
      <SectionHeading label="Guest Voices" title="Words from Our Visitors" align="center" />
      <div className="mt-14 lg:mt-16 grid md:grid-cols-3 gap-5 lg:gap-6">
        {hotel.testimonials.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.1}>
            <div className="p-7 lg:p-8 rounded-2xl h-full flex flex-col" style={{ border: '1px solid rgba(200, 169, 106, 0.04)', backgroundColor: 'rgba(247, 244, 238, 0.02)' }}>
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <span key={s} className="text-sm" style={{ color: s < t.rating ? 'rgba(200, 169, 106, 0.45)' : 'rgba(247, 244, 238, 0.04)' }}>★</span>
                ))}
              </div>
              <p className="text-sm font-light leading-relaxed flex-1 italic" style={{ color: 'rgba(247, 244, 238, 0.3)' }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-6 pt-4" style={{ borderTop: '1px solid rgba(200, 169, 106, 0.04)' }}>
                <p className="font-serif text-sm" style={{ color: 'rgba(247, 244, 238, 0.55)' }}>{t.name}</p>
                <p className="text-xs mt-0.5" style={{ color: 'rgba(247, 244, 238, 0.2)' }}>{t.location}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </SectionLayout>
  )
}

function ReservationSection() {
  return (
    <SectionLayout id="reservation">
      <SectionHeading
        label="Enquire"
        title="Begin Your Journey"
        description="Reserve your royal stay at Rajputana Grand Palace. Our concierge team will curate an experience worthy of royalty."
        align="center"
      />
      <FadeIn delay={0.3}>
        <div className="max-w-xl mx-auto mt-14 lg:mt-16">
          <div className="rounded-2xl p-8 lg:p-10" style={{ border: '1px solid rgba(200, 169, 106, 0.06)', backgroundColor: 'rgba(247, 244, 238, 0.02)', backdropFilter: 'blur(24px)' }}>
            <div className="grid sm:grid-cols-2 gap-4 lg:gap-5">
              {['Full Name', 'Email Address'].map((label) => (
                <div key={label}>
                  <label className="block text-[10px] tracking-[0.2em] uppercase mb-2.5" style={{ color: 'rgba(247, 244, 238, 0.25)' }}>{label}</label>
                  <div className="w-full rounded-xl px-4 py-3.5 text-sm transition-colors duration-300" style={{ backgroundColor: 'rgba(247, 244, 238, 0.03)', border: '1px solid rgba(200, 169, 106, 0.06)', color: 'rgba(247, 244, 238, 0.2)' }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid sm:grid-cols-3 gap-4 lg:gap-5 mt-4 lg:mt-5">
              {['Check In', 'Check Out', 'Guests'].map((label) => (
                <div key={label}>
                  <label className="block text-[10px] tracking-[0.2em] uppercase mb-2.5" style={{ color: 'rgba(247, 244, 238, 0.25)' }}>{label}</label>
                  <div className="w-full rounded-xl px-4 py-3.5 text-sm transition-colors duration-300" style={{ backgroundColor: 'rgba(247, 244, 238, 0.03)', border: '1px solid rgba(200, 169, 106, 0.06)', color: 'rgba(247, 244, 238, 0.2)' }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 lg:mt-7 py-4 text-[10px] tracking-[0.3em] uppercase rounded-xl transition-all duration-500 cursor-pointer" style={{ color: 'rgba(200, 169, 106, 0.7)', backgroundColor: 'rgba(200, 169, 106, 0.08)', border: '1px solid rgba(200, 169, 106, 0.1)' }}>
              Submit Reservation Enquiry
            </button>
          </div>
        </div>
      </FadeIn>
    </SectionLayout>
  )
}

function FooterSection() {
  return (
    <footer className="relative bg-charcoal" style={{ borderTop: '1px solid rgba(200, 169, 106, 0.03)' }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(200,169,106,0.006)_0%,transparent_50%)]" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h3 className="text-2xl font-serif tracking-[0.12em]" style={{ color: 'rgba(247, 244, 238, 0.9)' }}>
              <span style={{ color: 'rgba(200, 169, 106, 0.7)' }}>R</span>ajputana
            </h3>
            <p className="text-sm font-light mt-4 leading-relaxed max-w-sm" style={{ color: 'rgba(247, 244, 238, 0.2)' }}>
              A living heritage, reborn for the modern world.
            </p>
            <div className="mt-8 flex gap-4">
              {['IG', 'FB', 'X', 'YT'].map((s) => (
                <span key={s} className="w-9 h-9 rounded-full flex items-center justify-center text-[10px] tracking-[0.1em] transition-all duration-300 cursor-pointer" style={{ border: '1px solid rgba(200, 169, 106, 0.08)', color: 'rgba(247, 244, 238, 0.2)' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-[10px] tracking-[0.25em] uppercase mb-5" style={{ color: 'rgba(247, 244, 238, 0.2)' }}>Explore</h4>
            <div className="flex flex-col gap-2.5">
              {['Heritage', 'Suites', 'Café', 'Gallery', 'Enquire'].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  className="text-sm font-light transition-all duration-300"
                  style={{ color: 'rgba(247, 244, 238, 0.25)' }}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-[10px] tracking-[0.25em] uppercase mb-5" style={{ color: 'rgba(247, 244, 238, 0.2)' }}>Contact</h4>
            <p className="text-sm font-light" style={{ color: 'rgba(247, 244, 238, 0.25)' }}>{hotel.contact.address.split(',')[0]}</p>
            <p className="text-sm font-light mt-1.5" style={{ color: 'rgba(247, 244, 238, 0.25)' }}>{hotel.contact.phone}</p>
            <p className="text-sm font-light mt-1.5" style={{ color: 'rgba(247, 244, 238, 0.25)' }}>{hotel.contact.email}</p>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-[10px] tracking-[0.25em] uppercase mb-5" style={{ color: 'rgba(247, 244, 238, 0.2)' }}>Stay Connected</h4>
            <div className="flex gap-2">
              <div className="flex-1 rounded-xl px-4 py-3.5 text-sm" style={{ backgroundColor: 'rgba(247, 244, 238, 0.03)', border: '1px solid rgba(200, 169, 106, 0.06)', color: 'rgba(247, 244, 238, 0.2)' }}>
                Email address
              </div>
              <button className="px-5 py-3.5 rounded-xl text-[10px] tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer" style={{ backgroundColor: 'rgba(200, 169, 106, 0.1)', color: 'rgba(200, 169, 106, 0.6)', border: '1px solid rgba(200, 169, 106, 0.08)' }}>
                Subscribe
              </button>
            </div>
            <p className="text-xs font-light mt-3" style={{ color: 'rgba(247, 244, 238, 0.15)' }}>{hotel.contact.instagram}</p>
          </div>
        </div>
        <div className="mt-16 lg:mt-20 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4" style={{ borderTop: '1px solid rgba(200, 169, 106, 0.03)' }}>
          <p className="text-xs font-light" style={{ color: 'rgba(247, 244, 238, 0.12)' }}>&copy; {new Date().getFullYear()} Rajputana Grand Palace</p>
          <div className="flex gap-5 text-xs" style={{ color: 'rgba(247, 244, 238, 0.12)' }}>
            {['Privacy', 'Terms', 'Cookies'].map((l) => (
              <a key={l} href="#" className="transition-colors duration-300">{(l as string)}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Home() {
  const [heroDone, setHeroDone] = useState(false)
  const pageRef = useRef<HTMLDivElement>(null)
  const { start: startLenis, stop: stopLenis } = useLenis()

  useEffect(() => {
    if (!heroDone) {
      stopLenis()
    } else {
      const timer = setTimeout(() => startLenis(), 100)
      return () => clearTimeout(timer)
    }
  }, [heroDone, startLenis, stopLenis])

  useEffect(() => {
    if (!heroDone) return
    ScrollTrigger.refresh()
    const timer = setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => clearTimeout(timer)
  }, [heroDone])

  return (
    <main ref={pageRef} className="relative bg-charcoal">
      <Navigation visible={heroDone} />
      <Hero onComplete={() => setHeroDone(true)} />

      <div className="relative">
        <AboutSection />
        <Divider />
        <HeritageSection />
        <Divider />
        <SuitesSection />
        <Divider />
        <CafeSection />
        <Divider />
        <DiningSection />
        <Divider />
        <ExperiencesSection />
        <Divider />
        <GallerySection />
        <Divider />
        <TestimonialsSection />
        <Divider />
        <ReservationSection />
        <FooterSection />
      </div>
    </main>
  )
}
