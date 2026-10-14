import Link from 'next/link'

import { artifacts } from './PortfolioBar'

const columns = [
  {
    title: 'Artifacts',
    links: artifacts.map((a) => ({ label: `0${artifacts.indexOf(a) + 1} · ${a.label} — ${a.note}`, href: a.href })),
  },
  {
    title: 'Evidence',
    links: [
      { label: 'Colour tokens', href: '/system#color' },
      { label: 'Type specimens', href: '/system#type' },
      { label: 'Button matrix', href: '/system#buttons' },
      { label: 'Motion easings', href: '/system#motion' },
      { label: 'Variant lab', href: '/experiment' },
      { label: 'Launch storyboard', href: '/motion' },
    ],
  },
  {
    title: 'Roles',
    links: [
      { label: 'Design Engineer, Brand', href: '/' },
      { label: 'Motion Designer, Brand', href: '/motion' },
      { label: 'Brand Designer', href: '/campaign/latency' },
      { label: 'Product Designer', href: '/product/console' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-b-neutral-200 bg-b-fills-100">
      <div className="grid-layout flex flex-col gap-10 py-12 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="block size-3 bg-b-bgreen-500" />
            <span className="text-r-h5 -tracking-[0.03em]">Baseten web system</span>
          </div>
          <p className="text-r-label-m max-w-[400px] text-b-neutral-700">
            An unsolicited design submission. All trademarks, product names and customer names
            belong to Baseten. Built to be read, not to be mistaken for baseten.co.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <span className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
                {col.title}
              </span>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-r-label-m text-b-neutral-700 transition-colors duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)] hover:text-b-fills-800"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-layout flex flex-col gap-2 border-t border-b-neutral-200 py-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
          Next.js 15 · React 19 · TypeScript strict · Tailwind v4 · R3F
        </span>
        <span className="font-mono text-[10px] leading-none text-b-neutral-600 uppercase">
          Tokens extracted from baseten.co production CSS
        </span>
      </div>
    </footer>
  )
}
