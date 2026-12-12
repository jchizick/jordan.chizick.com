import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from 'react'
import './portfolio.css'

export interface RuledPanelProps {
  title: string
  children: ReactNode
  count?: number
  description?: string
  id?: string
}

export function RuledPanel({ title, children, count, description, id }: RuledPanelProps) {
  const titleId = useId()
  return (
    <section className="cd-pf-panel" id={id} aria-labelledby={titleId}>
      <header><h2 id={titleId}>{title}{count != null && <sup>({count})</sup>}</h2></header>
      {description && <p className="cd-pf-panel-description">{description}</p>}
      <div className="cd-pf-panel-content">{children}</div>
    </section>
  )
}

function useVisibleMotion(ref: RefObject<HTMLElement | null>, desktopOnly = false, enabled = true) {
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!ref.current || !enabled || typeof IntersectionObserver !== 'function') return
    const query = window.matchMedia(`(prefers-reduced-motion: no-preference)${desktopOnly ? ' and (min-width: 40rem)' : ''}`)
    let visible = false
    const update = () => setRunning(visible && query.matches && !document.hidden)
    const observer = new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting
      update()
    })
    observer.observe(ref.current)
    query.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      query.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [ref, desktopOnly, enabled])
  return running
}

export interface ProfileCoverProps {
  name: string
  tagline: string | readonly string[]
  avatar: ReactNode
  mark: ReactNode
  markLayout?: 'drawing' | 'banner'
  markHint?: string
  headingLevel?: 1 | 2
  fullBleed?: boolean
}

function DimensionLine({ vertical = false, label }: { vertical?: boolean; label?: string }) {
  const arrow = vertical
    ? <svg width="7" height="9" viewBox="0 0 7 9" focusable="false"><polygon points="3.5,.5 6.5,8.5 .5,8.5" /></svg>
    : <svg width="9" height="7" viewBox="0 0 9 7" focusable="false"><polygon points=".5,3.5 8.5,.5 8.5,6.5" /></svg>

  return <span className="cd-pf-dimension-line" data-vertical={vertical} aria-hidden="true">
    {arrow}<i />
    {label && <><span className="cd-pf-dimension-value">{label}</span><i /></>}
    {arrow}
  </span>
}

export function ProfileCover({ name, tagline, avatar, mark, markLayout = 'drawing', markHint, headingLevel = 1, fullBleed = false }: ProfileCoverProps) {
  const ref = useRef<HTMLElement>(null)
  const titleId = useId()
  const taglines = typeof tagline === 'string' ? [tagline] : tagline
  const [index, setIndex] = useState(0)
  const running = useVisibleMotion(ref, true)
  const count = taglines.length
  useEffect(() => {
    if (!running || count < 2) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % count), 3000)
    return () => clearInterval(timer)
  }, [count, running])
  const Title = headingLevel === 1 ? 'h1' : 'h2'
  return (
    <section ref={ref} className="cd-pf-cover" data-full-bleed={fullBleed} data-mark-layout={markLayout} aria-labelledby={titleId}>
      <div className="cd-pf-ruler" aria-hidden="true"><DimensionLine label={fullBleed ? '768' : '100%'} /></div>
      <div className="cd-pf-profile-grid">
        {markLayout === 'banner' ? <div className="cd-pf-banner">{mark}</div> : <figure className="cd-pf-drawing">
          <div className="cd-pf-projection" aria-hidden="true" />
          {mark}
          <svg className="cd-pf-angle" aria-hidden="true" viewBox="0 0 84 62">
            <path d="M2 9h65M2 9l54 31M51 9a49 49 0 0 1-6.7 24.5M48.8 13 51 9l2 4M44.3 28.5l0 5 4.5-2" />
            <text x="54" y="31">30°</text>
          </svg>
          {markHint && <span className="cd-pf-drawing-hint" aria-hidden="true"><span>↶</span>{markHint}</span>}
        </figure>}
        <div className="cd-pf-avatar-cell">
          <span className="cd-pf-diameter" aria-hidden="true"><DimensionLine vertical label="Ø160" /></span>
          <div className="cd-pf-avatar">{avatar}</div>
        </div>
        <div className="cd-pf-profile-type">
          <Title id={titleId}>{name}</Title>
          {count > 0 && <p>{taglines[index % count]}</p>}
        </div>
      </div>
      <div className="cd-pf-profile-hatch" aria-hidden="true">
        <span className="cd-pf-hatch-measure">
          <DimensionLine vertical />
          <span className="cd-pf-dimension-value">32</span>
        </span>
      </div>
    </section>
  )
}

