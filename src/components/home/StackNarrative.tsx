import { Button } from '@/components/primitives/Button'
import { Eyebrow } from '@/components/primitives/Eyebrow'
import { Highlight } from '@/components/primitives/Highlight'
import { Reveal } from '@/components/primitives/Reveal'

const beats = [
  {
    n: '01',
    title: 'Bleeding-edge performance research',
    body: 'Custom kernels, the latest decoding techniques and advanced caching are baked into the Baseten Inference Stack — not bolted on after the fact.',
  },
  {
    n: '02',
    title: 'Inference-optimized infrastructure',
    body: 'Scale across any region and any cloud, in ours or yours, with sub-second cold starts and 99.99% uptime as the floor, not the target.',
  },
  {
    n: '03',
    title: 'DevEx built for rapid iteration',
    body: 'Deploy, optimize and manage models on a developer experience engineered by people who ship models for a living.',
  },
  {
    n: '04',
    title: 'Forward deployed engineers',
    body: 'Hands-on support from first prototype to production scale, from engineers who have run inference at Cursor and OpenEvidence scale.',
  },
]

const useCases = [
  { tag: 'RAG', title: 'The fastest embeddings', body: 'BEI runs 2x the throughput at 10% lower latency than any alternative on the market.' },
  { tag: 'Agents', title: 'Ultra-low-latency compound AI', body: 'Baseten Chains gives compound AI granular hardware and autoscaling — 6x better GPU usage, half the latency.' },
  { tag: 'Voice', title: 'SOTA text-to-speech', body: 'Real-time audio streaming for AI phone calls, voice agents and translation at the lowest TTFB we can build.' },
  { tag: 'Media', title: 'Rapid image generation', body: 'Serve custom models or ComfyUI workflows, fine-tuned for your use case, generating at production rate.' },
  { tag: 'Media', title: 'Optimized transcription', body: 'The fastest, most accurate and most cost-efficient transcription and speaker diarization available.' },
  { tag: 'LLM', title: 'Performant LLM runtimes', body: 'Highest throughput and lowest latency in production for Qwen, DeepSeek, GLM and gpt-oss.' },
]

export function StackNarrative() {
  return (
    <>
      <section id="stack" className="relative scroll-mt-24 py-16 lg:py-24">
        <div className="grid-layout flex flex-col gap-12">
          <Reveal className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>Baseten Inference Stack</Eyebrow>
            <h2 className="text-r-h1 max-w-[856px] text-balance">
              The fastest inference takes <Highlight>more than GPUs.</Highlight>
            </h2>
          </Reveal>

          <div className="grid gap-px border border-b-neutral-200 bg-b-neutral-200 md:grid-cols-2">
            {beats.map((beat, i) => (
              <Reveal key={beat.n} delay={i * 0.06}>
                <div className="group flex h-full flex-col gap-3 bg-b-fills-100 p-6 transition-colors duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)] hover:bg-b-fills-200 md:p-8">
                  <span className="font-mono text-[10px] leading-none text-b-bgreen-700">
                    {beat.n}
                  </span>
                  <h3 className="text-r-h4 max-w-[340px] text-pretty">{beat.title}</h3>
                  <p className="text-r-pm max-w-[400px] text-pretty text-b-neutral-700">
                    {beat.body}
                  </p>
                  <Button href="#" size="sm" variant="secondary" withArrow className="mt-auto">
                    Learn more
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="usecases" className="relative scroll-mt-24 border-y border-b-neutral-200 bg-b-fills-200 py-16 lg:py-24">
        <div className="grid-layout flex flex-col gap-12">
          <Reveal className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>Workloads</Eyebrow>
            <h2 className="text-r-h1 max-w-[856px] text-balance">
              Engineered for the most demanding Gen AI apps
            </h2>
          </Reveal>

          <div className="grid gap-px border border-b-neutral-200 bg-b-neutral-200 md:grid-cols-3">
            {useCases.map((uc, i) => (
              <Reveal key={uc.title} delay={i * 0.04}>
                <article className="flex h-full flex-col gap-3 bg-b-fills-200 p-6 transition-colors duration-[236ms] hover:bg-b-fills-100 md:p-8">
                  <span className="w-fit border border-b-neutral-400 px-2 py-1 font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                    {uc.tag}
                  </span>
                  <h3 className="text-r-h5 text-pretty">{uc.title}</h3>
                  <p className="text-r-detail text-pretty text-b-neutral-700">{uc.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="flex justify-center">
            <Button href="#" size="md" variant="secondary" withArrow>
              See every workload
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}