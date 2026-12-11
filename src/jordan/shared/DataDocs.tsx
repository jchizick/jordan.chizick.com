import {
  useEffect, useId, useMemo, useRef, useState,
  type CSSProperties, type KeyboardEvent, type ReactNode,
} from 'react'
import './data-docs.css'

export type ContributionLevel = 0 | 1 | 2 | 3 | 4
export type ContributionDay = { date: string; count: number; level?: ContributionLevel }
export type ContributionCalendarProps = {
  /** ISO calendar dates, YYYY-MM-DD. The last record for a repeated date wins. */
  days: readonly ContributionDay[]
  startDate?: string
  endDate?: string
  title?: string
  source?: { label: string; href: string }
  className?: string
}

const dayLength = 86_400_000
const monthLabel = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
const fullDate = new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const shortDate = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const formatNumber = new Intl.NumberFormat('en')
const levels = [0, 1, 2, 3, 4] as const

export function utcDay(iso: unknown) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return undefined
  const stamp = Date.parse(`${iso}T00:00:00Z`)
  return Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === iso ? stamp : undefined
}

function calendarDays(records: readonly ContributionDay[], startDate?: string, endDate?: string) {
  const byDay = new Map<number, ContributionDay>()
  let first: number | undefined
  let last: number | undefined
  for (const row of records) {
    const stamp = utcDay(row.date)
    if (stamp === undefined || !Number.isSafeInteger(row.count) || row.count < 0) continue
    byDay.set(stamp, row)
    first = first === undefined ? stamp : Math.min(first, stamp)
    last = last === undefined ? stamp : Math.max(last, stamp)
  }
  const start = utcDay(startDate) ?? first ?? utcDay(endDate)
  const end = utcDay(endDate) ?? last ?? start
  if (start === undefined || end === undefined || end < start) return null

  let max = 0
  for (const [stamp, row] of byDay) if (stamp >= start && stamp <= end) max = Math.max(max, row.count)
  const offset = new Date(start).getUTCDay()
  const weeks = Math.ceil(((end - start) / dayLength + 1 + offset) / 7)
  const monthStarts: { column: number; text: string }[] = []
  const cells = []
  let total = 0
  for (let stamp = start, i = 0; stamp <= end; stamp += dayLength, i++) {
    const date = new Date(stamp)
    const column = Math.floor((i + offset) / 7) + 1
    const value = byDay.get(stamp)
    const count = value?.count ?? 0
    const level = count === 0 ? 0 : value?.level ?? Math.ceil(4 * count / max)
    const label = `${formatNumber.format(count)} ${count === 1 ? 'contribution' : 'contributions'} on ${fullDate.format(date)}`
    cells.push({ date: date.toISOString().slice(0, 10), row: date.getUTCDay() + 2, column, level, label, count })
    total += count
    // A week belongs to the month of its first displayed day.
    if (stamp === start || date.getUTCDay() === 0) {
      const text = monthLabel.format(date)
      if (monthStarts.at(-1)?.text !== text) monthStarts.push({ column, text })
    }
  }
  const months = monthStarts.length > 1 ? monthStarts.filter(({ column }, index) => {
    const nextColumn = monthStarts[index + 1]?.column ?? weeks + 1
    return nextColumn - column >= 3
  }) : []
  return { cells, months, weeks, total, start, end }
}

type CellHint = { index: number; x: number; y: number }

