'use client'

import { useMemo, useState } from 'react'

import { deployments } from './data'
import { cn } from '@/lib/cn'

const actions = [
  { id: 'deploy', label: 'Deploy a new Truss…', hint: 'truss push' },
  { id: 'canary', label: 'Start a canary on qwen-32b-instruct…', hint: '5% traffic' },
  { id: 'keys', label: 'Create an API key…', hint: 'scoped' },
  { id: 'logs', label: 'Tail logs for whisper-fleet…', hint: 'live' },
  { id: 'billing', label: 'Open billing for this workspace…', hint: '$' },
]

/**
 * ⌘K palette. Operators live in the keyboard; a console that forces the mouse
 * for routine actions has failed its primary user. Fuzzy filter, arrow keys,
 * enter to run, esc to leave. No dependencies.
 */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const depHits = deployments
      .filter((d) => !q || d.name.toLowerCase().includes(q) || d.model.toLowerCase().includes(q))
      .slice(0, 4)
      .map((d) => ({ id: `dep-${d.id}`, label: `Open ${d.name}`, hint: d.status }))
    const actionHits = actions.filter((a) => !q || a.label.toLowerCase().includes(q))
    return [...actionHits, ...depHits]
  }, [query])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[96] bg-b-fills-800/40"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="mx-auto mt-24 w-[calc(100%-2rem)] max-w-[560px] border border-b-neutral-200 bg-b-fills-100"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-b-neutral-200 px-4 py-3">
          <span aria-hidden="true" className="font-mono text-xs text-b-bgreen-700">⌘K</span>
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setCursor(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setCursor((c) => Math.min(c + 1, results.length - 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setCursor((c) => Math.max(c - 1, 0))
              } else if (e.key === 'Enter') {
                e.preventDefault()
                onClose()
              } else if (e.key === 'Escape') {
                onClose()
              }
            }}
            placeholder="Type a command or search deployments…"
            className="w-full bg-transparent font-mono text-sm outline-none placeholder:text-b-neutral-400"
          />
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[10px] text-b-neutral-500 uppercase hover:text-b-fills-800"
          >
            Esc
          </button>
        </div>
        <ul className="max-h-[320px] overflow-y-auto py-1">
          {results.map((r, i) => (
            <li key={r.id}>
              <button
                type="button"
                onMouseEnter={() => setCursor(i)}
                onClick={onClose}
                className={cn(
                  'flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left transition-colors duration-100',
                  cursor === i ? 'bg-b-fills-200' : 'bg-transparent',
                )}
              >
                <span className="text-r-label-m">{r.label}</span>
                <span className="font-mono text-[10px] text-b-neutral-500 uppercase">{r.hint}</span>
              </button>
            </li>
          ))}
          {results.length === 0 ? (
            <li className="px-4 py-6 text-center font-mono text-xs text-b-neutral-500">
              No matches. Try “deploy” or a model name.
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  )
}
