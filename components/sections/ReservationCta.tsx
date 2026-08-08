'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { BRAND } from '@/lib/content'
import { img } from '@/lib/images'
import { SplitLines } from '@/components/typography/SplitLines'
import { Reveal } from '@/components/animations/Reveal'
import { ActionButton } from '@/components/ui/ActionButton'
import { useExperience } from '@/components/providers/ExperienceProvider'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'

/** Full-bleed interrupt: one line of type over a slowly drifting room. */
export function ReservationCta() {
  const ref = useRef<HTMLElement>(null)
  const { openReservation } = useExperience()
  const reduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.14, 1.02])

  return (
    <section
      id="reservations"
      ref={ref}
      aria-label="Reserve a table"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 -z-10 will-change-transform"
        style={{ y: reduced ? 0 : y, scale: reduced ? 1.08 : scale }}
      >
        <Image
          src={img('interiorTables', 2200, 68)}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.7) 40%, rgba(8,8,8,0.95) 100%)',
        }}
      />

      <div className="shell relative py-24">
        <div>
          <Reveal>
            <p className="eyebrow eyebrow-wine mb-8">Reservations</p>
          </Reveal>

          {/* The measure lives on the heading itself — a `ch` cap on the wrapper
              would be sized by the body font and strangle the display type. */}
          <SplitLines
            as="h2"
            className="display-lg max-w-[11ch] font-display font-light uppercase text-bone"
            lines={[
              'Your table',
              <em key="b" className="italic normal-case text-wine/90">
                awaits.
              </em>,
            ]}
          />

          <Reveal delay={0.2}>
            <p className="body-lg mt-8 max-w-[40ch]">
              Join us for an evening of extraordinary food, wine and conversation. Tables open sixty
              days in advance.
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-11 flex flex-wrap items-center gap-3 md:gap-4">
              <ActionButton variant="solid" onClick={openReservation}>
                Reserve a Table
              </ActionButton>
              <ActionButton as="a" href={BRAND.phoneHref} variant="outline">
                Call Us
              </ActionButton>
            </div>
          </Reveal>

          <Reveal delay={0.44}>
            <p className="eyebrow mt-10 text-muted/70">
              {BRAND.phone} · {BRAND.city}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
