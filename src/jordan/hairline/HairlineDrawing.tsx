import { useId, useLayoutEffect, useRef, type CSSProperties } from 'react'
import runtime from './vendor/kernel.js?hairline-kernel'
import type { HairlineFigure } from './types'

export function HairlineDrawing({ figure }: { figure: HairlineFigure }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const layerRef = useRef<SVGGElement>(null)
  const readRef = useRef<HTMLSpanElement>(null)
  const hatchId = `practice-hatch-${useId()}`

  useLayoutEffect(() => {
    const stage = stageRef.current
    const layer = layerRef.current
    const read = readRef.current
    if (!stage || !layer || !read) return

    runtime.inject(stage.ownerDocument)
    read.textContent = 'rest'
    const drawing = figure.mount({ stage, svg: layer, read }, figure.range[1])
    return () => drawing.destroy()
  }, [figure])

  return <div ref={stageRef} data-hairline={figure.name} role="img" aria-label={figure.means}
    style={{ '--practice-top-hatch': `url(#${hatchId})` } as CSSProperties}>
    <svg viewBox="0 0 400 320" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={hatchId} patternUnits="userSpaceOnUse" width="7" height="7">
          <rect width="7" height="7" className="ax-hatch-paper" />
          <path d="M-1 1L1 -1M-1 8L8 -1M6 8L8 6" className="ax-hatch-line" />
        </pattern>
      </defs>
      <g ref={layerRef} />
    </svg>
    <span ref={readRef} hidden data-hairline-read="" />
  </div>
}
