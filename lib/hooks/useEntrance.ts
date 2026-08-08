'use client'

import { usePrefersReducedMotion } from './useMediaQuery'

interface EntranceOptions {
  /** Travel distance in px. */
  y?: number
  delay?: number
  duration?: number
}

/**
 * Spreadable props for a scroll-triggered entrance.
 *
 * The reduced-motion branch resolves to a visible state rather than returning
 * nothing. Dropping the props would leave the server-rendered `opacity: 0`
 * sitting on the element with nothing left to animate it away — the media
 * query only resolves after mount, so the hidden markup has already shipped.
 */
export function useEntrance({ y = 36, delay = 0, duration = 0.95 }: EntranceOptions = {}) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return {
      initial: false as const,
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0 },
    }
  }

  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-6% 0px' },
    transition: { duration, delay, ease: [0.16, 1, 0.3, 1] as const },
  }
}
