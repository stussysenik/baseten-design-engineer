const specimens: { token: string; demo: string; cls: string }[] = [
  { token: 'text-r-h0 · 88/80 · -0.02em · 600', demo: 'Inference is everything', cls: 'text-r-h0' },
  { token: 'text-r-h1 · 64/70 · -0.03em · 600', demo: 'High-performance inference', cls: 'text-r-h1' },
  { token: 'text-r-h2 · 48/60 · -0.03em · 600', demo: 'More than GPUs', cls: 'text-r-h2' },
  { token: 'text-r-h3 · 32/44 · -0.04em · 600', demo: 'Deploy, optimize, manage', cls: 'text-r-h3' },
  { token: 'text-r-h4 · 24/32 · -0.02em · 600', demo: 'DevEx built for rapid iteration', cls: 'text-r-h4' },
  { token: 'text-r-h5 · 18/24 · 600', demo: 'Forward deployed engineers', cls: 'text-r-h5' },
  {
    token: 'text-r-hero-subheading · 28/32 · 400',
    demo: 'The fastest model runtimes, cross-cloud high availability, and seamless developer workflows.',
    cls: 'text-r-hero-subheading max-w-[560px]',
  },
  {
    token: 'text-r-pl · 22/30 · 400',
    demo: 'Serve open-source, custom, and fine-tuned AI models on infra purpose-built for high-performance inference at massive scale.',
    cls: 'text-r-pl max-w-[560px]',
  },
  {
    token: 'text-r-pm · 18/26 · 400',
    demo: 'Custom performance optimizations tailored for Gen AI applications are baked into the Baseten Inference Stack.',
    cls: 'text-r-pm max-w-[560px]',
  },
  {
    token: 'text-r-detail · 16/20 · -0.02em · 400',
    demo: 'Every number on this page is a p50 from production, not a benchmark harness.',
    cls: 'text-r-detail max-w-[560px]',
  },
  {
    token: 'text-r-label-l · 16/24 · -0.02em · 400',
    demo: 'Get started',
    cls: 'text-r-label-l',
  },
  {
    token: 'text-r-label-m · 14/18 · -0.02em · 400',
    demo: 'Talk to an engineer',
    cls: 'text-r-label-m',
  },
]

export function TypeSection() {
  return (
    <div className="flex flex-col gap-px border border-b-neutral-200 bg-b-neutral-200">
      {specimens.map((spec) => (
        <div
          key={spec.token}
          className="group grid grid-cols-12 gap-4 bg-b-fills-100 px-5 py-6 transition-colors duration-[236ms] hover:bg-b-fills-200 md:px-8"
        >
          <p className="col-span-full font-mono text-[10px] leading-none text-b-neutral-500 uppercase lg:col-span-3">
            {spec.token}
          </p>
          <p className={`col-span-full text-pretty text-b-fills-800 lg:col-span-9 ${spec.cls}`}>
            {spec.demo}
          </p>
        </div>
      ))}
      <div className="grid grid-cols-12 gap-4 bg-b-fills-700 px-5 py-6 text-b-fills-100 md:px-8">
        <p className="col-span-full font-mono text-[10px] leading-none text-b-neutral-400 uppercase lg:col-span-3">
          stand-ins · licensed originals
        </p>
        <p className="text-r-detail col-span-full max-w-[560px] text-pretty lg:col-span-9">
          Neue Alte Grotesk and Chivo Mono are licensed fonts. This build ships Archivo and Chivo
          as metric-adjacent stand-ins and every token above is size/leading/tracking-faithful, so
          swapping the family in <span className="font-mono">layout.tsx</span> changes the voice
          without moving a single box.
        </p>
      </div>
    </div>
  )
}
