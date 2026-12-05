'use client'

import type { ComponentType } from 'react'
import { cn } from '@/lib/cn'
import { FadeUp, MaskLine } from '@/components/motion-primitives'
import { GridGuides } from '@/components/grid-guides'
import { ProjectMedia } from '@/components/project-media'
import { ArrowLink, Chip, Mono } from '@/components/ui'
import { PROJECT_GLYPHS } from '@/components/visuals/project-glyphs'
import { projects, site, type Project, type ProjectVisual } from '@/lib/site'

const VISUALS: Record<ProjectVisual, ComponentType<{ project: Project }>> =
  PROJECT_GLYPHS

function HoverTitle({
  lines,
  className,
}: {
  lines: string[]
  className?: string
}) {
  return (
    <h3
      className={cn(
        'font-medium leading-[0.98] tracking-[-0.03em]',
        className,
      )}
    >
      {lines.map((line, lineIndex) => (
        <span key={line} className="block whitespace-nowrap">
          {Array.from(line).map((char, charIndex) => (
            <span
              key={`${char}-${charIndex}`}
              className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-[0.07em]"
              style={{
                transitionDelay: `${(charIndex + lineIndex * 3) * 16}ms`,
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </span>
      ))}
    </h3>
  )
}

function ProjectBlock({ project }: { project: Project }) {
  const Visual = VISUALS[project.visual]

  const media = (
    <ProjectMedia
      aspect={project.aspect}
      label={`${project.titleLines.join(' ')} — ${project.kicker}`}
    >
      <Visual project={project} />
    </ProjectMedia>
  )

  const caption = (
    <div className="mt-3 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/60">
      <span>{project.caption}</span>
      <span className="hidden truncate sm:block">
        {project.stack.join(' · ')}
      </span>
    </div>
  )

  const heading = (
    <div>
      <Mono className="text-paper/60">
        [{project.index}] {project.kicker}
      </Mono>
      <HoverTitle
        lines={project.titleLines}
        className="mt-5 text-[clamp(2rem,4.6vw,3.8rem)]"
      />
    </div>
  )

  const meta = (
    <div>
      <FadeUp delay={0.08}>
        <p className="max-w-md text-[15px] leading-relaxed text-paper/65 md:text-base">
          {project.summary}
        </p>
      </FadeUp>
      <FadeUp delay={0.14} className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <Chip key={item} className="border-paper/15 text-paper/70">
            {item}
          </Chip>
        ))}
      </FadeUp>
      <FadeUp delay={0.2} className="mt-8">
        {project.private ? (
          <span className="inline-flex items-center gap-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
            <span className="relative h-2.5 w-2.5 rounded-[2px] border border-paper/40">
              <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-t-full border border-b-0 border-paper/40" />
            </span>
            Private repository
          </span>
        ) : (
          <ArrowLink href={project.href} className="text-paper/80 hover:text-paper">
            View repository
          </ArrowLink>
        )}
      </FadeUp>
    </div>
  )

  if (project.layout === 'stacked') {
    return (
      <article className="group border-t border-paper/10 pt-10 md:pt-14">
        <div className="grid grid-cols-12 gap-y-10">
          <div className="col-span-12">
            {media}
            {caption}
          </div>
          <div className="col-span-12 md:col-span-7 lg:col-span-6">
            {heading}
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 lg:col-span-5 lg:col-start-8">
            {meta}
          </div>
        </div>
      </article>
    )
  }

  if (project.layout === 'media-right') {
    return (
      <article className="group grid grid-cols-12 items-start gap-y-10 border-t border-paper/10 pt-10 md:gap-x-8 md:pt-14">
        <div className="col-span-12 md:col-span-5 md:pt-4">
          {heading}
          <div className="mt-8">{meta}</div>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          {media}
          {caption}
        </div>
      </article>
    )
  }

  return (
    <article className="group grid grid-cols-12 items-start gap-y-10 border-t border-paper/10 pt-10 md:gap-x-8 md:pt-14">
      <div className="col-span-12 md:col-span-5">
        {media}
        {caption}
      </div>
      <div className="col-span-12 md:col-span-5 md:col-start-7 md:pt-4">
        {heading}
        <div className="mt-8">{meta}</div>
      </div>
    </article>
  )
}

export function SelectedWork() {
  return (
    <section
      id="work"
      data-theme="dark"
      aria-label="Selected work"
      className="relative bg-ink text-paper"
    >
      <GridGuides className="text-paper/10" />
      <div className="relative mx-auto w-full max-w-[1680px] px-5 md:px-10">
        <header className="grid grid-cols-12 gap-y-10 pt-24 md:pt-36">
          <div className="col-span-12 lg:col-span-8">
            <Mono className="text-paper/60">[02] Selected work</Mono>
            <h2 className="mt-7 font-medium text-[clamp(2.7rem,8vw,7rem)] leading-[0.9] tracking-[-0.035em]">
              <MaskLine>Selected</MaskLine>
              <MaskLine delay={0.08} className="md:pl-[6vw]">
                <span className="inline-flex items-baseline gap-4">
                  work
                  <span className="font-mono text-[10px] font-normal tracking-[0.16em] text-paper/55">
                    [003]
                  </span>
                </span>
              </MaskLine>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
            <FadeUp delay={0.15}>
              <p className="max-w-sm font-mono text-[10px] uppercase leading-[2] tracking-[0.16em] text-paper/70">
                Software engineer — AI, mobile and software systems, designed
                with an engineering mindset. Three selected builds, from energy
                strategy to developer tooling to iOS.
              </p>
            </FadeUp>
          </div>
        </header>

        <div className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-28">
          {projects.map((project) => (
            <ProjectBlock key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-paper/10 py-8">
          <Mono className="text-paper/60">More on GitHub</Mono>
          <ArrowLink
            href={site.github}
            className="text-paper/80 hover:text-paper"
          >
            github.com/{site.githubHandle}
          </ArrowLink>
        </div>
      </div>
    </section>
  )
}
