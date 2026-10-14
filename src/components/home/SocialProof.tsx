import { Button } from '@/components/primitives/Button'
import { Eyebrow } from '@/components/primitives/Eyebrow'
import { Reveal } from '@/components/primitives/Reveal'
import { RevealBlock } from '@/components/primitives/RevealBlock'

const quotes = [
  {
    body: 'With Baseten Embeddings Inference, we immediately saw 3x speed improvements. Doctors rely on speed when treating patients, and that improvement has been critical to our product experience. 160 millisecond latency is crazy.',
    author: 'Jagath Jai Kumar',
    role: 'Full Stack Engineer',
    company: 'OpenEvidence',
  },
  {
    body: 'With the launch of Brain MAX we’ve discovered how addictive speech-to-text is — we use it every day and want it everywhere. Baseten helped us unlock sub-300ms transcription with no unpredictable latency spikes.',
    author: 'Mahendan Karunakaran',
    role: 'Head of Mobile Engineering',
    company: 'Clickup',
  },
  {
    body: 'Inference for custom-built LLMs could be a major headache. Thanks to Baseten, we get cost-effective, high-performance model serving without any extra burden on our internal engineering teams.',
    author: 'Waseem Alshikh',
    role: 'CTO and Co-Founder',
    company: 'Writer',
  },
]

export function SocialProof() {
  return (
    <>
      <section id="customers" className="relative scroll-mt-24 py-16 lg:py-24">
        <div className="grid-layout flex flex-col gap-10">
          <Reveal className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>Proof</Eyebrow>
            <h2 className="text-r-h1 max-w-[856px] text-balance">
              What our customers are saying
            </h2>
          </Reveal>

          <div className="grid gap-px border border-b-neutral-200 bg-b-neutral-200 md:grid-cols-3">
            {quotes.map((quote, i) => (
              <Reveal key={quote.author} delay={i * 0.06}>
                <figure className="flex h-full flex-col gap-6 bg-b-fills-100 p-6 md:p-8">
                  <blockquote className="text-r-pm text-pretty text-b-fills-800">
                    “{quote.body}”
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-8 shrink-0 items-center justify-center bg-b-neutral-300 font-mono text-[10px] text-b-neutral-800"
                    >
                      {quote.author.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-r-detail">{quote.author}</span>
                      <span className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                        {quote.role}, {quote.company}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="get-started" className="relative scroll-mt-24 overflow-hidden bg-b-fills-700 text-b-fills-100">
        <div className="grid-layout relative flex flex-col items-center gap-6 py-24 text-center lg:py-32">
          <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-[0.18]">
            <RevealBlock from="left" className="absolute left-6" />
            <RevealBlock from="right" className="absolute right-6" />
          </div>
          <Eyebrow tone="dark">Get started</Eyebrow>
          <h2 className="text-r-h1 max-w-[856px] text-balance">
            Ship inference, not infrastructure
          </h2>
          <p className="text-r-pm max-w-[480px] text-pretty text-b-neutral-400">
            Deploy a model in under five minutes, or talk to a forward deployed engineer about
            the one that is defeating you.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="#" size="md" variant="inverse" withArrow>
              Start deploying
            </Button>
            <Button
              href="#"
              size="md"
              variant="secondary"
              className="bg-transparent text-b-fills-100 outline-b-fills-100/30"
              withArrow
            >
              Talk to an engineer
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}