'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { TESTIMONIALS } from '@/lib/content'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'
import { cn, pad } from '@/lib/utils'

const ROTATE_MS = 6800

/**
 * One enormous quote at a time, cross-fading on a slow timer, with a hairline
 * counting down beneath it. Cards would have made this a testimonial section;
 * the scale is what makes it editorial.
 */
export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = usePrefersReducedMotion()
  const active = TESTIMONIALS[index]

  const go = useCallback((next: number) => {
    setIndex((next + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    if (paused || reduced) return
    const t = window.setTimeout(() => go(index + 1), ROTATE_MS)
    return () => window.clearTimeout(t)
  }, [index, paused, reduced, go])

  return (
    <Section tone="void" aria-label="Guest testimonials" className="overflow-hidden">
      {/* Ambient wine wash behind the type */}
      <div
        aria-hidden
        className="ambient-glow pointer-events-none absolute left-1/2 top-1/2 h-[60vw] w-[60vw] max-h-[720px] max-w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(196,90,104,0.24) 0%, transparent 68%)',
        }}
      />

      <div
        className={cn('shell relative', paused && 'countdown-paused')}
        style={{ ['--countdown-duration' as string]: `${ROTATE_MS}ms` }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <Eyebrow index="11">In Their Words</Eyebrow>

        <div className="relative mt-12 min-h-[46svh] md:min-h-[52svh]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={active.id}
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <blockquote>
                <p className="max-w-[18ch] font-display text-[clamp(2.1rem,6.4vw,6rem)] font-light leading-[1.02] text-bone md:max-w-[15ch]">
                  <span className="text-wine/70">“</span>
                  {active.quote}
                  <span className="text-wine/70">”</span>
                </p>
              </blockquote>

              <figcaption className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                <span className="font-display text-xl font-light text-bone md:text-2xl">
                  {active.name}
                </span>
                <span aria-hidden className="h-px w-8 bg-line-strong" />
                <span className="eyebrow">{active.city}</span>
                <span className="eyebrow text-wine" aria-label={`${active.rating} out of 5`}>
                  {'★'.repeat(active.rating)}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center gap-8 border-t border-line pt-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(index - 1)}
              className="eyebrow text-muted transition-colors hover:text-bone"
              aria-label="Previous testimonial"
            >
              Prev
            </button>
            <span aria-hidden className="h-3 w-px bg-line-strong" />
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="eyebrow text-muted transition-colors hover:text-bone"
              aria-label="Next testimonial"
            >
              Next
            </button>
          </div>

          <ol className="flex flex-1 items-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <li key={t.id} className="flex-1">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === index}
                  className="relative block h-px w-full bg-line"
                >
                  {i === index && (
                    <span
                      key={index}
                      className={cn(
                        'absolute inset-y-0 left-0 block bg-wine',
                        !reduced && 'countdown-fill',
                      )}
                      style={reduced ? { width: '100%' } : undefined}
                    />
                  )}
                </button>
              </li>
            ))}
          </ol>

          <span className="eyebrow tabular-nums text-muted">
            {pad(index + 1)} <span className="text-muted/40">/ {pad(TESTIMONIALS.length)}</span>
          </span>
        </div>
      </div>
    </Section>
  )
}
