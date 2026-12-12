import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { bindAxonometricLight } from '../axonometric-light'
import { observePlateWidth } from './observePlateWidth'
import './drafting-plate.css'

const gridPitch = 1900 / 22

export type PlateTreatment = 'current' | 'wide-hatch' | 'tonal'

// The sheet's construction axes use the same registration as the traced parts.
const guides = `
  M384 422V1605 M1664 422V1605 M1024 152V1898
  M232 745L1179 198 M1816 745L869 198
  M232 870L384 958 M1816 870L1664 958 M232 1024L384 1111 M1816 1024L1664 1111
  M232 1198L384 1111 M1816 1198L1664 1111 M469 1640L645 1540 M1579 1640L1403 1540
  M232 1301L1179 1850 M1816 1301L869 1850
`

interface DraftingPlateProps {
  projections: string
  children: ReactNode
  treatment?: PlateTreatment | 'adaptive'
}

export function DraftingPlate({ projections, children, treatment: requestedTreatment = 'current' }: DraftingPlateProps) {
  const id = useId()
  const stage = useRef<HTMLDivElement>(null)
  const light = useRef<SVGRadialGradientElement>(null)
  const [adaptiveTreatment, setAdaptiveTreatment] = useState<'wide-hatch' | 'current'>('current')
  const treatment = requestedTreatment === 'adaptive' ? adaptiveTreatment : requestedTreatment
  const hatch = `url(#${id}-hatch)`
  const hatchPitch = treatment === 'wide-hatch' ? 34 : 17
  const hatchLines = `
    M-1 1L1 -1
    M-1 ${hatchPitch + 1}L${hatchPitch + 1} -1
    M${hatchPitch - 1} ${hatchPitch + 1}L${hatchPitch + 1} ${hatchPitch - 1}
  `

  useLayoutEffect(() => {
    if (requestedTreatment === 'adaptive' && stage.current) {
      return observePlateWidth(stage.current, pixels => setAdaptiveTreatment(pixels < 300 ? 'wide-hatch' : 'current'))
    }
  }, [requestedTreatment])

  useEffect(() => {
    if (stage.current && light.current) return bindAxonometricLight(stage.current, light.current)
  }, [])

  return <div ref={stage} className="drafting-plate" data-treatment={treatment} aria-hidden="true"
    style={{ '--plate-hatch': hatch, '--plate-hatch-reflected': `url(#${id}-reverse)` } as CSSProperties}>
    <svg viewBox="0 0 2048 2048" focusable="false">
      <defs>
        <pattern id={`${id}-grid`} x="74" y="74" width={gridPitch} height={gridPitch} patternUnits="userSpaceOnUse">
          <path className="plate-gridline" d={`M0 0H${gridPitch}M0 0V${gridPitch}`} />
        </pattern>
        <pattern id={`${id}-hatch`} width={hatchPitch} height={hatchPitch} patternUnits="userSpaceOnUse">
          <rect width={hatchPitch} height={hatchPitch} className="plate-hatch-ground" />
          <path d={hatchLines} className="plate-hatch-line" />
        </pattern>
        <pattern id={`${id}-reverse`} href={`#${id}-hatch`} patternTransform="translate(2048) scale(-1 1)" />
        <g id={`${id}-object`}>{children}</g>
        <path id={`${id}-projections`} d={projections} />
        <mask id={`${id}-edge-mask`} x="0" y="0" width="2048" height="2048" maskUnits="userSpaceOnUse">
          <use href={`#${id}-object`} className="plate-edge-mask" />
        </mask>
        <radialGradient id={`${id}-light`} ref={light} gradientUnits="userSpaceOnUse" cx="1024" cy="1024" r="385">
          <stop stopColor="currentColor" stopOpacity=".8" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path className="plate-guides" d={guides} />
      <use href={`#${id}-object`} className="plate-object" />
      <g className="plate-guides">
        <use href={`#${id}-projections`} />
        <use href={`#${id}-projections`} transform="translate(2048) scale(-1 1)" />
      </g>
      <rect className="plate-frame" x="74" y="74" width="1900" height="1900" fill={`url(#${id}-grid)`} />
      <rect className="plate-light" width="2048" height="2048" fill={`url(#${id}-light)`} mask={`url(#${id}-edge-mask)`} />
    </svg>
  </div>
}
