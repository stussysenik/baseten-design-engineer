'use client'

import { useCallback, useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void): () => void {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

/**
 * `useSyncExternalStore` rather than an effect + setState: the media query is
 * an external store, so reading it this way avoids the cascading render the
 * React Compiler lint rules (rightly) complain about.
 */
export function usePrefersReducedMotion(): boolean {
  const getSnapshot = useCallback(() => window.matchMedia(QUERY).matches, [])
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
