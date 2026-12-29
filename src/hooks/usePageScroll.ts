import { useEffect, useState } from 'react'
import { sections, type SectionId } from '../sections'

export function usePageScroll() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > 8)
      setProgress(max > 0 ? window.scrollY / max : 0)

      const current = [...sections].reverse().find((id) => {
        const el = document.getElementById(id)
        return el ? el.getBoundingClientRect().top <= 120 : false
      })
      setActive(current ?? null)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { scrolled, progress, active }
}
