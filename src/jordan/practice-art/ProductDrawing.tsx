type PlanPoint = readonly [number, number]

// The two board axes run at 30 degrees. Elevation stays vertical on the page.
function project(x: number, depth: number, z: number): [number, number] {
  return [45.5 + (x + depth) * Math.sqrt(3) / 2, 151 + (x - depth) / 2 - z]
}

function polygon(points: readonly PlanPoint[], z: number) {
  return points.map(([x, depth]) => project(x, depth, z).join(',')).join(' ')
}

function clippedCorners(x: number, y: number, w: number, d: number, cut: number): PlanPoint[] {
  return [
    [x + cut, y], [x + w - cut, y], [x + w, y + cut], [x + w, y + d - cut],
    [x + w - cut, y + d], [x + cut, y + d], [x, y + d - cut], [x, y + cut],
  ]
}

function Plate({ plan, bottom, top, hatchId }: {
  plan: readonly PlanPoint[]; bottom: number; top: number; hatchId?: string
}) {
  return <>
    {plan.map((start, index) => {
      const end = plan[(index + 1) % plan.length]
      const dx = end[0] - start[0]
      const dy = end[1] - start[1]
      if (dx + dy <= 0) return null
      const face = polygon([start, end], bottom) + ' ' + polygon([end, start], top)
      return <g key={index}>
        <polygon className={dx > dy ? 'pa-left' : 'pa-right'} points={face} />
        {hatchId && dy === 0 && <polygon className="pa-hatch" fill={`url(#${hatchId})`} stroke="none" points={face} />}
      </g>
    })}
    <polygon className="pa-face" points={polygon(plan, top)} />
  </>
}

function TurnedPart({ x, depth, bottom, top, radius, knurled = false }: {
  x: number; depth: number; bottom: number; top: number; radius: number; knurled?: boolean
}) {
  const [cx, cy] = project(x, depth, top)
  const rx = radius * Math.sqrt(1.5)
  const ry = radius / Math.sqrt(2)
  const height = top - bottom
  return <g transform={`translate(${cx} ${cy})`}>
    <path className="pa-left" d={`M ${-rx} 0 v ${height} a ${rx} ${ry} 0 0 0 ${2 * rx} 0 v ${-height} Z`} />
    {knurled && [-.88, -.66, -.38, -.07, .25, .55, .8, .95].map(fraction => {
      const y = ry * Math.sqrt(1 - fraction ** 2)
      return <path key={fraction} className="pa-detail" d={`M ${rx * fraction} ${y} v ${height}`} />
    })}
    <ellipse className="pa-face" rx={rx} ry={ry} />
  </g>
}

function Screw({ x, depth, z, radius = 2 }: { x: number; depth: number; z: number; radius?: number }) {
  const [cx, cy] = project(x, depth, z)
  return <g transform={`translate(${cx} ${cy})`}>
    <ellipse className="pa-face" rx={radius * 1.225} ry={radius * .707} />
    <path className="pa-detail" d={`M ${-.73 * radius} .38 l ${1.46 * radius} -.76`} />
  </g>
}

const carrier = clippedCorners(0, 0, 158, 106, 6)
const cover = clippedCorners(16, 33, 115, 61, 4)
const socket = clippedCorners(24, 28, 95, 12, 1.7)
const pinPositions = [31, 42, 53, 64, 75, 86, 97, 108]

export function ProductDrawing({ hatchId }: { hatchId: string }) {
  return <g transform="translate(-22.4 -30.4) scale(1.14)" strokeWidth="1">
    {/* Nylon feet lift the carrier clear of its solder joints. */}
    {[[10, 95], [146, 94], [12, 11], [146, 10]].map(([x, depth]) =>
      <TurnedPart key={x + '-' + depth} x={x} depth={depth} bottom={0} top={9} radius={5.5} />)}
    <Plate plan={carrier} bottom={9} top={13} />
    {[[9, 8], [149, 9], [149, 97], [9, 97]].map(([x, depth]) =>
      <Screw key={x + '-' + depth} x={x} depth={depth} z={13} />)}

    {/* Etched traces link the edge of the socket to the controller. */}
    {[0, 1, 2].map(i => <polyline key={i} className="pa-detail"
      points={polygon([[91 + 5 * i, 29], [91 + 5 * i, 20 + i], [99 + 4 * i, 12 + i], [121, 12 + i]], 13)} />)}
    <Plate plan={clippedCorners(120, 8, 21, 17, 1)} bottom={13} top={16} />
    {[122, 126, 130, 134, 138].map(x => <g key={x} className="pa-detail">
      <polyline points={polygon([[x, 5.5], [x, 8]], 13)} />
      <polyline points={polygon([[x, 25], [x, 27.5]], 13)} />
    </g>)}

    {/* The header's exposed portion is a single row, keyed to its matching socket. */}
    <Plate plan={socket} bottom={13} top={21} />
    {pinPositions.map(x => <g key={x}>
      <polygon className="pa-detail" points={polygon(clippedCorners(x - 2.1, 31.2, 6.1, 6, .55), 21)} />
      <Plate plan={[[x, 33], [x + 2.4, 33], [x + 2.4, 35.4], [x, 35.4]]} bottom={21} top={42} />
    </g>)}
    <Plate plan={clippedCorners(24, 32, 94, 8, 1)} bottom={39} top={43} />
    <Plate plan={cover} bottom={43} top={52} hatchId={hatchId} />
    <polygon className="pa-hatch" points={polygon(cover, 52)} fill={`url(#${hatchId})`} />

    {/* Parallel openings in the lid and a retained encoder are both mounted in the top plane. */}
    {[34, 40, 46, 52].map(x =>
      <polygon key={x} className="pa-detail" points={polygon(clippedCorners(x, 49, 2.8, 23, .9), 52)} />)}
    {[[22, 39], [125, 39], [22, 88], [125, 88]].map(([x, depth]) =>
      <Screw key={x + '-' + depth} x={x} depth={depth} z={52} radius={1.7} />)}
    <TurnedPart x={95} depth={66} bottom={52} top={55} radius={17} />
    <TurnedPart x={95} depth={66} bottom={55} top={69} radius={14.5} knurled />
    <polyline className="pa-ink" points={polygon([[95, 70], [95, 77]], 69)} />
  </g>
}
