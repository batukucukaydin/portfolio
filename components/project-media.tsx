'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/components/motion-primitives'

export function ProjectMedia({
  children,
  aspect,
  className,
  label,
  interactive = false,
}: {
  children: ReactNode
  aspect: string
  className?: string
  label: string
  interactive?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduce = useReducedMotion()

  return (
    <div
      ref={ref}
      role={interactive ? 'group' : 'img'}
      aria-label={label}
      className={cn(
        'relative w-full overflow-hidden border border-paper/15 bg-[#0f0f0f]',
        aspect,
        className,
      )}
    >
      <motion.div
        aria-hidden={interactive ? undefined : true}
        className="absolute inset-0"
        initial={reduce ? undefined : { clipPath: 'inset(16% 7% 16% 7%)' }}
        whileInView={reduce ? undefined : { clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, margin: '-8% 0px' }}
        transition={{ duration: 1.15, ease: EASE_OUT }}
      >
        <div className="h-full w-full">{inView ? children : null}</div>
      </motion.div>
    </div>
  )
}
