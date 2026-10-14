'use client'

import { motion, useReducedMotion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

const variants: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0 },
}

/** `.element-reveal` — the site's scroll entrance. 618ms, ease (0, .6, .5, 1). */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'section' | 'li' | 'p' | 'h2' | 'h3' | 'span'
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as]

  if (reduce) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-12% 0px -8% 0px' }}
      transition={{ duration: 0.618, ease: [0, 0.6, 0.5, 1], delay }}
    >
      {children}
    </MotionTag>
  )
}