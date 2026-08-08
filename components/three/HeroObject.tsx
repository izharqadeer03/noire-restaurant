'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { useMediaQuery, usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'

// Three.js is ~150kB gzipped — it must never block the hero's first paint.
const ClocheScene = dynamic(() => import('./ClocheScene'), { ssr: false })

/**
 * Gates the 3D centrepiece on capability rather than shipping it everywhere:
 * tablet and up, motion allowed, and only rendering frames while on screen.
 * Below that the hero leans on typography and photography, which reads better
 * on a phone anyway.
 */
export function HeroObject({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const wideEnough = useMediaQuery('(min-width: 768px)')
  const reduced = usePrefersReducedMotion()
  const [inView, setInView] = useState(true)
  const [mounted, setMounted] = useState(false)

  const enabled = wideEnough && !reduced

  useEffect(() => {
    if (!enabled) return
    // Let the hero text land first; the scene fades in a beat later.
    const t = window.setTimeout(() => setMounted(true), 260)
    return () => window.clearTimeout(t)
  }, [enabled])

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '120px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [enabled])

  return (
    <div ref={ref} className={className} aria-hidden>
      {/* Ambient wine bloom — also the standalone visual on mobile. */}
      <div
        className="ambient-glow absolute left-1/2 top-1/2 h-[46vw] w-[46vw] max-h-[560px] max-w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(196,90,104,0.46) 0%, rgba(142,45,61,0.2) 42%, transparent 70%)',
        }}
      />
      {enabled && mounted && (
        <div className="absolute inset-0 animate-[fadeIn_1.4s_cubic-bezier(0.16,1,0.3,1)_forwards] opacity-0">
          <ClocheScene active={inView} />
        </div>
      )}
    </div>
  )
}
