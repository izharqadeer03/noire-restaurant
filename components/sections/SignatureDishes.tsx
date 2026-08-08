'use client'

import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { SIGNATURE_DISHES, type Dish } from '@/lib/content'
import { img } from '@/lib/images'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { SplitLines } from '@/components/typography/SplitLines'
import { useCursorTarget } from '@/components/cursor/CursorProvider'
import { useHasFinePointer, usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'
import { cn, pad } from '@/lib/utils'

/**
 * Alternating full-bleed compositions rather than a card grid. Each entry is a
 * spread: an oversized number, the dish, and a photograph that only settles
 * once you hover it.
 */
export function SignatureDishes() {
  return (
    <Section id="dishes" tone="void" className="overflow-hidden">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow index="03">Signature Dishes</Eyebrow>
            <SplitLines
              as="h2"
              className="display-md mt-8 max-w-[14ch] font-display font-light text-bone"
              lines={[
                'Five plates that',
                <em key="b" className="italic text-wine/90">
                  define the room.
                </em>,
              ]}
            />
          </div>
          <p className="body-lg max-w-[34ch]">
            The tasting menu changes with the season. These five do not — they are the argument the
            restaurant keeps making.
          </p>
        </div>
      </div>

      <ul className="mt-[clamp(3.5rem,8vh,6rem)]">
        {SIGNATURE_DISHES.map((dish, i) => (
          <DishRow key={dish.id} dish={dish} index={i} />
        ))}
      </ul>
    </Section>
  )
}

/* ----------------------------------------------------------------- dish row */

function DishRow({ dish, index }: { dish: Dish; index: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const [hovered, setHovered] = useState(false)
  const fine = useHasFinePointer()
  const reduced = usePrefersReducedMotion()
  const cursor = useCursorTarget('view', 'View Dish', {
    onEnter: () => setHovered(true),
    onLeave: () => setHovered(false),
  })
  const flipped = index % 2 === 1

  // Cursor-following glow, expressed as a spring so it lags the pointer slightly.
  const gx = useMotionValue(0)
  const gy = useMotionValue(0)
  const glowX = useSpring(gx, { stiffness: 140, damping: 22, mass: 0.6 })
  const glowY = useSpring(gy, { stiffness: 140, damping: 22, mass: 0.6 })
  const glowLeft = useTransform(glowX, (v) => `${v}px`)
  const glowTop = useTransform(glowY, (v) => `${v}px`)

  const onMove = (e: React.MouseEvent<HTMLLIElement>) => {
    if (!fine || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    gx.set(e.clientX - rect.left)
    gy.set(e.clientY - rect.top)
  }

  const active = hovered && fine && !reduced

  return (
    <li
      ref={ref}
      onMouseMove={onMove}
      className="group relative border-t border-line last:border-b"
      {...cursor}
    >
      {/* Ambient glow that follows the pointer across the row */}
      {fine && !reduced && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px] transition-opacity duration-700"
          style={{
            left: glowLeft,
            top: glowTop,
            opacity: active ? 0.5 : 0,
            background:
              'radial-gradient(circle, rgba(196,90,104,0.62) 0%, rgba(196,90,104,0.18) 45%, transparent 70%)',
          }}
        />
      )}

      <div className="shell relative">
        <div
          className={cn(
            'grid items-center gap-8 py-10 md:py-14 lg:grid-cols-12 lg:gap-12',
            flipped && 'lg:[direction:rtl]',
          )}
        >
          {/* Text block */}
          <div className={cn('lg:col-span-7 lg:[direction:ltr]', flipped && 'lg:col-start-6')}>
            <div className="flex items-baseline gap-5">
              <span className="eyebrow text-wine shrink-0">{pad(index + 1)}</span>
              <span className="h-px flex-1 bg-line" />
            </div>

            <h3 className="mt-6 font-display text-[clamp(2.25rem,5.6vw,5rem)] font-light leading-[0.95] text-bone">
              <motion.span
                className="inline-block will-change-transform"
                animate={{ x: active ? 22 : 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {dish.name}
              </motion.span>
            </h3>

            <p className="mt-5 font-sans text-sm font-light tracking-wide text-muted md:text-base">
              {dish.ingredients}
            </p>

            {/* Note + price slide in together on hover */}
            <motion.div className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-3">
              <motion.span
                className="font-display text-2xl font-light text-wine md:text-3xl"
                animate={{ y: active ? 0 : 6, opacity: active ? 1 : 0.82 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {dish.price}
              </motion.span>
              <motion.span
                className="max-w-[42ch] font-sans text-[0.8125rem] font-light italic leading-relaxed text-muted/80"
                animate={{ y: active ? 0 : 10, opacity: active ? 1 : 0 }}
                transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                {dish.note}
              </motion.span>
            </motion.div>
          </div>

          {/* Photograph */}
          <div
            className={cn(
              'lg:col-span-5 lg:[direction:ltr]',
              flipped && 'lg:col-start-1 lg:row-start-1',
            )}
          >
            <motion.div
              className="relative aspect-[16/11] w-full overflow-hidden bg-surface lg:aspect-[5/4]"
              animate={{ opacity: active ? 1 : 0.78 }}
              transition={{ duration: 0.7 }}
            >
              <motion.div
                className="absolute inset-0 will-change-transform"
                animate={{ scale: active ? 1.07 : 1 }}
                transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={img(dish.image, 1400, 70)}
                  alt={`${dish.name} — ${dish.ingredients}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </motion.div>
              <div
                aria-hidden
                className="absolute inset-0 bg-void/25 transition-opacity duration-700 group-hover:opacity-0"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </li>
  )
}
