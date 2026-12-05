import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 10 10"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="square"
      className={cn('h-[9px] w-[9px] shrink-0', className)}
    >
      <path d="M1.4 8.6 8.6 1.4" />
      <path d="M2.8 1.4h5.8v5.8" />
    </svg>
  )
}

export function ArrowUpIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 10 10"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="square"
      className={cn('h-[9px] w-[9px] shrink-0', className)}
    >
      <path d="M5 9V1.4" />
      <path d="M1.4 5 5 1.4 8.6 5" />
    </svg>
  )
}

export function ArrowDownIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 10 10"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="square"
      className={cn('h-[9px] w-[9px] shrink-0', className)}
    >
      <path d="M5 1v7.6" />
      <path d="M1.4 5 5 8.6 8.6 5" />
    </svg>
  )
}

export function Mono({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'font-mono text-[10px] uppercase leading-none tracking-[0.18em]',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function Chip({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center border px-2.5 py-1.5 font-mono text-[10px] uppercase leading-none tracking-[0.16em]',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function ArrowLink({
  href,
  children,
  className,
  external = true,
}: {
  href: string
  children: ReactNode
  className?: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={cn(
        'group/al inline-flex items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em]',
        className,
      )}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-[2px] left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover/al:scale-x-100" />
      </span>
      <ArrowIcon className="transition-transform duration-300 ease-out group-hover/al:-translate-y-[2px] group-hover/al:translate-x-[2px]" />
    </a>
  )
}
