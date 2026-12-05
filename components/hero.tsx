'use client'

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { FadeUp, MaskLine, MaskedWords } from '@/components/motion-primitives'
import { GridGuides } from '@/components/grid-guides'
import { ArrowDownIcon, ArrowLink, Chip } from '@/components/ui'
import { site } from '@/lib/site'

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const [fine, setFine] = useState(false)
  const [inside, setInside] = useState(false)

  const nx = useMotionValue(0)
  const ny = useMotionValue(0)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const crossX = useSpring(pointerX, { stiffness: 320, damping: 40, mass: 0.6 })
  const crossY = useSpring(pointerY, { stiffness: 320, damping: 40, mass: 0.6 })

  const line1X = useSpring(useTransform(nx, (v) => v * -16), {
    stiffness: 60,
    damping: 20,
  })
  const line1Y = useSpring(useTransform(ny, (v) => v * -7), {
    stiffness: 60,
    damping: 20,
  })
  const line2X = useSpring(useTransform(nx, (v) => v * 22), {
    stiffness: 60,
    damping: 20,
  })
  const line2Y = useSpring(useTransform(ny, (v) => v * 9), {
    stiffness: 60,
    damping: 20,
  })

  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches)
  }, [])

  const active = fine && !reduce

  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (!active || !rootRef.current) return
    const rect = rootRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    nx.set(x / rect.width - 0.5)
    ny.set(y / rect.height - 0.5)
    pointerX.set(x)
    pointerY.set(y)
    if (labelRef.current) {
      labelRef.current.textContent = `X ${String(Math.round(x)).padStart(4, '0')} / Y ${String(
        Math.round(y),
      ).padStart(4, '0')}`
    }
  }

  const onLeave = () => {
    setInside(false)
    nx.set(0)
    ny.set(0)
  }

  return (
    <section
      id="top"
      ref={rootRef}
      data-theme="light"
      aria-label="Introduction"
      onPointerMove={onMove}
      onPointerEnter={() => setInside(true)}
      onPointerLeave={onLeave}
      className="relative overflow-hidden bg-paper text-ink"
    >
      <GridGuides className="text-ink/10" />

      {active ? (
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: inside ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute inset-0 z-[5] hidden lg:block"
        >
          <motion.div
            className="absolute bottom-0 top-0 w-px bg-ink/15"
            style={{ x: crossX }}
          />
          <motion.div
            className="absolute left-0 right-0 h-px bg-ink/15"
            style={{ y: crossY }}
          />
          <motion.div
            className="absolute"
            style={{ x: crossX, y: crossY }}
          >
            <span
              ref={labelRef}
              className="block translate-x-3 translate-y-3 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.16em] text-ink/40"
            >
              X 0000 / Y 0000
            </span>
          </motion.div>
        </motion.div>
      ) : null}

      <div className="hero-shell relative z-10 mx-auto flex min-h-svh w-full max-w-[1680px] flex-col px-5 pb-7 pt-24 md:px-10 md:pb-8 md:pt-28">
        <div className="hero-heading mt-[2vh] md:mt-[4vh]">
          <FadeUp delay={0.32} trigger="mount">
            <span className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60">
              [01] Index
              <span className="h-px w-16 bg-ink/15" />
            </span>
          </FadeUp>
          <h1 className="font-medium leading-[0.84] tracking-[-0.045em]">
            <motion.span
              className="block will-change-transform"
              style={active ? { x: line1X, y: line1Y } : undefined}
            >
              <MaskLine delay={0.55} duration={1.0} innerClassName="block" trigger="mount">
                <span className="hero-name block text-[13.5vw] md:text-[clamp(3rem,12vw,11.5rem)]">
                  {site.firstName}
                </span>
              </MaskLine>
            </motion.span>
            <motion.span
              className="block will-change-transform"
              style={active ? { x: line2X, y: line2Y } : undefined}
            >
              <MaskLine delay={0.65} duration={1.0} innerClassName="block" trigger="mount">
                <span className="hero-name block pl-[6vw] text-[13.5vw] md:pl-[14vw] md:text-[clamp(3rem,12vw,11.5rem)]">
                  {site.lastName}
                </span>
              </MaskLine>
            </motion.span>
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-y-10">
          <div className="col-span-12 md:col-span-6 md:col-start-6 lg:col-span-5 lg:col-start-6">
            <FadeUp delay={0.8} trigger="mount">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60">
                {site.role}
              </p>
            </FadeUp>
            <MaskedWords
              text={site.statement}
              delay={0.88}
              stagger={0.06}
              duration={0.85}
              trigger="mount"
              className="hero-statement mt-4 block text-[clamp(1.35rem,2.8vw,2.6rem)] font-medium leading-[1.16] tracking-[-0.02em]"
            />
            <FadeUp delay={0.98} trigger="mount">
              <p className="mt-5 max-w-md font-mono text-[10px] uppercase leading-[2] tracking-[0.16em] text-ink/65">
                {site.description}
              </p>
            </FadeUp>
            <FadeUp delay={1.06} trigger="mount" className="mt-7 flex flex-wrap gap-2">
              {site.keywords.map((keyword) => (
                <Chip key={keyword} className="border-ink/15 text-ink/70">
                  {keyword}
                </Chip>
              ))}
            </FadeUp>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-8 gap-y-5 pt-10">
          <FadeUp delay={1.12} trigger="mount" duration={0.7}>
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60">
              [Scroll to explore]
              <ArrowDownIcon className="nudge-y" />
            </span>
          </FadeUp>
          <FadeUp
            delay={1.16}
            trigger="mount"
            duration={0.7}
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <ArrowLink href={site.github} className="text-ink/70 hover:text-ink">
              GitHub
            </ArrowLink>
            <ArrowLink
              href={site.linkedin}
              className="text-ink/70 hover:text-ink"
            >
              LinkedIn
            </ArrowLink>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
