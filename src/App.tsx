import { useEffect, useMemo, useState } from 'react'
import { copy, links, type Lang } from './content'

const sections = ['about', 'experience', 'projects', 'writing', 'contact'] as const

function detectLang(): Lang {
  const stored = localStorage.getItem('cv-lang')
  if (stored === 'es' || stored === 'en') return stored
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es'
}

export default function App() {
  const [lang, setLang] = useState<Lang>(detectLang)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<(typeof sections)[number]>('about')
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.metaTitle
    localStorage.setItem('cv-lang', lang)
  }, [lang, t.metaTitle])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const current = [...sections]
        .reverse()
        .find((id) => {
          const el = document.getElementById(id)
          return el ? el.getBoundingClientRect().top <= 120 : false
        })
      if (current) setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="wrap nav">
          <a className="brand" href="#top">
            Quintana
          </a>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
          <nav className={`nav-links${open ? ' is-open' : ''}`}>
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
            <a className="btn btn-primary" href="#contact">
              {t.contactCta}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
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
        </section>

        <section id="about">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.aboutTitle}</h2>
              <p className="lead">{t.languages}</p>
            </div>
            <div className="about-grid">
              <div className="about-copy">
                {t.aboutBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="skill-list">
                {t.skills.map((group) => (
                  <article className="skill" key={group.title}>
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
            <div className="section-head">
              <h2>{t.experienceTitle}</h2>
              <p className="lead">{t.experienceLead}</p>
            </div>
            <div className="timeline">
              {t.roles.map((role) => {
                const isOpen = Boolean(expanded[role.id])
                return (
                  <article className="role" key={role.id}>
                    <div className="role-rail">
                      <div className="dot" />
                    </div>
                    <div className="card">
                      <div className="role-top">
                        <h3>{role.title}</h3>
                        <span className="period">{role.period}</span>
                      </div>
                      <p className="company">{role.company}</p>
                      <p>{role.headline}</p>
                      {isOpen && (
                        <>
                          <ul className="role-details">
                            {role.details.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          {role.stack && <p className="stack">{role.stack}</p>}
                        </>
                      )}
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
            <div className="earlier">
              <strong>{t.earlierTitle}</strong>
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
            <div className="section-head">
              <h2>{t.projectsTitle}</h2>
              <p className="lead">{t.projectsLead}</p>
            </div>
            <div className="project-grid">
              {t.projects.map((project) => (
                <article className="card project" key={project.id}>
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
            <div className="section-head">
              <h2>{t.writingTitle}</h2>
              <p className="lead">{t.writingLead}</p>
            </div>
            <div className="writing-list">
              {t.writing.map((item) => (
                <article className="writing-item" key={item.href}>
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.title}
                  </a>
                  <p>{item.meta}</p>
                </article>
              ))}
            </div>
            <h2 style={{ marginTop: 48 }}>{t.educationTitle}</h2>
            <ul className="edu-list" style={{ marginTop: 18 }}>
              {t.education.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.contactTitle}</h2>
              <p className="lead">{t.contactLead}</p>
            </div>
            <div className="contact-grid">
              <article className="card contact-card">
                <p>{t.emailLabel}</p>
                <a href={`mailto:${links.email}`}>{links.email}</a>
              </article>
              <article className="card contact-card">
                <p>{t.phoneLabel}</p>
                <a href={links.phoneHref}>{links.phone}</a>
              </article>
              <article className="card contact-card">
                <p>{t.linkedinLabel}</p>
                <a href={links.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/eduardo-nicolás-quintana
                </a>
              </article>
              <article className="card contact-card">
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
