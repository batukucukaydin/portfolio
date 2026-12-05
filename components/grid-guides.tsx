import { cn } from '@/lib/cn'

export function GridGuides({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className,
      )}
    >
      <div className="mx-auto grid h-full w-full max-w-[1680px] grid-cols-4 px-5 md:grid-cols-8 md:px-10 lg:grid-cols-12">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-full border-l border-dashed border-current',
              i >= 4 && 'hidden md:block',
              i >= 8 && 'md:hidden lg:block',
              i === 3 && 'border-r md:border-r-0',
              i === 7 && 'md:border-r lg:border-r-0',
              i === 11 && 'lg:border-r',
            )}
          />
        ))}
      </div>
    </div>
  )
}
