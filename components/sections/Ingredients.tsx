'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { INGREDIENTS, type Ingredient } from '@/lib/content'
import { img } from '@/lib/images'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { SplitLines } from '@/components/typography/SplitLines'
import { useCursorTarget } from '@/components/cursor/CursorProvider'
import { useHasFinePointer } from '@/lib/hooks/useMediaQuery'
import { useEntrance } from '@/lib/hooks/useEntrance'
import { cn, pad } from '@/lib/utils'

/**
 * Six ingredients as tall plates. Hovering lifts the card, deepens its shadow
 * and slides the provenance panel up from the base — the 3D here is CSS depth,
 * which costs nothing and never drops a frame.
 */
export function Ingredients() {
  return (
    <Section tone="surface" aria-label="Ingredient provenance">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow index="07">Provenance</Eyebrow>
            <SplitLines
              as="h2"
              className="display-md mt-8 max-w-[15ch] font-display font-light text-bone"
              lines={[
                'Six things we',
                <em key="b" className="italic text-wine/90">
                  refuse to compromise.
                </em>,
              ]}
            />
          </div>
          <p className="body-lg max-w-[32ch]">
            Every ingredient on this list is bought direct. No distributor sits between the grower
            and the pass.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {INGREDIENTS.map((ingredient, i) => (
            <IngredientCard key={ingredient.id} ingredient={ingredient} index={i} />
          ))}
        </ul>
      </div>
    </Section>
  )
}

/* --------------------------------------------------------------------- card */

function IngredientCard({ ingredient, index }: { ingredient: Ingredient; index: number }) {
  const [open, setOpen] = useState(false)
  const fine = useHasFinePointer()
  const entrance = useEntrance({ y: 40, delay: (index % 3) * 0.09, duration: 1 })

  // Hover opens the panel on pointer devices; touch and keyboard use the button.
  const cursor = useCursorTarget('explore', ingredient.name, {
    onEnter: () => fine && setOpen(true),
    onLeave: () => fine && setOpen(false),
  })

  return (
    <motion.li className="group relative" {...entrance} {...cursor}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="relative block w-full overflow-hidden bg-void text-left"
      >
        <div className="relative aspect-[3/4] w-full">
          <motion.div
            className="absolute inset-0 will-change-transform"
            animate={{ scale: open ? 1.08 : 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={img(ingredient.image, 900, 70)}
              alt={ingredient.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            aria-hidden
            className="absolute inset-0"
            animate={{ opacity: open ? 0.9 : 0.55 }}
            transition={{ duration: 0.6 }}
            style={{
              background:
                'linear-gradient(to top, rgba(8,8,8,0.97) 0%, rgba(8,8,8,0.4) 45%, rgba(8,8,8,0.15) 100%)',
            }}
          />

          {/* Index + name always visible */}
          <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
            <span className="eyebrow text-wine">{pad(index + 1)}</span>
            <motion.h3
              className="mt-2 font-display text-[1.9rem] font-light leading-none text-bone md:text-[2.35rem]"
              animate={{ y: open ? -4 : 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {ingredient.name}
            </motion.h3>

            {/* Provenance panel */}
            <AnimatePresence initial={false}>
              {open && (
                <motion.dl
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 space-y-3 border-t border-line-strong pt-5">
                    {[
                      { k: 'Origin', v: ingredient.origin },
                      { k: 'Flavour', v: ingredient.flavour },
                      { k: 'Technique', v: ingredient.technique },
                    ].map((row) => (
                      <div key={row.k} className="flex gap-4">
                        <dt className="eyebrow w-[4.5rem] shrink-0 pt-[0.2em]">{row.k}</dt>
                        <dd className="font-sans text-[0.8125rem] font-light leading-relaxed text-bone/85">
                          {row.v}
                        </dd>
                      </div>
                    ))}
                  </div>
                </motion.dl>
              )}
            </AnimatePresence>
          </div>

          {/* Hairline that draws across the top edge on hover */}
          <span
            aria-hidden
            className={cn(
              'absolute inset-x-0 top-0 h-px origin-left bg-wine transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
              open ? 'scale-x-100' : 'scale-x-0',
            )}
          />
        </div>
      </button>
    </motion.li>
  )
}
