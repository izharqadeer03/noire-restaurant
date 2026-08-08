'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { BRAND } from '@/lib/content'
import { img } from '@/lib/images'
import { HeroObject } from '@/components/three/HeroObject'
import { SplitLines } from '@/components/typography/SplitLines'
import { ActionButton } from '@/components/ui/ActionButton'
import { useExperience } from '@/components/providers/ExperienceProvider'
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { ready, openReservation } = useExperience()
  const { scrollTo } = useSmoothScroll()
  const reduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // The photograph drifts slower than the type, so the fold gains depth as it leaves.
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-24%'])
  const contentFade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden"
      aria-label="NOIRÉ — An Experience Beyond Taste"
    >
      {/* Photography bed */}
      {/* Reduced motion neutralises the values rather than dropping `style`:
          removing the prop would strand whatever Framer last wrote. */}
      <motion.div
        className="absolute inset-0 -z-20 will-change-transform"
        style={{ y: reduced ? 0 : bgY, scale: reduced ? 1.06 : bgScale }}
      >
        <Image
          src={img('diningRoomNoir', 2200, 68)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Grading: crush the photo toward the brand black so type stays readable */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(8,8,8,0.86) 0%, rgba(8,8,8,0.6) 32%, rgba(8,8,8,0.72) 62%, rgba(8,8,8,0.97) 100%)',
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse at 50% 45%, transparent 20%, rgba(8,8,8,0.72) 100%)',
        }}
      />

      {/* 3D centrepiece rides above the headline like a horizon, never through it */}
      <HeroObject className="pointer-events-none absolute inset-x-0 top-[30%] -z-[5] h-[52vh] -translate-y-1/2 md:top-[28%] md:h-[54vh]" />

      <motion.div
        className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-14 pt-[var(--nav-h)] md:pb-20"
        style={{ y: reduced ? 0 : contentY, opacity: reduced ? 1 : contentFade }}
      >
        <div className="shell">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="mb-7 flex items-center gap-4 md:mb-9"
          >
            <span className="h-px w-10 bg-wine/60" />
            <span className="eyebrow eyebrow-wine">
              {BRAND.city} · Est. {BRAND.established}
            </span>
          </motion.div>

          <SplitLines
            as="h1"
            immediate
            active={ready}
            delay={0.15}
            stagger={0.11}
            className="display-xl font-display font-light text-bone"
            lines={[
              'An Experience',
              <em key="2" className="italic text-wine/90">
                Beyond Taste.
              </em>,
            ]}
          />

          <div className="mt-9 flex flex-col gap-9 md:mt-12 md:flex-row md:items-end md:justify-between md:gap-16">
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 22 }}
              transition={{ duration: 1.1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="body-lg max-w-[34ch] text-balance"
            >
              Contemporary cuisine shaped by fire, culture and imagination.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 22 }}
              transition={{ duration: 1.1, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 md:gap-4"
            >
              <ActionButton
                as="a"
                href="#menu"
                variant="outline"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#menu')
                }}
              >
                Explore Menu
              </ActionButton>
              <ActionButton variant="solid" onClick={openReservation}>
                Reserve a Table
              </ActionButton>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="pointer-events-none absolute bottom-6 right-6 z-10 hidden items-center gap-3 md:flex md:right-10"
        aria-hidden
      >
        <span className="eyebrow">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-line-strong">
          <motion.span
            className="absolute inset-x-0 top-0 block h-1/2 bg-wine"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
          />
        </span>
      </motion.div>
    </section>
  )
}
