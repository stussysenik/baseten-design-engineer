import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { ArrowIcon } from './ArrowIcon'

export type ButtonVariant = 'primary' | 'secondary' | 'inverse'
export type ButtonSize = 'sm' | 'md' | 'lg'

const surface: Record<ButtonVariant, string> = {
  primary:
    'bg-b-fills-800 text-b-fills-100 outline-b-fills-800 hover:outline-b-bgreen-500 hover:text-b-fills-800',
  secondary:
    'bg-b-fills-100 text-b-fills-800 outline-b-grey-100 hover:outline-b-bgreen-500 hover:text-b-fills-800',
  inverse:
    'bg-b-fills-100 text-b-fills-800 outline-b-fills-100 hover:outline-b-bgreen-500 hover:text-b-fills-800',
}

const slab: Record<ButtonVariant, string> = {
  primary: 'bg-b-bgreen-500',
  secondary: 'bg-b-bgreen-500',
  inverse: 'bg-b-fills-800',
}

const metrics: Record<ButtonSize, string> = {
  sm: 'px-2 py-1 min-h-9 text-xs leading-[18px] md:px-4 md:py-2 gap-2',
  md: 'px-4 py-2.5 min-h-11 text-sm leading-[1.125rem] tracking-[-0.02em] gap-3',
  lg: 'px-4 py-3 min-h-12 text-sm leading-[1.125rem] tracking-[-0.02em] gap-3',
}

interface ButtonBase {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
  withArrow?: boolean
  className?: string
  full?: boolean
}

/**
 * The signature CTA.
 *
 * Every button on baseten.co is an `outline` (never a border) with a green slab
 * parked at translateY(100%) inside an overflow-hidden label. On hover the slab
 * rides up over the fill while the label inverts to black. One element, one
 * transition, 236ms on cubic-bezier(0.5, 0.2, 0.4, 1).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  children,
  withArrow = false,
  full = false,
  className,
  ...rest
}: ButtonBase & Omit<ComponentPropsWithoutRef<'a'>, 'className' | 'children'>) {
  return (
    <a
      className={cn(
        'group/btn block w-max font-mono uppercase cursor-pointer',
        'transition-[color,outline-color] duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)]',
        'outline-1',
        surface[variant],
        full && 'w-full',
        className,
      )}
      {...rest}
    >
      <span
        className={cn(
          'relative flex items-center justify-center overflow-hidden',
          metrics[size],
          full && 'w-full',
        )}
      >
        <span
          className={cn(
            'absolute inset-0 block translate-y-full transition-transform duration-[236ms]',
            '[transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)] group-hover/btn:translate-y-0',
            slab[variant],
          )}
        />
        <span className="relative z-10">{children}</span>
        {withArrow ? <ArrowIcon /> : null}
      </span>
    </a>
  )
}

export function ButtonLink({
  href,
  children,
  external = false,
  ...rest
}: ButtonBase & { href: string; external?: boolean }) {
  if (external) {
    return (
      <Button href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </Button>
    )
  }
  return (
    <Link href={href} passHref legacyBehavior>
      <Button {...rest}>{children}</Button>
    </Link>
  )
}