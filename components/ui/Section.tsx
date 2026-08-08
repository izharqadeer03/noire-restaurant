import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  id?: string
  className?: string
  /** `flush` opts out of the shared vertical rhythm for full-bleed sections. */
  spacing?: 'default' | 'tight' | 'flush'
  tone?: 'void' | 'surface'
  'aria-label'?: string
}

const SPACING = {
  default: 'py-[clamp(5.5rem,13vh,10.5rem)]',
  tight: 'py-[clamp(3.5rem,8vh,6rem)]',
  flush: '',
}

/** Owns the site's vertical rhythm so no section invents its own. */
export function Section({
  children,
  id,
  className,
  spacing = 'default',
  tone = 'void',
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative w-full',
        tone === 'surface' ? 'bg-surface' : 'bg-void',
        SPACING[spacing],
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  )
}
