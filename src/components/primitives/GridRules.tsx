import { cn } from '@/lib/cn'

/**
 * The page's underlying technical drawing: vertical rules pinned to the 12
 * column tracks, sitting above content at low opacity with pointer-events off.
 *
 * On the real site these are injected per section. Here it is one fixed overlay
 * plus an optional in-flow variant, which is cheaper and behaves identically
 * because the grid is identical at every section boundary.
 */
export function GridRules({
  className,
  fixed = false,
}: {
  className?: string
  fixed?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none z-40 mx-auto w-full max-w-[1296px] px-4',
        fixed ? 'fixed inset-x-0 top-0 h-screen' : 'absolute inset-0',
        className,
      )}
    >
      <div className="grid h-full grid-cols-12 gap-6">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="relative">
            <div className="absolute inset-y-0 left-0 w-px bg-b-fills-800/[0.045]" />
            <div className="absolute inset-y-0 right-0 w-px bg-b-fills-800/[0.045]" />
          </div>
        ))}
      </div>
    </div>
  )
}