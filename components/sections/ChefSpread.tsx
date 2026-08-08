'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { CHEF } from '@/lib/content'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { SplitLines } from '@/components/typography/SplitLines'
import { Reveal } from '@/components/animations/Reveal'
import { RevealImage } from '@/components/animations/RevealImage'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'

/**
 * A magazine spread rather than a profile card: the portrait runs to the page
 * edge, the pull-quote breaks across it, and the biography sits in a narrow
 * measure beside a set of credentials.
 */
export function ChefSpread() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const quoteY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <Section id="chef" tone="void" spacing="flush" className="overflow-hidden">
      <div ref={ref} className="relative py-[clamp(5.5rem,13vh,10.5rem)]">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Portrait — bleeds off the left edge on large screens */}
            <div className="relative lg:col-span-6">
              <RevealImage
                image={CHEF.portrait}
                alt={`${CHEF.name}, ${CHEF.title}, finishing a plate at the pass`}
                className="aspect-[4/5] w-full lg:aspect-[3/4]"
                sizes="(max-width: 1024px) 100vw, 46vw"
                imageClassName="object-[center_38%]"
                parallax={28}
                scrim={0.3}
              />

              {/* The portrait has hot highlights up top, so the labels carry their own scrim. */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-void/85 to-transparent"
              />
              <div className="absolute left-4 top-4 flex flex-col gap-1 md:left-6 md:top-6">
                <span className="eyebrow eyebrow-wine">{CHEF.title}</span>
                <span className="eyebrow">{CHEF.experience}</span>
              </div>
            </div>

            {/* Copy column */}
            <div className="lg:col-span-6 lg:pt-8">
              <Eyebrow index="05">The Chef</Eyebrow>

              <SplitLines
                as="h2"
                className="display-md mt-8 font-display font-light text-bone"
                lines={[
                  'Chef Armaan',
                  <em key="b" className="italic text-wine/90">
                    Khanna
                  </em>,
                ]}
              />

              <Reveal delay={0.15} className="mt-9 max-w-[48ch] space-y-6">
                {CHEF.bio.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="body-lg">
                    {paragraph}
                  </p>
                ))}
              </Reveal>

              <Reveal delay={0.3} className="mt-12">
                <dl className="divide-y divide-line border-y border-line">
                  {CHEF.credentials.map((credential) => (
                    <div
                      key={credential.value}
                      className="flex items-baseline justify-between gap-6 py-4"
                    >
                      <dt className="eyebrow">{credential.label}</dt>
                      <dd className="font-display text-lg font-light text-bone md:text-xl">
                        {credential.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>

          {/* Pull quote — full measure, in normal flow, with the mark hung outside it */}
          <motion.blockquote
            style={{ y: reduced ? 0 : quoteY }}
            className="relative mt-[clamp(4.5rem,11vh,9rem)] border-t border-line pt-12 lg:pt-16"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -top-[0.18em] left-0 select-none font-display text-[7rem] font-light leading-none text-wine/20 lg:text-[11rem]"
            >
              “
            </span>
            <SplitLines
              as="p"
              stagger={0.1}
              className="relative max-w-[26ch] pl-[clamp(2.5rem,6vw,7rem)] font-display text-[clamp(1.8rem,5.4vw,4.5rem)] font-light italic leading-[1.06] text-bone"
              lines={[
                'We don’t serve dishes.',
                <em key="c" className="text-wine/90">
                  We create memories.
                </em>,
              ]}
            />
            <Reveal delay={0.35}>
              <footer className="eyebrow mt-10 pl-[clamp(2.5rem,6vw,7rem)]">
                {CHEF.name} · {CHEF.title}
              </footer>
            </Reveal>
          </motion.blockquote>
        </div>
      </div>
    </Section>
  )
}
