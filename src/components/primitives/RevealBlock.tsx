'use client'

import { motion, useReducedMotion } from 'motion/react'

import { cn } from '@/lib/cn'

type Axis = 'x' | 'y'
type From = 'left' | 'right' | 'top' | 'bottom'

export interface RevealBlockProps {
  /** 128x32 is the hero's primary slab; 32x16 is the pink accent. */
  size?: 'lg' | 'sm'
  tone?: 'green' | 'pink'
  from: From
  className?: string
  delay?: number
  /** Hero blocks run on mount; below-the-fold blocks run on scroll. */
  inView?: boolean
}

/**
 * `.rv-block-*` — the hero reveal.
 *
 * 128x32 green and 32x16 pink rectangles scale in from an edge as the H1 lands.
 * Flat colour, no blur, no shadow. It reads like a terminal drawing itself and it
 * is the cheapest possible way to make a text hero feel engineered.
 */
export function RevealBlock({
  size = 'lg',
  tone = 'green',
  from,
  className,
  delay = 0,
  inView = false,
}: RevealBlockProps) {
  const reduce = useReducedMotion()

  const dims = size === 'lg' ? 'h-8 w-32' : 'h-4 w-8'
  const color = tone === 'green' ? 'bg-b-bgreen-500' : 'bg-b-pink-500'

  const hidden: Record<Axis, Record<From, string>> = {
    x: {
      left: 'translateX(-100%)',
      right: 'translateX(100%)',
      top: '',
      bottom: '',
    },
    y: {
      top: 'translateY(-100%)',
      bottom: 'translateY(100%)',
      left: '',
      right: '',
    },
  }

  const axis: Axis = from === 'left' || from === 'right' ? 'x' : 'y'
  const isDefault = (from === 'left' && axis === 'x') || (from === 'top' && axis === 'y')

  if (reduce) {
    return <div aria-hidden="true" className={cn(dims, color, className)} />
  }

  const anim = isDefault
    ? { opacity: [0, 1], scaleX: [0, 1], scaleY: [0, 1] }
    : { opacity: [0, 1], scaleX: [1, 1], scaleY: [1, 1] }

  return (
    <motion.div
      aria-hidden="true"
      className={cn(dims, color, className)}
      initial={{ opacity: 0, ...(isDefault ? { scaleX: 0, scaleY: 1 } : { scaleX: 1, scaleY: 1 }) }}
      {...(inView
        ? { whileInView: anim, viewport: { once: true } }
        : { animate: anim })}
      transition={{ duration: 0.5, ease: [0.5, 0.2, 0.4, 1], delay }}
      style={{ transformOrigin: from === 'right' || from === 'bottom' ? 'right center' : 'left center' }}
    >
      <span className={cn('block h-full w-full', hidden[axis][from])} />
    </motion.div>
  )
}