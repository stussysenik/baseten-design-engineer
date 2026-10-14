import type { Metadata } from 'next'

import { Benchmark } from '@/components/launch/Benchmark'
import { CodeSample } from '@/components/launch/CodeSample'
import { Faq } from '@/components/launch/Faq'
import { LaunchHero } from '@/components/launch/LaunchHero'
import { SpecTable } from '@/components/launch/SpecTable'
import { StackNarrative } from '@/components/launch/StackNarrative'
import { Button } from '@/components/primitives/Button'
import { Eyebrow } from '@/components/primitives/Eyebrow'
import { Highlight } from '@/components/primitives/Highlight'
import { SiteNav } from '@/components/site/SiteNav'

export const metadata: Metadata = {
  title: 'Introducing the Baseten Inference Stack',
  description:
    'A product launch page concept: scroll-linked WebGL architecture narrative, interactive benchmarks, live code samples and an expandable spec sheet.',
}

export default function InferenceStackLaunchPage() {
  return (
    <>
      <SiteNav />
      <main>
        <LaunchHero />
        <StackNarrative />

        <section className="relative border-b border-b-neutral-200 py-20 md:py-28">
          <div className="grid-layout grid grid-cols-12 gap-y-12">
            <div className="col-span-full lg:col-span-5">
              <div className="flex flex-col items-start gap-4 lg:sticky lg:top-28">
                <Eyebrow>Implementation</Eyebrow>
                <h2 className="text-r-h1 text-balance">
                  Config, not <Highlight>code</Highlight>
                </h2>
                <p className="text-r-pm max-w-[400px] text-pretty text-b-neutral-700">
                  Every layer from the previous section is one key in a Truss. What the diagram
                  shows is what you write.
                </p>
              </div>
            </div>
            <div className="col-span-full lg:col-span-7">
              <CodeSample />
            </div>
          </div>
        </section>

        <Benchmark />

        <section className="relative border-b border-b-neutral-200 py-20 md:py-28">
          <div className="grid-layout grid grid-cols-12 gap-y-12">
            <div className="col-span-full lg:col-span-5">
              <div className="flex flex-col items-start gap-4">
                <Eyebrow>Specification</Eyebrow>
                <h2 className="text-r-h1 text-balance">Everything, in the open</h2>
              </div>
            </div>
            <div className="col-span-full lg:col-span-7">
              <SpecTable />
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-28">
          <div className="grid-layout flex flex-col items-center gap-6 text-center">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="text-r-h1 max-w-[856px] text-balance">The short version</h2>
            <div className="mt-4 w-full max-w-[900px] text-left">
              <Faq />
            </div>
          </div>
        </section>

        <section
          id="get-started"
          className="relative scroll-mt-24 overflow-hidden bg-b-fills-700 text-b-fills-100"
        >
          <div className="grid-layout flex flex-col items-center gap-6 py-24 text-center">
            <Eyebrow tone="dark">Get started</Eyebrow>
            <h2 className="text-r-h1 max-w-[856px] text-balance">
              Deploy on the Stack in five minutes
            </h2>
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
                Read the docs
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
