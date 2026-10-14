import type { Metadata } from 'next'

import { EasingVisualizer } from '@/components/motion/EasingVisualizer'
import { Eyebrow } from '@/components/primitives/Eyebrow'
import { GridRules } from '@/components/primitives/GridRules'
import { Reveal } from '@/components/primitives/Reveal'
import { SiteNav } from '@/components/site/SiteNav'
import { ButtonSection } from '@/components/system/ButtonSection'
import { ColorSection } from '@/components/system/ColorSection'
import { TypeSection } from '@/components/system/TypeSection'

export const metadata: Metadata = {
  title: 'The web system',
  description:
    'Baseten’s marketing design system, extracted from production CSS and rebuilt token-for-token: colour, type, buttons, motion, layout.',
}

const sections = [
  { id: 'color', n: '01', title: 'Colour', sub: 'Five families, one saturated accent' },
  { id: 'type', n: '02', title: 'Type', sub: 'Display leading tighter than the size' },
  { id: 'buttons', n: '03', title: 'Buttons', sub: 'One slab, one transition, 236ms' },
  { id: 'motion', n: '04', title: 'Motion', sub: 'Every easing plotted and replayable' },
  { id: 'layout', n: '05', title: 'Layout', sub: 'Twelve columns, 1296px, no exceptions' },
]

export default function SystemPage() {
  return (
    <>
      <SiteNav />
      <main>
        <section className="relative overflow-hidden border-b border-b-neutral-200">
          <GridRules />
          <div className="grid-layout relative flex flex-col items-start gap-6 py-20 md:py-28">
            <Reveal>
              <Eyebrow>Baseten web system · extracted, not invented</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="text-r-h0 max-w-[13ch] text-balance">
                Every token, with a receipt
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-r-pm max-w-[560px] text-pretty text-b-neutral-700">
                Nothing on this page is a guess. Each value names the production bundle it was
                lifted from — <span className="font-mono">DESIGN-SYSTEM.md</span> in the repo
                carries the provenance for every row below.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <nav aria-label="System sections" className="mt-4 flex flex-wrap gap-px bg-b-neutral-200">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="bg-b-fills-100 px-3 py-2 font-mono text-[10px] leading-none text-b-neutral-700 uppercase transition-colors duration-[236ms] hover:bg-b-fills-800 hover:text-b-fills-100"
                  >
                    {s.n} · {s.title}
                  </a>
                ))}
              </nav>
            </Reveal>
          </div>
        </section>

        {sections.slice(0, 4).map((s) => (
          <section key={s.id} id={s.id} className="relative scroll-mt-24 border-b border-b-neutral-200">
            <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
              <Reveal className="flex items-baseline gap-4">
                <span className="font-mono text-[10px] leading-none text-b-bgreen-700">{s.n}</span>
                <h2 className="text-r-h2">{s.title}</h2>
                <span className="text-r-detail ml-2 hidden text-b-neutral-500 md:inline">
                  {s.sub}
                </span>
              </Reveal>
              <Reveal delay={0.05}>
                {s.id === 'color' ? (
                  <ColorSection />
                ) : s.id === 'type' ? (
                  <TypeSection />
                ) : s.id === 'buttons' ? (
                  <ButtonSection />
                ) : (
                  <EasingVisualizer />
                )}
              </Reveal>
            </div>
          </section>
        ))}

        <section id="layout" className="relative scroll-mt-24">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">05</span>
              <h2 className="text-r-h2">Layout</h2>
              <span className="text-r-detail ml-2 hidden text-b-neutral-500 md:inline">
                Twelve columns, 1296px, no exceptions
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="relative border border-b-neutral-200 bg-b-fills-200 p-6 md:p-10">
                <div className="grid grid-cols-12 gap-6" aria-hidden="true">
                  {Array.from({ length: 12 }, (_, i) => (
                    <div key={i} className="flex h-40 items-end">
                      <div className="w-full bg-b-bgreen-500/70 pt-2 text-center font-mono text-[10px] text-b-fills-800">
                        {i + 1}
                      </div>
                    </div>
                  ))}
                </div>
                <dl className="mt-8 grid grid-cols-2 gap-px border border-b-neutral-200 bg-b-neutral-200 md:grid-cols-4">
                  {[
                    { k: 'Columns', v: '12' },
                    { k: 'Gutter', v: '24px' },
                    { k: 'Max width', v: '1296px' },
                    { k: 'Page padding', v: '16px' },
                  ].map((item) => (
                    <div key={item.k} className="bg-b-fills-100 px-4 py-3">
                      <dt className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                        {item.k}
                      </dt>
                      <dd className="text-r-h5 mt-2 tabular-nums">{item.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-r-detail mt-6 max-w-[560px] text-pretty text-b-neutral-700">
                  Hero copy lives in the first six columns. Section headings cap at 856px, body
                  copy at 400px. Radius is 0 for anything structural, 6px at most for anything
                  else — sharp corners are how the site says <em>system</em>.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  )
}
