'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function MaskLine({
  children,
  delay = 0,
  duration = 1.05,
  className,
  innerClassName,
  trigger = 'view',
}: {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
  innerClassName?: string
  trigger?: 'view' | 'mount'
}) {
  const reduce = useReducedMotion()
  const [revealed, setRevealed] = useState(false)

  if (reduce) {
    return <span className={cn('block', className)}>{children}</span>
  }

  const inner = (
    <motion.span
      className={cn('block will-change-transform', innerClassName)}
      variants={{ hidden: { y: '150%' }, visible: { y: '0%' } }}
      transition={{ duration, delay, ease: EASE_OUT }}
      onAnimationComplete={() => setRevealed(true)}
    >
      {children}
    </motion.span>
  )

  const outerClass = cn(
    '-mb-[0.28em] block pb-[0.28em]',
    revealed ? 'overflow-visible' : 'overflow-hidden',
    className,
  )

  if (trigger === 'mount') {
    return (
      <motion.span className={outerClass} initial="hidden" animate="visible">
        {inner}
      </motion.span>
    )
  }

  return (
    <motion.span
      className={outerClass}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-4% 0px -4% 0px' }}
    >
      {inner}
    </motion.span>
  )
}

export function FadeUp({
  children,
  delay = 0,
  y = 14,
  duration = 0.9,
  className,
  trigger = 'view',
}: {
  children: ReactNode
  delay?: number
  y?: number
  duration?: number
  className?: string
  trigger?: 'view' | 'mount'
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  const animation =
    trigger === 'mount'
      ? {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
        }
      : {
          initial: { opacity: 0, y },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-2% 0px -2% 0px' },
        }

  return (
    <motion.div
      className={className}
      {...animation}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}

export function MaskedWords({
  text,
  className,
  delay = 0,
  stagger = 0.055,
  duration = 1,
  lineClassName,
  trigger = 'view',
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  duration?: number
  lineClassName?: string
  trigger?: 'view' | 'mount'
}) {
  const words = text.split(' ')

  return (
    <span className={cn('inline', className)}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="mr-[0.26em] inline-block">
          <MaskLine
            delay={delay + i * stagger}
            duration={duration}
            innerClassName={lineClassName}
            trigger={trigger}
          >
            <span className="inline-block">{word}</span>
          </MaskLine>
        </span>
      ))}
    </span>
  )
}
