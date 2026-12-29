import type { Copy } from '../content'
import { ExternalLink } from '../components/ExternalLink'
import { LogoRow } from '../components/Logo'
import { SectionHead } from '../components/SectionHead'
import { revealDelay } from '../lib/style'
import { projectLogos } from '../logos'

export function Projects({ t }: { t: Copy }) {
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHead kicker="03" title={t.projectsTitle} lead={t.projectsLead} />
        <div className="project-grid">
          {t.projects.map((project, index) => (
            <article
              className="card project reveal"
              key={project.id}
              style={revealDelay(index, 90)}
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
              {project.href && project.hrefLabel && (
                <ExternalLink href={project.href}>{project.hrefLabel}</ExternalLink>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
