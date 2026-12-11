type Point = readonly [x: number, depth: number, height: number]
type Plan = readonly [x: number, depth: number]

const cos30 = Math.sqrt(3) / 2
const depthScale = 1.14
const origin = [43, 158] as const

function project([x, depth, height]: Point) {
  const y = depth * depthScale
  const z = height > 20 ? 20 + (height - 20) * .94 : height
  return [origin[0] + (x + y) * cos30, origin[1] + (x - y) / 2 - z]
    .map(value => Number(value.toFixed(2))).join(' ')
}

function path(points: readonly Point[], close = true) {
  return points.map((point, i) => (i === 0 ? 'M' : 'L') + project(point)).join(' ') + (close ? 'Z' : '')
}

function corners(x: number, y: number, w: number, d: number, c: number): Plan[] {
  return [[x + c,y], [x + w - c,y], [x + w,y + c], [x + w,y + d - c],
    [x + w - c,y + d], [x + c,y + d], [x,y + d - c], [x,y + c]]
}

function plane(ring: readonly Plan[], height: number) {
  return path(ring.map(([x, y]) => [x, y, height]))
}

function CasePart({ ring, bottom, top }: { ring: Plan[]; bottom: number; top: number }) {
  return <>
    {ring.map(([x, y], i) => {
      const [nextX, nextY] = ring[(i + 1) % ring.length]
      if ((nextX - x) + (nextY - y) <= 0) return null
      return <path key={i} className={nextX > x ? 'pa-left' : 'pa-right'}
        d={path([[x,y,bottom], [nextX,nextY,bottom], [nextX,nextY,top], [x,y,top]])} />
    })}
    <path className="pa-face" d={plane(ring, top)} />
  </>
}

const base = corners(0, 0, 166, 90, 4)
const opening = corners(124, 55, 33, 25, 1.2)
const lid = corners(1, 16, 163, 69, 3)
const lcd = corners(8, 26, 114, 51, 1)

function lidFace(shape: readonly Plan[], depth: number, close = true) {
  return path(shape.map(([x, z]) => [x, depth, z]), close)
}

const keyboardRows = [
  { y: 63, widths: [8,8,8,8,8,8,8,8,8,11] },
  { y: 53, widths: [10,8,8,8,8,8,8,8,8,9] },
  { y: 43, widths: [12,8,8,8,8,8,8,8,16] },
  { y: 33, widths: [15,8,8,8,8,8,8,8,13] },
  { y: 23, widths: [10,10,40,10,10,8,10] },
]

function Keyboard() {
  return <g transform={`matrix(${cos30} .5 ${cos30 * depthScale} ${-.5 * depthScale} ${project([0, 0, 16])})`}>
    <rect className="pa-face" x="7" y="20" width="111" height="53" rx="2" />
    {keyboardRows.map(row => {
      let x = 10
      return <g key={row.y} className="pa-detail">
        {row.widths.map((width, i) => {
          const left = x
          x += width + 1.9
          return <rect key={i} x={left} y={row.y} width={width} height="7.2" rx=".85" />
        })}
      </g>
    })}
  </g>
}

// The conductors pass through the exposed hinge and finish inside the deck connector.
const ribbon: Point[] = [
  [140,84,47], [140,84,35], [141,84,33], [145,84,30], [146,84,28],
  [146,84,19], [146,83,17.5], [146,80,16], [146,77,14.5], [145,75,13.7],
  [139,71,12.7], [138,69,12.5], [138,62.5,12.5],
]
const ribbonEdge = (offset: number): Point[] => ribbon.map(([x, y, z]) => [x + offset, y, z])

