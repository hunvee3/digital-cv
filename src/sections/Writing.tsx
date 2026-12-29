import type { Copy } from '../content'
import { ExternalLink } from '../components/ExternalLink'
import { LogoRow } from '../components/Logo'
import { SectionHead } from '../components/SectionHead'
import { revealDelay } from '../lib/style'

export function Writing({ t }: { t: Copy }) {
  return (
    <section id="writing">
      <div className="wrap">
        <SectionHead kicker="04" title={t.writingTitle} lead={t.writingLead} />
        <div className="writing-list">
          {t.writing.map((item, index) => (
            <article className="writing-item reveal" key={item.href} style={revealDelay(index, 80)}>
              <LogoRow ids={['intive', 'medium']} />
              <ExternalLink href={item.href}>{item.title}</ExternalLink>
              <p>{item.meta}</p>
            </article>
          ))}
        </div>
        <h2 className="reveal education-title">{t.educationTitle}</h2>
        <div className="reveal">
          <LogoRow ids={['unt']} />
        </div>
        <ul className="edu-list reveal">
          {t.education.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
