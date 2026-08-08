'use client'

import { Magnetic } from '@/components/animations/Magnetic'
import { useCursorTarget } from '@/components/cursor/CursorProvider'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type Variant = 'solid' | 'outline' | 'ghost'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  className?: string
  magnetic?: boolean
}

interface ButtonProps extends BaseProps {
  as?: 'button'
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
}

interface AnchorProps extends BaseProps {
  as: 'a'
  href: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}

type ActionButtonProps = ButtonProps | AnchorProps

const VARIANTS: Record<Variant, string> = {
  solid: 'bg-bone text-void hover:bg-wine border border-transparent',
  outline: 'border border-line-strong text-bone hover:border-wine hover:text-wine',
  ghost: 'border border-transparent text-muted hover:text-bone',
}

/**
 * Single CTA primitive. The wine fill sweeps up from the bottom edge rather
 * than fading — a small detail, but it is what stops the buttons reading as
 * a framework default.
 */
export function ActionButton(props: ActionButtonProps) {
  const { children, variant = 'outline', className, magnetic = true } = props
  const cursorProps = useCursorTarget('link')

  const classes = cn(
    'group relative inline-flex items-center justify-center overflow-hidden',
    'px-8 py-4 md:px-10 md:py-[1.15rem]',
    'eyebrow !text-[0.6875rem] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
    VARIANTS[variant],
    className,
  )

  const inner = (
    <>
      {variant === 'outline' && (
        <span
          aria-hidden
          className="absolute inset-0 bg-wine origin-bottom scale-y-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
        />
      )}
      <span
        className={cn(
          'relative z-10',
          variant === 'outline' && 'transition-colors duration-300 group-hover:!text-void',
        )}
      >
        {children}
      </span>
    </>
  )

  const node =
    props.as === 'a' ? (
      <a href={props.href} onClick={props.onClick} className={classes} {...cursorProps}>
        {inner}
      </a>
    ) : (
      <button
        type={props.type ?? 'button'}
        onClick={props.onClick}
        disabled={props.disabled}
        className={cn(classes, 'disabled:opacity-40 disabled:pointer-events-none')}
        {...cursorProps}
      >
        {inner}
      </button>
    )

  return magnetic ? <Magnetic strength={0.24}>{node}</Magnetic> : node
}
