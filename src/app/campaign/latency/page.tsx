import type { Metadata } from 'next'

import { BillboardMock, BoothMock, SocialKit, SubwayMock } from '@/components/campaign/Mockups'
import { Button } from '@/components/primitives/Button'
import { Eyebrow } from '@/components/primitives/Eyebrow'
import { Highlight } from '@/components/primitives/Highlight'
import { Reveal } from '@/components/primitives/Reveal'
import { SiteNav } from '@/components/site/SiteNav'

export const metadata: Metadata = {
  title: 'Time to first token — a brand campaign',
  description:
    'A launch campaign concept across OOH, social, events and employer brand — one idea, every surface, nothing generic.',
}

const headlines = [
  { line: '160MS TO FIRST TOKEN.', note: 'The proof is the headline. No adjective survives contact with a number.' },
  { line: 'YOUR MODEL, ALREADY ANSWERING.', note: 'Cold starts, translated into what a user feels.' },
  { line: 'ASK US ABOUT YOUR P99.', note: 'A dare, not a claim. Works on a booth because engineers cannot resist it.' },
  { line: 'DEPLOY FRIDAY, 4:59PM.', note: 'Confidence as a joke the whole industry is in on.' },
  { line: 'SCALE TO ZERO. PAY FOR WARM.', note: 'Unit economics in seven words.' },
]

export default function CampaignPage() {
  return (
    <>
      <SiteNav />
      <main>
        <section className="relative border-b border-b-neutral-200">
          <div className="grid-layout flex flex-col items-start gap-6 py-20 md:py-28">
            <Reveal>
              <Eyebrow>Campaign · proposed · Inference Stack launch</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="text-r-h0 max-w-[13ch] text-balance">
                Time to <Highlight>first token</Highlight>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-r-pm max-w-[560px] text-pretty text-b-neutral-700">
                The Brand Designer posting asks for large-scale campaigns across digital, events
                and out-of-home that turn technical ideas into clear visual communication — and for
                judgment about when to build systems instead of assets. This is one idea, built as
                a system: the proof point is the headline, and every surface re-times it.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="flex flex-wrap gap-px bg-b-neutral-200">
                {['OOH', 'Social', 'Events', 'Employer brand'].map((t) => (
                  <a
                    key={t}
                    href={`#${t.toLowerCase().replace(' ', '-')}`}
                    className="bg-b-fills-100 px-3 py-2 font-mono text-[10px] leading-none text-b-neutral-700 uppercase transition-colors duration-[236ms] hover:bg-b-fills-800 hover:text-b-fills-100"
                  >
                    {t}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="ooh" className="relative scroll-mt-24 border-b border-b-neutral-200 bg-b-fills-200">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">01</span>
              <h2 className="text-r-h2">Out of home</h2>
              <span className="text-r-detail ml-2 hidden text-b-neutral-500 md:inline">
                Legible from a taxi at 40 metres
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <BillboardMock />
            </Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <Reveal delay={0.05} className="lg:col-span-5">
                <SubwayMock />
              </Reveal>
              <div className="flex flex-col justify-center gap-4 lg:col-span-7">
                <h3 className="text-r-h3 text-pretty">The rule for every board</h3>
                <ol className="text-r-pm flex max-w-[480px] flex-col gap-3 text-pretty text-b-neutral-700">
                  <li><span className="font-mono text-b-bgreen-700">01</span> — Seven words or fewer. Read time at 60mph is 4 seconds.</li>
                  <li><span className="font-mono text-b-bgreen-700">02</span> — One number minimum. Adjectives are not allowed on billboards.</li>
                  <li><span className="font-mono text-b-bgreen-700">03</span> — Green slab, bottom-left, always. The signature survives cropping.</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="social" className="relative scroll-mt-24 border-b border-b-neutral-200">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">02</span>
              <h2 className="text-r-h2">Social kit</h2>
              <span className="text-r-detail ml-2 hidden text-b-neutral-500 md:inline">
                One idea, three ratios, zero redesign
              </span>
            </Reveal>
            <SocialKit />
          </div>
        </section>

        <section id="events" className="relative scroll-mt-24 border-b border-b-neutral-200 bg-b-fills-200">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">03</span>
              <h2 className="text-r-h2">Events</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <BoothMock />
            </Reveal>
          </div>
        </section>

        <section className="relative border-b border-b-neutral-200">
          <div className="grid-layout flex flex-col gap-10 py-16 md:py-20">
            <Reveal className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] leading-none text-b-bgreen-700">04</span>
              <h2 className="text-r-h2">Copy bank</h2>
            </Reveal>
            <div className="flex flex-col gap-px border border-b-neutral-200 bg-b-neutral-200">
              {headlines.map((h, i) => (
                <Reveal key={h.line} delay={i * 0.03}>
                  <div className="grid grid-cols-12 items-baseline gap-4 bg-b-fills-100 px-5 py-5 md:px-8">
                    <span className="col-span-full font-mono text-[10px] leading-none text-b-bgreen-700 md:col-span-1">
                      H{i + 1}
                    </span>
                    <p className="text-r-h4 col-span-full md:col-span-6">{h.line}</p>
                    <p className="text-r-detail col-span-full text-pretty text-b-neutral-700 md:col-span-5">
                      {h.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="employer-brand" className="relative scroll-mt-24 bg-b-fills-700 text-b-fills-100">
          <div className="grid-layout flex flex-col items-center gap-6 py-20 text-center md:py-28">
            <Reveal>
              <Eyebrow tone="dark">Employer brand</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="text-r-h1 max-w-[856px] text-balance">
                Build the machine that builds the models
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-r-pm max-w-[480px] text-pretty text-b-neutral-400">
                The same voice, turned inward: no ping-pong tables, no “rockstars”. The pitch is
                the work — 457 people, dozens of new hires a month, shipping in days.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="flex flex-wrap justify-center gap-3">
                <Button href="#" size="md" variant="inverse" withArrow>
                  See open roles
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  )
}
