'use client'

import Lenis from 'lenis'
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { pointerState, scrollState } from '@/lib/scroll-state'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'

interface SmoothScrollApi {
  lock: (locked: boolean) => void
  scrollTo: (target: string | number | HTMLElement) => void
}

const SmoothScrollContext = createContext<SmoothScrollApi>({
  lock: () => {},
  scrollTo: () => {},
})

export function useSmoothScroll(): SmoothScrollApi {
  return useContext(SmoothScrollContext)
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const reduced = usePrefersReducedMotion()
  const [, force] = useState(0)

  useEffect(() => {
    // Reduced motion: skip Lenis entirely and let the browser scroll natively.
    if (reduced) {
      ScrollTrigger.refresh()
      return
    }

    const lenis = new Lenis({
      duration: 1.15,
      // Gentle exponential-out: fast to respond, long to settle.
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
      wheelMultiplier: 0.9,
      autoRaf: false,
    })
    lenisRef.current = lenis
    force((n) => n + 1)

    lenis.on('scroll', (e: { scroll: number; progress: number; velocity: number }) => {
      scrollState.y = e.scroll
      scrollState.progress = e.progress
      scrollState.velocity = e.velocity
      ScrollTrigger.update()
    })

    // One clock for Lenis and GSAP keeps them in perfect step.
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  // Global pointer snapshot for the 3D scene and ambient lighting.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerState.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerState.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const api = useMemo<SmoothScrollApi>(
    () => ({
      lock: (locked: boolean) => {
        const lenis = lenisRef.current
        if (lenis) {
          if (locked) lenis.stop()
          else lenis.start()
        }
        document.documentElement.classList.toggle('lenis-stopped', locked)
        document.body.style.overflow = locked && !lenisRef.current ? 'hidden' : ''
      },
      scrollTo: (target) => {
        const lenis = lenisRef.current
        if (lenis) {
          lenis.scrollTo(target, { offset: 0, duration: 1.4 })
          return
        }
        const el = typeof target === 'string' ? document.querySelector(target) : target
        if (el instanceof HTMLElement) el.scrollIntoView({ behavior: 'auto', block: 'start' })
        else if (typeof target === 'number') window.scrollTo(0, target)
      },
    }),
    [],
  )

  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>
}
