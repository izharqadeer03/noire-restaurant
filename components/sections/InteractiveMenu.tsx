'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { MENU } from '@/lib/content'
import { img } from '@/lib/images'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { SplitLines } from '@/components/typography/SplitLines'
import { useCursorTarget } from '@/components/cursor/CursorProvider'
import { cn, pad } from '@/lib/utils'

/**
 * The menu as a magazine spread: a standing photographic plate on the left, a
 * typeset list on the right, and a category switch that re-sets both.
 */
export function InteractiveMenu() {
  const [activeId, setActiveId] = useState(MENU[0].id)
  const active = MENU.find((c) => c.id === activeId) ?? MENU[0]

  return (
    <Section id="menu" tone="surface" className="overflow-hidden">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow index="04">The Menu</Eyebrow>
            <SplitLines
              as="h2"
              className="display-md mt-8 font-display font-light text-bone"
              lines={[
                'Read it like',
                <em key="b" className="italic text-wine/90">
                  a story.
                </em>,
              ]}
            />
          </div>
          <p className="body-lg max-w-[32ch]">
            Prices are per course. The eleven-movement tasting is served to the entire table until
            21:30.
          </p>
        </div>

        {/* Category switch */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-line py-5 md:mt-16 md:gap-x-12"
        >
          {MENU.map((category, i) => {
            const selected = category.id === activeId
            return (
              <button
                key={category.id}
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={selected}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveId(category.id)}
                className={cn(
                  'group relative flex items-baseline gap-2.5 py-1 transition-colors duration-500',
                  selected ? 'text-bone' : 'text-muted hover:text-bone',
                )}
              >
                <span className={cn('eyebrow !text-[0.5625rem]', selected && 'text-wine')}>
                  {pad(i + 1)}
                </span>
                <span className="font-display text-[1.35rem] font-light tracking-wide md:text-[1.6rem]">
                  {category.label}
                </span>
                {selected && (
                  <motion.span
                    layoutId="menu-tab-underline"
                    className="absolute -bottom-[1.35rem] left-0 right-0 h-px bg-wine"
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Panel */}
        <div
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16"
        >
          <MenuPlate categoryId={active.id} image={active.image} label={active.label} />

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <p className="eyebrow eyebrow-wine mb-8">{active.caption}</p>

                <ul>
                  {active.items.map((item, i) => (
                    <li key={item.name} className="overflow-hidden border-b border-line">
                      <motion.div
                        initial={{ y: '100%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.06 * i,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="group flex items-baseline justify-between gap-6 py-6 md:py-7"
                      >
                        <div className="min-w-0">
                          <h3 className="font-display text-[1.6rem] font-light leading-tight text-bone transition-colors duration-500 group-hover:text-wine md:text-[2rem]">
                            {item.name}
                          </h3>
                          <p className="mt-2 font-sans text-[0.8125rem] font-light leading-relaxed text-muted md:text-sm">
                            {item.detail}
                          </p>
                        </div>
                        <span className="shrink-0 font-display text-xl font-light text-muted transition-colors duration-500 group-hover:text-bone md:text-2xl">
                          {item.price}
                        </span>
                      </motion.div>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 text-[0.6875rem] leading-relaxed text-muted/70">
                  Please inform us of any allergies. A discretionary service charge of 10% applies
                  to tables of six or more.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------- plate */

function MenuPlate({
  categoryId,
  image,
  label,
}: {
  categoryId: string
  image: (typeof MENU)[number]['image']
  label: string
}) {
  const cursor = useCursorTarget('explore', label)

  return (
    <div className="relative lg:col-span-5 lg:sticky lg:top-28 lg:self-start" {...cursor}>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-void">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={categoryId}
            className="absolute inset-0"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)', scale: 1.12 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
            exit={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.04 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image
              src={img(image, 1200, 72)}
              alt={`${label} at NOIRÉ`}
              fill
              sizes="(max-width: 1024px) 100vw, 38vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-void/25" />
          </motion.div>
        </AnimatePresence>

        {/* Category name set vertically along the plate edge */}
        <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between">
          <AnimatePresence mode="wait">
            <motion.span
              key={categoryId}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl font-light text-bone md:text-4xl"
            >
              {label}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
