import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { Eyebrow } from './Eyebrow'

/** 12 columns, 24px gutters, 1296px max width, 16px page padding. */
export function Container({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn('grid-layout', className)}>{children}</div>
}

export function Section({
  children,
  className,
  tone = 'page',
  id,
}: {
  children: ReactNode
  className?: string
  tone?: 'page' | 'surface' | 'dark'
  id?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        'relative w-full overflow-hidden',
        tone === 'page' && 'bg-b-fills-100',
        tone === 'surface' && 'bg-b-fills-200',
        tone === 'dark' && 'bg-b-fills-700 text-b-fills-100',
        className,
      )}
    >
      {children}
    </section>
  )
}

/**
 * Centred section header: eyebrow chip, then the H2 on a 856px measure.
 * `group/headline` is what makes the green marker highlight draw on hover.
 */
export function SectionHead({
  eyebrow,
  children,
  className,
  tone = 'light',
}: {
  eyebrow?: string
  children: ReactNode
  className?: string
  tone?: 'light' | 'dark'
}) {
  return (
    <div className={cn('group/headline flex w-full flex-col items-center gap-4', className)}>
      {eyebrow ? (
        <div className="flex justify-center">
          <Eyebrow tone={tone === 'dark' ? 'dark' : 'light'}>{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <div className="relative z-50 flex w-full items-center justify-center md:flex-row">
        {typeof children === 'string' ? (
          <h2 className="text-r-h1 max-w-[856px] text-balance">{children}</h2>
        ) : (
          children
        )}
      </div>
    </div>
  )
}