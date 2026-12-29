import type { Copy } from '../content'
import { links } from '../content'
import portraitOutdoorBg from '../assets/portrait-outdoor-bg.jpg'
import portraitOutdoorFg from '../assets/portrait-outdoor-fg.webp'

export function Hero({ t }: { t: Copy }) {
  return (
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
          <img className="portrait-bg" src={portraitOutdoorBg} alt="" aria-hidden="true" />
          <img className="portrait-fg" src={portraitOutdoorFg} alt={t.heroPortraitAlt} />
        </div>
      </div>
    </section>
  )
}
