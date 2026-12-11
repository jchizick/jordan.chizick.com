type Point = [number, number, number]
type Pair = [number, number]

const cosine = Math.sqrt(3) / 2

function project([x, y, z]: Point): Pair {
  return [158 + cosine * (x + y), 185 + (x - y) / 2 - z]
}

function outline(points: Point[], close = true) {
  return points.map((p, i) => (i ? 'L' : 'M') + project(p).map(n => n.toFixed(2)).join(' ')).join('') + (close ? 'Z' : '')
}

// Local axes of the drawing planes, expressed in the shared 30° projection.
function plane(origin: Point, u: Point, v: Point) {
  const [x, y] = project(origin)
  return `matrix(${cosine * (u[0] + u[1])} ${(u[0] - u[1]) / 2 - u[2]} ${cosine * (v[0] + v[1])} ${(v[0] - v[1]) / 2 - v[2]} ${x} ${y})`
}

const alongX: Point = [1, 0, 0]
const alongY: Point = [0, 1, 0]
const up: Point = [0, 0, 1]

function Box({ at: [x, y, z], size: [w, d, h] }: { at: Point; size: Point }) {
  const a: Point = [x, y, z + h], b: Point = [x + w, y, z + h]
  const c: Point = [x + w, y + d, z + h], e: Point = [x, y + d, z + h]
  return <>
    <path className="pa-left" d={outline([a,b,[x+w,y,z],[x,y,z]])} />
    <path className="pa-right" d={outline([b,c,[x+w,y+d,z],[x+w,y,z]])} />
    <path className="pa-face" d={outline([a,b,c,e])} />
  </>
}

function Shaft({ x, end, y, z, r }: { x: number; end: number; y: number; z: number; r: number }) {
  const t = r / Math.sqrt(2)
  const a: Point = [x,y+t,z+t], b: Point = [end,y+t,z+t]
  const c: Point = [end,y-t,z-t], d: Point = [x,y-t,z-t]
  return <>
    <g transform={plane([x,y,z], alongY, up)}><circle className="pa-left" r={r} /></g>
    <path className="pa-left" style={{ stroke: 'none' }} d={outline([a,b,c,d])} />
    <path d={outline([a,b], false) + outline([c,d], false)} />
    <g transform={plane([end,y,z], alongY, up)}><circle className="pa-face" r={r} /></g>
  </>
}

// The near cheek's opening is an actual cutout. Both links and their bearings
// remain visible through the frame as a result.
const casting = 'M-43 10H51L48 16 39 20 39 55 36 74 31 78 27 74 24 53 19 40 11 35-6 34-17 27-34 21-43 17Z'
const opening = 'M-21 19-8 23 5 29 14 29 20 32 18 22 8 17-12 16Z'

function Cheek({ x, hatchId }: { x: number; hatchId: string }) {
  return <>
    <g transform={plane([x-3,0,0], alongY, up)}>
      <path className="pa-left" fillRule="evenodd" d={casting + opening} />
    </g>
    <path className="pa-face" d={outline([[x-3,-43,17],[x,-43,17],[x,-34,21],[x-3,-34,21]])} />
    <path className="pa-face" d={outline([[x-3,27,74],[x,27,74],[x,31,78],[x-3,31,78]])} />
    <g transform={plane([x,0,0], alongY, up)}>
      <path className="pa-right" fillRule="evenodd" d={casting + opening} />
      <path className="pa-hatch" fill={`url(#${hatchId})`} d="M25 50 29 65 32 69 35 46 35 65 32 73 29 72Z" />
      <path className="pa-ghost" d="M-36 14-12 14 11 15 23 21 26 38M35 24V43" />
    </g>
  </>
}

function Pin({ y, z, r = 3 }: { y: number; z: number; r?: number }) {
  return <g transform={plane([46,y,z], alongY, up)}>
    <circle className="pa-face" r={r} /><circle className="pa-detail" r={r * .67} />
    <path className="pa-detail" d={`M${-r*.4} ${r*.27}l${r*.8} ${-r*.54}`} />
  </g>
}

// A cut type with a broad shoulder, a hooked terminal and an upper serif.
const letterJ = 'M-10-13H10v3H6v13Q6 13-3 13q-7 0-8-7l3-.8Q-7 10-3 10q5 0 5-7v-13h-12Z'

function InkDisk({ hatchId }: { hatchId: string }) {
  const tilted: Point = [0,.91,.415]
  const top = plane([0,35,99], alongX, tilted)
  return <>
    <Box at={[-4,31,75]} size={[8,9,23]} />
    <g transform={plane([0,36,96], alongX, tilted)}>
      <circle className="pa-right" r="28" />
    </g>
    <g transform={top}>
      <circle className="pa-face" r="28" />
      <circle className="pa-detail" r="25.8" />
      <path className="pa-ghost" d="M-23 1a23 23 0 0 1 14-22M14.5 15.7a21.4 21.4 0 0 1-15 5.7" />
    </g>
    <clipPath id={`${hatchId}-disc`}><circle r="25.8" transform={top} /></clipPath>
    <rect className="pa-hatch" width="320" height="260" fill={`url(#${hatchId})`} clipPath={`url(#${hatchId}-disc)`} />
  </>
}

