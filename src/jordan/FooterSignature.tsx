import { useLayoutEffect, useRef, useState } from 'react'
import { signatureStrokes } from './signature-strokes'

export function FooterSignature() {
  const signature = useRef<HTMLSpanElement>(null)
  const [state, setState] = useState<'waiting' | 'writing' | 'signed'>('signed')

  useLayoutEffect(() => {
    const element = signature.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!element || motion.matches || typeof IntersectionObserver !== 'function') return

    setState('waiting')
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.intersectionRatio >= 0.5)) {
        observer.disconnect()
        setState(previous => previous === 'waiting' ? 'writing' : previous)
      }
    }, { threshold: 0.5 })
    observer.observe(element)

    const finish = () => {
      observer.disconnect()
      setState('signed')
    }
    motion.addEventListener('change', finish, { once: true })
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', finish)
    }
  }, [])

  let elapsed = 0
  return <span ref={signature} className="jordan-metadata-signature" data-state={state} aria-hidden="true">
    {state === 'writing' && <svg viewBox="118 127 638 360" focusable="false" fill="none"
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      {signatureStrokes.map(({ d, width, duration }, index) => {
        const style = { animationDelay: `${elapsed}ms`, animationDuration: `${duration}ms` }
        elapsed += duration
        return <path key={d} d={d} strokeWidth={width} pathLength="1" style={style}
          onAnimationEnd={index === signatureStrokes.length - 1 ? () => setState('signed') : undefined} />
      })}
    </svg>}
  </span>
}
