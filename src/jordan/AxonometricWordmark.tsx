import { useEffect, useId, useRef } from 'react'
import { axonometricLetters } from './axonometric-letters'
import { bindAxonometricLight } from './axonometric-light'
import './axonometric-wordmark.css'

// The viewBox and construction points share the coordinates of the source drawing.
const groundCorners = [[626, 560], [857, 556], [1063, 563], [1292, 562], [1524, 563]]

export function AxonometricWordmark() {
  const id = useId()
  const stage = useRef<HTMLDivElement>(null)
  const light = useRef<SVGRadialGradientElement>(null)
  const hatchFill = `url(#${id}-hatch)`
  const edgeLight = `url(#${id}-light)`

  useEffect(() => {
    if (stage.current && light.current) return bindAxonometricLight(stage.current, light.current)
  }, [])

  function face(path: string, surface: 'front' | 'side' | 'top') {
    return <g key={path}>
      <path d={path} className={`jordan-axon-face jordan-axon-${surface}`}
        fill={surface === 'top' ? hatchFill : undefined} fillRule="evenodd" />
      <path d={path} className="jordan-axon-light" stroke={edgeLight} fill="none" />
    </g>
  }

  return <div ref={stage} className="jordan-axon" aria-hidden="true">
    <svg viewBox="552 162 1379 454" focusable="false">
      <defs>
        <pattern id={`${id}-hatch`} patternUnits="userSpaceOnUse" width="11" height="11">
          <rect width="11" height="11" className="jordan-axon-top-paper" />
          <path d="M-2 2L2 -2M-1 12L12 -1M9 13L13 9" className="jordan-axon-hatching" />
        </pattern>
        <radialGradient id={`${id}-light`} ref={light} gradientUnits="userSpaceOnUse" cx="1242" cy="385" r="220">
          <stop stopColor="currentColor" stopOpacity=".75" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="jordan-axon-guides">
        {groundCorners.map(([x, y]) => <path key={x} transform={`translate(${x} ${y})`}
          d="M-124 -72L65 37M-55 32L194 -112" />)}
        <path d="M1630 490L1787 581M1734 574L1977 434
          M504 332L781 172M504 276L684 380M717 261L817 203
          M895 179L1035 260M1148 196L1262 262M1361 174L1485 246M1572 178L1706 256
          M1680 299L1930 155M1829 155L1980 242M1927 216L1980 185M1926 451L1980 482" />
      </g>
      <g strokeLinejoin="round">
        {axonometricLetters.map(glyph => <g key={glyph.letter}>
          {glyph.sides.map(path => face(path, 'side'))}
          {glyph.tops.map(path => face(path, 'top'))}
          {face(glyph.front, 'front')}
        </g>)}
      </g>
      <g className="jordan-axon-notes">
        <text x="567" y="191">ISO_30°</text>
        <path d="M1610 201L1688 156M1624 207L1669 232M1662 171Q1670 198 1662 220
          M1657 183L1662 171L1669 181M1657 208L1662 220L1669 210" />
        <text x="1678" y="201">30°</text>
        <text x="1917" y="602" textAnchor="end">AXONOMETRIC / EXTRUSION</text>
      </g>
    </svg>
  </div>
}
