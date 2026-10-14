'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { Button } from '@/components/primitives/Button'
import { cn } from '@/lib/cn'

const links = [
  { label: 'Products', href: '#products' },
  { label: 'Stack', href: '#stack' },
  { label: 'Customers', href: '#customers' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#docs' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={cn(
        'sticky top-[33px] z-90 border-b transition-colors duration-[618ms]',
        '[transition-timing-function:cubic-bezier(0,0.6,0.5,1)]',
        scrolled || open
          ? 'border-b-neutral-200 bg-b-fills-100/95 backdrop-blur-md'
          : 'border-transparent bg-transparent',
      )}
    >
      <nav className="grid-layout flex items-center justify-between gap-6 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="block size-3.5 bg-b-fills-800" />
          <span className="text-r-h5 -tracking-[0.04em]">baseten</span>
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-r-label-m font-mono uppercase text-b-neutral-700 transition-colors duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)] hover:text-b-fills-800"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="#login"
            className="hidden px-2 font-mono text-xs leading-[18px] text-b-neutral-700 uppercase transition-colors duration-[236ms] hover:text-b-fills-800 sm:block"
          >
            Log in
          </Link>
          <span className="hidden sm:block">
            <Button href="#get-started" size="sm">
              Get started
            </Button>
          </span>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
            className="flex size-9 items-center justify-center border border-b-neutral-300 font-mono text-sm transition-colors duration-[236ms] hover:border-b-bgreen-500 lg:hidden"
          >
            {open ? '×' : '≡'}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          'grid overflow-hidden transition-[grid-template-rows] duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)] lg:hidden',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <ul className="grid-layout flex flex-col gap-1 border-t border-b-neutral-200 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-r-h4 block py-2"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Button href="#get-started" size="md" full withArrow>
                Get started
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
