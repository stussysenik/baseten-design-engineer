'use client'

import { useMotionValueEvent, useScroll } from 'motion/react'
import { useRef, type RefObject } from 'react'

/**
 * Scroll-linked WebGL without React renders.
 *
 * `useScroll` gives a MotionValue that changes on every frame. The scene reads
 * it directly inside `useFrame` through a ref, so scrolling never re-renders the
 * page — the pinned narrative is one render and everything after it animates on
 * the compositor.
 */
export function useScrollProgress(target: RefObject<HTMLElement | null>) {
  const progress = useRef(0) as RefObject<number>
  const { scrollYProgress } = useScroll({
    target,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    progress.current = v
  })

  return progress
}