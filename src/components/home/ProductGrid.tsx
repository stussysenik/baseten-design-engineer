import { Button } from '@/components/primitives/Button'
import { Card, CardBody } from '@/components/primitives/Card'
import { Highlight } from '@/components/primitives/Highlight'
import { Reveal } from '@/components/primitives/Reveal'
import { RevealBlock } from '@/components/primitives/RevealBlock'

const products = [
  {
    eyebrow: 'Dedicated inference',
    title: 'Dedicated inference',
    highlight: 'for high-scale workloads',
    body: 'Serve open-source, custom, and fine-tuned AI models on infra purpose-built for high-performance inference at massive scale.',
    primary: { label: 'Start deploying', href: '#' },
    secondary: { label: 'Learn more', href: '#' },
    points: ['99.99% uptime', 'Any cloud', 'Dedicated clusters'],
  },
  {
    eyebrow: 'Pre-optimized',
    title: 'Pre-optimized Model APIs',
    highlight: 'zero cold start, ever',
    body: 'Test new workloads, prototype products, or evaluate the latest AI models optimized to be the fastest in production — instantly.',
    primary: { label: 'Explore the library', href: '#' },
    secondary: { label: 'Browse models', href: '#' },
    points: ['GLM-5.3', 'DeepSeek V4 Pro', 'Kimi K3'],
  },
  {
    eyebrow: 'Training',
    title: 'Run Training on Baseten',
    highlight: 'then deploy on the same stack',
    body: 'Train your models with frontier RL using the Loops SDK and deploy straight into production inference without changing runtime.',
    primary: { label: 'Read the docs', href: '#' },
    secondary: { label: 'Loops SDK', href: '#' },
    points: ['RL post-training', 'Truss native', 'One bill'],
  },
  {
    eyebrow: 'Model Labs',
    title: 'Baseten for Model Labs',
    highlight: 'distribute and monetize',
    body: 'Put your model in front of the world’s engineers on Baseten infrastructure, with the metering, billing and SLAs already handled.',
    primary: { label: 'Apply', href: '#' },
    secondary: { label: 'Read the thesis', href: '#' },
    points: ['Metered billing', 'Per-seat SLAs', 'Marketplace'],
  },
]

export function ProductGrid() {
  return (
    <section id="products" className="relative scroll-mt-24 pt-16 lg:pt-20">
      <div className="grid-layout flex flex-col gap-10 pb-16">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <span className="inline-flex w-fit items-center border border-b-neutral-600 bg-b-fills-200 px-2 pt-1 pb-1 font-mono text-xs leading-none text-b-neutral-700 uppercase">
            Products
          </span>
          <h2 className="text-r-h1 max-w-[856px] text-balance">
            The platform for high-performance inference
          </h2>
        </Reveal>

        <div className="grid gap-4 md:gap-6">
          {products.map((product, i) => (
            <Reveal key={product.title} delay={i * 0.06}>
              <Card interactive>
                <CardBody>
                  <div className="flex items-start gap-2">
                    <h3 className="text-r-h2 text-pretty text-b-fills-800">
                      {product.title}{' '}
                      <Highlight as="span" className="align-baseline">
                        {product.highlight}
                      </Highlight>
                    </h3>
                  </div>
                  <p className="text-r-pm max-w-[400px] text-pretty text-b-neutral-800">
                    {product.body}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.points.map((point) => (
                      <span
                        key={point}
                        className="border border-b-neutral-300 px-2 py-1 font-mono text-[10px] leading-none text-b-neutral-700 uppercase"
                      >
                        {point}
                      </span>
                    ))}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-4">
                    <Button href={product.primary.href} size="sm">
                      {product.primary.label}
                    </Button>
                    <Button href={product.secondary.href} size="sm" variant="secondary">
                      {product.secondary.label}
                    </Button>
                  </div>
                </CardBody>

                <div className="relative mt-8 min-h-[200px] md:mt-0 md:min-h-[280px]">
                  <div className="absolute inset-0 flex flex-col justify-between">
                    <div className="flex items-start justify-end gap-2">
                      <RevealBlock from="right" delay={0.1 + i * 0.04} inView />
                      <RevealBlock from="right" size="sm" tone="pink" delay={0.14 + i * 0.04} inView />
                    </div>
                    <div className="flex items-end justify-start gap-2">
                      <RevealBlock from="left" delay={0.18 + i * 0.04} inView />
                      <RevealBlock from="left" size="sm" delay={0.22 + i * 0.04} inView />
                      <RevealBlock from="left" delay={0.26 + i * 0.04} inView />
                    </div>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}