const iconPaths = {
  work: 'M3.5 8h17v12h-17zM8 8V5h8v3M4 12.5l8 2 8-2',
  location: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  time: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 6v6l4 2',
  email: 'M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7',
  phone: 'M6 3.5h3l1.4 4.8-2.6 1.8c1.1 2.6 3.3 4.8 5.9 5.9l1.8-2.5 4.8 1.4v3c0 1.7-1.4 2.6-3 2.4C10 19 5 14 3.7 6.5c-.3-1.6.6-3 2.3-3Z',
  studio: 'm2.5 8 9.5-5 9.5 5-9.5 5zM3 12l9 4.7 9-4.7M3 16l9 4.7 9-4.7',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5m-2-14-4 18',
  link: 'm9 15 6-6m-5.3-3.5 2.1-2.1A4.8 4.8 0 0 1 18.6 10l-2.1 2.1m-2.2 6.4-2.1 2.1A4.8 4.8 0 0 1 5.4 14l2.1-2.1',
  github: 'M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.11.79-.25.79-.55v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.1-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.77 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.12 3.04.73.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.13v3.16c0 .31.2.66.79.55A11.5 11.5 0 0 0 12 .5Z',
  linkedin: 'M3 8.2h3.65V21H3ZM4.83 2.2a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM9 8.2h3.5v1.75h.05c.49-.94 1.68-2.06 3.65-2.06 3.86 0 4.8 2.34 4.8 5.59V21h-3.66v-6.69c0-1.61-.13-3.26-2.16-3.26-2.04 0-2.53 1.55-2.53 3.16V21H9Z',
  copy: 'M8 8h12v13H8zM16 5V3H4v13h2',
  x: 'M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.3l8.2-9.4L2.8 2H9l4.6 6.7L18.9 2ZM17.9 20h1.8L8 3.9H6.1L17.9 20Z',
}
export type ContactIcon = keyof Omit<typeof iconPaths, 'copy'> | 'available'
function Icon({ name }: { name: ContactIcon | 'copy' }) {
  if (name === 'available') return <span className="cd-pf-available-dot" aria-hidden="true" />
  const solid = name === 'github' || name === 'linkedin' || name === 'x'
  return <svg viewBox="0 0 24 24" fill={solid ? 'currentColor' : 'none'} stroke={solid ? 'none' : 'currentColor'}
    strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={iconPaths[name]} /></svg>
}

export interface ContactItem {
  label: string
  value: ReactNode
  icon: ContactIcon
  href?: string
  copyValue?: string
}
export interface ContactLink { label: string; href: string; icon: ContactIcon }

export function SocialLinks({ label, links }: { label: string; links: readonly ContactLink[] }) {
  return <nav aria-label={label} className="cd-pf-social">
    {links.map(link => <a key={link.label} href={link.href} title={link.label} aria-label={link.label}><Icon name={link.icon} /></a>)}
  </nav>
}

export interface ContactGridProps {
  id?: string
  items: readonly ContactItem[]
  links?: readonly ContactLink[]
  label?: string
  secondary?: { items: readonly ContactItem[]; artwork: ReactNode }
}

export function ContactGrid({ id, items, links = [], label = 'Contact', secondary }: ContactGridProps) {
  const [notice, setNotice] = useState('')
  const [manual, setManual] = useState<{ label: string; value: string } | null>(null)
  const fallback = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (manual) { fallback.current?.focus(); fallback.current?.select() }
  }, [manual])
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 2300)
    return () => clearTimeout(timer)
  }, [notice])
  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setManual(null)
      setNotice(`${label} copied.`)
    } catch {
      setManual({ label, value })
      setNotice('Use your device’s copy command.')
    }
  }
  function details(rows: readonly ContactItem[]) {
    return <dl>
        {rows.map(item => (
          <div className="cd-pf-contact-row" key={item.label}>
            <dt title={item.label}><Icon name={item.icon} /><span className="cd-pf-sr">{item.label}</span></dt>
            <dd>{item.href ? <a href={item.href}>{item.value}</a> : item.value}</dd>
            {item.copyValue != null && (
              <button type="button" className="cd-pf-copy" title={`Copy ${item.label}`} aria-label={`Copy ${item.label}`}
                onClick={() => void copy(item.label, item.copyValue!)}><Icon name="copy" /></button>
            )}
          </div>
        ))}
    </dl>
  }
  return (
    <section id={id} aria-label={label} className="cd-pf-contact">
      {secondary ? <div className="cd-pf-contact-columns">
        {details(items)}
        <div className="cd-pf-contact-aside">
          {details(secondary.items)}
          {secondary.artwork}
        </div>
      </div> : details(items)}
      {links.length > 0 && <SocialLinks label={`${label} links`} links={links} />}
      <div className="cd-pf-contact-feedback">
        {manual && <label>{manual.label}<input ref={fallback} value={manual.value} readOnly onFocus={e => e.target.select()} /><button type="button" onClick={() => setManual(null)}>Done</button></label>}
        <span role="status">{notice}</span>
      </div>
    </section>
  )
}

