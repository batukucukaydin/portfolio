'use client'

import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/components/motion-primitives'
import { Magnetic } from '@/components/magnetic'
import { MobileMenu } from '@/components/mobile-menu'
import { ArrowIcon } from '@/components/ui'
import { sections, site } from '@/lib/site'
import { useSectionState } from '@/lib/use-section-state'

const SECTION_IDS = sections.map((section) => section.id)

function Clock() {
  const [time, setTime] = useState('--:--:--')

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone: site.timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
    const tick = () => setTime(format.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="tabular-nums tracking-[0.16em]">{time}</span>
  )
}

function NavLink({
  href,
  label,
  active,
}: {
  href: string
  label: string
  active: boolean
}) {
  return (
    <a
      href={href}
      className={cn(
        'group relative py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-opacity duration-300',
        active ? 'opacity-100' : 'opacity-60 hover:opacity-90',
      )}
    >
      <span
        className={cn(
          'absolute -left-3 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-accent transition-opacity duration-300',
          active ? 'opacity-100' : 'opacity-0',
        )}
      />
      {label}
      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100" />
    </a>
  )
}

export function SiteHeader() {
  const { active, theme } = useSectionState(SECTION_IDS)
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  })

  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (value) => {
    const previous = scrollY.getPrevious() ?? 0
    if (value > previous + 4 && value > 420) setHidden(true)
    else if (value < previous - 4) setHidden(false)
    setScrolled(value > 24)
  })

  const dark = theme === 'dark'

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[95] h-px origin-left bg-accent"
      />
      <motion.header
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
          scrolled
            ? dark
              ? 'bg-ink/85 backdrop-blur-[3px]'
              : 'bg-paper/85 backdrop-blur-[3px]'
            : 'bg-transparent',
          dark ? 'text-paper' : 'text-ink',
        )}
      >
        <div
          className={cn(
            'mx-auto flex w-full max-w-[1680px] items-center justify-between px-5 transition-[padding] duration-500 md:px-10',
            scrolled ? 'py-3' : 'py-4 md:py-5',
          )}
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] opacity-80 transition-opacity duration-300 hover:opacity-100"
          >
            <span className="relative flex h-1.5 w-1.5 items-center justify-center rounded-full bg-accent text-accent" />
            <span>{`${site.firstName}_${site.timezoneLabel}`}</span>
            <Clock />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {sections.slice(1).map((section) => (
              <NavLink
                key={section.id}
                href={`#${section.id}`}
                label={section.label}
                active={active === section.id}
              />
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <Magnetic strength={0.22}>
                <a
                  href="#contact"
                  className={cn(
                    'inline-block px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 hover:bg-accent hover:text-paper',
                    dark ? 'bg-paper text-ink' : 'bg-ink text-paper',
                  )}
                >
                  Let’s talk
                </a>
              </Magnetic>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="-my-4 -mr-2 flex min-h-11 items-center gap-1.5 px-2 py-4 font-mono text-[10px] uppercase tracking-[0.18em] opacity-90 transition-opacity hover:opacity-100 md:hidden"
            >
              Menu
              <ArrowIcon className="h-[8px] w-[8px]" />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
