import type { Copy, Lang } from '../content'
import { sections, type SectionId } from '../sections'
import portraitStudio from '../assets/portrait-studio.jpg'

export function SiteHeader({
  t,
  lang,
  open,
  scrolled,
  active,
  onLang,
  onToggleMenu,
  onCloseMenu,
}: {
  t: Copy
  lang: Lang
  open: boolean
  scrolled: boolean
  active: SectionId | null
  onLang: (lang: Lang) => void
  onToggleMenu: () => void
  onCloseMenu: () => void
}) {
  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap nav">
        <a className="brand" href="#top" aria-label={t.headerPortraitAlt}>
          <img src={portraitStudio} alt="" />
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={onToggleMenu}
        >
          {open ? t.menuClose : t.menuOpen}
        </button>
        <nav id="site-nav" className={`nav-links${open ? ' is-open' : ''}`}>
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'is-active' : undefined}
              onClick={onCloseMenu}
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <div className="lang" role="group" aria-label={t.languageLabel}>
            <button type="button" aria-pressed={lang === 'en'} onClick={() => onLang('en')}>
              EN
            </button>
            <button type="button" aria-pressed={lang === 'es'} onClick={() => onLang('es')}>
              ES
            </button>
          </div>
          <a className="btn btn-primary nav-cta" href="#contact">
            {t.contactCta}
          </a>
        </div>
      </div>
    </header>
  )
}
