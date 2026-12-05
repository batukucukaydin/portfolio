import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found — Batuhan Kucukaydin',
}

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-ink px-5 text-center text-paper">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
        [404] Not found
      </span>
      <h1 className="mt-6 text-[clamp(2.5rem,8vw,6rem)] font-medium leading-[0.9] tracking-[-0.04em]">
        Lost in the grid.
      </h1>
      <Link
        href="/"
        className="mt-8 border border-paper/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/70 transition-colors hover:border-paper/50 hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Back to index
      </Link>
    </main>
  )
}
