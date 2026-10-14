'use client'

import { useState } from 'react'

import { cn } from '@/lib/cn'

const steps = [
  { t: '0ms', label: 'Grid draws', note: 'Rules scale in, vertical first. The page declares its structure.' },
  { t: '80ms', label: 'Slabs land', note: '128×32 green, 32×16 pink. Flat, fast, from the edge.' },
  { t: '140ms', label: 'H1 sets', note: '88px on 80px leading. No fade-up; it was always there.' },
  { t: '300ms', label: 'Highlight draws', note: 'Marker sweeps 0→100% once, then stays.' },
  { t: '420ms', label: 'CTAs arrive', note: 'Staggered 45ms. Slabs parked below, waiting for hover.' },
]

/**
 * The hero entrance as a steppable score. Motion design on the web is usually
 * described in prose; this treats it as choreography with timings, which is the
 * only form in which another designer can actually reuse it.
 */
export function RevealScore() {
  const [active, setActive] = useState(2)

  return (
    <div className="flex flex-col border border-b-neutral-200 bg-b-fills-100">
      <div className="relative flex items-stretch gap-0 overflow-x-auto border-b border-b-neutral-200">
        {steps.map((step, i) => (
          <button
            key={step.t}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              'flex min-w-[150px] flex-1 flex-col items-start gap-2 border-r border-b-neutral-200 px-4 py-4 text-left transition-colors duration-[236ms] last:border-r-0',
              active === i ? 'bg-b-fills-800 text-b-fills-100' : 'hover:bg-b-fills-200',
            )}
          >
            <span
              className={cn(
                'font-mono text-[10px] leading-none tabular-nums',
                active === i ? 'text-b-bgreen-500' : 'text-b-neutral-500',
              )}
            >
              {step.t}
            </span>
            <span className="text-r-label-m">{step.label}</span>
          </button>
        ))}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-0.5 bg-b-bgreen-500 transition-all duration-[236ms]"
          style={{ width: `${((active + 1) / steps.length) * 100}%` }}
        />
      </div>

      <div className="grid grid-cols-12 gap-6 p-6 md:p-8">
        <div className="col-span-full md:col-span-5">
          <p className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
            {steps[active]!.t} · {steps[active]!.label}
          </p>
          <p className="text-r-pm mt-3 max-w-[360px] text-pretty text-b-fills-800">
            {steps[active]!.note}
          </p>
        </div>
        <div className="col-span-full flex items-center gap-3 overflow-hidden md:col-span-7">
          <div className="flex w-full items-end gap-2" aria-hidden="true">
            {steps.map((step, i) => (
              <div
                key={step.t}
                className={cn(
                  'h-16 flex-1 transition-colors duration-[236ms]',
                  i <= active ? 'bg-b-bgreen-500' : 'bg-b-neutral-200',
                )}
              />
            ))}
            <div className="h-4 w-8 shrink-0 bg-b-pink-500" />
          </div>
        </div>
      </div>
    </div>
  )
}
