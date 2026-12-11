import { useId, type ReactNode } from 'react'
import { JordanPhoto } from '../JordanPhoto'
import { JordanHeader } from '../JordanHeader'
import { SiteFooter } from '../shared/SiteFooter'
import { jordanHeroWordmark } from '../shared/footer-wordmark-artwork'
import { ProjectIcon } from '../ProjectIcon'
import { SocialLinks } from '../shared/Portfolio'
import { socialLinks } from '../social-links'
import { projects, type Project } from '../project-data'
import '../shared/fonts.css'
import '../shared/tokens.css'
import '../shared/site-shell.css'
import './case-study.css'

const projectsUrl = '/#projects'

function CaseClosing({ project }: { project: Project }) {
  const index = projects.findIndex(item => item.slug === project.slug)
  const next = index >= 0 && projects.length > 1 ? projects[(index + 1) % projects.length] : undefined
  return <div className="case-closing cd-edge">
    {next && <a className="case-next" href={next.caseStudyUrl ?? '/#project-' + next.slug}
      aria-labelledby="case-next-label case-next-title" aria-describedby="case-next-summary">
      <span className="case-mark"><ProjectIcon icon={next.icon} /></span>
      <span className="case-next-copy">
        <span className="case-label" id="case-next-label">Next project</span>
        <strong id="case-next-title">{next.title}</strong>
        <span className="case-closing-description" id="case-next-summary">{next.description}</span>
      </span>
      <span aria-hidden="true">→</span>
    </a>}
    <section className="case-connect" aria-labelledby="case-connect-heading">
      <div className="case-connect-portrait">
        <JordanPhoto sizes="48px" alt="Jordan Chizick" />
        <span className="cd-pf-available-dot" aria-hidden="true" />
        <span className="cd-visually-hidden">Open to opportunities</span>
      </div>
      <div>
        <h2 id="case-connect-heading">Let’s connect.</h2>
        <p className="case-closing-description">Have a project or role in mind? I’d like to hear what you’re working on.</p>
      </div>
      <div className="case-connect-actions">
        <SocialLinks label="Social links" links={socialLinks} />
        <a className="case-contact-button" href="/#contact">Get in touch <span aria-hidden="true">→</span></a>
      </div>
    </section>
  </div>
}

interface CaseStudyProps {
  project: Project
  category: string
  audience: string
  scope: string
  stats?: ReadonlyArray<{ label: string; value: ReactNode }>
  leadFigure: ReactNode
  children: ReactNode
}

export function CaseStudy({ project, category, audience, scope, stats, leadFigure, children }: CaseStudyProps) {
  return <div className="cd-gallery" id="top" tabIndex={-1}>
    <a className="cd-skip" href="#main">Skip to case study</a>
    <JordanHeader />
    <main className="cd-opening case-study" id="main" tabIndex={-1}>
      <article aria-labelledby="case-title">
        <header className="case-opening">
          <a className="case-return" href={projectsUrl}><span aria-hidden="true">←</span> All projects</a>
          <div className="case-identity">
            <span className="case-mark"><ProjectIcon icon={project.icon} /></span>
            <p className="case-category">Case study · {category}</p>
          </div>
          <h1 id="case-title">{project.title}</h1>
          <p className="case-lede">{project.description}</p>
        </header>
        <dl className="case-facts">
          <div><dt>Period</dt><dd>{project.period}</dd></div>
          <div><dt>Audience</dt><dd>{audience}</dd></div>
          <div><dt>Scope</dt><dd>{scope}</dd></div>
        </dl>
        {stats && stats.length > 0 && (
          <dl className="case-stats" aria-label="Product statistics">
            {stats.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        )}
        {leadFigure}
        <div className="cd-hatch cd-edge case-divider" aria-hidden="true" />
        {children}
      </article>
      <CaseClosing project={project} />
    </main>
    <SiteFooter artwork={jordanHeroWordmark} label="JORDAN">
      <a href={projectsUrl}><span aria-hidden="true">←</span> All projects</a>
    </SiteFooter>
  </div>
}

interface CaseSectionProps {
  label: string
  title: string
  children?: ReactNode
  figure?: ReactNode
}

export function CaseSection({ label, title, children, figure }: CaseSectionProps) {
  const id = useId()
  return <section className="case-section cd-edge" aria-labelledby={id}>
    <div className="case-section-text">
      <p className="case-label">{label}</p>
      <div>
        <h2 id={id}>{title}</h2>
        {children}
      </div>
    </div>
    {figure}
  </section>
}
