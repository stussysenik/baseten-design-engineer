import { cn } from '@/lib/cn'

/** 24x24, stroke 1.5, nudges 5px right on group hover over 150ms. */
export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      width="1.5em"
      height="1.5em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
      className={cn(
        'size-4 shrink-0 translate-y-[1px] transition-transform duration-150 ease-linear',
        'group-hover/btn:translate-x-[5px]',
        className,
      )}
    >
      <path d="M9 6L15 12L9 18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}