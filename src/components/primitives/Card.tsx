import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

/**
 * The product card: square, `bg-b-fills-200`, no border, no radius.
 *
 * Restraint is the point. A border + shadow + radius would turn an editorial
 * layout into a dashboard. Two tones of sage and one green do the work instead.
 */
export function Card({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode
  className?: string
  interactive?: boolean
}) {
  return (
    <div
      className={cn(
        'relative grid grid-cols-1 items-center overflow-hidden bg-b-fills-200 p-6 md:grid-cols-2 md:p-10',
        interactive &&
          'transition-colors duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)] hover:bg-b-neutral-100',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function CardBody({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-3.5 md:pr-10', className)}>
      {children}
    </div>
  )
}

export function MetaRow({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="mt-2 grid grid-cols-2 gap-px border border-b-neutral-200 bg-b-neutral-200 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="bg-b-fills-200 px-3 py-3">
          <dt className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
            {item.label}
          </dt>
          <dd className="text-r-h5 mt-2 text-b-fills-800">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}