export interface SponsorItem { name: string; href: string; mark?: ReactNode }
export interface SponsorStripProps { items: readonly SponsorItem[]; label?: string }
export function SponsorStrip({ items, label = 'Sponsors' }: SponsorStripProps) {
  if (!items.length) return null
  return <ul className="cd-pf-sponsors" aria-label={label}>{items.map(item => (
    <li key={item.name}><a href={item.href}>{item.mark && <span aria-hidden="true">{item.mark}</span>}{item.name}</a></li>
  ))}</ul>
}

export interface Testimonial { name: string; role: string; quote: string; avatar?: ReactNode }
export interface TestimonialsProps { items: readonly Testimonial[]; label?: string }
function Quote({ item }: { item: Testimonial }) {
  return <figure className="cd-pf-quote"><blockquote>“{item.quote}”</blockquote><figcaption>
    <span className="cd-pf-author-badge" aria-hidden="true">{item.avatar ?? item.name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('')}</span>
    <span><strong>{item.name}</strong><small>{item.role}</small></span>
  </figcaption></figure>
}

export function Testimonials({ items, label = 'Testimonials' }: TestimonialsProps) {
  const ref = useRef<HTMLElement>(null)
  const visible = useVisibleMotion(ref, true, items.length > 0)
  const [paused, setPaused] = useState(false)
  const extra = items.slice(2)
  if (!items.length) return null
  return (
    <section ref={ref} className="cd-pf-testimonials" aria-label={label} data-playing={visible && !paused}>
      <div className="cd-pf-featured-quotes">{items.slice(0, 2).map(item => <Quote key={item.name} item={item} />)}</div>
      {extra.length > 0 && <div className="cd-pf-more-quotes">
        {[0, 1].map(lane => {
          const quotes = extra.filter((_, i) => i % 2 === lane)
          if (!quotes.length) return null
          return <div className="cd-pf-quote-lane" key={lane} data-reverse={lane === 1}>
            {[false, true].map(duplicate => <div className="cd-pf-quote-set" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {quotes.map(item => <Quote key={item.name} item={item} />)}
            </div>)}
          </div>
        })}
        <button className="cd-pf-motion-control" type="button" aria-pressed={paused} onClick={() => setPaused(p => !p)}>
          {paused ? 'Resume scrolling' : 'Pause scrolling'}
        </button>
      </div>}
    </section>
  )
}

export interface RegistryItem {
  name: string
  href: string
  status?: 'new' | 'updated'
  /** Decorative illustration paired with the visible item name. */
  preview?: ReactNode
  metadata?: string
  description?: string
}
export type RegistryPresentation = 'components' | 'blocks' | 'articles'
export interface RegistryIndexProps {
  items: readonly RegistryItem[]
  label?: string
  presentation?: RegistryPresentation
}
export function RegistryIndex({ items, presentation = 'components', label }: RegistryIndexProps) {
  if (!items.length) return null
  const listLabel = label ?? { components: 'Components', blocks: 'Blocks', articles: 'Articles' }[presentation]
  const expanded = presentation !== 'components'
  return <ul className="cd-pf-registry" data-presentation={presentation} aria-label={listLabel}>{items.map(item => (
    <li key={item.name}><a href={item.href}>
      {expanded && item.preview != null && <span className="cd-pf-registry-preview" aria-hidden="true">{item.preview}</span>}
      <span className="cd-pf-registry-caption">
        {expanded && item.metadata && <small>{item.metadata}</small>}
        <span className="cd-pf-registry-name">{item.name}
          {item.status && <span className="cd-pf-registry-dot" data-status={item.status} title={item.status}><span className="cd-pf-sr">{item.status}</span></span>}
        </span>
        {expanded && item.description && <span className="cd-pf-registry-description">{item.description}</span>}
      </span>
    </a></li>
  ))}</ul>
}

export interface StackTool { name: string; href?: string }
export interface StackGroup { label: string; tools: readonly StackTool[] }
export interface StackGroupsProps { groups: readonly StackGroup[]; label?: string }
export function StackGroups({ groups, label = 'Technology stack' }: StackGroupsProps) {
  if (!groups.length) return null
  return <dl className="cd-pf-stack" aria-label={label}>{groups.map(group => (
    <div key={group.label}><dt>{group.label}</dt><dd><ul>{group.tools.map(tool => (
      <li key={tool.name}>{tool.href ? <a href={tool.href}>{tool.name}</a> : <span>{tool.name}</span>}</li>
    ))}</ul></dd></div>
  ))}</dl>
}

export interface MetadataItem { label: string; value: ReactNode }
export interface MetadataFooterProps { items: readonly MetadataItem[]; label?: string }
export function MetadataFooter({ items, label = 'Project metadata' }: MetadataFooterProps) {
  if (!items.length) return null
  return <footer className="cd-pf-footer" aria-label={label}><dl>{items.map(item => (
    <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
  ))}</dl></footer>
}
