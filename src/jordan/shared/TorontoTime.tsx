import { useEffect, useState } from 'react'

const torontoClock = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Toronto', hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
})

export function TorontoTime() {
  const [date, setDate] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setDate(new Date()), 15000)
    return () => window.clearInterval(timer)
  }, [])
  return <time dateTime={date.toISOString()}>{torontoClock.format(date)}</time>
}
