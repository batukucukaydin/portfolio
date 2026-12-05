'use client'

import { useState } from 'react'
import { cn } from '@/lib/cn'
import { FadeUp, MaskLine } from '@/components/motion-primitives'
import { GridGuides } from '@/components/grid-guides'
import { ArrowIcon, ArrowLink, ArrowUpIcon, Mono } from '@/components/ui'
import { sections, site } from '@/lib/site'

function ContactRow({
  label,
  value,
  href,
  external = false,
  copyValue,
}: {
  label: string
  value: string
  href: string
  external?: boolean
  copyValue?: string
}) {
  const [copied, setCopied] = useState(false)

  const onCopy = async () => {
    if (!copyValue) return
    try {
      await navigator.clipboard.writeText(copyValue)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="group relative flex items-center justify-between gap-3 border-b border-paper/10 py-5 sm:gap-4 md:py-6">
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        aria-label={`${label} — ${value}`}
        className="absolute inset-0"
      />
      <Mono className="pointer-events-none hidden text-paper/60 transition-colors duration-300 group-hover:text-paper/80 sm:block">
        {label}
      </Mono>
      <span className="pointer-events-none flex min-w-0 flex-1 items-center justify-between gap-3 sm:flex-none sm:justify-end sm:gap-4">
        <span className="contact-value min-w-0 text-[clamp(0.9rem,1.6vw,1.35rem)] leading-snug tracking-[-0.01em] text-paper/85 transition-transform duration-500 ease-out group-hover:-translate-x-1 [overflow-wrap:anywhere]">
          {value}
        </span>
        <span className="flex shrink-0 items-center gap-3 sm:gap-4">
          {copyValue ? (
            <button
              type="button"
              onClick={onCopy}
              aria-live="polite"
              className="pointer-events-auto relative z-10 border border-paper/20 px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/70 transition-colors duration-300 hover:border-paper/40 hover:text-paper"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          ) : null}
          <ArrowIcon className="text-paper/65 transition-all duration-500 ease-out group-hover:-translate-y-[3px] group-hover:translate-x-[3px] group-hover:text-paper" />
        </span>
      </span>
    </div>
  )
}

export function Contact() {
  const year = new Date().getFullYear()

  const backToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section
      id="contact"
      data-theme="dark"
      aria-label="Contact"
      className="relative bg-ink text-paper"
    >
      <GridGuides className="text-paper/10" />
      <div className="relative mx-auto flex min-h-svh w-full max-w-[1680px] flex-col px-5 pb-6 pt-28 md:px-10 md:pb-8 md:pt-36">
        <div>
          <Mono className="text-paper/60">[04] Contact</Mono>
          <h2 className="mt-8 font-medium text-[clamp(2.2rem,6.4vw,6rem)] leading-[0.94] tracking-[-0.035em]">
            <MaskLine>Have an idea?</MaskLine>
            <MaskLine delay={0.08} className="md:pl-[9vw]">
              <span className="inline-block">Let’s build something.</span>
            </MaskLine>
          </h2>
        </div>

        <div className="mt-auto pt-16 md:pt-24">
          <FadeUp>
            <div>
              <ContactRow
                label="Email"
                value={site.email}
                href={`mailto:${site.email}`}
                copyValue={site.email}
              />
              <ContactRow
                label="GitHub"
                value={`github.com/${site.githubHandle}`}
                href={site.github}
                external
              />
              <ContactRow
                label="LinkedIn"
                value="in/batuhankucukaydin"
                href={site.linkedin}
                external
              />
            </div>
          </FadeUp>
        </div>

        <footer className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-paper/10 pt-8 md:grid-cols-12 md:gap-x-8">
          <div className="col-span-1 md:col-span-3">
            <Mono className="text-paper/55">[Index]</Mono>
            <ul className="mt-4 flex flex-col gap-2.5">
              {sections.slice(1).map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="group inline-flex items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/70 transition-colors duration-300 hover:text-paper"
                  >
                    {section.label}
                    <ArrowIcon className="h-[7px] w-[7px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <Mono className="text-paper/55">[Elsewhere]</Mono>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <ArrowLink
                  href={site.github}
                  className="text-paper/70 hover:text-paper"
                >
                  GitHub
                </ArrowLink>
              </li>
              <li>
                <ArrowLink
                  href={site.linkedin}
                  className="text-paper/70 hover:text-paper"
                >
                  LinkedIn
                </ArrowLink>
              </li>
              <li>
                <ArrowLink
                  href={`mailto:${site.email}`}
                  external={false}
                  className="text-paper/70 hover:text-paper"
                >
                  Email
                </ArrowLink>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <Mono className="text-paper/55">[Colophon]</Mono>
            <p className="mt-4 font-mono text-[10px] uppercase leading-[2] tracking-[0.16em] text-paper/60">
              ©{year} {site.fullName}
              <br />
              Designed &amp; developed by {site.fullName}
              <br />
              {site.version}
            </p>
          </div>

          <div className="col-span-2 flex items-center justify-between md:col-span-3 md:flex-col md:items-end md:gap-6">
            <span className="text-[13px] italic tracking-wide text-paper/85">
              Still I Rise
              <span className="not-italic text-accent">.</span>
            </span>
            <button
              type="button"
              onClick={backToTop}
              className={cn(
                'group flex items-center gap-2 py-2 font-mono text-[10px] uppercase tracking-[0.16em]',
                'text-paper/60 transition-colors duration-300 hover:text-paper',
              )}
            >
              Back to top
              <ArrowUpIcon className="transition-transform duration-300 group-hover:-translate-y-[2px]" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  )
}
