'use client'

import { useState } from 'react'

import { cn } from '@/lib/cn'

const TABS = [
  {
    id: 'python',
    label: 'truss.yaml',
    language: 'yaml',
    code: `name: qwen-32b-instruct
resources:
  accelerator: a100_80gb:1
  gpu_count: 1
  min_replicas: 0
  max_replicas: 12
  target_concurrency: 32
runtime:
  stack: inference-stack/v2
  cold_start_target_ms: 900
  prefix_cache: shared
  routing:
    strategy: latency_budget
    budget_ms: 250`,
  },
  {
    id: 'ts',
    label: 'deploy.ts',
    language: 'typescript',
    code: `import { Baseten } from '@baseten/sdk'

const bt = new Baseten({ apiKey: process.env.BASETEN_API_KEY! })

const handle = await bt.trusses.create({
  name: 'qwen-32b-instruct',
  reference: 'truss:0.9.4',
  compute: { accelerator: 'a100_80gb', count: 1 },
  scaling: { min: 0, max: 12, targetConcurrency: 32 },
})

// 5% of traffic to the new deployment, promoted on latency SLO
await bt.deployments.canary(handle.id, {
  traffic: 0.05,
  promoteWhen: { p99LatencyMs: { lt: 250 } },
  rollbackOn: { errorRate: { gt: 0.001 } },
})

const res = await handle.run({ prompt: 'Hello' }, { timeout: '5s' })`,
  },
] as const

export function CodeSample() {
  const [active, setActive] = useState<(typeof TABS)[number]['id']>('python')
  const [copied, setCopied] = useState(false)
  const tab = TABS.find((t) => t.id === active) ?? TABS[0]

  const copy = async () => {
    await navigator.clipboard.writeText(tab.code)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="flex flex-col border border-b-neutral-200 bg-b-fills-700 text-b-fills-100">
      <div className="flex items-center justify-between gap-4 border-b border-b-fills-100/10 px-4 py-2">
        <div role="tablist" aria-label="Code sample" className="flex flex-wrap gap-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={active === t.id}
              onClick={() => setActive(t.id)}
              className={cn(
                'font-mono text-[10px] leading-none transition-colors duration-[236ms]',
                active === t.id ? 'text-b-bgreen-500' : 'text-b-fills-100/50 hover:text-b-fills-100',
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={copy}
          className="font-mono text-[10px] leading-none text-b-fills-100/50 uppercase transition-colors duration-[236ms] hover:text-b-bgreen-500"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <pre className="no-scrollbar overflow-x-auto px-4 py-5 text-[12.5px] leading-[1.7]">
        <code className="font-mono">{tab.code}</code>
      </pre>
    </div>
  )
}