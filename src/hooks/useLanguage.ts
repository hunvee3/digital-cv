import { useEffect, useState } from 'react'
import { copy, type Lang } from '../content'

function detectLang(): Lang {
  const stored = localStorage.getItem('cv-lang')
  if (stored === 'es' || stored === 'en') return stored
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es'
}

export function useLanguage() {
  const [lang, setLang] = useState<Lang>(detectLang)
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.metaTitle
    localStorage.setItem('cv-lang', lang)
  }, [lang, t.metaTitle])

  return { lang, setLang, t }
}
