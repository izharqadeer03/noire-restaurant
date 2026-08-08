'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useEntrance } from '@/lib/hooks/useEntrance'

interface RevealProps {
  children: ReactNode
  delay?: number
  duration?: number
  /** Distance travelled, in px. Kept small — restraint reads as expensive. */
  y?: number
  className?: string
}

/**
 * Quiet fade-and-rise for body copy and small clusters. Shares its entrance
 * with every other staggered element so the whole page eases identically, and
 * resolves to a visible state under reduced motion.
 */
export function Reveal({ children, delay = 0, duration = 1, y = 22, className }: RevealProps) {
  const entrance = useEntrance({ y, delay, duration })

  return (
    <motion.div className={className} {...entrance}>
      {children}
    </motion.div>
  )
}
