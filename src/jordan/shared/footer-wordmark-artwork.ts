export interface FooterWordmarkArtwork {
  viewBox: readonly [number, number, number, number]
  path: string
  outlinePath?: string
}

type Point = readonly [x: number, y: number]
type Contour = readonly Point[]
interface Glyph {
  width: number
  contours: readonly Contour[]
  joins?: readonly Contour[]
}

// Original condensed capitals. One unit is half the width of a main stem.
// Enclosed counters are separate contours so the fill can use the even-odd rule.
const glyphs: Record<string, Glyph> = {
  F: {
    width: 6,
    contours: [[[0,0], [6,0], [6,2], [2,2], [2,6], [5,6], [5,8], [2,8], [2,16], [0,16]]],
    joins: [[[2,0], [2,2]], [[0,6], [2,6]]],
  },
  O: {
    width: 7,
    contours: [
      [[1,0], [6,0], [6,1], [7,1], [7,15], [6,15], [6,16], [1,16], [1,15], [0,15], [0,1], [1,1]],
      [[2,2], [5,2], [5,14], [2,14]],
    ],
    joins: [[[0,2], [2,2]], [[5,14], [7,14]]],
  },
  R: {
    width: 7,
    contours: [
      [[0,0], [6,0], [6,1], [7,1], [7,7], [6,7], [6,8], [5,8], [5,9], [6,9],
        [6,11], [7,11], [7,16], [5,16], [5,12], [4,12], [4,10], [3,10], [3,9], [2,9], [2,16], [0,16]],
      [[2,2], [5,2], [5,6], [2,6]],
    ],
    joins: [[[2,0], [2,2]], [[2,6], [2,9]]],
  },
  M: {
    width: 8,
    contours: [
      [[0,0], [2,0], [2,1], [3,1], [3,3], [5,3], [5,1], [6,1], [6,0], [8,0],
        [8,16], [6,16], [6,6], [5,6], [5,8], [3,8], [3,6], [2,6], [2,16], [0,16]],
    ],
    joins: [[[3,3], [3,6]], [[5,3], [5,6]]],
  },
  A: {
    width: 7,
    contours: [
      [[0,3], [1,3], [1,1], [2,1], [2,0], [5,0], [5,1], [6,1], [6,3], [7,3],
        [7,16], [5,16], [5,9], [2,9], [2,16], [0,16]],
      [[2,3], [5,3], [5,7], [2,7]],
    ],
    joins: [[[2,7], [2,9]], [[5,7], [5,9]]],
  },
  S: {
    width: 7,
    contours: [
      [[1,0], [7,0], [7,2], [2,2], [2,6], [6,6], [6,7], [7,7], [7,15], [6,15], [6,16], [0,16],
        [0,14], [5,14], [5,8], [1,8], [1,7], [0,7], [0,1], [1,1]],
    ],
    joins: [[[0,2], [2,2]], [[5,8], [7,8]]],
  },
  T: {
    width: 8,
    contours: [[[0,0], [8,0], [8,2], [5,2], [5,16], [3,16], [3,2], [0,2]]],
    joins: [[[3,2], [5,2]]],
  },
  U: {
    width: 7,
    contours: [
      // The raised bowl stays legible above the crop; the exit stem reaches the common baseline.
      [[0,0], [2,0], [2,7], [3,7], [3,8], [5,8], [5,0], [7,0], [7,16], [5,16],
        [5,11], [4,11], [4,12], [2,12], [2,11], [1,11], [1,10], [0,10]],
    ],
    joins: [[[5,8], [5,11]]],
  },
  D: {
    width: 7,
    contours: [
      [[0,0], [4,0], [4,1], [5,1], [5,2], [6,2], [6,3], [7,3], [7,13], [6,13],
        [6,14], [5,14], [5,15], [4,15], [4,16], [0,16]],
      [[2,2], [3,2], [3,3], [4,3], [4,4], [5,4], [5,12], [4,12], [4,13], [3,13], [3,14], [2,14]],
    ],
    joins: [[[2,0], [2,2]], [[2,14], [2,16]]],
  },
  I: {
    width: 4,
    contours: [[[0,0], [4,0], [4,2], [3,2], [3,14], [4,14], [4,16], [0,16], [0,14], [1,14], [1,2], [0,2]]],
    joins: [[[1,2], [3,2]]],
  },
  J: {
    width: 7,
    contours: [
      [[2,0], [7,0], [7,14], [6,14], [6,15], [5,15], [5,16], [2,16], [2,15], [1,15], [1,14],
        [0,14], [0,11], [2,11], [2,13], [3,13], [3,14], [4,14], [4,13], [5,13], [5,2], [2,2]],
    ],
    joins: [[[5,2], [7,2]], [[5,13], [7,13]]],
  },
  N: {
    width: 8,
    contours: [
      [[0,0], [2,0], [2,2], [3,2], [3,4], [4,4], [4,7], [5,7], [5,9], [6,9], [6,0], [8,0],
        [8,16], [6,16], [6,14], [5,14], [5,12], [4,12], [4,10], [3,10], [3,7], [2,7], [2,16], [0,16]],
    ],
    joins: [[[2,2], [2,7]], [[6,9], [6,14]]],
  },
}

function trace(points: Contour, offset: number) {
  return points.map(([x, y], index) =>
    `${index ? 'L' : 'M'}${1 + (offset + x) * 16} ${1 + y * 16}`
  ).join(' ')
}

function buildWordmark(text: string): FooterWordmarkArtwork {
  const silhouettes: string[] = []
  const outlines: string[] = []
  let offset = 0
  for (const letter of text) {
    if (letter === ' ') {
      offset += 3 // Together with the ordinary one-unit tracking, a four-unit word space.
      continue
    }
    const glyph = glyphs[letter]
    const silhouette = glyph.contours.map(contour => trace(contour, offset) + 'Z').join(' ')
    silhouettes.push(silhouette)
    outlines.push(silhouette, ...(glyph.joins ?? []).map(line => trace(line, offset)))
    offset += glyph.width + 1
  }
  return {
    viewBox: [0, 0, (offset - 1) * 16 + 2, 258],
    path: silhouettes.join(' '),
    outlinePath: outlines.join(' '),
  }
}

export const formaFooterWordmark = buildWordmark('FORMA STUDIO')
export const jordanHeroWordmark = buildWordmark('JORDAN')
