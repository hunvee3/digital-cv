import { useEffect, useLayoutEffect, useMemo, useState, type CSSProperties } from 'react'
import { copy, links, type Lang } from './content'
import { companyStrip, logos, projectLogos, roleLogos, type LogoId } from './logos'
import portraitLibrary from './assets/portrait-library.jpg'
import portraitOutdoor from './assets/portrait-outdoor.jpg'
import portraitStudio from './assets/portrait-studio.jpg'

const sections = ['about', 'experience', 'projects', 'writing', 'contact'] as const

function detectLang(): Lang {
  const stored = localStorage.getItem('cv-lang')
  if (stored === 'es' || stored === 'en') return stored
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es'
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function LogoMark({ id, decorative = false }: { id: LogoId; decorative?: boolean }) {
  const logo = logos[id]
  return (
    <span
      className={`logo-mark${logo.tone ? ` is-${logo.tone}` : ''}`}
      aria-hidden={decorative || undefined}
    >
      <img src={logo.src} alt={decorative ? '' : logo.alt} />
      {id === 'intive' && <span>intive</span>}
    </span>
  )
}

const marqueeCopies = 3

function CompanyMarquee({ label }: { label: string }) {
  return (
    <div className="company-marquee reveal" role="region" aria-label={label}>
      <div className="company-strip">
        {Array.from({ length: marqueeCopies * 2 }, (_, copyIndex) => (
          <div
            className="company-track"
            key={copyIndex}
            aria-hidden={copyIndex > 0 ? true : undefined}
          >
            {companyStrip.map((id) => (
              <LogoMark key={`${copyIndex}-${id}`} id={id} decorative={copyIndex > 0} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function LogoRow({ ids }: { ids: LogoId[] }) {
  if (!ids.length) return null
  return (
    <div className="logo-row">
      {ids.map((id) => (
        <LogoMark key={id} id={id} />
      ))}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(detectLang)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState<(typeof sections)[number] | null>(null)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.metaTitle
    localStorage.setItem('cv-lang', lang)
  }, [lang, t.metaTitle])

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > 8)
      setProgress(max > 0 ? window.scrollY / max : 0)
      const current = [...sections]
        .reverse()
        .find((id) => {
          const el = document.getElementById(id)
          return el ? el.getBoundingClientRect().top <= 120 : false
        })
      setActive(current ?? null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const navItems = useMemo(
    () =>
      [
        ['about', t.nav.about],
        ['experience', t.nav.experience],
        ['projects', t.nav.projects],
        ['writing', t.nav.writing],
        ['contact', t.nav.contact],
      ] as const,
    [t],
  )

  return (
    <>
      <a className="skip" href="#about">
        Skip
      </a>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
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
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
          <nav id="site-nav" className={`nav-links${open ? ' is-open' : ''}`}>
            {navItems.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? 'is-active' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-tools">
            <div className="lang" role="group" aria-label="Language">
              <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
                EN
              </button>
              <button type="button" aria-pressed={lang === 'es'} onClick={() => setLang('es')}>
                ES
              </button>
            </div>
            <a className="btn btn-primary nav-cta" href="#contact">
              {t.contactCta}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="kicker">{t.heroKicker}</p>
            <h1>{t.heroTitle}</h1>
            <p className="hero-lead">{t.heroLead}</p>
            <p className="hero-meta">{t.heroMeta}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#experience">
                {t.nav.experience}
              </a>
              <a className="btn btn-ghost" href={`mailto:${links.email}`}>
                {links.email}
              </a>
            </div>
          </div>
          <div className="portrait-panel">
            <div className="portrait-stage">
              <img src={portraitOutdoor} alt={t.heroPortraitAlt} />
            </div>
          </div>
        </section>

        <section className="companies">
          <div className="wrap">
            <p className="kicker reveal">{t.companiesTitle}</p>
          </div>
          <CompanyMarquee label={t.companiesTitle} />
        </section>

        <section id="about">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <p className="kicker">01</p>
                <h2>{t.aboutTitle}</h2>
              </div>
              <p className="lead">{t.languages}</p>
            </div>
            <div className="about-grid">
              <div className="about-copy reveal">
                <figure className="about-portrait">
                  <img src={portraitLibrary} alt={t.aboutPortraitAlt} />
                </figure>
                {t.aboutBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="skill-list">
                {t.skills.map((group, index) => (
                  <article
                    className="skill reveal"
                    key={group.title}
                    style={{ '--delay': `${index * 80}ms` } as CSSProperties}
                  >
                    <h3>{group.title}</h3>
                    <div className="chips">
                      {group.items.map((item) => (
                        <span className="chip" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                    <p>{group.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <p className="kicker">02</p>
                <h2>{t.experienceTitle}</h2>
              </div>
              <p className="lead">{t.experienceLead}</p>
            </div>
            <div className="timeline">
              {t.roles.map((role, index) => {
                const isOpen = Boolean(expanded[role.id])
                return (
                  <article
                    className="role reveal"
                    key={role.id}
                    style={{ '--delay': `${index * 70}ms` } as CSSProperties}
                  >
                    <div className="role-rail">
                      <div className="dot" />
                    </div>
                    <div className={`card${isOpen ? ' is-open' : ''}`}>
                      <LogoRow ids={roleLogos[role.id] ?? []} />
                      <div className="role-top">
                        <h3>{role.title}</h3>
                        <span className="period">{role.period}</span>
                      </div>
                      <p className="company">{role.company}</p>
                      <p>{role.headline}</p>
                      <div className={`role-body${isOpen ? ' is-open' : ''}`}>
                        <div>
                          <ul className="role-details">
                            {role.details.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          {role.stack && <p className="stack">{role.stack}</p>}
                        </div>
                      </div>
                      <button
                        className="text-btn"
                        type="button"
                        onClick={() =>
                          setExpanded((current) => ({ ...current, [role.id]: !current[role.id] }))
                        }
                      >
                        {isOpen ? t.collapse : t.expand}
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
            <div className="earlier reveal">
              <strong>{t.earlierTitle}</strong>
              <LogoRow ids={['unt', 'holcim']} />
              <ul>
                {t.earlier.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <p className="kicker">03</p>
                <h2>{t.projectsTitle}</h2>
              </div>
              <p className="lead">{t.projectsLead}</p>
            </div>
            <div className="project-grid">
              {t.projects.map((project, index) => (
                <article
                  className="card project reveal"
                  key={project.id}
                  style={{ '--delay': `${index * 90}ms` } as CSSProperties}
                >
                  <LogoRow ids={projectLogos[project.id] ?? []} />
                  <div className="category">{project.category}</div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="facts">
                    {project.facts.map((fact) => (
                      <div key={fact.label}>
                        <span>{fact.label}</span>
                        <strong>{fact.value}</strong>
                      </div>
                    ))}
                  </div>
                  {project.href && (
                    <a href={project.href} target="_blank" rel="noreferrer">
                      {project.hrefLabel}
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="writing">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <p className="kicker">04</p>
                <h2>{t.writingTitle}</h2>
              </div>
              <p className="lead">{t.writingLead}</p>
            </div>
            <div className="writing-list">
              {t.writing.map((item, index) => (
                <article
                  className="writing-item reveal"
                  key={item.href}
                  style={{ '--delay': `${index * 80}ms` } as CSSProperties}
                >
                  <LogoRow ids={['intive', 'medium']} />
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.title}
                  </a>
                  <p>{item.meta}</p>
                </article>
              ))}
            </div>
            <h2 className="reveal" style={{ marginTop: 48 }}>
              {t.educationTitle}
            </h2>
            <div className="reveal">
              <LogoRow ids={['unt']} />
            </div>
            <ul className="edu-list reveal" style={{ marginTop: 18 }}>
              {t.education.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <p className="kicker">05</p>
                <h2>{t.contactTitle}</h2>
              </div>
              <p className="lead">{t.contactLead}</p>
            </div>
            <div className="contact-grid">
              <article className="card contact-card reveal">
                <p>{t.emailLabel}</p>
                <a href={`mailto:${links.email}`}>{links.email}</a>
              </article>
              <article className="card contact-card reveal" style={{ '--delay': '80ms' } as CSSProperties}>
                <p>{t.phoneLabel}</p>
                <a href={links.phoneHref}>{links.phone}</a>
              </article>
              <article className="card contact-card reveal" style={{ '--delay': '160ms' } as CSSProperties}>
                <p>{t.linkedinLabel}</p>
                <a href={links.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/eduardo-nicolás-quintana
                </a>
              </article>
              <article className="card contact-card reveal" style={{ '--delay': '240ms' } as CSSProperties}>
                <p>{t.location}</p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <span>{t.footer}</span>
        <span>© 2026</span>
      </footer>
    </>
  )
}
