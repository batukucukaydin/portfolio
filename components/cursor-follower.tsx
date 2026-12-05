'use client'

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

type CursorState = {
  label: string
  size: number
}

export function CursorFollower() {
  const [enabled, setEnabled] = useState(false)
  const [state, setState] = useState<CursorState | null>(null)
  const reduce = useReducedMotion()

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 420, damping: 38, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 420, damping: 38, mass: 0.5 })

  useEffect(() => {
    if (reduce) return
    const fine = window.matchMedia('(pointer: fine)')
    if (!fine.matches) return
    setEnabled(true)

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    const onOver = (event: Event) => {
      const target = event.target as HTMLElement | null
      const labelled = target?.closest?.('[data-cursor]')
      if (labelled) {
        setState({ label: labelled.getAttribute('data-cursor') ?? '', size: 64 })
        return
      }
      const interactive = target?.closest?.('a, button, [role="button"]')
      setState(interactive ? { label: '', size: 40 } : null)
    }

    const onLeave = () => {
      x.set(-100)
      y.set(-100)
      setState(null)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce, x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[110] mix-blend-difference"
      style={{ x: springX, y: springY }}
    >
      <AnimatePresence>
        {state && (
          <motion.div
            key={state.label || 'hover'}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: state.size, height: state.size }}
            className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80"
          >
            {state.label ? (
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white">
                {state.label}
              </span>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
