import type { ReactNode } from 'react'
import { FooterSignature } from './FooterSignature'
import { githubAccount, githubProfile } from './github'
import { email, projectsUrl, studioName, studioTagline } from './site'
import './metadata-footer.css'

const sampleMetadata = {
  build: '7c3e9b2',
  date: '2026-12-10',
  registry: '24 items',
  host: 'Vercel',
  source: 'GitHub',
  license: { name: 'MIT License', href: 'https://opensource.org/license/mit' },
  typeface: { name: 'Geist', href: 'https://vercel.com/font' },
  stack: ['react@19.3.1', 'react-dom@19.3.1', 'typescript@5.9.3', 'vite@7.3.8', 'rollup@4.69.3'],
  analytics: { name: 'OpenPanel', href: 'https://openpanel.dev/' },
  agentFiles: ['llms.txt', 'index.md'],
  inspirations: ['Chánh Đại', 'shadcn/ui', 'Vercel', 'Apple', 'Hairline', 'Devouring Details', 'Geist', 'Making Software'],
}

interface FieldProps {
  label: string
  wide?: boolean
  children: ReactNode
}

function Field({ label, wide, children }: FieldProps) {
  return <div className={wide ? 'jordan-metadata-wide' : undefined}>
    <dt>{label}</dt>
    <dd>{children}</dd>
  </div>
}

export function JordanMetadataFooter() {
  const { build, date, registry, host, source, license, typeface, stack, analytics, agentFiles, inspirations } = sampleMetadata

  return <footer id="site-footer" className="jordan-metadata">
    <div className="jordan-section-divider" aria-hidden="true" />
    <div className="jordan-metadata-heading">
      <span>{studioName}</span>
      <p>{studioTagline}</p>
    </div>
    <dl className="jordan-metadata-grid" aria-label="Site metadata">
      <Field label="Crafted by"><a href={githubProfile}>@{githubAccount}</a></Field>
      <Field label="Build">{build}</Field>
      <Field label="Date"><time dateTime={date}>{date}</time></Field>
      <Field label="Registry">{registry}</Field>
      <Field label="Deployed on">
        <span aria-hidden="true">▲</span>
        <span className="cd-visually-hidden">{host}</span>
      </Field>
      <Field label="Source code">{source}</Field>
      <Field label="License"><a href={license.href}>{license.name}</a></Field>
      <Field label="Typeface"><a href={typeface.href}>{typeface.name}</a></Field>
      <Field label="Stack" wide>
        <ul>{stack.map(pkg => <li key={pkg}>{pkg}</li>)}</ul>
      </Field>
      <Field label="Analytics"><a href={analytics.href}>{analytics.name}</a></Field>
      <Field label="For agents">
        <ul>{agentFiles.map(file => <li key={file}>{file}</li>)}</ul>
      </Field>
      <Field label="Inspired by" wide>
        <ul className="jordan-metadata-inspirations">
          {inspirations.map(sourceName => <li key={sourceName}>{sourceName}</li>)}
        </ul>
      </Field>
      <Field label="Links">
        <nav aria-label="Footer links">
          <ul>
            <li><a href={projectsUrl}>Projects</a></li>
            <li><a href={githubProfile}>GitHub</a></li>
            <li><a href={`mailto:${email}`}>Email Jordan</a></li>
          </ul>
        </nav>
      </Field>
      <Field label="Approved by">
        <div className="jordan-metadata-approval">
          <FooterSignature />
          <span>{studioName}</span>
        </div>
      </Field>
    </dl>
    <div className="jordan-footer-hatch" aria-hidden="true" />
    <div className="jordan-footer-strip">
      <span>© 2026 {studioName}</span>
      <span>43.6532° N, 79.3832° W</span>
      <span className="jordan-footer-status">ALL SYSTEMS NOMINAL</span>
      <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
    </div>
  </footer>
}
