'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform, type MotionStyle } from 'framer-motion'
import { useRef } from 'react'
import { img, type ImageKey } from '@/lib/images'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

interface RevealImageProps {
  image: ImageKey
  alt: string
  className?: string
  imageClassName?: string
  sizes?: string
  priority?: boolean
  quality?: number
  width?: number
  /** Vertical parallax travel in px across the viewport crossing. 0 disables. */
  parallax?: number
  /** Mask direction for the clip reveal. */
  from?: 'bottom' | 'top' | 'left' | 'right' | 'none'
  delay?: number
  /** Darkening scrim strength, 0–1. Keeps type legible over photography. */
  scrim?: number
  children?: React.ReactNode
}

const CLIP: Record<string, { hidden: string; visible: string }> = {
  bottom: { hidden: 'inset(0% 0% 100% 0%)', visible: 'inset(0% 0% 0% 0%)' },
  top: { hidden: 'inset(100% 0% 0% 0%)', visible: 'inset(0% 0% 0% 0%)' },
  left: { hidden: 'inset(0% 100% 0% 0%)', visible: 'inset(0% 0% 0% 0%)' },
  right: { hidden: 'inset(0% 0% 0% 100%)', visible: 'inset(0% 0% 0% 0%)' },
}

/**
 * The site's single image primitive: mask reveal on entry, optional scroll
 * parallax, and a scrim for legibility. Everything visual composes from this so
 * the photography treatment stays identical across every section.
 */
export function RevealImage({
  image,
  alt,
  className,
  imageClassName,
  sizes = '100vw',
  priority = false,
  quality = 72,
  width = 1800,
  parallax = 0,
  from = 'bottom',
  delay = 0,
  scrim = 0,
  children,
}: RevealImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-parallax, parallax])

  const clip = from === 'none' ? null : CLIP[from]
  const useParallax = parallax !== 0 && !reduced

  // Always writes `y`, so switching parallax off actively resets the transform
  // rather than leaving the last written value on the element.
  const innerStyle: MotionStyle = useParallax
    ? { y, height: `calc(100% + ${Math.abs(parallax) * 2}px)`, top: -Math.abs(parallax) }
    : { y: 0 }

  return (
    <motion.div
      ref={ref}
      className={cn('relative overflow-hidden bg-surface', className)}
      {...(!clip
        ? {}
        : reduced
          ? // Resolve to the open state instead of dropping the props: the mask
            // is already in the server-rendered markup by the time the media
            // query answers, so something has to actively clear it.
            {
              initial: false as const,
              animate: { clipPath: clip.visible },
              transition: { duration: 0 },
            }
          : {
              initial: { clipPath: clip.hidden },
              whileInView: { clipPath: clip.visible },
              viewport: { once: true, margin: '-8% 0px' },
              transition: { duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] },
            })}
    >
      <motion.div className="absolute inset-0 will-change-transform" style={innerStyle}>
        <Image
          src={img(image, width, quality)}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn('object-cover', imageClassName)}
        />
      </motion.div>

      {scrim > 0 && (
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to top, rgba(8,8,8,${scrim}) 0%, rgba(8,8,8,${scrim * 0.45}) 45%, rgba(8,8,8,${scrim * 0.2}) 100%)`,
          }}
        />
      )}

      {children}
    </motion.div>
  )
}
