import { Reveal } from '@/components/primitives/Reveal'
import { cn } from '@/lib/cn'

/** Highway billboard, drawn in the system: one line of H1, one slab, nothing else. */
export function BillboardMock() {
  return (
    <figure className="flex flex-col items-center">
      <div className="w-full bg-b-neutral-300 px-6 pt-8 pb-0 md:px-12 md:pt-12">
        <div className="border-x-8 border-t-8 border-b-fills-800 bg-b-fills-100 px-6 py-10 md:px-12 md:py-16">
          <p className="text-r-h1 text-balance">
            160MS TO
            <br />
            FIRST TOKEN<span className="text-b-bgreen-500">.</span>
          </p>
          <div className="mt-6 flex items-center gap-3">
            <span aria-hidden="true" className="block h-4 w-16 bg-b-bgreen-500" />
            <span className="font-mono text-[10px] leading-none text-b-neutral-700 uppercase">
              Baseten · Inference is everything
            </span>
          </div>
        </div>
      </div>
      <div className="flex w-full justify-between bg-b-neutral-300 px-16 md:px-32" aria-hidden="true">
        <span className="block h-16 w-3 bg-b-fills-800 md:h-24" />
        <span className="block h-16 w-3 bg-b-fills-800 md:h-24" />
      </div>
      <figcaption className="mt-4 font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
        OOH · Highway 101, southbound · 14×48
      </figcaption>
    </figure>
  )
}

/** Subway portrait poster. */
export function SubwayMock() {
  return (
    <figure className="flex flex-col items-center">
      <div className="w-full max-w-[320px] border-8 border-b-fills-800 bg-b-fills-800 p-6 text-b-fills-100">
        <p className="font-mono text-[10px] leading-none text-b-bgreen-500 uppercase">
          Baseten presents
        </p>
        <p className="text-r-h2 mt-4 text-balance">
          Your model,
          <br />
          already
          <br />
          answering.
        </p>
        <div className="mt-8 flex flex-col gap-1.5" aria-hidden="true">
          {['100%', '72%', '41%', '18%', '100%', '86%'].map((w, i) => (
            <span
              key={i}
              className={cn('block h-2', i % 3 === 0 ? 'bg-b-bgreen-500' : 'bg-b-fills-100/20')}
              style={{ width: w }}
            />
          ))}
        </div>
        <p className="text-r-detail mt-8 text-b-fills-100/70">
          Cold starts under a second. baseten.co
        </p>
      </div>
      <figcaption className="mt-4 font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
        OOH · Montgomery BART · 46×70
      </figcaption>
    </figure>
  )
}

/** Social cards at the three mandatory ratios. */
export function SocialKit() {
  const cards = [
    {
      ratio: 'aspect-square',
      label: '1:1 · Feed',
      body: '160ms',
      sub: 'to first token',
    },
    {
      ratio: 'aspect-[9/16]',
      label: '9:16 · Story / Reel cover',
      body: 'SHIP IT',
      sub: 'deploy friday, 4:59pm',
    },
    {
      ratio: 'aspect-video',
      label: '16:9 · Thumbnail',
      body: 'SCALE TO ZERO',
      sub: 'pay for warm, not for waiting',
    },
  ]
  return (
    <div className="grid items-start gap-8 md:grid-cols-3">
      {cards.map((card, i) => (
        <Reveal key={card.label} delay={i * 0.05}>
          <figure>
            <div
              className={cn(
                'flex flex-col justify-between bg-b-fills-800 p-5 text-b-fills-100',
                card.ratio,
              )}
            >
              <span className="font-mono text-[10px] leading-none text-b-bgreen-500 uppercase">
                Baseten
              </span>
              <span>
                <span className="text-r-h2 block text-balance">{card.body}</span>
                <span className="text-r-detail mt-1 block text-b-fills-100/70">{card.sub}</span>
              </span>
            </div>
            <figcaption className="mt-3 font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
              {card.label}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}

/** Event booth wall. */
export function BoothMock() {
  return (
    <figure>
      <div className="grid grid-cols-12 border-8 border-b-fills-800 bg-b-fills-100">
        <div className="col-span-7 flex flex-col justify-between gap-10 p-6 md:p-10">
          <span className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
            Baseten · Booth 414
          </span>
          <p className="text-r-h1 text-balance">
            Ask us about
            <br />
            your p99<span className="text-b-bgreen-500">.</span>
          </p>
          <div className="flex gap-2" aria-hidden="true">
            <span className="block h-8 w-32 bg-b-bgreen-500" />
            <span className="block h-4 w-8 self-end bg-b-pink-500" />
          </div>
        </div>
        <div className="col-span-5 flex flex-col justify-between gap-4 bg-b-fills-800 p-6 text-b-fills-100 md:p-10">
          <span className="font-mono text-[10px] leading-none text-b-bgreen-500 uppercase">
            Live at the booth
          </span>
          <ul className="text-r-detail flex flex-col gap-3 text-b-fills-100/85">
            <li>→ Deploy a model in 5 minutes</li>
            <li>→ Race your p50 against ours</li>
            <li>→ Free load test, no sales call</li>
          </ul>
          <span className="font-mono text-[10px] leading-none text-b-fills-100/50 uppercase">
            Swag: latency bingo cards
          </span>
        </div>
      </div>
      <figcaption className="mt-4 font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
        Events · 20×20 booth wall · KubeCon
      </figcaption>
    </figure>
  )
}
