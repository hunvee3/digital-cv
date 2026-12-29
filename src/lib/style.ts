import type { CSSProperties } from 'react'

export function revealDelay(index: number, step: number): CSSProperties {
  return { '--delay': `${index * step}ms` } as CSSProperties
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