export function ContributionCalendar({
  days, startDate, endDate, title = 'Contribution calendar', source, className = '',
}: ContributionCalendarProps) {
  const model = useMemo(() => calendarDays(days, startDate, endDate), [days, startDate, endDate])
  const id = useId()
  const figure = useRef<HTMLElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<string>()
  const [hint, setHint] = useState<CellHint | null>(null)
  const currentIndex = model?.cells.findIndex(cell => cell.date === selected) ?? -1
  const active = currentIndex < 0 ? (model?.cells.length ?? 0) - 1 : currentIndex

  // Align recent activity even when a hidden preview becomes visible or its width changes.
  useEffect(() => {
    const el = scroller.current
    if (!el || !model) return
    let previousWidth = -1
    function alignEnd() {
      if (!el || el.clientWidth === 0 || previousWidth === el.clientWidth) return
      previousWidth = el.clientWidth
      const button = el.querySelector<HTMLButtonElement>('button:focus')
      if (button) revealCell(el, button)
      else el.scrollLeft = el.scrollWidth
      setHint(null)
    }
    alignEnd()
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(alignEnd)
    observer?.observe(el)
    return () => observer?.disconnect()
  }, [model?.start, model?.end])

  function showHint(index: number, button: HTMLButtonElement) {
    const box = button.getBoundingClientRect()
    const parent = figure.current?.getBoundingClientRect()
    if (parent) setHint({ index, x: box.left + box.width / 2 - parent.left, y: box.top - parent.top })
  }

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!model || !scroller.current) return
    if (event.key === 'Escape') { setHint(null); return }
    const delta: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }
    let next: number
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = model.cells.length - 1
    else if (Object.hasOwn(delta, event.key)) next = Math.max(0, Math.min(model.cells.length - 1, index + delta[event.key]))
    else return
    event.preventDefault()
    const button = scroller.current.querySelector<HTMLButtonElement>(`[data-day-index="${next}"]`)
    if (!button) return
    revealCell(scroller.current, button)
    button.focus({ preventScroll: true })
    showHint(next, button)
  }

  const hovered = hint && model?.cells[hint.index]
  return (
    <figure ref={figure} className={`cd-data cd-contributions ${className}`} aria-label={title}>
      {model ? <>
        <span id={`${id}-keys`} className="cd-data-sr">Use the arrow keys to explore dates. Home and End jump to the first and last date.</span>
        <div className="cd-calendar-scroll" ref={scroller}
          onScroll={() => {
            const el = scroller.current
            if (!el) return
            const cell = el.querySelector<HTMLButtonElement>('button:focus-visible')
            if (cell && isCellVisible(el, cell)) showHint(Number(cell.dataset.dayIndex), cell)
            else setHint(null)
          }}>
          <div className="cd-calendar-grid" role="group" aria-label={title} aria-describedby={`${id}-keys`}
            style={{ '--cd-weeks': model.weeks } as CSSProperties}>
            {model.months.map(month => <span key={month.column} aria-hidden="true" className="cd-calendar-month"
              style={{ gridColumn: month.column, gridRow: 1 }}>{month.text}</span>)}
            {model.cells.map((cell, index) => (
              <button key={cell.date} type="button" className="cd-calendar-cell" data-level={cell.level}
                data-day-index={index} data-date={cell.date} data-count={cell.count}
                tabIndex={active === index ? 0 : -1} aria-label={cell.label}
                style={{ gridColumn: cell.column, gridRow: cell.row }}
                onKeyDown={event => move(event, index)}
                onFocus={event => { setSelected(cell.date); showHint(index, event.currentTarget) }}
                onBlur={() => setHint(null)}
                onPointerEnter={event => { if (event.pointerType !== 'touch') showHint(index, event.currentTarget) }}
                onPointerLeave={event => { if (!event.currentTarget.matches(':focus-visible')) setHint(null) }}
                onClick={event => { setSelected(cell.date); showHint(index, event.currentTarget) }} />
            ))}
          </div>
        </div>
        <figcaption className="cd-calendar-caption">
          <div><strong>{formatNumber.format(model.total)} {model.total === 1 ? 'contribution' : 'contributions'}</strong>
            <span className="cd-calendar-range">{shortDate.format(model.start)} – {shortDate.format(model.end)}</span>
            {source && <a href={source.href}>{source.label} <span aria-hidden="true">↗</span></a>}
          </div>
          <div className="cd-calendar-legend" aria-label="Contribution intensity from less to more">
            <span>Less</span>{levels.map(level => <i key={level} data-level={level} aria-hidden="true" />)}<span>More</span>
          </div>
        </figcaption>
        {hint && hovered && <span className="cd-calendar-tip" role="tooltip" style={{
          '--cd-tip-x': `${hint.x}px`, '--cd-tip-y': `${hint.y}px`,
        } as CSSProperties}>{hovered.label}</span>}
      </> : <figcaption className="cd-data-empty">No contribution dates available.</figcaption>}
    </figure>
  )
}

function isCellVisible(el: HTMLElement, cell: HTMLElement) {
  const bounds = el.getBoundingClientRect()
  const box = cell.getBoundingClientRect()
  return box.left >= bounds.left && box.right <= bounds.right
}

function revealCell(el: HTMLElement, cell: HTMLElement) {
  const bounds = el.getBoundingClientRect()
  const box = cell.getBoundingClientRect()
  if (box.left < bounds.left + 4) el.scrollLeft += box.left - bounds.left - 4
  else if (box.right > bounds.right - 4) el.scrollLeft += box.right - bounds.right + 4
}

export type CommunityMetric = { label: string; value: string | number; href?: string }
export type CommunityMetricsProps = { metrics: readonly CommunityMetric[]; label?: string; className?: string }

