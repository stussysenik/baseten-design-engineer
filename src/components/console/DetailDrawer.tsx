'use client'

import { useState } from 'react'

import { Histogram } from './DeploymentsTable'
import { logLines, statusMeta, type Deployment } from './data'
import { cn } from '@/lib/cn'

/**
 * The deployment drawer. Product design for infrastructure lives or dies on
 * density discipline: every number an operator needs in one glance, nothing
 * they need twice, and the destructive action nowhere near the routine ones.
 */
export function DetailDrawer({
  deployment,
  onClose,
}: {
  deployment: Deployment | null
  onClose: () => void
}) {
  const [replicas, setReplicas] = useState(4)

  return (
    <div
      className={cn(
        'fixed inset-y-0 right-0 z-[95] flex w-full max-w-[520px] flex-col border-l border-b-neutral-200 bg-b-fills-100 transition-transform duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)]',
        deployment ? 'translate-x-0' : 'translate-x-full',
      )}
      role="dialog"
      aria-modal="true"
      aria-hidden={!deployment}
      aria-label={deployment ? `Deployment ${deployment.name}` : 'Deployment details'}
    >
      {deployment ? (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-b-neutral-200 p-5">
            <div>
              <p className="font-mono text-[10px] leading-none text-b-neutral-500 uppercase">
                {deployment.id} · {deployment.runtime}
              </p>
              <h3 className="text-r-h4 mt-2">{deployment.name}</h3>
              <span className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase">
                <span className={cn('block size-2', statusMeta[deployment.status].dot)} aria-hidden="true" />
                <span className={statusMeta[deployment.status].text}>
                  {statusMeta[deployment.status].label}
                </span>
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="border border-b-neutral-300 px-3 py-2 font-mono text-[10px] leading-none uppercase transition-colors duration-[236ms] hover:border-b-bgreen-500"
            >
              Esc
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            <p className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
              TTFT distribution · last hour
            </p>
            <div className="mt-3 border border-b-neutral-200 bg-b-fills-200 p-4">
              <Histogram seed={deployment.ttftMs * 31 + 7} />
              <div className="mt-3 flex justify-between font-mono text-[10px] text-b-neutral-600 tabular-nums">
                <span>p50 {deployment.ttftMs || '—'}ms</span>
                <span>p99 {deployment.ttftMs ? Math.round(deployment.ttftMs * 1.52) : '—'}ms</span>
                <span>cache hit 94.1%</span>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-baseline justify-between">
                <p className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                  Min replicas
                </p>
                <p className="text-r-h5 tabular-nums">{replicas}</p>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                value={replicas}
                onChange={(e) => setReplicas(Number(e.target.value))}
                className="mt-3 w-full accent-[#19E76E]"
                aria-label="Minimum replicas"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-b-neutral-500 tabular-nums">
                <span>0 · scale to zero</span>
                <span>12</span>
              </div>
              <p className="text-r-detail mt-3 text-pretty text-b-neutral-700">
                At {replicas} warm {replicas === 1 ? 'replica' : 'replicas'} this deployment idles
                at ${(replicas * 3.1).toFixed(2)}/hr and answers in under {deployment.ttftMs || 160}ms.
                Scale-to-zero saves the idle cost and adds a ~900ms cold start to the first request.
              </p>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                Event log · live
              </p>
              <ul className="mt-3 flex flex-col border border-b-neutral-200 bg-b-fills-700 p-4 font-mono text-[11px] leading-[1.8] text-b-fills-100/85">
                {logLines.slice(0, 5).map((line) => (
                  <li key={line} className="truncate">
                    <span className="text-b-bgreen-500">{line.slice(0, 8)}</span>
                    {line.slice(8)}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex gap-2 border-t border-b-neutral-200 p-5">
            <button
              type="button"
              className="flex-1 bg-b-fills-800 px-4 py-3 font-mono text-xs text-b-fills-100 uppercase transition-colors duration-[236ms] hover:bg-b-bgreen-500 hover:text-b-fills-800"
            >
              Promote canary
            </button>
            <button
              type="button"
              className="border border-b-neutral-300 px-4 py-3 font-mono text-xs uppercase transition-colors duration-[236ms] hover:border-b-bgreen-500"
            >
              Roll back
            </button>
          </div>
        </>
      ) : null}
    </div>
  )
}
