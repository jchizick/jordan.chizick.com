import { useId, useRef, type ComponentType, type PointerEvent } from 'react'
import { motionPreferences } from '../shared/svg-motion'
import './drawings.css'

type DrawingProps = { hatchId: string }

export function PracticeDrawing({ drawing: Drawing }: { drawing: ComponentType<DrawingProps> }) {
  const id = useId()
  const hatchId = `hatch-${id}`
  const objectId = `object-${id}`
  const maskId = `edges-${id}`
  const lightId = `light-${id}`
  const light = useRef<SVGRadialGradientElement>(null)

  function clearLight(event: PointerEvent<SVGSVGElement>) {
    event.currentTarget.removeAttribute('data-lit')
  }

  function moveLight(event: PointerEvent<SVGSVGElement>) {
    const { reduce, hover } = motionPreferences(window)
    if (event.pointerType === 'touch' || reduce.matches || !hover.matches) {
      clearLight(event)
      return
    }
    const svg = event.currentTarget
    const matrix = svg.getScreenCTM()
    if (!matrix || !light.current) return
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    light.current.setAttribute('cx', String(point.x))
    light.current.setAttribute('cy', String(point.y))
    svg.setAttribute('data-lit', '')
  }

  return <svg className="practice-drawing" viewBox="0 0 320 260" width="320" height="260"
    aria-hidden="true" focusable="false" onPointerEnter={moveLight} onPointerMove={moveLight}
    onPointerLeave={clearLight} onPointerCancel={clearLight}>
    <defs>
      <pattern id={hatchId} patternUnits="userSpaceOnUse" width="8" height="8">
        <path d="M-1 1 1-1 M0 8 8 0 M7 9 9 7" fill="none" stroke="var(--practice-hatch)" strokeWidth=".9" />
      </pattern>
      <g id={objectId} fill="none" stroke="var(--practice-edge)" strokeWidth="1.15"
        strokeLinecap="round" strokeLinejoin="round">
        <Drawing hatchId={hatchId} />
      </g>
      <radialGradient id={lightId} ref={light} gradientUnits="userSpaceOnUse" cx="160" cy="130" r="66">
        <stop stopColor="var(--cd-foreground)" />
        <stop offset=".38" stopColor="var(--cd-foreground)" stopOpacity=".7" />
        <stop offset="1" stopColor="var(--cd-foreground)" stopOpacity="0" />
      </radialGradient>
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="260">
        <use href={`#${objectId}`} className="practice-edge-mask" />
      </mask>
    </defs>
    <use href={`#${objectId}`} />
    <rect className="practice-glint" width="320" height="260" fill={`url(#${lightId})`} mask={`url(#${maskId})`} />
  </svg>
}
