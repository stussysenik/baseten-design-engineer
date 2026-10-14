'use client'

import { useState } from 'react'

import { cn } from '@/lib/cn'

const families: {
  name: string
  note: string
  swatches: { token: string; hex: string; on?: string }[]
}[] = [
  {
    name: 'b-bgreen',
    note: 'The only saturated colour on the site. Rationed to one accent per section.',
    swatches: [
      { token: '100', hex: '#F4FEF9' },
      { token: '200', hex: '#D1FAE2' },
      { token: '300', hex: '#75F1A8' },
      { token: '500', hex: '#19E76E' },
      { token: '700', hex: '#0F8B42' },
      { token: '800', hex: '#0A5C2C' },
    ],
  },
  {
    name: 'b-neutral',
    note: 'The sage ramp. Quiet infrastructure green that keeps black text warm.',
    swatches: [
      { token: '100', hex: '#F0F5EE' },
      { token: '200', hex: '#E1EADD' },
      { token: '300', hex: '#CDDCC7' },
      { token: '400', hex: '#B9C6B3' },
      { token: '500', hex: '#A4B09F' },
      { token: '600', hex: '#909A8B' },
      { token: '700', hex: '#676E64' },
      { token: '800', hex: '#525850' },
    ],
  },
  {
    name: 'b-fills',
    note: 'Surfaces and ink. Page is 100, cards are 200, buttons are 800.',
    swatches: [
      { token: '100', hex: '#FFFFFF' },
      { token: '200', hex: '#F5F8F4' },
      { token: '700', hex: '#0E0E0E' },
      { token: '800', hex: '#000000' },
    ],
  },
  {
    name: 'b-grey',
    note: 'Pure neutral for chrome: borders, hairlines, disabled states.',
    swatches: [
      { token: '100', hex: '#E6E6E6' },
      { token: '200', hex: '#CCCCCC' },
      { token: '300', hex: '#B3B3B3' },
      { token: '500', hex: '#666666' },
      { token: '600', hex: '#4D4D4D' },
      { token: '700', hex: '#333333' },
    ],
  },
  {
    name: 'b-pink',
    note: '16×8 accent blocks only. Never text, never fills larger than a slab.',
    swatches: [
      { token: '100', hex: '#FFF6FF' },
      { token: '500', hex: '#FFA9FD' },
      { token: '600', hex: '#CC87CA' },
    ],
  },
]

function Swatch({ token, hex }: { token: string; hex: string }) {
  const [copied, setCopied] = useState(false)
  const dark = ['#FFFFFF', '#F4FEF9', '#FFF6FF', '#F5F8F4', '#F0F5EE', '#D1FAE2'].includes(
    hex.toUpperCase(),
  )

  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(hex)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1200)
      }}
      className="group flex flex-col border border-b-neutral-200 bg-b-fills-100 text-left transition-colors duration-[236ms] hover:border-b-bgreen-500"
    >
      <span className="block h-20 w-full" style={{ backgroundColor: hex }} />
      <span className="flex items-center justify-between gap-2 px-3 py-2">
        <span
          className={cn(
            'font-mono text-[10px] leading-none uppercase',
            dark ? 'text-b-neutral-600' : 'text-b-neutral-700',
          )}
        >
          {token}
        </span>
        <span className="font-mono text-[10px] leading-none text-b-neutral-500 tabular-nums">
          {copied ? 'Copied' : hex}
        </span>
      </span>
    </button>
  )
}

export function ColorSection() {
  return (
    <div className="flex flex-col gap-12">
      {families.map((family) => (
        <div key={family.name} className="grid grid-cols-12 gap-6">
          <div className="col-span-full lg:col-span-3">
            <h3 className="text-r-h5 font-mono uppercase">{family.name}</h3>
            <p className="text-r-detail mt-2 max-w-[280px] text-pretty text-b-neutral-700">
              {family.note}
            </p>
          </div>
          <div className="col-span-full grid grid-cols-2 gap-px bg-b-neutral-200 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-4">
            {family.swatches.map((swatch) => (
              <Swatch key={swatch.token} token={swatch.token} hex={swatch.hex} />
            ))}
          </div>
        </div>
      ))}
      <p className="text-r-detail max-w-[560px] text-pretty text-b-neutral-700">
        No blue anywhere. The only blue in the production bundles (#2176FF) belongs to error
        states. Introducing a SaaS-blue link colour would be the fastest way to stop reading as
        Baseten.
      </p>
    </div>
  )
}
