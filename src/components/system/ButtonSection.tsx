import { ArrowIcon } from '@/components/primitives/ArrowIcon'
import { Button } from '@/components/primitives/Button'
import { Eyebrow } from '@/components/primitives/Eyebrow'
import { Highlight } from '@/components/primitives/Highlight'
import { RevealBlock } from '@/components/primitives/RevealBlock'
import type { ReactNode } from 'react'

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-12 items-start gap-4 border-b border-b-neutral-200 py-10 last:border-b-0">
      <p className="col-span-full font-mono text-[10px] leading-none text-b-neutral-500 uppercase lg:col-span-3">
        {label}
      </p>
      <div className="col-span-full flex flex-wrap items-center gap-4 lg:col-span-9">{children}</div>
    </div>
  )
}

export function ButtonSection() {
  return (
    <div className="flex flex-col">
      <Row label="primary / sm / md / lg">
        <Button size="sm">Get started</Button>
        <Button size="md">Get started</Button>
        <Button size="lg">Get started</Button>
      </Row>
      <Row label="secondary / with arrows">
        <Button size="sm" variant="secondary" withArrow>
          Learn more
        </Button>
        <Button size="md" variant="secondary" withArrow>
          Learn more
        </Button>
      </Row>
      <Row label="inverse / dark surfaces">
        <span className="flex flex-wrap items-center gap-4 bg-b-fills-800 p-6">
          <Button size="md" variant="inverse" withArrow>
            Start deploying
          </Button>
        </span>
      </Row>
      <Row label="anatomy · one slab, one transition">
        <div className="flex max-w-[560px] flex-col gap-3">
          <Button size="md" withArrow>
            Hover me slowly
          </Button>
          <ol className="text-r-detail flex flex-col gap-2 text-b-neutral-700">
            <li>
              <span className="font-mono text-b-bgreen-700">01</span> — The anchor is an{' '}
              <span className="font-mono">outline</span>, never a border. Radius is zero.
            </li>
            <li>
              <span className="font-mono text-b-bgreen-700">02</span> — A #19E76E slab parks at{' '}
              <span className="font-mono">translateY(100%)</span> inside an overflow-hidden label.
            </li>
            <li>
              <span className="font-mono text-b-bgreen-700">03</span> — On hover the slab rides up,
              the label inverts to black, the arrow nudges 5px. 236ms, one easing.
            </li>
            <li>
              <span className="font-mono text-b-bgreen-700">04</span> — The outline turns green so
              the button never loses an edge against the slab.
            </li>
          </ol>
        </div>
      </Row>
      <Row label="eyebrow chip">
        <Eyebrow>Products</Eyebrow>
        <Eyebrow>Launch · October 2026</Eyebrow>
        <span className="bg-b-fills-800 p-2">
          <Eyebrow tone="dark">Get started</Eyebrow>
        </span>
      </Row>
      <Row label="marker highlight">
        <h3 className="text-r-h3 group/headline text-pretty">
          The fastest inference takes <Highlight>more than GPUs.</Highlight>
        </h3>
      </Row>
      <Row label="reveal blocks · 128×32 / 32×16">
        <div className="flex items-center gap-4">
          <RevealBlock from="left" delay={0.1} inView />
          <RevealBlock from="left" size="sm" inView />
          <RevealBlock from="right" size="sm" tone="pink" inView />
        </div>
      </Row>
      <Row label="arrow · 1.5 stroke">
        <ArrowIcon />
        <span className="group/btn flex cursor-pointer items-center gap-2 font-mono text-xs uppercase">
          Nudge on hover <ArrowIcon />
        </span>
      </Row>
    </div>
  )
}
