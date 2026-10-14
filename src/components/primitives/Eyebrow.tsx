import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

/**
 * The eyebrow chip: mono, uppercase, 1px sage border, off-white fill, no radius.
 * It is the only element on the site that carries a full border, which is what
 * makes it read as a label rather than a decoration.
 */
export function Eyebrow({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center border px-2 pt-1 pb-1 font-mono text-xs leading-none uppercase select-none',
        tone === 'light'
          ? 'border-b-neutral-600 bg-b-fills-200 text-b-neutral-700'
          : 'border-b-neutral-700 bg-b-fills-700 text-b-neutral-400',
        className,
      )}
    >
      {children}
    </span>
  )
}