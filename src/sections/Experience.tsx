import { useState } from 'react'
import type { Copy, Role } from '../content'
import { LogoRow } from '../components/Logo'
import { SectionHead } from '../components/SectionHead'
import { revealDelay } from '../lib/style'
import { roleLogos } from '../logos'

function RoleCard({
  role,
  index,
  expandLabel,
  collapseLabel,
}: {
  role: Role
  index: number
  expandLabel: string
  collapseLabel: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <article className="role reveal" style={revealDelay(index, 70)}>
      <div className="role-rail">
        <div className="dot" />
      </div>
      <div className={`card${open ? ' is-open' : ''}`}>
        <LogoRow ids={roleLogos[role.id] ?? []} />
        <div className="role-top">
          <h3>{role.title}</h3>
          <span className="period">{role.period}</span>
        </div>
        <p className="company">{role.company}</p>
        <p>{role.headline}</p>
        <div className={`role-body${open ? ' is-open' : ''}`}>
          <div>
            <ul className="role-details">
              {role.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {role.stack && <p className="stack">{role.stack}</p>}
          </div>
        </div>
        <button className="text-btn" type="button" onClick={() => setOpen((value) => !value)}>
          {open ? collapseLabel : expandLabel}
        </button>
      </div>
    </article>
  )
}

export function Experience({ t }: { t: Copy }) {
  return (
    <section id="experience">
      <div className="wrap">
        <SectionHead kicker="02" title={t.experienceTitle} lead={t.experienceLead} />
        <div className="timeline">
          {t.roles.map((role, index) => (
            <RoleCard
              key={role.id}
              role={role}
              index={index}
              expandLabel={t.expand}
              collapseLabel={t.collapse}
            />
          ))}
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
  )
}
