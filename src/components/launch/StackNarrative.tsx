'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'

import { Eyebrow } from '@/components/primitives/Eyebrow'
import { useScrollProgress } from './useScrollProgress'

const StackScene = dynamic(
  () => import('@/components/gl/StackScene').then((m) => m.StackScene),
  { ssr: false },
)

const beats = [
  {
    id: 'Edge',
    n: '01',
    title: 'One endpoint, every model',
    body: 'A single hostname fronts every model on the platform. Swap weights, not DNS, and the client SDK never notices.',
    meta: ['Any framework', 'gRPC + REST', 'mTLS by default'],
  },
  {
    id: 'Router',
    n: '02',
    title: 'Traffic-shaped routing',
    body: 'Steer by cost, region, latency budget or tenant. Shadow 5% of traffic onto a new deployment and promote on evidence, not vibes.',
    meta: ['Weighted routing', 'Canary', 'Automatic rollback'],
  },
  {
    id: 'Scheduler',
    n: '03',
    title: 'Autoscale on the right signal',
    body: 'Queue depth, not CPU. Scale to demand in 1.4s and back to zero on a timer you set, so idle GPUs stop costing money.',
    meta: ['Scale-to-zero', '1.4s response', 'Per-workload floor'],
  },
  {
    id: 'Kernels',
    n: '04',
    title: 'Kernels you did not have to write',
    body: 'Fused attention, paged KV and speculative decoding are already compiled, benchmarked and matched to your model family.',
    meta: ['vLLM', 'SGLang', 'FlashInfer'],
  },
  {
    id: 'Cache',
    n: '05',
    title: 'Prefix cache that actually hits',
    body: 'System prompts are the easy 80% of a long context. A distributed prefix cache reuses them across every replica in the region.',
    meta: ['92% hit rate', 'Cross-replica', 'Per-tenant isolation'],
  },
  {
    id: 'GPU',
    n: '06',
    title: 'GPUs in the cloud you already pay for',
    body: 'Bring your own VPC, or use ours. Same runtime, same dashboards, same SLO, whichever side of the line the workload sits on.',
    meta: ['Single-tenant', 'Self-hosted', 'Hybrid burst'],
  },
]

export function StackNarrative() {
  const track = useRef<HTMLDivElement>(null)
  const progress = useScrollProgress(track)

  return (
    <section id="stack" className="relative scroll-mt-24 border-b border-b-neutral-200">
      <div ref={track} className="grid-layout relative grid grid-cols-12 gap-y-16 py-20 md:py-28">
        <div className="col-span-full lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="flex flex-col items-start gap-4">
              <Eyebrow>Architecture</Eyebrow>
              <h2 className="text-r-h1 text-balance">
                Six layers. <span className="text-b-neutral-500">One runtime.</span>
              </h2>
              <p className="text-r-pm max-w-[400px] text-pretty text-b-neutral-700">
                Scroll. The stack draws itself, one plate at a time, because that is genuinely how
                a request travels through it.
              </p>
            </div>

            <div className="relative mt-10 hidden aspect-[4/3] w-full lg:block">
              <StackScene progress={progress} />
            </div>
          </div>
        </div>

        <ol className="col-span-full flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
          {beats.map((beat) => (
            <li key={beat.n} className="group border-t border-b-neutral-200 pt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] leading-none text-b-bgreen-700">
                  {beat.n}
                </span>
                <span className="font-mono text-[10px] leading-none text-b-neutral-500 uppercase">
                  {beat.id}
                </span>
              </div>
              <h3 className="text-r-h3 mt-3 text-pretty">{beat.title}</h3>
              <p className="text-r-pm mt-3 max-w-[400px] text-pretty text-b-neutral-700">
                {beat.body}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {beat.meta.map((m) => (
                  <li
                    key={m}
                    className="border border-b-neutral-300 px-2 py-1 font-mono text-[10px] leading-none text-b-neutral-700 uppercase transition-colors duration-[236ms] group-hover:border-b-bgreen-500"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
