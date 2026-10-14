'use client'

import { Button } from '@/components/primitives/Button'
import { HeroField } from '@/components/gl/HeroField'
import { GridRules } from '@/components/primitives/GridRules'
import { RevealBlock } from '@/components/primitives/RevealBlock'

const words = ['Inference', 'is', 'everything']

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <HeroField />

      <div className="grid-layout relative z-10 flex min-h-[560px] flex-col justify-center py-16 md:min-h-[640px]">
        <div className="relative flex flex-col gap-5 md:gap-8 lg:col-span-6">
          <div className="relative py-2 md:py-0">
            {/* Two slabs total, parked in the empty space right of the short
                middle line — never over the type. `.rv-block` restraint. */}
            <RevealBlock
              from="left"
              delay={0.08}
              className="absolute top-[88px] left-[130px] hidden md:block"
            />
            <RevealBlock
              from="left"
              size="sm"
              tone="pink"
              delay={0.13}
              className="absolute top-[126px] left-[130px] hidden md:block"
            />

            <h1 className="text-r-h0 text-pretty text-b-fills-800">
              {words.map((word) => (
                <span key={word} className="block">
                  {word}
                </span>
              ))}
            </h1>
          </div>

          <div className="relative max-w-[520px]">
            <p className="text-r-hero-subheading text-pretty text-b-fills-800">
              The fastest model runtimes, cross-cloud high availability, and seamless developer
              workflows. Powered by the Baseten Inference Stack.
            </p>
          </div>

          <div className="relative flex flex-col gap-2 lg:flex-row lg:gap-4">
            <Button href="#get-started" size="md" withArrow full className="lg:w-auto">
              Get started
            </Button>
            <Button
              href="#customers"
              size="md"
              variant="secondary"
              withArrow
              full
              className="lg:w-auto"
            >
              Talk to an engineer
            </Button>
          </div>

          <p className="text-r-label-m max-w-[440px] text-b-neutral-600">
            Cold starts in under a second, 99.99% uptime, and GPUs in any cloud you already run in.
          </p>
        </div>
      </div>

      <GridRules className="opacity-0 sm:opacity-100" />
    </section>
  )
}