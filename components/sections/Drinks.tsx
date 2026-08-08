'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { DRINKS } from '@/lib/content'
import { img } from '@/lib/images'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { SplitLines } from '@/components/typography/SplitLines'
import { useCursorTarget } from '@/components/cursor/CursorProvider'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'
import { useEntrance } from '@/lib/hooks/useEntrance'
import { pad } from '@/lib/utils'

/**
 * The bar list, tracked sideways as the section passes. Unlike the pinned
 * chapter sequence this one does not steal the scroll — the rail simply drifts
 * against the page, and it stays a normal swipeable row on touch.
 */
export function Drinks() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-26%'])

  return (
    <Section tone="surface" aria-label="Wine and cocktails" className="overflow-hidden">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow index="10">The Bar</Eyebrow>
            <SplitLines
              as="h2"
              className="display-md mt-8 max-w-[14ch] font-display font-light text-bone"
              lines={[
                'Poured with the',
                <em key="b" className="italic text-wine/90">
                  same intent.
                </em>,
              ]}
            />
          </div>
          <p className="body-lg max-w-[32ch]">
            Three hundred and forty labels in the cellar, six cocktails on the card, and a
            zero-proof list built from our own ferments.
          </p>
        </div>
      </div>

      <div ref={ref} className="mt-14">
        <motion.ul
          style={{ x: reduced ? 0 : x }}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:px-10 lg:overflow-visible lg:px-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {DRINKS.map((drink, i) => (
            <DrinkCard key={drink.id} drink={drink} index={i} />
          ))}
        </motion.ul>
      </div>

      <div className="shell mt-8">
        <p className="eyebrow lg:hidden">Swipe for more</p>
      </div>
    </Section>
  )
}

/* --------------------------------------------------------------------- card */

function DrinkCard({ drink, index }: { drink: (typeof DRINKS)[number]; index: number }) {
  const cursor = useCursorTarget('explore', drink.category)
  const entrance = useEntrance({ y: 44, delay: (index % 3) * 0.08, duration: 1 })

  return (
    <motion.li
      className="group w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[26vw] xl:w-[22vw]"
      {...entrance}
      {...cursor}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-void">
        <Image
          src={img(drink.image, 900, 70)}
          alt={drink.name}
          fill
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 26vw"
          className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
        />
        <div
          aria-hidden
          className="absolute inset-0 transition-opacity duration-700 group-hover:opacity-70"
          style={{ background: 'linear-gradient(to top, rgba(8,8,8,0.85) 0%, transparent 55%)' }}
        />
        <span className="absolute left-4 top-4 eyebrow text-wine">{pad(index + 1)}</span>
        <span className="absolute right-4 top-4 eyebrow text-bone/70">{drink.category}</span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4 border-t border-line pt-4">
        <div>
          <h3 className="font-display text-[1.45rem] font-light leading-tight text-bone transition-colors duration-500 group-hover:text-wine md:text-[1.7rem]">
            {drink.name}
          </h3>
          <p className="mt-2 max-w-[30ch] font-sans text-[0.8125rem] font-light leading-relaxed text-muted">
            {drink.ingredients}
          </p>
        </div>
        <span className="shrink-0 font-display text-lg font-light text-muted">{drink.price}</span>
      </div>
    </motion.li>
  )
}
