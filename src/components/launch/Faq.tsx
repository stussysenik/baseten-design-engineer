'use client'

import { useState } from 'react'

import { cn } from '@/lib/cn'

const faqs = [
  {
    q: 'Do I have to migrate my existing serving setup?',
    a: 'No. A Truss is a directory, not a commitment. Point a deployment at a model you already serve elsewhere, compare the p50s in your own dashboard, and move traffic in 5% increments when the numbers agree with you.',
  },
  {
    q: 'What happens to my cold starts when I scale to zero?',
    a: 'Scale-to-zero is opt-in per workload and comes with a cold start target you set. On the Inference Stack profile, weighted B200 deployments come up in under 900ms measured from the moment the first request is accepted.',
  },
  {
    q: 'Is the self-hosted option the same runtime?',
    a: 'It is the same binaries, the same scheduler and the same control plane. You run it inside your own VPC, keep the same dashboards, and burst to Baseten Cloud when you need headroom.',
  },
  {
    q: 'How does pricing work when traffic is spiky?',
    a: 'You pay for the GPU second while a replica is warm and nothing while it is cold. There is no per-request fee on top of compute, and no egress charge between your VPC and ours.',
  },
  {
    q: 'Can I bring my own kernels?',
    a: 'Yes. Anything that builds against the CUDA 12 toolchain is a supported extension point, and forward deployed engineers will co-optimise with you if you would rather not.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="flex flex-col gap-px border border-b-neutral-200 bg-b-neutral-200">
      {faqs.map((faq, i) => {
        const isOpen = open === i
        return (
          <div key={faq.q} className="bg-b-fills-100">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 px-5 py-5 text-left transition-colors duration-[236ms] hover:bg-b-fills-200"
              >
                <span className="text-r-h5 max-w-[640px] text-pretty">{faq.q}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-1 shrink-0 font-mono text-[10px] leading-none text-b-neutral-600 uppercase transition-transform duration-[236ms]',
                    isOpen && 'rotate-45',
                  )}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              className={cn(
                'grid transition-[grid-template-rows] duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)]',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                <p className="text-r-pm max-w-[640px] px-5 pb-6 text-pretty text-b-neutral-700">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
