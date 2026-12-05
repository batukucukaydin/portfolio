'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { EASE_OUT } from '@/components/motion-primitives'
import { ArrowIcon } from '@/components/ui'
import { sections, site } from '@/lib/site'

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  const links = sections
    .map((section, index) => ({
      ...section,
      number: String(index + 1).padStart(2, '0'),
    }))
    .filter((section) => section.id !== 'top')

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    const panel = panelRef.current

    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const getFocusable = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.offsetParent !== null)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = getFocusable()
      if (!focusable.length) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const activeElement = document.activeElement

      if (event.shiftKey && activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault()
        first.focus()
      } else if (!panel?.contains(activeElement)) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
      previousFocus?.focus()
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[80] bg-ink text-paper md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
        >
          <div className="flex h-full flex-col justify-between px-5 py-4">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-paper/65">
              <span>{site.fullName}</span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="-mr-2 -my-2 rounded-sm px-2 py-3 text-paper/80 transition-colors hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                [Close]
              </button>
            </div>

            <nav className="flex flex-col gap-3">
              {links.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={onClose}
                  className="flex items-baseline gap-4 rounded-sm text-[clamp(2.4rem,11vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.03em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  initial={{ y: 44, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.06 + index * 0.06,
                    duration: 0.6,
                    ease: EASE_OUT,
                  }}
                >
                  <span className="font-mono text-[10px] tracking-[0.18em] text-paper/60">
                    {link.number}
                  </span>
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 border-t border-paper/10 pt-5">
              {[
                { label: 'GitHub', href: site.github },
                { label: 'LinkedIn', href: site.linkedin },
                { label: 'Email', href: `mailto:${site.email}` },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/70 transition-colors hover:text-paper"
                >
                  {item.label}
                  <ArrowIcon className="transition-transform duration-300 group-hover:-translate-y-[2px] group-hover:translate-x-[2px]" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
