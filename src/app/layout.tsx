import type { Metadata, Viewport } from 'next'
import { Archivo, Chivo } from 'next/font/google'

import { PortfolioBar } from '@/components/site/PortfolioBar'
import { SiteFooter } from '@/components/site/SiteFooter'

import './globals.css'

/**
 * Neue Alte Grotesk and Chivo Mono are licensed, so the stand-ins load here.
 * Everything downstream references the semantic variable only.
 */
const neue = Archivo({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-neue',
  display: 'swap',
})

const mono = Chivo({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Baseten — Design Engineer (Brand Team) submission',
    template: '%s — Baseten Design Engineer submission',
  },
  description:
    'Four production-grade web artifacts built on Baseten’s real design system: homepage concept, product launch page with WebGL, the live component library, and a conversion experiment harness.',
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${neue.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-b-fills-100 antialiased">
        <PortfolioBar />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}