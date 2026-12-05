'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { EASE_OUT } from '@/components/motion-primitives'
import { site } from '@/lib/site'

const HOLD_MS = 520

export function Intro() {
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reduce) {
      setDone(true)
      return
    }

    let seen = false
    try {
      seen = window.sessionStorage.getItem('bk-intro') === '1'
    } catch {
      seen = false
    }

    if (seen) {
      setDone(true)
      return
    }

    const locked = window.scrollY === 0
    if (locked) document.documentElement.style.overflow = 'hidden'

    const started = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 420)
      setCount(Math.round(progress * 100))
      if (progress < 1) frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)

    const finish = () => {
      try {
        window.sessionStorage.setItem('bk-intro', '1')
      } catch {}
      if (locked) document.documentElement.style.overflow = ''
      setDone(true)
    }

    const timer = window.setTimeout(finish, HOLD_MS)

    const skip = () => {
      window.clearTimeout(timer)
      finish()
    }

    window.addEventListener('keydown', skip)
    window.addEventListener('pointerdown', skip)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
      if (locked) document.documentElement.style.overflow = ''
    }
  }, [reduce])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-5 py-4 text-paper md:px-10 md:py-6"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
            <span>{site.fullName}</span>
            <span>{site.version}</span>
          </div>
          <div className="flex items-end justify-between">
            <span className="font-mono text-[11px] tabular-nums tracking-[0.18em] text-paper/80">
              {String(count).padStart(3, '0')}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
              [Loading]
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
