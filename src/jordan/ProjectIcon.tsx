import type { Project } from './project-data'
import './project-icon.css'

export function ProjectIcon({ icon }: { icon: Project['icon'] }) {
  if (typeof icon !== 'string') {
    if (icon.monochrome) {
      return <span className="project-icon-monochrome" aria-hidden="true">
        <span style={{ maskImage: `url("${icon.src}")` }} />
      </span>
    }
    return <img src={icon.src} width="24" height="24" alt="" />
  }
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d={icon} />
  </svg>
}
