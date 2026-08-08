'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { SplitLines } from '@/components/typography/SplitLines'
import { Reveal } from '@/components/animations/Reveal'
import { RevealImage } from '@/components/animations/RevealImage'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'

/**
 * Editorial opening: a tall primary photograph, a second image breaking its
 * lower edge, and an oversized word drifting behind both.
 */
export function Introduction() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const wordX = useTransform(scrollYProgress, [0, 1], ['6%', '-14%'])
  const wordOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0, 0.06, 0.06, 0])

  return (
    <Section id="experience" tone="void" className="overflow-hidden">
      {/* Floating background word */}
      {!reduced && (
        <motion.span
          aria-hidden
          style={{ x: wordX, opacity: wordOpacity }}
          className="pointer-events-none absolute left-0 top-[22%] whitespace-nowrap font-display text-[26vw] font-light leading-none text-bone select-none"
        >
          Craft · Fire · Memory
        </motion.span>
      )}

      <div ref={ref} className="shell relative">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-5 lg:pt-10">
            <Eyebrow index="01">The Experience</Eyebrow>

            <SplitLines
              as="h2"
              className="display-md mt-8 font-display font-light text-bone"
              lines={[
                'Where Every',
                <em key="b" className="italic text-wine/90">
                  Detail Matters.
                </em>,
              ]}
            />

            <Reveal delay={0.15} className="mt-8 max-w-[46ch] space-y-6">
              <p className="body-lg">
                NOIRÉ occupies a converted 1930s residence off Amrita Shergill Marg — sixty covers,
                one open hearth, and a room lit almost entirely by candle. There is no music after
                nine. There is very little on the walls.
              </p>
              <p className="body-lg">
                What remains is the food, the fire it was cooked over, and the people you came with.
                We think that is enough.
              </p>
            </Reveal>

            <Reveal delay={0.3} className="mt-12">
              <dl className="grid grid-cols-3 gap-6 border-t border-line pt-8">
                {[
                  { k: 'Covers', v: '60' },
                  { k: 'Movements', v: '11' },
                  { k: 'Since', v: '2019' },
                ].map((stat) => (
                  <div key={stat.k}>
                    <dt className="eyebrow mb-2">{stat.k}</dt>
                    <dd className="font-display text-4xl font-light text-bone md:text-5xl">
                      {stat.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Overlapping photography */}
          <div className="relative lg:col-span-7">
            <RevealImage
              image="interiorLanterns"
              alt="The NOIRÉ dining room at dusk, lit by low hanging fixtures"
              className="aspect-[4/5] w-full sm:aspect-[3/4] lg:aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 55vw"
              parallax={40}
              scrim={0.2}
            />

            <RevealImage
              image="chefPlatingLamps"
              alt="A chef finishing a plate beneath copper heat lamps at the pass"
              className="absolute -bottom-14 -left-6 aspect-[4/5] w-[46%] border border-line sm:-left-10 lg:-left-16 lg:w-[42%]"
              sizes="(max-width: 1024px) 45vw, 24vw"
              from="left"
              delay={0.25}
              parallax={-28}
            />

            <Reveal delay={0.5} className="absolute -right-1 -bottom-6 hidden lg:block">
              <p className="max-w-[16ch] text-right font-display text-[1.35rem] font-light italic leading-snug text-muted">
                “No music after nine.”
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  )
}
