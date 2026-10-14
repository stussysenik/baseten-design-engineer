'use client'

import { useState } from 'react'

import { cn } from '@/lib/cn'

const specs: { group: string; rows: [string, string][] }[] = [
  {
    group: 'Runtime',
    rows: [
      ['Model formats', 'Safetensors, GGUF, PyTorch, ONNX, ComfyUI workflows'],
      ['Runtimes', 'vLLM 0.11, SGLang 0.5, TensorRT-LLM, Triton 3.4'],
      ['Decoding', 'Continuous batching, speculative decoding, prefix caching'],
      ['Max context', '2M tokens (long-context profile)'],
    ],
  },
  {
    group: 'Infrastructure',
    rows: [
      ['Accelerators', 'H100 SXM, H200, B200, A100 80GB, L40S, MI300X'],
      ['Regions', '14 (us, eu, apac) across AWS, GCP, Azure and CoreWeave'],
      ['Deployment', 'Baseten Cloud, single-tenant, self-hosted, hybrid'],
      ['Scale to zero', 'Yes, per workload, on your timer'],
    ],
  },
  {
    group: 'Operability',
    rows: [
      ['Observability', 'Per-token histograms, queue depth, cache hit rate'],
      ['Rollout', 'Weighted canary, shadow traffic, automatic rollback'],
      ['SLO', '99.99% default, custom per deployment'],
      ['Compliance', 'SOC 2 Type II, HIPAA BAA, EU data residency'],
    ],
  },
]

export function SpecTable() {
  const [open, setOpen] = useState<string>(specs[0]!.group)

  return (
    <div className="flex flex-col gap-px border border-b-neutral-200 bg-b-neutral-200">
      {specs.map((group) => {
        const isOpen = open === group.group
        return (
          <div key={group.group} className="bg-b-fills-100">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? '' : group.group)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-[236ms] hover:bg-b-fills-200"
            >
              <span className="text-r-h5">{group.group}</span>
              <span
                aria-hidden="true"
                className={cn(
                  'font-mono text-[10px] leading-none text-b-neutral-600 uppercase transition-transform duration-[236ms]',
                  isOpen && 'rotate-45',
                )}
              >
                +
              </span>
            </button>
            <dl
              className={cn(
                'grid transition-[grid-template-rows] duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)]',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                {group.rows.map(([k, v]) => (
                  <div
                    key={k}
                    className="grid grid-cols-1 gap-1 border-t border-b-neutral-200 px-5 py-4 md:grid-cols-[220px_1fr] md:gap-6"
                  >
                    <dt className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                      {k}
                    </dt>
                    <dd className="text-r-label-l text-pretty text-b-fills-800">{v}</dd>
                  </div>
                ))}
              </div>
            </dl>
          </div>
        )
      })}
    </div>
  )
}
