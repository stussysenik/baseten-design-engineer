import { LogoRail } from '@/components/primitives/LogoRail'
import { ProductGrid } from '@/components/home/ProductGrid'
import { ProofBand } from '@/components/home/ProofBand'
import { SocialProof } from '@/components/home/SocialProof'
import { StackNarrative } from '@/components/home/StackNarrative'
import { Hero } from '@/components/home/Hero'
import { SiteNav } from '@/components/site/SiteNav'

const logos = [
  { name: 'Abridge', kind: 'website' },
  { name: 'Canva', kind: 'website' },
  { name: 'Cursor', kind: 'website' },
  { name: 'Datadog', kind: 'website' },
  { name: 'Decagon', kind: 'website' },
  { name: 'Harvey', kind: 'website' },
  { name: 'Notion', kind: 'case study' },
  { name: 'OpenEvidence', kind: 'case study' },
  { name: 'Parallel', kind: 'case study' },
  { name: 'Ramp', kind: 'website' },
  { name: 'Vercel', kind: 'website' },
  { name: 'Wayfair', kind: 'website' },
] as const

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <div className="min-h-[12vh]">
          <LogoRail logos={[...logos]} />
        </div>
        <ProductGrid />
        <ProofBand />
        <StackNarrative />
        <SocialProof />
      </main>
    </>
  )
}