function LockedType({ hatchId }: { hatchId: string }) {
  const down: Point = [0,-.28,-.96]
  return <>
    <g transform={plane([0,26,89], alongX, down)}>
      <rect className="pa-right" x="-39" y="0" width="78" height="53" rx="1.5" />
    </g>
    <g transform={plane([0,22,90], alongX, down)}>
      <rect className="pa-left" x="-39" width="78" height="53" rx="1.5" />
      <rect className="pa-face" x="-34" y="4" width="68" height="45" />
      <path className="pa-right" d="M-32 7h16v38h-16ZM18 7h14v38H18Z" />
      <path className="pa-hatch" fill={`url(#${hatchId})`} d="M-32 7h16v38h-16Z" />
      <rect className="pa-left" x="-15" y="7" width="32" height="38" />
      <path className="pa-right" transform="translate(2.4 26.8) scale(-1.15 1.18)" d={letterJ} />
      <path className="pa-face" transform="translate(.3 25.3) scale(-1.15 1.18)" d={letterJ} />
      <g className="pa-detail"><path d="M-30 10v32M27 11v30" /></g>
    </g>
    {[0,1].map(i => <g key={i}>
      <Shaft x={-44} end={43} y={23-i*2.2} z={93-i*4.4} r={1.05} />
      <Shaft x={-37} end={34} y={23-i*2.2} z={93-i*4.4} r={2.35} />
    </g>)}
  </>
}

function ProofPlaten({ hatchId }: { hatchId: string }) {
  const feed: Point = [0,-1,-.045]
  return <>
    <g transform={plane([0,-2,29], alongX, feed)}>
      <rect className="pa-right" x="-48" width="96" height="77" rx="1.5" />
    </g>
    <g transform={plane([0,-2,32], alongX, feed)}>
      <rect className="pa-left" x="-48" width="96" height="77" rx="1.5" />
      <rect className="pa-face" x="-44.5" y="3" width="89" height="70.5" rx=".8" />
      <g transform="rotate(-2 0 40)">
        <path className="pa-face" d="M-30 10H31V68h-61Z" />
        <g transform="translate(1 39) scale(1.55)">
          <path className="pa-hatch" fill={`url(#${hatchId})`} d={letterJ} />
          <path className="pa-ink" d={letterJ} />
        </g>
      </g>
      <path className="pa-left" d="M-41 5H41v2h-82ZM-34.5 7h2v17h-2Zm68 0h2v17h-2Z" />
      <path className="pa-detail" d="M-31 63v5h5m54.5-6v5h-3" />
    </g>
  </>
}

export function BrandDrawing({ hatchId }: { hatchId: string }) {
  return <>
    <g>
      {[-47,32].map(x => <g key={x}>
        {[-52,39].map(y => <Box key={y} at={[x,y,1]} size={[15,15,6]} />)}
        <Box at={[x-1,-53,7]} size={[17,109,4]} />
      </g>)}
      <Shaft x={-40} end={40} y={-37} z={12} r={3} />
      <Shaft x={-40} end={40} y={34} z={14} r={3} />
    </g>
    <Cheek x={-37} hatchId={hatchId} />
    <InkDisk hatchId={hatchId} />
    <LockedType hatchId={hatchId} />
    <Shaft x={-44} end={42} y={-2} z={27} r={3.5} />
    <ProofPlaten hatchId={hatchId} />
    <g transform={plane([39,0,0], alongY, up)}>
      <path className="pa-face" d="M-31 20q-3-1-3-4t4-3l27 3 14 9q3 3 0 5t-5-1l-13-8Z" />
      <circle className="pa-detail" cx="-30" cy="16.5" r="1.6" />
      <path className="pa-detail" d="M-24 17l19 1.5" />
    </g>
    <Cheek x={42} hatchId={hatchId} />
    <Shaft x={40} end={46} y={12} z={36} r={6.6} />
    <g transform={plane([46,0,0], alongY, up)}>
      <path className="pa-left" d="M7.3 36q.3-6 6.2-5.4l6.2 3 45 35.5-3.5 4.1-46.5-33.7q-6.4 1.4-7.4-3.5Z" />
      <path className="pa-detail" d="m21 39.2 39 30" />
      <g transform="translate(62.5 71.5) rotate(38)">
        <rect className="pa-right" x="-1" y="-3" width="6" height="6" rx=".7" />
        <path className="pa-face" d="M4-2.8Q6-5 10-5h15q5 .4 5 5t-5 5H10q-4 0-6-2.2Z" />
        <path className="pa-ghost" d="M10-2.8h14" />
      </g>
    </g>
    <Pin y={12} z={36} r={3.9} />
    <Pin y={-23} z={20} r={2.4} />
    <Pin y={31} z={70} r={2.7} />
  </>
}
