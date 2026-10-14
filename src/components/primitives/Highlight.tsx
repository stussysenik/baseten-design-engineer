'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

type HighlightTag = 'span' | 'h2' | 'h3' | 'p'

/**
 * The green marker highlight.
 *
 * A slab parked behind the inline text, `h-[100%]`, extending
 * `calc(100% + 1.5rem)` and pushed `-1.5rem` left so the green bleeds past the
 * start of the word. It draws once when scrolled into view — the site's
 * `highlight-grow` keyframe (`background-size: 0 100% -> 100% 100%`, 800ms,
 * 300ms delay) expressed as a transform so it never repaints text.
 *
 * Only ever wrap the last clause of a heading. Using it more than once per
 * section turns it into confetti and the site stops reading as a system.
 */
export function Highlight({
  children,
  as: Tag = 'span',
  className,
}: {
  children: ReactNode
  as?: HighlightTag
  className?: string
}) {
  const reduce = useReducedMotion()

  return (
    <Tag className={cn('relative inline-block', className)}>
      <motion.span
        aria-hidden="true"
        className="absolute bottom-0 left-0 -z-10 block h-[100%] w-[calc(100%+1.5rem)] -translate-x-[1.5rem] origin-left bg-b-bgreen-500"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.3, ease: 'easeInOut' }}
      />
      <span className="relative">{children}</span>
    </Tag>
  )
}
