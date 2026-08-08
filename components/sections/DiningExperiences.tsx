'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { EXPERIENCES } from '@/lib/content'
import { img } from '@/lib/images'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { SplitLines } from '@/components/typography/SplitLines'
import { useExperience } from '@/components/providers/ExperienceProvider'
import { useCursorTarget } from '@/components/cursor/CursorProvider'
import { useIsDesktop } from '@/lib/hooks/useMediaQuery'
import { cn, pad } from '@/lib/utils'

/**
 * Three rooms as a set of panels that expand on hover. On desktop the active
 * panel takes the space; below that they stack at full width, which is the only
 * honest way to show this on a phone.
 */
export function DiningExperiences() {
  const [active, setActive] = useState(0)
  const isDesktop = useIsDesktop()

  return (
    <Section tone="void" aria-label="Dining experiences" className="overflow-hidden">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow index="09">Ways to Dine</Eyebrow>
            <SplitLines
              as="h2"
              className="display-md mt-8 max-w-[14ch] font-display font-light text-bone"
              lines={[
                'Choose your',
                <em key="b" className="italic text-wine/90">
                  vantage point.
                </em>,
              ]}
            />
          </div>
          <p className="body-lg max-w-[30ch]">
            The same kitchen, three different distances from the fire.
          </p>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-3 px-6 md:px-10 lg:h-[74svh] lg:flex-row lg:gap-2 xl:px-16">
        {EXPERIENCES.map((experience, i) => (
          <ExperiencePanel
            key={experience.id}
            experience={experience}
            index={i}
            active={isDesktop ? active === i : true}
            expandable={isDesktop}
            onActivate={() => setActive(i)}
          />
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------- panel */

function ExperiencePanel({
  experience,
  index,
  active,
  expandable,
  onActivate,
}: {
  experience: (typeof EXPERIENCES)[number]
  index: number
  active: boolean
  expandable: boolean
  onActivate: () => void
}) {
  const { openReservation } = useExperience()
  const cursor = useCursorTarget('view', 'Reserve', {
    onEnter: () => {
      if (expandable) onActivate()
    },
  })

  return (
    <motion.article
      layout={expandable}
      animate={expandable ? { flexGrow: active ? 2.6 : 1 } : undefined}
      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
      className="group relative min-h-[58svh] flex-1 overflow-hidden bg-surface lg:min-h-0"
      {...cursor}
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        animate={{ scale: active ? 1.04 : 1.14 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={img(experience.image, 1400, 70)}
          alt={experience.name}
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute inset-0"
        animate={{ opacity: active ? 1 : 0.75 }}
        transition={{ duration: 0.8 }}
        style={{
          background:
            'linear-gradient(to top, rgba(8,8,8,0.96) 0%, rgba(8,8,8,0.42) 48%, rgba(8,8,8,0.28) 100%)',
        }}
      />

      <div className="relative flex h-full flex-col justify-end p-6 md:p-9">
        <span className="eyebrow text-wine">{pad(index + 1)}</span>

        <h3 className="mt-3 max-w-[12ch] font-display text-[clamp(1.9rem,3.2vw,3rem)] font-light leading-[1.02] text-bone">
          {experience.name}
        </h3>

        <div className="mt-4 flex items-center gap-5">
          <span className="eyebrow">{experience.seats}</span>
          <span aria-hidden className="h-px w-6 bg-line-strong" />
          <span className="eyebrow">{experience.duration}</span>
        </div>

        {/* Description + CTA reveal as the panel takes focus */}
        <motion.div
          animate={{
            opacity: active ? 1 : 0,
            y: active ? 0 : 18,
          }}
          transition={{ duration: 0.75, delay: active ? 0.12 : 0, ease: [0.16, 1, 0.3, 1] }}
          className={cn('overflow-hidden', !active && 'pointer-events-none')}
        >
          <p className="body-lg mt-6 max-w-[42ch] !text-bone/75">{experience.description}</p>

          <button
            type="button"
            onClick={openReservation}
            className="link-wipe mt-7 inline-block eyebrow text-bone hover:text-wine"
          >
            Reserve this experience
          </button>
        </motion.div>
      </div>

      <span
        aria-hidden
        className={cn(
          'absolute inset-x-0 top-0 h-px origin-left bg-wine transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
          active ? 'scale-x-100' : 'scale-x-0',
        )}
      />
    </motion.article>
  )
}
