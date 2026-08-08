'use client'

import { GALLERY } from '@/lib/content'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { SplitLines } from '@/components/typography/SplitLines'
import { RevealImage } from '@/components/animations/RevealImage'
import { useCursorTarget } from '@/components/cursor/CursorProvider'
import { cn } from '@/lib/utils'

/**
 * Deliberately not a grid. Columns of unequal width, images that break the
 * measure, and different parallax rates per figure so nothing lines up.
 */
export function Gallery() {
  return (
    <Section id="gallery" tone="void" className="overflow-hidden">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow index="08">The Rooms</Eyebrow>
            <SplitLines
              as="h2"
              className="display-md mt-8 max-w-[13ch] font-display font-light text-bone"
              lines={[
                'A house, not',
                <em key="b" className="italic text-wine/90">
                  a dining room.
                </em>,
              ]}
            />
          </div>
          <p className="body-lg max-w-[32ch]">
            A 1930s residence, stripped back to brick and lime plaster. Five rooms, each with its
            own temperature.
          </p>
        </div>

        {/* Asymmetric editorial layout */}
        <div className="mt-16 grid gap-x-6 gap-y-6 md:grid-cols-12 md:gap-y-24">
          <Plate
            item={GALLERY[0]}
            className="md:col-span-5 md:mt-0"
            ratio="aspect-[3/4]"
            parallax={40}
          />
          <Plate
            item={GALLERY[1]}
            className="md:col-span-4 md:col-start-8 md:mt-32"
            ratio="aspect-square"
            parallax={-30}
          />
          <Plate
            item={GALLERY[2]}
            className="md:col-span-7 md:col-start-2 md:-mt-16"
            ratio="aspect-[16/10]"
            parallax={26}
          />
          <Plate
            item={GALLERY[3]}
            className="md:col-span-4 md:col-start-9 md:-mt-40"
            ratio="aspect-square"
            parallax={-22}
          />
          <Plate
            item={GALLERY[4]}
            className="md:col-span-5 md:mt-0"
            ratio="aspect-[3/4]"
            parallax={34}
          />
          <Plate
            item={GALLERY[5]}
            className="md:col-span-6 md:col-start-7 md:mt-24"
            ratio="aspect-[16/11]"
            parallax={-26}
          />
        </div>
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------- plate */

function Plate({
  item,
  className,
  ratio,
  parallax,
}: {
  item: (typeof GALLERY)[number]
  className?: string
  ratio: string
  parallax: number
}) {
  const cursor = useCursorTarget('explore', 'Explore')

  return (
    <figure className={cn('group relative', className)} {...cursor}>
      <RevealImage
        image={item.image}
        alt={item.label}
        className={cn('w-full', ratio)}
        sizes="(max-width: 768px) 100vw, 45vw"
        parallax={parallax}
        scrim={0.2}
        imageClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
      />
      <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-3">
        <span className="font-display text-lg font-light text-bone md:text-xl">{item.label}</span>
        <span className="eyebrow transition-colors duration-500 group-hover:text-wine">
          {item.span === 'tall' ? 'Interior' : 'Detail'}
        </span>
      </figcaption>
    </figure>
  )
}
