'use client'

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import { useCursor } from './CursorProvider'
import { useHasFinePointer, usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'

const SIZES: Record<string, number> = {
  default: 10,
  link: 34,
  explore: 104,
  view: 104,
  drag: 84,
  hidden: 0,
}

/**
 * Custom cursor: a small claret ring that swells into a labelled disc over
 * imagery. Mounted only on fine-pointer devices, so touch users keep the
 * native behaviour and pay nothing for it.
 */
export function Cursor() {
  const { mode, label } = useCursor()
  const fine = useHasFinePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = fine && !reduced

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  // Two different spring weights: the dot tracks tightly, the ring trails.
  const ringX = useSpring(x, { stiffness: 320, damping: 34, mass: 0.55 })
  const ringY = useSpring(y, { stiffness: 320, damping: 34, mass: 0.55 })

  const size = SIZES[mode] ?? SIZES.default
  const springSize = useSpring(size, { stiffness: 260, damping: 30 })
  const offset = useTransform(springSize, (s) => -s / 2)

  useEffect(() => {
    springSize.set(size)
  }, [size, springSize])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-custom-cursor')

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const isLabelled = mode === 'explore' || mode === 'view' || mode === 'drag'

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      {/* Trailing ring / disc */}
      <motion.div
        className="absolute top-0 left-0 rounded-full flex items-center justify-center"
        style={{
          x: ringX,
          y: ringY,
          width: springSize,
          height: springSize,
          translateX: offset,
          translateY: offset,
          backgroundColor: isLabelled ? 'rgba(196,90,104,0.92)' : 'transparent',
          border: isLabelled ? 'none' : '1px solid rgba(196,90,104,0.7)',
          backdropFilter: isLabelled ? 'none' : 'invert(6%)',
        }}
      >
        <AnimatePresence>
          {isLabelled && label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="eyebrow text-void whitespace-nowrap"
              style={{ color: '#080808' }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precise dot, hidden when the disc takes over */}
      <motion.div
        className="absolute top-0 left-0 rounded-full bg-bone"
        style={{ x, y, width: 4, height: 4, translateX: -2, translateY: -2 }}
        animate={{ opacity: isLabelled || mode === 'hidden' ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  )
}
