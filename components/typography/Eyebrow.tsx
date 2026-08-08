'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface EyebrowProps {
  children: React.ReactNode
  /** Optional editorial index, e.g. "04". */
  index?: string
  className?: string
  tone?: 'muted' | 'wine'
  align?: 'left' | 'center'
}

/**
 * Small uppercase label with a rule that draws itself in on scroll.
 * Used to open nearly every section, which is what makes them read as a set.
 */
export function Eyebrow({
  children,
  index,
  className,
  tone = 'muted',
  align = 'left',
}: EyebrowProps) {
  return (
    <div
      className={cn('flex items-center gap-4', align === 'center' && 'justify-center', className)}
    >
      {index && <span className={cn('eyebrow', tone === 'wine' && 'eyebrow-wine')}>{index}</span>}
      <motion.span
        aria-hidden
        className="block h-px bg-wine/45 origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        style={{ width: '2.5rem' }}
      />
      <span className={cn('eyebrow', tone === 'wine' && 'eyebrow-wine')}>{children}</span>
    </div>
  )
}
