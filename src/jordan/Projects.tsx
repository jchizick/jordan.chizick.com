import { useEffect, useState } from 'react'
import { RuledPanel } from './shared/Portfolio'
import { projects } from './project-data'
import { ProjectIcon } from './ProjectIcon'

function linkedProject() {
  return projects.find(project => window.location.hash === '#project-' + project.slug)
}

export function Projects() {
  const [expanded, setExpanded] = useState(() => {
    const target = typeof window === 'undefined' ? undefined : linkedProject()
    return new Set([target?.slug ?? projects[0].slug])
  })

  function openProject(slug: string) {
    setExpanded(current => current.has(slug) ? current : new Set(current).add(slug))
  }

  function toggleProject(slug: string) {
    setExpanded(current => {
      const next = new Set(current)
      if (next.has(slug)) next.delete(slug)
      else next.add(slug)
      return next
    })
  }

  useEffect(() => {
    function visitFragment() {
      const project = linkedProject()
      if (!project) return
      openProject(project.slug)
      document.getElementById('project-' + project.slug)?.scrollIntoView({ block: 'start' })
    }
    visitFragment()
    window.addEventListener('hashchange', visitFragment)
    return () => window.removeEventListener('hashchange', visitFragment)
  }, [])

  return (
    <RuledPanel id="projects" title="Projects" count={projects.length}>
      {projects.map(project => {
        const id = 'project-' + project.slug
        const open = expanded.has(project.slug)
        return (
          <article key={id} id={id} className="jordan-project" aria-labelledby={id + '-title'}>
            <div className="jordan-project-header">
              <h3>
                <button type="button" className="jordan-project-toggle" aria-expanded={open} aria-controls={id + '-body'}
                  aria-labelledby={id + '-title'} aria-describedby={id + '-period'} onClick={() => toggleProject(project.slug)}>
                  <span className="jordan-project-icon" aria-hidden="true">
                    <ProjectIcon icon={project.icon} />
                  </span>
                  <span className="jordan-project-label">
                    <span className="jordan-project-title" id={id + '-title'}>{project.title}</span>
                    <span className="jordan-project-period" id={id + '-period'}>{project.period}</span>
                  </span>
                  <svg className="jordan-project-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </h3>
              <a className="jordan-project-link" href={'#' + id} aria-label={'Permalink to ' + project.title}
                onClick={event => {
                  if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) openProject(project.slug)
                }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
                  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 15 6-6m-3-1 2.5-2.5a3.9 3.9 0 0 1 5.5 5.5L17.5 13M12 16l-2.5 2.5A3.9 3.9 0 0 1 4 13l2.5-2.5" />
                </svg>
              </a>
            </div>
            <div className="jordan-project-body" id={id + '-body'} hidden={!open}>
              <p>{project.description}</p>
              <ul className="jordan-project-features">
                {project.features.map(feature => <li key={feature}>{feature}</li>)}
              </ul>
              <ul className="jordan-project-tags" aria-label="Topics and tools">
                {project.tags.map(tag => <li key={tag}>{tag}</li>)}
              </ul>
              {project.caseStudyUrl && <a className="jordan-project-study" href={project.caseStudyUrl}>
                Read case study <span aria-hidden="true">→</span>
              </a>}
            </div>
          </article>
        )
      })}
    </RuledPanel>
  )
}
