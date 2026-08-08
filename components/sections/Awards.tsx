'use client'

import { motion, type Variants } from 'framer-motion'
import { AWARDS } from '@/lib/content'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'

/**
 * Prestige stated plainly. Each row draws its own rule, then the text rises
 * through it — the animation is the only decoration in the section.
 *
 * The scroll trigger sits on the row, never on the masked spans: an element
 * translated fully outside an `overflow-hidden` parent is clipped away, and
 * IntersectionObserver honours ancestor clipping, so it would never report
 * itself as visible and would stay hidden forever.
 */
const row: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
}

const rule: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
}

const rise: Variants = {
  hidden: { y: '115%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
}

export function Awards() {
  const reduced = usePrefersReducedMotion()
  // Under reduced motion the rows start resolved rather than waiting on a
  // scroll trigger that may never fire for a clipped element.
  const gate = reduced
    ? { initial: false as const, animate: 'visible' as const, transition: { duration: 0 } }
    : {
        initial: 'hidden' as const,
        whileInView: 'visible' as const,
        viewport: { once: true, margin: '-6% 0px' },
      }

  return (
    <Section tone="surface" spacing="tight" aria-label="Awards and recognition">
      <div className="shell">
        <Eyebrow index="12">Recognition</Eyebrow>

        <ul className="mt-10">
          {AWARDS.map((award) => (
            <motion.li key={award.id} className="relative" variants={row} {...gate}>
              <motion.span
                aria-hidden
                variants={rule}
                className="absolute inset-x-0 top-0 block h-px origin-left bg-line"
              />

              <div className="grid grid-cols-[auto_1fr_auto] items-baseline gap-x-6 py-7 md:gap-x-12 md:py-9">
                <span className="block overflow-hidden">
                  <motion.span variants={rise} className="block eyebrow text-wine">
                    {award.year}
                  </motion.span>
                </span>

                <span className="block min-w-0 overflow-hidden">
                  <motion.span
                    variants={rise}
                    className="block font-display text-[clamp(1.5rem,4vw,3.25rem)] font-light leading-none text-bone"
                  >
                    {award.title}
                  </motion.span>
                </span>

                <span className="block overflow-hidden text-right">
                  <motion.span
                    variants={rise}
                    className="block max-w-[18ch] font-sans text-[0.75rem] font-light leading-relaxed text-muted md:text-sm"
                  >
                    {award.detail}
                  </motion.span>
                </span>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="h-px w-full bg-line" />
      </div>
    </Section>
  )
}
