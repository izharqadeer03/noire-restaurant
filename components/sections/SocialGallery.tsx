'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'
import { BRAND, SOCIAL_GALLERY } from '@/lib/content'
import { img } from '@/lib/images'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { useCursorTarget } from '@/components/cursor/CursorProvider'
import { useEntrance } from '@/lib/hooks/useEntrance'

/** Eight squares, staggered in on a diagonal. */
export function SocialGallery() {
  return (
    <Section tone="surface" spacing="tight" aria-label="Social gallery">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Eyebrow index="14">@noire.delhi</Eyebrow>
          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="link-wipe eyebrow text-bone hover:text-wine"
          >
            Follow on Instagram
          </a>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 md:gap-3">
          {SOCIAL_GALLERY.map((key, i) => (
            <SocialTile key={key} imageKey={key} index={i} />
          ))}
        </ul>
      </div>
    </Section>
  )
}

function SocialTile({
  imageKey,
  index,
}: {
  imageKey: (typeof SOCIAL_GALLERY)[number]
  index: number
}) {
  const cursor = useCursorTarget('view', 'View')
  // Diagonal stagger: column and row both contribute to the delay.
  const entrance = useEntrance({
    y: 32,
    duration: 0.9,
    delay: ((index % 4) + Math.floor(index / 4)) * 0.07,
  })

  return (
    <motion.li {...entrance}>
      <a
        href={BRAND.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block aspect-square overflow-hidden bg-void"
        {...cursor}
      >
        <Image
          src={img(imageKey, 640, 68)}
          alt=""
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-void/45 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
          <Instagram size={20} strokeWidth={1.25} className="text-bone" aria-hidden />
        </span>
        <span className="sr-only">View on Instagram</span>
      </a>
    </motion.li>
  )
}
