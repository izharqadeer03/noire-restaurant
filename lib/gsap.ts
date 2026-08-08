import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Single registration point. Importing gsap from here guarantees ScrollTrigger
 * is registered exactly once, even across HMR reloads.
 */
if (typeof window !== 'undefined') {
  // registerPlugin is idempotent, so this is safe across HMR reloads.
  gsap.registerPlugin(ScrollTrigger)
}

export { gsap, ScrollTrigger }

/** Shared easing so every timeline reads as one hand. */
export const LUXE_EASE = 'power3.out'
export const LUXE_EASE_INOUT = 'power2.inOut'