export function FieldDrawing({ hatchId }: { hatchId: string }) {
  const hatch = `url(#${hatchId})`
  const wall = path([[124,56.2,10.6], [124,78.8,10.6], [124,78.8,16], [124,56.2,16]])
  const band = path([...ribbonEdge(-3.2), ...ribbonEdge(3.2).reverse()])
  const lidEdge = path([[164,84,19], [164,90,19], [164,90,82], [164,84,82]])
  return <>
    {/* Rubber feet and the lower die casting. */}
    {[[9,5], [140,5], [140,69]].map(([x, y]) =>
      <CasePart key={`${x}-${y}`} ring={corners(x, y, 17, 11, 1.5)} bottom={0} top={4} />)}
    <CasePart ring={corners(1.2, 1.2, 163.6, 87.6, 3.5)} bottom={3} top={9.8} />
    <CasePart ring={base} bottom={10.2} top={16} />
    <path className="pa-hatch" d={plane(base, 16)} fill={hatch} />

    {/* Raised lid, cut back at its lower-right corner to reveal the display driver. */}
    <path className="pa-right" d={lidEdge} />
    <path className="pa-hatch" d={lidEdge} fill={hatch} />
    <path className="pa-face" d={path([[1,84,82], [4,84,85], [161,84,85], [164,84,82],
      [164,90,82], [161,90,85], [4,90,85], [1,90,82]])} />
    <path className="pa-face" d={lidFace(lid, 84)} />
    <path className="pa-left" d={lidFace(corners(5, 23, 120, 57, 1.8), 84)} />
    <path className="pa-face" d={lidFace(lcd, 83.8)} />
    <path className="pa-ghost" d={lidFace([[13,70], [13,33], [114,33]], 83.7, false)} />
    <path className="pa-detail" d={path([
      [13,83.6,45], [34,83.6,45], [40,83.6,53], [47,83.6,53], [53,83.6,39],
      [59,83.6,64], [65,83.6,39], [70,83.6,47], [77,83.6,47], [82,83.6,45], [115,83.6,45],
    ], false)} />
    <path className="pa-right" d={lidFace([[129,65], [157,65], [157,18], [129,18]], 84)} />
    <path className="pa-face" d={lidFace(corners(132, 24, 21, 37, 1.1), 84)} />
    <path className="pa-detail" d={lidFace(corners(135, 52, 12, 5, .6), 83.8)} />
    <path className="pa-detail" d={lidFace([[150,55], [151,55], [151,43], [145,37]], 83.8, false)} />
    <path className="pa-ghost" d={lidFace([[129,19], [129,77], [157,77], [157,67]], 83.8, false)} />

    {/* Knuckles at the intact end of the hinge, and a section through the other end. */}
    {[13,29,97].map(x => <CasePart key={x} ring={corners(x, 78.5, 13, 6, 1)} bottom={16} top={20.3} />)}
    <path className="pa-face" d={plane(opening, 16)} />
    <path className="pa-right" d={wall} />
    <path className="pa-hatch" d={wall} fill={hatch} />
    <path className="pa-left" d={path([[125.2,80,10.6], [155.8,80,10.6], [155.8,80,16], [125.2,80,16]])} />
    <path className="pa-ghost" d={plane(corners(127,57,26,19,1), 10.7)} />
    <path className="pa-face" d={band} />
    <path className="pa-detail" d={path(ribbonEdge(.9), false)} />
    <path className="pa-ink" d={lidFace([[134,46], [146,46], [146,48], [134,48]], 83.75)} />
    <CasePart ring={corners(132,59,12,4,.35)} bottom={10.7} top={13.2} />
    <path className="pa-detail" d={path([[148,69,10.9], [151,69,10.9], [151,59.5,10.9]],false)} />

    <Keyboard />
    <path className="pa-detail" d={plane(corners(49,5.7,32,9.5,.9),16.2)} />
    <path className="pa-detail" d={path([[49.3,8.1,16.2], [80.7,8.1,16.2]],false)} />
    <path className="pa-detail" d={path([[65,8.1,16.2], [65,5.7,16.2]],false)} />

    {/* Carry handle and two recessed catches on the front edge. */}
    <CasePart ring={[[58,0], [61,0], [61,-4.7], [103,-4.7], [103,0],
      [106,0], [106,-6.7], [104,-8.7], [60,-8.7], [58,-6.7]]} bottom={6.1} top={8.8} />
    {[24,134].map(x => <g key={x}>
      <path className="pa-right" d={lidFace(corners(x,4.8,9,9.3,.6),-.15)} />
      <path className="pa-face" d={lidFace(corners(x+1.1,7,6.8,6.1,.6),-1.2)} />
      <path className="pa-detail" d={path([[x+2.1,-1.21,10.7], [x+6.9,-1.21,10.7]],false)} />
    </g>)}
    {[27,32,37,42,47,52].map(y => <path key={y} className="pa-detail"
      d={path([[165,y,5.8], [165,y+1.5,5.8], [165,y+1.5,8.3], [165,y,8.3]])} />)}
  </>
}
