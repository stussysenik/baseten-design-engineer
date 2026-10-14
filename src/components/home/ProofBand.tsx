'use client'

import { useInView, useMotionValue, useSpring, useTransform, motion } from 'motion/react'
import { useEffect, useRef } from 'react'

import { cn } from '@/lib/cn'
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

function Counter({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
}: {
  to: number
  decimals?: number
  prefix?: string
  suffix?: string
}) {
  const reduce = usePrefersReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const mv = useMotionValue(reduce ? to : 0)
  const spring = useSpring(mv, { stiffness: 90, damping: 26, mass: 0.9 })
  const text = useTransform(spring, (v) =>
    `${prefix}${v.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`,
  )

  useEffect(() => {
    if (inView) mv.set(to)
  }, [inView, mv, to])

  return <motion.span ref={ref}>{text}</motion.span>
}

const stats = [
  { to: 160, suffix: 'ms', decimals: 0, label: 'TTFT on embeddings', note: 'OpenEvidence, p50' },
  { to: 2.4, decimals: 1, suffix: 'x', label: 'BEI throughput', note: 'vs. next best provider' },
  { to: 99.99, decimals: 2, suffix: '%', label: 'Measured uptime', note: 'trailing 12 months' },
  { to: 6, prefix: '', suffix: 'x', label: 'GPU utilisation', note: 'Baseten Chains' },
]

const bars = [
  { label: 'Baseten', value: 100, tone: 'bg-b-bgreen-500' },
  { label: 'Provider B', value: 61, tone: 'bg-b-neutral-400' },
  { label: 'Provider C', value: 47, tone: 'bg-b-neutral-300' },
  { label: 'Provider D', value: 38, tone: 'bg-b-neutral-200' },
]

export function ProofBand() {
  return (
    <section id="proof" className="relative scroll-mt-24 border-y border-b-neutral-200 bg-b-fills-200">
      <div className="grid-layout grid grid-cols-12 gap-y-12 py-16 lg:py-20">
        <div className="col-span-full lg:col-span-5">
          <h2 className="text-r-h2 text-balance">
            Latency is a <span className="text-b-neutral-500">product feature</span>
          </h2>
          <p className="text-r-pm mt-6 max-w-[400px] text-pretty text-b-neutral-800">
            Every number on this page is a p50 from production, not a benchmark harness. If a
            figure is not reproducible in your own account we do not publish it.
          </p>
        </div>

        <div className="col-span-full lg:col-span-7">
          <dl className="grid grid-cols-2 gap-px bg-b-neutral-200 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-b-fills-200 px-4 py-6">
                <dt className="text-r-label-m order-2 mt-2 text-b-neutral-700">{stat.label}</dt>
                <dd className="text-r-h3 tabular-nums text-b-fills-800">
                  <Counter to={stat.to} decimals={stat.decimals} suffix={stat.suffix} />
                </dd>
                <p className="mt-2 font-mono text-[10px] leading-none text-b-neutral-500 uppercase">
                  {stat.note}
                </p>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <p className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
              Throughput, normalised to Baseten = 100
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              {bars.map((bar, i) => (
                <li key={bar.label} className="flex items-center gap-4">
                  <span className="w-24 shrink-0 font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                    {bar.label}
                  </span>
                  <span className="h-6 flex-1 bg-b-neutral-200">
                    <motion.span
                      className={cn('block h-full', bar.tone)}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: i * 0.07, ease: [0.5, 0.2, 0.4, 1] }}
                      style={{ originX: 0, width: `${bar.value}%` }}
                    />
                  </span>
                  <span className="w-10 shrink-0 text-right font-mono text-[10px] leading-none text-b-neutral-600 tabular-nums">
                    {bar.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}