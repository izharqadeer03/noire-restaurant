'use client'

import { motion, type Variants } from 'framer-motion'
import { createElement, type ComponentType, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

/** Constrained to text-bearing tags so the children type stays sound. */
type TextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span' | 'blockquote'

interface SplitLinesProps {
  /** Each entry becomes one masked line. */
  lines: ReactNode[]
  as?: TextTag
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
  /** Play immediately rather than on scroll — used by the hero. */
  immediate?: boolean
  /** Gate playback on an external signal, e.g. the preloader finishing. */
  active?: boolean
}

const lineVariants: Variants = {
  hidden: { y: '112%', rotate: 1.2 },
  visible: {
    y: '0%',
    rotate: 0,
    transition: { duration: 1.25, ease: [0.16, 1, 0.3, 1] },
  },
}

/**
 * Masked line-by-line reveal — the workhorse for every editorial headline.
 * Each line sits in an `overflow-hidden` box and slides up from beneath it.
 */
export function SplitLines({
  lines,
  as: Tag = 'h2',
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  immediate = false,
  active = true,
}: SplitLinesProps) {
  const reduced = usePrefersReducedMotion()
  const MotionTag = motion[Tag] as ComponentType<Record<string, unknown>>

  if (reduced) {
    // Same element tree as the animated branch, with the masks resolved open.
    // Swapping to a different structure would strand the transforms Framer had
    // already written into the server-rendered markup.
    return createElement(
      Tag,
      { className },
      lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            initial={false}
            animate={{ y: '0%', rotate: 0 }}
            transition={{ duration: 0 }}
            className={cn('block', lineClassName)}
          >
            {line}
          </motion.span>
        </span>
      )),
    )
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      {...(immediate
        ? { animate: active ? 'visible' : 'hidden' }
        : { whileInView: 'visible', viewport: { once: true, margin: '-12% 0px' } })}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {lines.map((line, i) => (
        // The outer span is the mask; the inner one carries the transform.
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            variants={lineVariants}
            className={cn('block will-change-transform', lineClassName)}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
