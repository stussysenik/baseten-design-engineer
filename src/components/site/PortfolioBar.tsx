import Link from 'next/link'

import { cn } from '@/lib/cn'

export const artifacts = [
  { href: '/', label: 'Homepage', note: 'Concept' },
  { href: '/launch/inference-stack', label: 'Launch', note: 'WebGL' },
  { href: '/system', label: 'System', note: 'Tokens' },
  { href: '/experiment', label: 'Experiments', note: 'Growth' },
  { href: '/motion', label: 'Motion', note: 'Language' },
  { href: '/campaign/latency', label: 'Campaign', note: 'OOH' },
  { href: '/product/console', label: 'Console', note: 'Product' },
] as const

/**
 * Portfolio chrome. Sits above the artifact so nothing here can be mistaken for
 * Baseten's real navigation. It is built in the same tokens deliberately: the
 * fastest way to demonstrate fluency in a design system is to use it for the
 * least glamorous surface on the page.
 */
export function PortfolioBar() {
  return (
    <div className="sticky top-0 z-100 border-b border-b-neutral-700 bg-b-fills-800 text-b-fills-100">
      <div className="grid-layout flex items-center justify-between gap-4 py-2">
        <div className="flex min-w-0 shrink-0 items-center gap-3">
          <span className="hidden font-mono text-[10px] leading-none text-b-bgreen-500 uppercase md:inline">
            Design submission
          </span>
          <span className="hidden h-3 w-px bg-b-fills-100/20 md:inline" />
          <span className="hidden truncate font-mono text-[10px] leading-none text-b-fills-100/50 uppercase lg:inline">
            Unsolicited · not affiliated
          </span>
        </div>
        <nav aria-label="Artifacts" className="no-scrollbar -mx-4 flex items-center gap-0.5 overflow-x-auto px-4">
          {artifacts.map((a, i) => (
            <Link
              key={a.href}
              href={a.href}
              className={cn(
                'px-2 py-1 font-mono text-[10px] leading-none whitespace-nowrap uppercase',
                'transition-colors duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)]',
                'text-b-fills-100/55 hover:text-b-fills-100',
              )}
            >
              <span className="text-b-fills-100/30">0{i + 1}</span> {a.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
