/**
 * Motion tokens, lifted from the production bundles.
 * Every interactive element on baseten.co runs on `button`.
 */

export const easeBaseten = [0.5, 0.2, 0.4, 1] as const
export const easeReveal = [0, 0.6, 0.5, 1] as const

/** The one duration that matters: 236ms, used by every CTA on the site. */
export const durButton = 0.236

export const buttonTransition = {
  duration: durButton,
  ease: easeBaseten,
} as const

export const revealTransition = {
  duration: 0.618,
  ease: easeReveal,
} as const

/** Stagger used by hero reveal blocks, in seconds. */
export const stagger = (i: number, step = 0.045): number => i * step