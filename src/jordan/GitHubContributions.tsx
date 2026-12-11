import { useEffect, useState } from 'react'
import { ContributionCalendar, utcDay, type ContributionDay } from './shared/DataDocs'
import { githubAccount, githubProfile } from './github'
import calendar from './github-calendar.json'

const feed = `https://github-contributions-api.jogruber.de/v4/${githubAccount}?y=last`
const cacheKey = `jordan:github-contributions:v1:${githubAccount}`
const oneDay = 86_400_000
type Snapshot = { updatedAt: number; days: ContributionDay[] }

// GitHub pads the rolling year to week boundaries.
function validDays(rows: unknown): rows is ContributionDay[] {
  if (!Array.isArray(rows) || rows.length < 365 || rows.length > 54 * 7) return false
  const dates = new Set<number>()
  for (const row of rows) {
    const date = utcDay(row?.date)
    if (date === undefined || !Number.isSafeInteger(row.count) || row.count < 0 ||
        !Number.isInteger(row.level) || row.level < 0 || row.level > 4) return false
    dates.add(date)
  }
  return dates.size === rows.length && Math.max(...dates) - Math.min(...dates) === (dates.size - 1) * oneDay
}

if (!validDays(calendar.days)) throw new Error('Invalid bundled contribution calendar')
const bundled: Snapshot = { updatedAt: calendar.updatedAt, days: calendar.days }

function readSnapshot(): Snapshot {
  try {
    const stored = localStorage.getItem(cacheKey)
    if (!stored) return bundled
    const value = JSON.parse(stored)
    if (Number.isSafeInteger(value?.updatedAt) && value.updatedAt > bundled.updatedAt &&
        value.updatedAt <= Date.now() && validDays(value.days)) return value
  } catch { /* Storage can be unavailable or contain an older format. */ }
  return bundled
}

async function fetchSnapshot(): Promise<Snapshot> {
  const response = await fetch(feed, { signal: AbortSignal.timeout(10_000) })
  if (!response.ok) throw new Error('GitHub activity is unavailable')
  const payload = await response.json()
  if (!validDays(payload?.contributions)) throw new Error('Invalid contribution calendar')
  const snapshot = { updatedAt: Date.now(), days: payload.contributions }
  try { localStorage.setItem(cacheKey, JSON.stringify(snapshot)) } catch { /* Render even if storage is full. */ }
  return snapshot
}

let pending: Promise<Snapshot> | undefined

export function GitHubContributions() {
  const [snapshot, setSnapshot] = useState(readSnapshot)

  useEffect(() => {
    if (snapshot !== bundled && Date.now() - snapshot.updatedAt < oneDay) return
    let mounted = true
    pending ??= fetchSnapshot().finally(() => { pending = undefined })
    pending.then(
      next => { if (mounted) setSnapshot(next) },
      () => { /* Keep the timestamp and days of the last successful snapshot. */ },
    )
    return () => { mounted = false }
  }, [snapshot])

  return <div className="jordan-calendar-frame">
    <ContributionCalendar days={snapshot.days} title="Jordan’s GitHub contributions over the last year" />
    <p className="jordan-calendar-status">
      Last updated <time dateTime={new Date(snapshot.updatedAt).toISOString()}>
        {new Date(snapshot.updatedAt).toLocaleDateString('en', { dateStyle: 'medium' })}
      </time>. <a href={githubProfile}>View on GitHub ↗</a>
    </p>
  </div>
}
