import type { Metadata } from 'next'

import { EasingVisualizer } from '@/components/motion/EasingVisualizer'
import { RevealScore } from '@/components/motion/RevealScore'
import { Eyebrow } from '@/components/primitives/Eyebrow'
import { Reveal } from '@/components/primitives/Reveal'
import { SiteNav } from '@/components/site/SiteNav'

export const metadata: Metadata = {
  title: 'The motion language',
  description:
    'A motion system for Baseten: principles, easings, choreography scores and a launch-film storyboard — from a 5s social clip to a Times Square takeover.',
}

const principles = [
  {
    n: '01',
    title: 'Draw, don’t fade',
    body: 'Elements arrive by being constructed — rules scale, slabs sweep, highlights draw. Opacity-only entrances are banned below the fold; nothing on the page should feel like it is materialising.',
  },
  {
    n: '02',
    title: 'Fast in, resolved out',
    body: 'Motion starts decisively (cubic-bezier 0.5, 0.2) and settles without oscillation. Nothing bounces, nothing springs on the marketing site. Energy belongs to launches; the site itself is calm.',
  },
  {
    n: '03',
    title: 'One slab, one transition',
    body: 'Every interactive element gets exactly one animated property at 236ms. If a hover needs two, the design is wrong. Constraint is what makes a hundred buttons feel like one system.',
  },
  {
    n: '04',
    title: 'Explain the machine',
    body: 'Motion visualises how the product works: the request wave, the stack plates lighting in order, scan lines across a deployment. Never decorative particles, never generic neural-network soup.',
  },
  {
    n: '05',
    title: 'Scale is a parameter',
    body: 'The same idea plays at 5 seconds on social, 60 seconds on the launch page, and 10 metres on a billboard. Choreography is authored once, re-timed per surface — never redesigned per surface.',
  },
]

const storyboard = [
  { t: '0:00', shot: 'Black. A single cursor blinks in Chivo Mono.', note: '> deploy truss --watch' },
  { t: '0:02', shot: 'Green slabs tile left to right, assembling a lattice.', note: 'Score: slab-run, 45ms stagger' },
  { t: '0:05', shot: 'A request pulse crosses the lattice. Tiles ignite green in its wake.', note: 'The hero field, full-bleed' },
  { t: '0:08', shot: 'Cut to stack plates stacking in depth, each lighting in turn.', note: 'Edge → Router → Scheduler → …' },
  { t: '0:12', shot: 'Type sets over the plates: “160ms to first token.”', note: 'H0, highlight draws under “first token”' },
  { t: '0:15', shot: 'Cut to black. Green slab. “Baseten. Inference is everything.”', note: 'End card holds 2s. No logo animation.' },
]

const scales = [
  {
    surface: 'Social · 0:05',
    spec: '1080×1080, captions burned in, first frame is the message',
    body: 'Slabs assemble, one stat sets, end card. No sound dependency — 80% watch muted.',
  },
  {
    surface: 'Web · 0:15–1:00',
    spec: 'The launch film above, plus the scroll-linked stack on-page',
    body: 'Choreography continues where the film ends: scrolling replays the stack lighting in order.',
  },
  {
    surface: 'OOH · 0:10 loop',
    spec: 'Times Square: 10m slabs, one line of H0, 3s hold',
    body: '“160MS TO FIRST TOKEN.” Nothing else moves. Legible from a taxi at 40 metres.',
  },
]

export default function MotionPage() {
  return (
    <>
      <SiteNav />
      <main>
        <section className="relative border-b border-b-neutral-200">
          <div className="grid-layout flex flex-col items-start gap-6 py-20 md:py-28">
            <Reveal>
              <Eyebrow>Motion language · v0.1, proposed</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="text-r-h0 max-w-[13ch] text-balance">
                Motion is a material, not a garnish
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-r-pm max-w-[560px] text-pretty text-b-neutral-700">
                The Motion Designer posting asks for a language, not a pile of animations — built
                end to end from concept through storyboards to production, and scaled from a
                five-second clip to a Times Square takeover. This page is that proposal.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="relative border-b border-b-neutral-200">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">01</span>
              <h2 className="text-r-h2">Principles</h2>
            </Reveal>
            <div className="grid gap-px border border-b-neutral-200 bg-b-neutral-200 md:grid-cols-2">
              {principles.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.04}>
                  <div className="flex h-full flex-col gap-3 bg-b-fills-100 p-6 md:p-8">
                    <span className="font-mono text-[10px] leading-none text-b-bgreen-700">{p.n}</span>
                    <h3 className="text-r-h4 text-pretty">{p.title}</h3>
                    <p className="text-r-pm max-w-[440px] text-pretty text-b-neutral-700">{p.body}</p>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.2}>
                <div className="flex h-full flex-col justify-between gap-6 bg-b-fills-800 p-6 text-b-fills-100 md:p-8">
                  <span className="font-mono text-[10px] leading-none text-b-bgreen-500 uppercase">
                    The test
                  </span>
                  <p className="text-r-h4 max-w-[400px] text-pretty">
                    If you muted it, greyscaled it and watched at 2× speed, would you still know it
                    was Baseten?
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="relative border-b border-b-neutral-200 bg-b-fills-200">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">02</span>
              <h2 className="text-r-h2">Easings</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <EasingVisualizer />
            </Reveal>
          </div>
        </section>

        <section className="relative border-b border-b-neutral-200">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">03</span>
              <h2 className="text-r-h2">Choreography · the hero score</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <RevealScore />
            </Reveal>
          </div>
        </section>

        <section className="relative border-b border-b-neutral-200 bg-b-fills-700 text-b-fills-100">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-500">04</span>
              <h2 className="text-r-h2">Launch film · storyboard</h2>
            </Reveal>
            <div className="grid gap-px bg-b-fills-100/15 sm:grid-cols-2 lg:grid-cols-3">
              {storyboard.map((frame, i) => (
                <Reveal key={frame.t} delay={i * 0.04}>
                  <figure className="flex h-full flex-col bg-b-fills-800">
                    <div className="flex aspect-video flex-col justify-between border-b border-b-fills-100/10 p-4">
                      <span className="font-mono text-[10px] leading-none text-b-bgreen-500 tabular-nums">
                        {frame.t}
                      </span>
                      <span className="block h-2 w-24 bg-b-bgreen-500" aria-hidden="true" />
                      <span className="block h-2 w-16 bg-b-fills-100/25" aria-hidden="true" />
                      <span className="block h-2 w-32 bg-b-fills-100/25" aria-hidden="true" />
                    </div>
                    <figcaption className="flex flex-col gap-2 p-4">
                      <span className="text-r-label-m text-pretty">{frame.shot}</span>
                      <span className="font-mono text-[10px] leading-relaxed text-b-fills-100/50">
                        {frame.note}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">05</span>
              <h2 className="text-r-h2">One idea, three scales</h2>
            </Reveal>
            <div className="grid gap-px border border-b-neutral-200 bg-b-neutral-200 md:grid-cols-3">
              {scales.map((s, i) => (
                <Reveal key={s.surface} delay={i * 0.05}>
                  <div className="flex h-full flex-col gap-3 bg-b-fills-100 p-6 md:p-8">
                    <span className="font-mono text-[10px] leading-none text-b-bgreen-700 uppercase">
                      {s.surface}
                    </span>
                    <p className="text-r-detail text-b-neutral-600">{s.spec}</p>
                    <p className="text-r-pm text-pretty text-b-fills-800">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
