'use client'

import { MotionConfig } from 'framer-motion'
import { Intro } from '@/components/intro'
import { SiteHeader } from '@/components/site-header'
import { CursorFollower } from '@/components/cursor-follower'
import { Hero } from '@/components/hero'
import { SelectedWork } from '@/components/work'
import { About } from '@/components/about'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative bg-ink">
        <Intro />
        <SiteHeader />
        <CursorFollower />
        <Hero />
        <SelectedWork />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  )
}
