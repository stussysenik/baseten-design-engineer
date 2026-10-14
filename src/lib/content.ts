/**
 * Typed content blocks.
 *
 * baseten.co runs on DatoCMS: every section is a discrete model, rendered by a
 * switch in the page, never a free-form richtext field. That constraint is why
 * non-engineers can ship a page without breaking the design system.
 *
 * This file mirrors that model shape so a marketing author can drop a record in
 * and the page composes itself. Swapping the data source for the DatoCMS GraphQL
 * client is a one-file change; nothing downstream knows the difference.
 */

export type Eyebrow = string

export interface CtaLink {
  label: string
  href: string
  external?: boolean
}

export type ProductCardBlock = {
  __typename: 'ProductCard'
  eyebrow?: Eyebrow
  title: string
  /** Trailing phrase rendered with the green marker highlight. */
  highlight?: string
  body: string
  links: CtaLink[]
  meta?: { label: string; value: string }[]
  visual: 'grid' | 'runtime' | 'api' | 'loops' | 'labs' | 'cloud'
}

export type StatBlock = {
  __typename: 'StatRow'
  items: { value: string; unit?: string; label: string; note?: string }[]
}

export type BenchmarkBlock = {
  __typename: 'Benchmark'
  caption: string
  series: { name: string; color: string; points: number }[]
  unit: string
}

export type LogoRailBlock = {
  __typename: 'LogoRail'
  logos: { name: string; kind: 'case study' | 'website' }[]
}

export type QuoteBlock = {
  __typename: 'Quote'
  body: string
  author: string
  role: string
  company: string
}

export type CodeBlock = {
  __typename: 'Code'
  filename: string
  language: string
  code: string
}

export type FaqBlock = { __typename: 'Faq'; items: { q: string; a: string }[] }

export type NarrativeBlock = {
  __typename: 'Narrative'
  eyebrow: Eyebrow
  heading: string
  beats: { title: string; body: string; marker: number }[]
}

export type CtaBandBlock = {
  __typename: 'CtaBand'
  heading: string
  body: string
  links: CtaLink[]
}

export type PageBlock =
  | ProductCardBlock
  | StatBlock
  | BenchmarkBlock
  | LogoRailBlock
  | QuoteBlock
  | CodeBlock
  | FaqBlock
  | NarrativeBlock
  | CtaBandBlock