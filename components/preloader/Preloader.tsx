'use client'

import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion'
import { useEffect, useState } from 'react'
import { LOADER_STAGES, BRAND } from '@/lib/content'
import { useExperience } from '@/components/providers/ExperienceProvider'
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'
import { pad } from '@/lib/utils'

const FILL_DURATION = 1.5
const CURTAIN_DURATION = 1.0

/**
 * Entry sequence: wordmark, three named stages, a hairline that fills, then the
 * curtain lifts into the hero. Total ≈ 2s — long enough to feel deliberate,
 * short enough that nobody waits for it.
 */
export function Preloader() {
  const { markReady } = useExperience()
  const { lock } = useSmoothScroll()
  const reduced = usePrefersReducedMotion()

  const [visible, setVisible] = useState(true)
  const [lifting, setLifting] = useState(false)
  const [stage, setStage] = useState(0)
  const [percent, setPercent] = useState(0)

  const progress = useMotionValue(0)

  useMotionValueEvent(progress, 'change', (v) => {
    setPercent(Math.round(v))
    setStage(Math.min(LOADER_STAGES.length - 1, Math.floor(v / (100 / LOADER_STAGES.length))))
  })

  useEffect(() => {
    lock(true)

    if (reduced) {
      lock(false)
      markReady()
      setVisible(false)
      return
    }

    const controls = animate(progress, 100, {
      duration: FILL_DURATION,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => setLifting(true),
    })

    return () => controls.stop()
    // Run exactly once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Release the scroll lock the moment the curtain starts moving, so the page
  // is already interactive by the time it clears the fold.
  useEffect(() => {
    if (!lifting) return
    lock(false)
    markReady()
    const t = window.setTimeout(() => setVisible(false), CURTAIN_DURATION * 1000)
    return () => window.clearTimeout(t)
  }, [lifting, lock, markReady])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] bg-void flex flex-col items-center justify-center"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          animate={{ clipPath: lifting ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: CURTAIN_DURATION, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="flex flex-col items-center gap-10 px-6"
            animate={{ opacity: lifting ? 0 : 1, y: lifting ? -24 : 0 }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
          >
            {/* Wordmark */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.5rem,9vw,5.5rem)] font-light tracking-[0.18em] text-bone leading-none"
              >
                {BRAND.name}
              </motion.h1>
            </div>

            {/* Stage list */}
            <ul className="flex flex-col items-center gap-2" aria-hidden>
              {LOADER_STAGES.map((label, i) => (
                <li key={label} className="overflow-hidden">
                  <motion.span
                    className="flex items-baseline gap-3 eyebrow"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{
                      opacity: stage >= i ? 1 : 0.18,
                      y: 0,
                      color: stage === i ? 'var(--color-wine)' : undefined,
                    }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.12 }}
                  >
                    <span>{pad(i + 1)}</span>
                    <span aria-hidden>—</span>
                    <span>{label}</span>
                  </motion.span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Hairline progress */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 flex items-center gap-6 px-6 pb-8 md:px-12"
            animate={{ opacity: lifting ? 0 : 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="relative h-px flex-1 bg-line">
              <motion.div
                className="absolute inset-y-0 left-0 w-full bg-wine origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: percent / 100 }}
                transition={{ duration: 0.12, ease: 'linear' }}
              />
            </div>
            <span className="eyebrow tabular-nums text-muted w-10 text-right">{percent}</span>
          </motion.div>

          <span className="sr-only" role="status">
            Loading {BRAND.name}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
