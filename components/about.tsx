'use client'

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { FadeUp } from '@/components/motion-primitives'
import { GridGuides } from '@/components/grid-guides'
import { Mono } from '@/components/ui'
import { site } from '@/lib/site'

function Word({
  progress,
  index,
  total,
  reduce,
  children,
}: {
  progress: MotionValue<number>
  index: number
  total: number
  reduce: boolean
  children: ReactNode
}) {
  const start = index / total
  const end = Math.min(1, (index + 1.4) / total)
  const opacity = useTransform(progress, [start, end], [0.45, 1])

  return (
    <span className="mr-[0.24em] inline-block">
      <motion.span
        className="inline-block"
        style={reduce ? undefined : { opacity }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function ScrollStatement({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'end 0.55'],
  })
  const words = text.split(' ')

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <Word
          key={`${word}-${index}`}
          progress={scrollYProgress}
          index={index}
          total={words.length}
          reduce={Boolean(reduce)}
        >
          {word}
        </Word>
      ))}
    </p>
  )
}

export function About() {
  return (
    <section
      id="about"
      data-theme="light"
      aria-label="About"
      className="relative bg-paper text-ink"
    >
      <GridGuides className="text-ink/10" />
      <div className="relative mx-auto w-full max-w-[1680px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-12 gap-y-12">
          <div className="col-span-12">
            <h2>
              <Mono className="text-ink/60">[03] About</Mono>
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-10">
            <ScrollStatement
              text="I enjoy exploring how software, AI and thoughtful product design can turn ideas into useful tools."
              className="text-[clamp(1.75rem,4.2vw,3.8rem)] font-medium leading-[1.12] tracking-[-0.025em]"
            />
          </div>

          <div className="col-span-12 mt-2 grid grid-cols-12 gap-y-8 border-t border-ink/10 pt-8">
            <div className="col-span-12 md:col-span-3">
              <Mono className="text-ink/60">Off the clock</Mono>
            </div>
            <div className="col-span-12 md:col-span-6">
              <FadeUp>
                <p className="text-[clamp(1.05rem,1.6vw,1.4rem)] leading-relaxed text-ink/80">
                  {site.interests.map((interest, index) => (
                    <span key={interest}>
                      <span className="inline-block transition-colors duration-300 hover:text-accent">
                        {interest}
                      </span>
                      {index < site.interests.length - 1 ? (
                        <span className="px-2 text-ink/25">·</span>
                      ) : null}
                    </span>
                  ))}
                </p>
              </FadeUp>
            </div>
            <div className="col-span-12 md:col-span-3">
              <FadeUp delay={0.1}>
                <p className="font-mono text-[10px] uppercase leading-[2] tracking-[0.16em] text-ink/60">
                  Computer Engineering, 2024
                  <br />
                  Currently building developer tools and experimenting with
                  applied machine learning.
                </p>
              </FadeUp>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
