'use client'

import { useCallback, useEffect, useState } from 'react'

import { CommandPalette } from '@/components/console/CommandPalette'
import { DeploymentsTable } from '@/components/console/DeploymentsTable'
import { DetailDrawer } from '@/components/console/DetailDrawer'
import { logLines, type Deployment } from '@/components/console/data'
import { Eyebrow } from '@/components/primitives/Eyebrow'
import { cn } from '@/lib/cn'

const nav = [
  'Overview',
  'Deployments',
  'Models',
  'Chains',
  'Observability',
  'Billing',
  'Docs',
]

export default function ConsolePage() {
  const [selected, setSelected] = useState<Deployment | null>(null)
  const [palette, setPalette] = useState(false)

  const close = useCallback(() => {
    setSelected(null)
    setPalette(false)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((v) => !v)
      } else if (e.key === 'Escape') {
        close()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  return (
    <div className="min-h-screen bg-b-fills-200">
      {/* Console top bar */}
      <header className="sticky top-0 z-[90] border-b border-b-neutral-200 bg-b-fills-100">
        <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-4 py-2.5">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="block size-3.5 bg-b-fills-800" />
            <span className="text-r-label-m -tracking-[0.04em]">baseten</span>
          </span>
          <span className="hidden h-4 w-px bg-b-neutral-200 sm:block" />
          <button
            type="button"
            className="hidden items-center gap-2 border border-b-neutral-300 px-2.5 py-1.5 font-mono text-[10px] uppercase transition-colors duration-[236ms] hover:border-b-bgreen-500 sm:flex"
          >
            acme-prod
            <span aria-hidden="true" className="text-b-neutral-500">▾</span>
          </button>
          <button
            type="button"
            onClick={() => setPalette(true)}
            className="ml-auto hidden w-64 items-center justify-between border border-b-neutral-300 px-3 py-1.5 font-mono text-[10px] text-b-neutral-500 transition-colors duration-[236ms] hover:border-b-bgreen-500 md:flex"
          >
            <span>Search or command…</span>
            <span>⌘K</span>
          </button>
          <span className="ml-auto flex size-7 items-center justify-center bg-b-fills-800 font-mono text-[10px] text-b-fills-100 md:ml-0">
            JD
          </span>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-6 px-4 py-6">
        {/* Sidebar */}
        <aside className="col-span-full lg:col-span-2">
          <nav aria-label="Console" className="flex gap-1 overflow-x-auto lg:flex-col">
            {nav.map((item) => (
              <a
                key={item}
                href="#"
                onClick={(e) => e.preventDefault()}
                className={cn(
                  'flex shrink-0 items-center gap-2 px-3 py-2 font-mono text-[11px] uppercase transition-colors duration-[236ms]',
                  item === 'Deployments'
                    ? 'bg-b-fills-800 text-b-fills-100'
                    : 'text-b-neutral-700 hover:bg-b-fills-100 hover:text-b-fills-800',
                )}
              >
                {item === 'Deployments' ? (
                  <span aria-hidden="true" className="block size-1.5 bg-b-bgreen-500" />
                ) : null}
                {item}
              </a>
            ))}
          </nav>
          <div className="mt-6 hidden border border-b-neutral-200 bg-b-fills-100 p-4 lg:block">
            <Eyebrow>Uptime</Eyebrow>
            <p className="text-r-h3 mt-3 tabular-nums">99.99%</p>
            <p className="mt-1 font-mono text-[10px] text-b-neutral-500 uppercase">
              Trailing 12 months
            </p>
          </div>
        </aside>

        {/* Main */}
        <main className="col-span-full lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-r-h3">Deployments</h1>
              <p className="text-r-detail mt-1 text-b-neutral-600">
                8 deployments · 3 regions · $412.18 today
              </p>
            </div>
            <button
              type="button"
              className="bg-b-fills-800 px-4 py-2.5 font-mono text-xs text-b-fills-100 uppercase transition-colors duration-[236ms] hover:bg-b-bgreen-500 hover:text-b-fills-800"
            >
              + Deploy
            </button>
          </div>

          <DeploymentsTable onSelect={setSelected} />

          <div className="mt-6 border border-b-neutral-200 bg-b-fills-100 p-5">
            <p className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
              Why this UI looks like the website
            </p>
            <p className="text-r-detail mt-3 max-w-[560px] text-pretty text-b-neutral-700">
              The Product Designer posting asks for patterns that scale across the product and a
              design system that evolves with it. This console is built from the same tokens as
              every marketing page on this site — same sage, same mono labels, same 236ms. One
              system, two surfaces.
            </p>
          </div>
        </main>

        {/* Ops rail */}
        <aside className="col-span-full lg:col-span-3">
          <div className="border border-b-neutral-200 bg-b-fills-700 p-4 text-b-fills-100">
            <p className="font-mono text-[10px] leading-none text-b-bgreen-500 uppercase">
              Event log · live
            </p>
            <ul className="mt-3 flex flex-col gap-2 font-mono text-[11px] leading-[1.7] text-b-fills-100/80">
              {logLines.map((line) => (
                <li key={line} className="truncate">
                  <span className="text-b-bgreen-500">{line.slice(0, 8)}</span>
                  {line.slice(8)}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 border border-b-neutral-200 bg-b-fills-100 p-4">
            <p className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
              Capacity this week
            </p>
            <div className="mt-3 flex h-16 items-end gap-1" aria-hidden="true">
              {[42, 55, 48, 66, 71, 58, 79, 92, 84, 69, 61, 74].map((v, i) => (
                <span
                  key={i}
                  className={cn('flex-1', v > 80 ? 'bg-b-bgreen-500' : 'bg-b-neutral-300')}
                  style={{ height: `${v}%` }}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-[10px] text-b-neutral-500 tabular-nums">
              Peak 92% · Thu 14:00 · headroom ok
            </p>
          </div>
        </aside>
      </div>

      <DetailDrawer deployment={selected} onClose={() => setSelected(null)} />
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  )
}
