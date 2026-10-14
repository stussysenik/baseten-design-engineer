'use client'

import { useEffect, useMemo, useState } from 'react'

import { deployments, histogram, sparkline, statusMeta, type Deployment } from './data'
import { cn } from '@/lib/cn'

type SortKey = 'name' | 'ttftMs' | 'throughput'

function jitter(value: number, pct: number, seed: number, tick: number): number {
  if (value === 0) return 0
  // Deterministic in (seed, tick): identical on server and first client render,
  // so hydration never mismatches. Live updates come from the tick state only.
  const wobble = Math.sin(tick * 1.3 + seed) * pct
  return Math.max(0, Math.round(value * (1 + wobble)))
}

function Spark({ values, className }: { values: number[]; className?: string }) {
  const max = Math.max(...values)
  const d = values
    .map((v, i) => `${i === 0 ? 'M' : 'L'}${(i / (values.length - 1)) * 100},${100 - (v / max) * 92}`)
    .join(' ')
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={cn('h-8 w-28', className)} aria-hidden="true">
      <path d={d} fill="none" stroke="#19E76E" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function DeploymentsTable({ onSelect }: { onSelect: (d: Deployment) => void }) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('throughput')
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 4000)
    return () => window.clearInterval(id)
  }, [])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = deployments.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.model.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q),
    )
    return [...filtered].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'ttftMs') return (a.ttftMs || 99999) - (b.ttftMs || 99999)
      return b.throughput - a.throughput
    })
  }, [query, sort])

  return (
    <div className="flex flex-col border border-b-neutral-200 bg-b-fills-100">
      <div className="flex flex-col gap-3 border-b border-b-neutral-200 p-4 md:flex-row md:items-center md:justify-between">
        <label className="flex items-center gap-2 border border-b-neutral-300 px-3 py-2 focus-within:border-b-bgreen-500">
          <span aria-hidden="true" className="font-mono text-[10px] text-b-neutral-500">/</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter deployments…"
            className="w-56 bg-transparent font-mono text-xs text-b-fills-800 outline-none placeholder:text-b-neutral-400"
          />
        </label>
        <div className="flex gap-px bg-b-neutral-200" role="group" aria-label="Sort">
          {(['throughput', 'ttftMs', 'name'] as SortKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSort(key)}
              className={cn(
                'px-3 py-2 font-mono text-[10px] leading-none uppercase transition-colors duration-[236ms]',
                sort === key ? 'bg-b-fills-800 text-b-fills-100' : 'bg-b-fills-100 text-b-neutral-600 hover:bg-b-fills-200',
              )}
            >
              {key === 'ttftMs' ? 'TTFT' : key}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-b-neutral-200">
              {['Deployment', 'Status', 'Replicas', 'TTFT p50', 'Throughput', 'Region'].map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="px-4 py-2 font-mono text-[10px] leading-none font-normal text-b-neutral-600 uppercase"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((d, i) => {
              const meta = statusMeta[d.status]
              const ttft = jitter(d.ttftMs, 0.04, i * 1.7, tick)
              const tps = jitter(d.throughput, 0.06, i * 2.3, tick)
              return (
                <tr
                  key={d.id}
                  onClick={() => onSelect(d)}
                  className="cursor-pointer border-b border-b-neutral-200 transition-colors duration-[236ms] last:border-b-0 hover:bg-b-fills-200"
                >
                  <td className="px-4 py-3">
                    <span className="text-r-label-m block">{d.name}</span>
                    <span className="mt-0.5 block font-mono text-[10px] text-b-neutral-500">
                      {d.model} · {d.accelerator}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase">
                      <span className={cn('block size-2', meta.dot)} aria-hidden="true" />
                      <span className={meta.text}>{meta.label}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs tabular-nums">{d.replicas}</td>
                  <td className="px-4 py-3 font-mono text-xs tabular-nums">
                    {d.status === 'cold' || d.status === 'error' ? '—' : `${ttft}ms`}
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs tabular-nums">
                        {tps === 0 ? '—' : tps.toLocaleString()}
                      </span>
                      {tps > 0 ? <Spark values={sparkline(d.ttftMs * 7 + 13 + tick)} /> : null}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[10px] text-b-neutral-600 uppercase">
                    {d.region}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="border-t border-b-neutral-200 px-4 py-2 font-mono text-[10px] leading-none text-b-neutral-500 uppercase">
        Metrics refresh every 4s · click a row for the deployment view
      </p>
    </div>
  )
}

export function Histogram({ seed }: { seed: number }) {
  const bars = useMemo(() => histogram(seed), [seed])
  return (
    <div className="flex h-24 items-end gap-[3px]" aria-hidden="true">
      {bars.map((v, i) => (
        <span
          key={i}
          className={cn('flex-1', v > 78 ? 'bg-b-bgreen-500' : 'bg-b-neutral-300')}
          style={{ height: `${v}%` }}
        />
      ))}
    </div>
  )
}
