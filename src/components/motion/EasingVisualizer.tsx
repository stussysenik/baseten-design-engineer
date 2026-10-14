'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/cn'

export interface EasingPreset {
  id: string
  label: string
  curve: [number, number, number, number]
  durationMs: number
  note: string
}

export const presets: EasingPreset[] = [
  {
    id: 'button',
    label: 'Button · 236ms',
    curve: [0.5, 0.2, 0.4, 1],
    durationMs: 236,
    note: 'Every CTA. Snappy in, resolved out.',
  },
  {
    id: 'reveal',
    label: 'Hero reveal · 618ms',
    curve: [0, 0.6, 0.5, 1],
    durationMs: 618,
    note: 'Nav fades, sections land. Deliberate, never floaty.',
  },
  {
    id: 'highlight',
    label: 'Marker · 800ms',
    curve: [0.42, 0, 0.58, 1],
    durationMs: 800,
    note: 'The green slab draws left to right, once.',
  },
  {
    id: 'micro',
    label: 'Micro · 150ms',
    curve: [0, 0, 0.2, 1],
    durationMs: 150,
    note: 'Arrow nudge, chip hovers. Felt, not seen.',
  },
]

function plot(curve: [number, number, number, number]): string {
  const [x1, y1, x2, y2] = curve
  return `M 8 152 C ${8 + x1 * 224} ${152 - y1 * 136}, ${8 + x2 * 224} ${152 - y2 * 136}, 232 16`
}

/**
 * The motion language, made legible: every easing on the site plotted and
 * replayable. A motion designer who cannot show the curve is describing a
 * feeling; one who can is shipping a system.
 */
export function EasingVisualizer({ compact = false }: { compact?: boolean }) {
  const [preset, setPreset] = useState<EasingPreset>(presets[0]!)
  const [playing, setPlaying] = useState(true)
  const [cycle, setCycle] = useState(0)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    if (!playing) return
    timer.current = window.setInterval(() => setCycle((c) => c + 1), preset.durationMs + 700)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [playing, preset])

  const [x1, y1, x2, y2] = preset.curve

  return (
    <div className="flex flex-col border border-b-neutral-200 bg-b-fills-100">
      <div className="flex flex-wrap gap-px border-b border-b-neutral-200 bg-b-neutral-200">
        {presets.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPreset(p)
              setCycle((c) => c + 1)
            }}
            className={cn(
              'px-3 py-2 font-mono text-[10px] leading-none uppercase transition-colors duration-[236ms]',
              preset.id === p.id
                ? 'bg-b-fills-800 text-b-fills-100'
                : 'bg-b-fills-100 text-b-neutral-700 hover:bg-b-fills-200',
            )}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="ml-auto px-3 py-2 font-mono text-[10px] leading-none text-b-neutral-600 uppercase hover:text-b-fills-800"
        >
          {playing ? 'Pause' : 'Replay'}
        </button>
      </div>

      <div className={cn('grid grid-cols-12 gap-6 p-6', !compact && 'md:p-8')}>
        <div className="col-span-full md:col-span-6">
          <svg viewBox="0 0 240 160" className="w-full border border-b-neutral-200" role="img">
            <title>{`cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`}</title>
            {[38, 72, 106, 140].map((y) => (
              <line key={y} x1="8" y1={y} x2="232" y2={y} stroke="#E1EADD" strokeWidth="1" />
            ))}
            <path d={plot(preset.curve)} fill="none" stroke="#0E0E0E" strokeWidth="2" />
            <circle cx={8 + x1 * 224} cy={152 - y1 * 136} r="3.5" fill="#19E76E" stroke="#0E0E0E" />
            <circle cx={8 + x2 * 224} cy={152 - y2 * 136} r="3.5" fill="#19E76E" stroke="#0E0E0E" />
          </svg>
          <p className="mt-3 font-mono text-[10px] leading-none text-b-neutral-600 tabular-nums">
            cubic-bezier({x1}, {y1}, {x2}, {y2}) · {preset.durationMs}ms
          </p>
        </div>

        <div className="col-span-full flex min-h-[160px] flex-col justify-end gap-3 overflow-hidden border border-b-neutral-200 bg-b-fills-200 p-6 md:col-span-6">
          <div className="relative h-16">
            <div
              key={`${preset.id}-${cycle}`}
              className="absolute bottom-0 left-0 h-8 w-32 bg-b-bgreen-500"
              style={{
                animationName: 'slab-run',
                animationDuration: `${preset.durationMs}ms`,
                animationTimingFunction: `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`,
                animationFillMode: 'both',
              }}
            />
            <style>{`@keyframes slab-run { from { transform: translateX(0); } to { transform: translateX(min(220px, 100%)); } }`}</style>
          </div>
          <p className="text-r-detail max-w-[320px] text-pretty text-b-neutral-700">{preset.note}</p>
        </div>
      </div>
    </div>
  )
}
