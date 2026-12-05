import { useEffect, useState } from 'react'

export type SectionState = {
  active: string
  theme: 'light' | 'dark'
}

export function useSectionState(ids: string[]): SectionState {
  const [state, setState] = useState<SectionState>({
    active: ids[0],
    theme: 'light',
  })

  useEffect(() => {
    let frame = 0

    const compute = () => {
      frame = 0
      const probe = 44
      let active = ids[0]
      let theme: 'light' | 'dark' = 'light'

      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= probe && rect.bottom > probe) {
          active = id
          theme = el.dataset.theme === 'dark' ? 'dark' : 'light'
        }
      }

      setState((prev) =>
        prev.active === active && prev.theme === theme
          ? prev
          : { active, theme },
      )
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ids])

  return state
}
