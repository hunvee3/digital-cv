import type { Copy, Lang } from '../content'
import { links } from '../content'
import { CvDownload } from '../components/CvDownload'
import { ExternalLink } from '../components/ExternalLink'
import { SectionHead } from '../components/SectionHead'
import { revealDelay } from '../lib/style'

export function Contact({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <section id="contact">
      <div className="wrap">
        <SectionHead kicker="05" title={t.contactTitle} lead={t.contactLead} />
        <div className="contact-grid">
          <article className="card contact-card reveal">
            <p>{t.emailLabel}</p>
            <a href={`mailto:${links.email}`}>{links.email}</a>
          </article>
          <article className="card contact-card reveal" style={revealDelay(1, 80)}>
            <p>{t.phoneLabel}</p>
            <a href={links.phoneHref}>{links.phone}</a>
          </article>
          <article className="card contact-card reveal" style={revealDelay(2, 80)}>
            <p>{t.linkedinLabel}</p>
            <ExternalLink href={links.linkedin}>{links.linkedinDisplay}</ExternalLink>
          </article>
          <article className="card contact-card reveal" style={revealDelay(3, 80)}>
            <p>{t.location}</p>
          </article>
          <article className="card contact-card reveal" style={revealDelay(4, 80)}>
            <p>CV</p>
            <CvDownload t={t} lang={lang} className="contact-download" />
          </article>
        </div>
      </div>
    </section>
  )
}
