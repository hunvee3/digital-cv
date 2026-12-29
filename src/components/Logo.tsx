import { companyStrip, logos, type LogoId } from '../logos'

const marqueeCopies = 6

export function LogoMark({ id, decorative = false }: { id: LogoId; decorative?: boolean }) {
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

export function LogoRow({ ids }: { ids: LogoId[] }) {
  if (!ids.length) return null
  return (
    <div className="logo-row">
      {ids.map((id) => (
        <LogoMark key={id} id={id} />
      ))}
    </div>
  )
}

export function CompanyMarquee({ label }: { label: string }) {
  return (
    <div className="company-marquee reveal" role="region" aria-label={label}>
      <div className="company-strip">
        {Array.from({ length: marqueeCopies }, (_, copyIndex) => (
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
