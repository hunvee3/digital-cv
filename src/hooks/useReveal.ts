import { useEffect, useLayoutEffect } from 'react'
import { prefersReducedMotion } from '../lib/style'

export function useReveal(lang: string) {
  useLayoutEffect(() => {
    document.querySelectorAll('.reveal').forEach((node) => {
      const rect = node.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        node.classList.add('is-in')
      }
    })
  }, [lang])

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    if (prefersReducedMotion()) {
      nodes.forEach((node) => node.classList.add('is-in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [lang])
}
