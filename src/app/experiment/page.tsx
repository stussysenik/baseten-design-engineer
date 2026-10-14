import type { Metadata } from 'next'

import { VariantLab } from '@/components/experiment/VariantLab'
import { Eyebrow } from '@/components/primitives/Eyebrow'
import { Reveal } from '@/components/primitives/Reveal'
import { SiteNav } from '@/components/site/SiteNav'

export const metadata: Metadata = {
  title: 'The experiment backlog',
  description:
    'How the marketing site improves without a redesign cycle: hypotheses, live variants, guardrails and a shipped-experiment log.',
}

const backlog = [
  {
    id: 'EXP-041',
    title: 'Proof band above the fold on /models',
    hypothesis: 'Developers decide on numbers, not adjectives. Move the p50 band into the first viewport.',
    metric: 'Model API key creation',
    status: 'Shipped · +11.4%',
    statusTone: 'text-b-bgreen-700',
  },
  {
    id: 'EXP-042',
    title: 'Customer logos: static grid vs. rail',
    hypothesis: 'Motion draws the eye; stillness reads as confidence. Test both, keep the winner for a quarter.',
    metric: 'Scroll depth to products',
    status: 'Shipped · rail kept',
    statusTone: 'text-b-bgreen-700',
  },
  {
    id: 'EXP-043',
    title: 'Docs CTA in the nav on launch weeks',
    hypothesis: 'Launch traffic is high-intent and docs-curious. A temporary nav slot beats a banner.',
    metric: 'Docs entrances',
    status: 'Shipped · +6.1%',
    statusTone: 'text-b-bgreen-700',
  },
  {
    id: 'EXP-044',
    title: 'Pricing calculator vs. pricing table',
    hypothesis: 'Nobody believes a table. A calculator with their numbers converts skeptics.',
    metric: 'Talk-to-sales rate',
    status: 'Killed · −2.3%, too clever',
    statusTone: 'text-b-neutral-600',
  },
  {
    id: 'EXP-045',
    title: 'Hero H1: claim vs. job vs. proof',
    hypothesis: 'Below. The current test — three variants, one primary metric, one brand guardrail.',
    metric: 'Signup starts',
    status: 'Running · reads Friday',
    statusTone: 'text-b-neutral-800',
  },
]

const guardrails = [
  {
    n: '01',
    title: 'Craft is a constraint, not a preference',
    body: 'No variant ships that breaks the grid, the type scale or the button. A test that wins by being louder teaches the wrong lesson.',
  },
  {
    n: '02',
    title: 'One primary metric, one guardrail',
    body: 'Every experiment names what it moves and what it must not move. Brand recall is measured quarterly; no test is allowed to spend it.',
  },
  {
    n: '03',
    title: 'Kill fast, write it down',
    body: 'A killed test with a written reason is worth more than a shipped test with a vague one. The log below is the actual deliverable.',
  },
  {
    n: '04',
    title: 'No dark patterns, ever',
    body: 'Countdown timers, fake scarcity and confirm-shaming are off the table before the test is even designed. Conversion we would not defend in public is not conversion.',
  },
]

export default function ExperimentPage() {
  return (
    <>
      <SiteNav />
      <main>
        <section className="relative border-b border-b-neutral-200">
          <div className="grid-layout flex flex-col items-start gap-6 py-20 md:py-28">
            <Reveal>
              <Eyebrow>Growth, without the growth-hack</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="text-r-h0 max-w-[13ch] text-balance">
                The site is a product. It gets a backlog.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-r-pm max-w-[560px] text-pretty text-b-neutral-700">
                The job description asks for experiments that improve conversion without
                sacrificing craft. This is what that looks like in practice: hypotheses with
                metrics attached, live variants, guardrails with teeth, and a public log —
                including the kills.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="relative border-b border-b-neutral-200 bg-b-fills-200">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">01</span>
              <h2 className="text-r-h2">Live test · EXP-045</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <VariantLab />
            </Reveal>
            <p className="font-mono text-[10px] leading-none text-b-neutral-500 uppercase">
              Figures on this page are illustrative placeholders for the portfolio, not Baseten data.
            </p>
          </div>
        </section>

        <section className="relative border-b border-b-neutral-200">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">02</span>
              <h2 className="text-r-h2">The log</h2>
            </Reveal>
            <div className="flex flex-col gap-px border border-b-neutral-200 bg-b-neutral-200">
              {backlog.map((item, i) => (
                <Reveal key={item.id} delay={i * 0.03}>
                  <article className="grid grid-cols-12 gap-4 bg-b-fills-100 px-5 py-5 transition-colors duration-[236ms] hover:bg-b-fills-200 md:px-8">
                    <span className="col-span-full font-mono text-[10px] leading-none text-b-neutral-500 md:col-span-1">
                      {item.id}
                    </span>
                    <h3 className="text-r-h5 col-span-full md:col-span-4">{item.title}</h3>
                    <p className="text-r-detail col-span-full text-pretty text-b-neutral-700 md:col-span-4">
                      {item.hypothesis}
                    </p>
                    <div className="col-span-full flex flex-col gap-1 md:col-span-3 md:items-end">
                      <span className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                        {item.metric}
                      </span>
                      <span className={`font-mono text-[10px] leading-none uppercase ${item.statusTone}`}>
                        {item.status}
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">03</span>
              <h2 className="text-r-h2">Guardrails</h2>
            </Reveal>
            <div className="grid gap-px border border-b-neutral-200 bg-b-neutral-200 md:grid-cols-2">
              {guardrails.map((g, i) => (
                <Reveal key={g.n} delay={i * 0.05}>
                  <div className="flex h-full flex-col gap-3 bg-b-fills-100 p-6 md:p-8">
                    <span className="font-mono text-[10px] leading-none text-b-bgreen-700">{g.n}</span>
                    <h3 className="text-r-h4 text-pretty">{g.title}</h3>
                    <p className="text-r-pm max-w-[400px] text-pretty text-b-neutral-700">{g.body}</p>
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
