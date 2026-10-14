'use client'

import { motion } from 'motion/react'
import { useState } from 'react'

import { Button } from '@/components/primitives/Button'
import { cn } from '@/lib/cn'

const variants = [
  {
    id: 'A',
    label: 'Control',
    headline: ['Inference', 'is', 'everything'],
    sub: 'The fastest model runtimes, cross-cloud high availability, and seamless developer workflows.',
    cta: 'Get started',
    hypothesis:
      'Category claim. Wins on memorability, risks meaning nothing to a first-time visitor who has never heard of inference.',
    status: 'Running · 34% traffic',
  },
  {
    id: 'B',
    label: 'Jobs-to-be-done',
    headline: ['Ship inference,', 'not infrastructure'],
    sub: 'Deploy a model in under five minutes. Baseten runs the GPUs, the autoscaling and the 3am pages.',
    cta: 'Deploy in 5 minutes',
    hypothesis:
      'Names the job and the time. Expected to lift signup starts, at the risk of under-selling the enterprise story.',
    status: 'Running · 33% traffic',
  },
  {
    id: 'C',
    label: 'Proof-first',
    headline: ['160ms to', 'first token'],
    sub: 'Measured p50 on production embeddings. The number your users actually feel, in the first line they read.',
    cta: 'See the benchmarks',
    hypothesis:
      'Opens with the strongest proof point. Expected to lift scroll depth and benchmark visits; may filter out non-technical buyers.',
    status: 'Running · 33% traffic',
  },
] as const

type Variant = (typeof variants)[number]

/**
 * The variant lab. Swapping a headline on a marketing site is trivial; swapping
 * it *with the hypothesis, the metric and the guardrail attached* is what turns
 * experimentation from growth theatre into product work.
 */
export function VariantLab() {
  const [active, setActive] = useState<Variant>(variants[0]!)

  return (
    <div className="flex flex-col border border-b-neutral-200 bg-b-fills-100">
      <div className="flex flex-wrap gap-px border-b border-b-neutral-200 bg-b-neutral-200">
        {variants.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={active.id === v.id}
            onClick={() => setActive(v)}
            className={cn(
              'px-4 py-3 text-left transition-colors duration-[236ms]',
              active.id === v.id ? 'bg-b-fills-800 text-b-fills-100' : 'bg-b-fills-100 hover:bg-b-fills-200',
            )}
          >
            <span className="block font-mono text-[10px] leading-none uppercase">
              Variant {v.id} · {v.label}
            </span>
            <span
              className={cn(
                'mt-1 block font-mono text-[10px] leading-none uppercase',
                active.id === v.id ? 'text-b-bgreen-500' : 'text-b-neutral-500',
              )}
            >
              {v.status}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8 p-6 md:p-10">
        <div className="col-span-full lg:col-span-7">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.5, 0.2, 0.4, 1] }}
          >
            <h3 className="text-r-h1 text-balance">
              {active.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h3>
            <p className="text-r-pm mt-4 max-w-[440px] text-pretty text-b-neutral-700">{active.sub}</p>
            <div className="mt-6">
              <Button size="md" withArrow>
                {active.cta}
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="col-span-full lg:col-span-5">
          <p className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
            Hypothesis
          </p>
          <motion.p
            key={`h-${active.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-r-detail mt-3 text-pretty text-b-fills-800"
          >
            {active.hypothesis}
          </motion.p>
          <dl className="mt-6 grid grid-cols-2 gap-px border border-b-neutral-200 bg-b-neutral-200">
            {[
              { k: 'Primary metric', v: 'Signup starts' },
              { k: 'Guardrail', v: 'Brand recall ≥ 70%' },
              { k: 'Min. sample', v: '12k sessions' },
              { k: 'Readout', v: 'Friday growth sync' },
            ].map((item) => (
              <div key={item.k} className="bg-b-fills-100 px-3 py-3">
                <dt className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                  {item.k}
                </dt>
                <dd className="text-r-label-m mt-2">{item.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
