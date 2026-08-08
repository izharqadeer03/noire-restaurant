'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { BRAND } from '@/lib/content'
import { SplitLines } from '@/components/typography/SplitLines'
import { Reveal } from '@/components/animations/Reveal'
import { ActionButton } from '@/components/ui/ActionButton'
import { useExperience } from '@/components/providers/ExperienceProvider'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'

/**
 * The closing title card. No photography — after twenty minutes of imagery the
 * strongest move left is to take it all away.
 */
export function FinalCta() {
  const ref = useRef<HTMLElement>(null)
  const { openReservation } = useExperience()
  const reduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.7, 1.25])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [0, 0.55, 0.8])

  return (
    <section
      ref={ref}
      aria-label="Come hungry, leave inspired"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-void"
    >
      {/* Slow-breathing wine horizon */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[62%] h-[70vw] w-[110vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-[120px]"
        style={reduced ? { opacity: 0.4 } : { scale: glowScale, opacity: glowOpacity }}
      >
        <div
          className="h-full w-full rounded-[50%]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(196,90,104,0.4) 0%, rgba(142,45,61,0.16) 40%, transparent 70%)',
          }}
        />
      </motion.div>

      <div className="shell relative py-28 text-center">
        <Reveal>
          <p className="eyebrow eyebrow-wine">{BRAND.statement}</p>
        </Reveal>

        <SplitLines
          as="h2"
          stagger={0.12}
          className="display-lg mx-auto mt-10 max-w-[16ch] font-display font-light uppercase text-bone"
          lineClassName="text-center"
          lines={[
            'Come hungry.',
            <em key="b" className="italic normal-case text-wine/90">
              Leave inspired.
            </em>,
          ]}
        />

        <Reveal delay={0.35} className="mt-14 flex justify-center">
          <ActionButton variant="solid" onClick={openReservation}>
            Reserve a Table
          </ActionButton>
        </Reveal>

        <Reveal delay={0.5}>
          <div className="mt-20 flex flex-col items-center gap-4">
            <span aria-hidden className="h-14 w-px bg-gradient-to-b from-transparent to-wine/50" />
            <span className="font-display text-2xl font-light tracking-[0.3em] text-bone">
              {BRAND.name}
            </span>
            <span className="eyebrow text-muted/60">
              {BRAND.city} · Est. {BRAND.established}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