export function CommunityMetrics({ metrics, label = 'Community metrics', className = '' }: CommunityMetricsProps) {
  return (
    <dl className={`cd-data cd-metrics ${className}`} aria-label={label}>
      {metrics.map((item, i) => (
        <div key={`${i}-${item.label}`} className="cd-metric">
          <dt>{item.label}</dt>
          <dd>{item.href ? <a href={item.href}>{item.value}<span aria-hidden="true">↗</span></a> : item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export type ResumeEntry = {
  id: string
  kind: string
  title: string
  organization?: string
  period: string
  details?: ReactNode
  tags?: readonly string[]
  defaultOpen?: boolean
}
export type ResumeTimelineProps = { entries: readonly ResumeEntry[]; label?: string; className?: string }

export function ResumeTimeline({ entries, label = 'Résumé timeline', className = '' }: ResumeTimelineProps) {
  return (
    <ol className={`cd-data cd-resume ${className}`} aria-label={label}>
      {entries.map(entry => {
        const hasDetails = entry.details != null || !!entry.tags?.length
        const header = <>
          <span className="cd-resume-marker" aria-hidden="true" />
          <span className="cd-resume-text"><span className="cd-resume-kind">{entry.kind}</span>
            <strong>{entry.title}</strong>{entry.organization && <span className="cd-resume-org">{entry.organization}</span>}
          </span>
          <span className="cd-resume-period">{entry.period}</span>
          {hasDetails && <span className="cd-resume-chevron" aria-hidden="true">⌄</span>}
        </>
        return <li key={entry.id}>
          {hasDetails ? <details open={entry.defaultOpen}>
            <summary>{header}</summary>
            <div className="cd-resume-body">{entry.details}
              {!!entry.tags?.length && <ul className="cd-resume-tags" aria-label="Skills and topics">
                {entry.tags.map((tag, i) => <li key={i}>{tag}</li>)}
              </ul>}
            </div>
          </details> : <div className="cd-resume-static">{header}</div>}
        </li>
      })}
    </ol>
  )
}

export type SectionLink = { id: string; label: string; depth?: number }
export type SectionNavigatorProps = { sections: readonly SectionLink[]; label?: string; className?: string }

export function SectionNavigator({ sections, label = 'On this page', className = '' }: SectionNavigatorProps) {
  const listId = useId()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const targets = sections.map(section => document.getElementById(section.id)).filter(el => el !== null)
    let frame: number | null = null
    function update() {
      frame = null
      let current = targets[0]
      for (const target of targets) {
        if (!target.getClientRects().length) continue
        const inset = parseFloat(getComputedStyle(target).scrollMarginTop) || 72
        if (target.getBoundingClientRect().top <= inset + 4) current = target
        else break
      }
      // At the end of the page, a heading can run out of room to reach the header.
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        const fragment = window.location.hash.slice(1)
        const linked = targets.find(target => encodeURIComponent(target.id) === fragment)
        for (const target of [linked, targets.at(-1)]) {
          if (!target) continue
          const bounds = target.getBoundingClientRect()
          const inset = parseFloat(getComputedStyle(target).scrollMarginTop) || 72
          if (bounds.height > 0 && bounds.top >= inset - 2 && bounds.top < window.innerHeight) {
            current = target
            break
          }
        }
      }
      setActive(current?.id ?? '')
    }
    function schedule() { if (frame === null) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    return () => {
      if (frame !== null) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
    }
  }, [sections])

  if (!sections.length) return null
  return (
    <nav className={`cd-data cd-section-index ${className}`} aria-label={label}
      onKeyDown={e => {
        if (e.key === 'Escape' && open && toggle.current?.getClientRects().length) {
          setOpen(false)
          toggle.current.focus()
        }
      }}>
      <div className="cd-index-title">{label}</div>
      <button className="cd-index-toggle" type="button" aria-expanded={open} aria-controls={listId}
        ref={toggle} onClick={() => setOpen(value => !value)}>{label}<span aria-hidden="true">⌄</span></button>
      <ul className="cd-index-links" id={listId} data-open={open}>
        {sections.map(section => <li key={section.id} style={{ '--cd-depth': Math.max(0, (section.depth ?? 1) - 1) } as CSSProperties}>
          <a href={`#${encodeURIComponent(section.id)}`} aria-current={active === section.id ? 'location' : undefined}
            onClick={() => { setOpen(false); setActive(section.id) }}>{section.label}</a>
        </li>)}
      </ul>
    </nav>
  )
}
