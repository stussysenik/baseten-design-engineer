'use client'

import dynamic from 'next/dynamic'

import { cn } from '@/lib/cn'

const InferenceField = dynamic(
  () => import('@/components/gl/InferenceField').then((m) => m.InferenceField),
  { ssr: false },
)

/**
 * Lazy canvas wrapper. WebGL is the heaviest thing on the page and it is the
 * first thing a mid-range laptop should never have to block hydration on, so it
 * is code-split out of the critical path entirely.
 *
 * The field is masked so it dissolves behind the headline instead of competing
 * with it, and it lives in the right-hand columns — the 12-col grid is a layout
 * device, so the illustration respects it.
 */
export function HeroField() {
  return (
    <InferenceField
      className={cn(
        'pointer-events-none absolute top-0 right-0 -z-0 h-full w-full',
        'opacity-70 md:w-[58%] md:opacity-100',
        '[mask-image:linear-gradient(to_right,transparent_0%,black_42%,black_100%)]',
        '[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_42%,black_100%)]',
      )}
    />
  )
}
