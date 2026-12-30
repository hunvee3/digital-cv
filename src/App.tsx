import { useState } from 'react'
import { CompanyMarquee } from './components/Logo'
import { SiteHeader } from './components/SiteHeader'
import { useLanguage } from './hooks/useLanguage'
import { useLockBody } from './hooks/useLockBody'
import { usePageScroll } from './hooks/usePageScroll'
import { useReveal } from './hooks/useReveal'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Writing } from './sections/Writing'

const copyrightYear = new Date().getFullYear()

export default function App() {
  const { lang, setLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrolled, progress, active } = usePageScroll()

  useReveal(lang)
  useLockBody(menuOpen)

  return (
    <>
      <a className="skip" href="#about">
        {t.skip}
      </a>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <SiteHeader
        t={t}
        lang={lang}
        open={menuOpen}
        scrolled={scrolled}
        active={active}
        onLang={setLang}
        onToggleMenu={() => setMenuOpen((value) => !value)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <main id="top">
        <Hero t={t} lang={lang} />

        <section className="companies">
          <div className="wrap">
            <p className="kicker reveal">{t.companiesTitle}</p>
          </div>
          <CompanyMarquee label={t.companiesTitle} />
        </section>

        <About t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Writing t={t} />
        <Contact t={t} lang={lang} />
      </main>

      <footer className="wrap site-footer">
        <span>{t.footer}</span>
        <span>© {copyrightYear}</span>
      </footer>
    </>
  )
}
