import { useEffect, useState } from 'react'
import { RuledPanel } from './shared/Portfolio'

function greetingAt(date: Date) {
  const hour = date.getHours()
  if (hour < 5) return { title: 'Good evening', nextHour: 5 }
  if (hour < 12) return { title: 'Good morning', nextHour: 12 }
  if (hour < 18) return { title: 'Good afternoon', nextHour: 18 }
  return { title: 'Good evening', nextHour: 24 + 5 }
}

export function Intro() {
  const [greeting, setGreeting] = useState(() => greetingAt(new Date()).title)

  useEffect(() => {
    let timer: number
    function refresh() {
      window.clearTimeout(timer)
      if (document.hidden) return

      const now = new Date()
      const { title, nextHour } = greetingAt(now)
      setGreeting(title)
      const nextChange = new Date(now)
      nextChange.setHours(nextHour, 0, 0, 0)
      timer = window.setTimeout(refresh, nextChange.getTime() - now.getTime())
    }
    refresh()
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return <RuledPanel id="intro" title={greeting}>
    <ul className="jordan-intro-list">
      <li>I’m Jordan, an independent designer and engineer based in Toronto.</li>
      <li>I turn visual identities into websites and work alongside teams to build product interfaces and connect the tools they use.</li>
    </ul>
  </RuledPanel>
}
