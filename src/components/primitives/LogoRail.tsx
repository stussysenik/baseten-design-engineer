import { cn } from '@/lib/cn'

/**
 * Continuous logo rail. Names are set in Chivo Mono uppercase because the real
 * customer logos are licensed marks — but the rhythm, the speed and the fact
 * that it never stops moving is the actual design contribution.
 */
export function LogoRail({
  logos,
  className,
}: {
  logos: { name: string; kind: 'case study' | 'website' }[]
  className?: string
}) {
  const doubled = [...logos, ...logos]

  return (
    <div className={cn('group relative w-full overflow-hidden', className)}>
      <div
        className="flex w-max animate-[marquee_38s_linear_infinite] items-center group-hover:[animation-play-state:paused]"
        style={{ willChange: 'transform' }}
      >
        {doubled.map((logo, i) => (
          <div
            key={`${logo.name}-${i}`}
            className="flex shrink-0 items-center gap-3 border-r border-b-neutral-200 px-8 py-6"
          >
            <span className="text-r-h5 text-b-neutral-500 transition-colors duration-[236ms] hover:text-b-fills-800">
              {logo.name}
            </span>
            <span className="font-mono text-[10px] leading-none text-b-neutral-400 uppercase">
              {logo.kind}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}