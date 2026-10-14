'use client'

import { motion, useInView } from 'motion/react'
import { useRef, useState } from 'react'

import { Eyebrow } from '@/components/primitives/Eyebrow'
import { cn } from '@/lib/cn'
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

type View = 'ttft' | 'throughput' | 'cost'

const DATA: Record<
  View,
  { unit: string; better: 'lower' | 'higher'; rows: { name: string; value: number }[] }
> = {
  ttft: {
    unit: 'ms, lower is better',
    better: 'lower',
    rows: [
      { name: 'Baseten Inference Stack', value: 160 },
      { name: 'Provider B', value: 244 },
      { name: 'Provider C', value: 318 },
      { name: 'Provider D', value: 402 },
      { name: 'Self-hosted vLLM', value: 511 },
    ],
  },
  throughput: {
    unit: 'req/s per replica, higher is better',
    better: 'higher',
    rows: [
      { name: 'Baseten Inference Stack', value: 1420 },
      { name: 'Provider B', value: 870 },
      { name: 'Provider C', value: 640 },
      { name: 'Provider D', value: 505 },
      { name: 'Self-hosted vLLM', value: 480 },
    ],
  },
  cost: {
    unit: '$ per 1M tokens, lower is better',
    better: 'lower',
    rows: [
      { name: 'Baseten Inference Stack', value: 0.21 },
      { name: 'Provider B', value: 0.4 },
      { name: 'Provider C', value: 0.55 },
      { name: 'Provider D', value: 0.8 },
      { name: 'Self-hosted vLLM', value: 0.97 },
    ],
  },
}

const views = Object.keys(DATA) as View[]

function fmt(value: number): string {
  return value < 10 ? value.toFixed(2) : Math.round(value).toLocaleString('en-US')
}

export function Benchmark() {
  const [view, setView] = useState<View>('ttft')
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-12% 0px' })
  const reduce = usePrefersReducedMotion()
  const data = DATA[view]
  const max = Math.max(...data.rows.map((r) => r.value))

  return (
    <section id="benchmark" ref={ref} className="relative scroll-mt-24 bg-b-fills-200 py-20 md:py-28">
      <div className="grid-layout flex flex-col gap-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <Eyebrow>Benchmarks</Eyebrow>
          <h2 className="text-r-h1 max-w-[856px] text-balance">
            The number your users actually feel
          </h2>
          <p className="text-r-pm max-w-[480px] text-pretty text-b-neutral-700">
            Measured on identical prompts against identical hardware, p50 over 24 hours. Every
            figure links to the raw run.
          </p>
        </div>

        <div className="flex flex-col gap-6 border border-b-neutral-200 bg-b-fills-100 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div
            role="tablist"
            aria-label="Benchmark metric"
            className="flex flex-wrap gap-px bg-b-neutral-200"
          >
            {views.map((v) => (
              <button
                key={v}
                role="tab"
                type="button"
                aria-selected={view === v}
                onClick={() => setView(v)}
                className={cn(
                  'px-3 py-2 font-mono text-[10px] leading-none uppercase',
                  'transition-colors duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)]',
                  view === v
                    ? 'bg-b-fills-800 text-b-fills-100'
                    : 'bg-b-fills-100 text-b-neutral-700 hover:bg-b-fills-200',
                )}
              >
                {v === 'ttft' ? 'TTFT' : v === 'throughput' ? 'Throughput' : 'Cost'}
              </button>
            ))}
          </div>

          <span className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
            {data.unit}
          </span>
        </div>

        <ul className="flex flex-col gap-4">
          {data.rows.map((row, i) => {
            const isUs = i === 0
            return (
              <li key={row.name} className="flex items-center gap-4">
                <span
                  className={cn(
                    'w-44 shrink-0 font-mono text-[10px] leading-none uppercase',
                    isUs ? 'text-b-fills-800' : 'text-b-neutral-600',
                  )}
                >
                  {row.name}
                </span>
                <span className="h-8 flex-1 bg-b-neutral-200">
                  <motion.span
                    className={cn('block h-full', isUs ? 'bg-b-bgreen-500' : 'bg-b-neutral-400')}
                    initial={{ scaleX: 0 }}
                    animate={inView || !reduce ? { scaleX: 1 } : undefined}
                    transition={{
                      duration: 0.72,
                      delay: i * 0.06,
                      ease: [0.5, 0.2, 0.4, 1],
                    }}
                    style={{ transformOrigin: 'left', width: `${(row.value / max) * 100}%` }}
                  />
                </span>
                <span
                  className={cn(
                    'w-16 shrink-0 text-right font-mono text-[10px] leading-none tabular-nums',
                    isUs ? 'text-b-fills-800' : 'text-b-neutral-600',
                  )}
                >
                  {fmt(row.value)}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
