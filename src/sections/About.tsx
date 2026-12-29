import type { Copy } from '../content'
import { SectionHead } from '../components/SectionHead'
import { revealDelay } from '../lib/style'
import portraitLibrary from '../assets/portrait-library.jpg'

export function About({ t }: { t: Copy }) {
  return (
    <section id="about">
      <div className="wrap">
        <SectionHead kicker="01" title={t.aboutTitle} lead={t.languages} />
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
              <article className="skill reveal" key={group.title} style={revealDelay(index, 80)}>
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
  )
}
