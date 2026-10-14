import { Button } from '@/components/primitives/Button'
import { Eyebrow } from '@/components/primitives/Eyebrow'
import { Highlight } from '@/components/primitives/Highlight'
import { RevealBlock } from '@/components/primitives/RevealBlock'

export function LaunchHero() {
  return (
    <section className="relative w-full overflow-hidden border-b border-b-neutral-200">
      <div className="grid-layout relative flex min-h-[640px] flex-col justify-end gap-8 py-20 md:py-28">
        <RevealBlock
          from="right"
          size="sm"
          tone="pink"
          delay={0.16}
          className="absolute top-[110px] right-4"
        />

        <div className="flex flex-col gap-6">
          <div className="relative">
            <RevealBlock
              from="left"
              delay={0.1}
              className="absolute -top-10 -left-2 hidden sm:block"
            />
            <Eyebrow>Launch · October 2026</Eyebrow>
          </div>

          <h1 className="text-r-h0 max-w-[13ch] text-balance">
            One stack from <Highlight>checkpoint to</Highlight> first token
          </h1>

          <p className="text-r-hero-subheading max-w-[560px] text-pretty text-b-neutral-800">
            The Baseten Inference Stack collapses six layers of infrastructure into one runtime you
            can reason about — and one number you can put in a slide.
          </p>

          <div className="mt-2 flex flex-wrap gap-3">
            <Button href="#get-started" size="md" withArrow>
              Start deploying
            </Button>
            <Button href="#benchmark" size="md" variant="secondary" withArrow>
              See the numbers
            </Button>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-px border border-b-neutral-200 bg-b-neutral-200 sm:grid-cols-4">
            {[
              { k: 'TTFT p50', v: '160ms' },
              { k: 'Cold start', v: '< 900ms' },
              { k: 'Uptime', v: '99.99%' },
              { k: 'Regions', v: '14' },
            ].map((item) => (
              <div key={item.k} className="bg-b-fills-100 px-4 py-4">
                <dt className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                  {item.k}
                </dt>
                <dd className="text-r-h4 mt-2 tabular-nums">{item.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
