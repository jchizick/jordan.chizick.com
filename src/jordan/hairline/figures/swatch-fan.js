const { disposer, hull, mk, open, pointer, poly, rad, register, rrect, tdone, tset, tween, tval } = HL;

// Keep the model in the coordinates of the drafting plate, then fit it to the shared stage.
const stagePoint = ([x, y]) => [x * .59 - 7, y * .53 - 28];
const polygon = points => poly(points.map(stagePoint));
const line = points => open(points.map(stagePoint));
const path = (group, cls, d = "") => mk("path", { class: cls, d }, group);
const pivotX = 361;
const swatchEnds = [
  [[79, 239], [144, 188]],
  [[166, 158], [245, 130]],
  [[281, 114], [375, 109]],
  [[422, 109], [509, 126]],
  [[552, 146], [622, 188]],
];
const leafOutline = rrect(-36, -30, 60, 300, 9, 5);
const samples = [[49, 108], [112, 169], [173, 230], [234, 288]].map(([a, b]) =>
  rrect(-28, a, 52, b, 1.8, 3));

function constructionLines(scene) {
  const guides = mk("g", {}, scene);
  const guidesOnPlate = [
    [[25, 171], [277, 321]], [[105, 102], [206, 215]],
    [[209, 81], [283, 196]], [[275, 71], [307, 202]],
    [[364, 67], [383, 205]], [[439, 65], [390, 194]],
    [[535, 80], [486, 177]], [[661, 157], [549, 234]],
    [[79, 239], [79, 472]], [[621, 188], [621, 459]],
    [[51, 313], [51, 468]], [[120, 337], [120, 518]],
    [[27, 451], [347, 636]], [[635, 451], [305, 643]],
    [[96, 536], [298, 419]], [[366, 480], [560, 591]],
  ];
  for (const points of guidesOnPlate) path(guides, "ax-guide", line(points));
}

// The two horizontal axes of the block assembly project onto the ±30° diagonals.
function assembly(scene) {
  const base = mk("g", {}, scene);
  function block([x, y], footprint, height, cap = "ax-face") {
    const top = footprint.map(([u, v]) => [x + u - v, y + (u + v) * .57]);
    const faces = [];
    top.forEach((a, i) => {
      const b = top[(i + 1) % top.length];
      if (b[0] < a[0]) faces.push([a, b]);
    });
    faces.sort(([a, b], [c, d]) => a[1] + b[1] - c[1] - d[1]);
    for (const [a, b] of faces) {
      path(base, a[1] < b[1] ? "ax-side" : "ax-face", polygon([a, b,
        [b[0], b[1] + height], [a[0], a[1] + height]]));
    }
    path(base, cap, polygon(top));
  }
  function slab(origin, width, depth, height, cap) {
    block(origin, [[0, 0], [width, 0], [width, depth], [0, depth]], height, cap);
  }
  // The book screw sits on a shallow square pedestal in the hollow of the base.
  slab([361, 373], 56, 48, 17);
  slab([360, 361], 56, 46, 12, "ax-top");
  // A bridge crosses the right-hand tower. Its overhang exposes the smaller tiers below.
  slab([500, 269], 76, 24, 24);
  slab([610, 375], 28, 49, 39);
  slab([601, 352], 30, 32, 67);
  for (let i = 0; i < 4; i++) slab([543, 396 - 13 * i], 29, 32, 10);
  block([611, 303], [[0, 0], [30, 0], [30, 8], [44, 8], [44, 22], [32, 22],
    [32, 57], [0, 57], [0, 47], [-17, 47], [-17, 33], [0, 33]], 19, "ax-top");
  // The left-hand casting has a stepped nose and a bed of recessed square samples.
  block([122, 388], [[0, 0], [155, 0], [155, 38], [139, 38], [139, 50],
    [155, 50], [155, 68], [65, 68], [65, 60], [48, 60], [48, 68], [0, 68]], 39);
  slab([122, 351], 70, 68, 36);
  slab([122, 324], 70, 53, 17);
  for (let u = 0; u < 4; u++) {
    for (let v = 0; v < 3; v++) {
      const a = u * 17.2 + 2, b = v * 17.2 + 2;
      slab([122 + a - b, 324 + (a + b) * .57], 15.3, 15.3, 5);
    }
  }
  slab([200, 376], 29, 33, 27, "ax-top");
  slab([173, 397], 31, 34, 52);
  block([188, 441], [[0, 0], [44, 0], [44, 18], [36, 18], [36, 38],
    [0, 38], [0, 24], [-16, 24], [-16, 12], [0, 12]], 28);
  // The slender uprights leave daylight under the front lip of this casting.
  block([247, 394], [[0, 0], [83, 0], [83, 17], [70, 17], [70, 10], [0, 10]], 55);
  slab([232, 408], 27, 26, 15, "ax-top");
  for (const [x, y, h] of [[239, 448, 24], [259, 436, 28], [271, 446, 20], [251, 458, 28]]) {
    slab([x, y], 10, 11, h);
  }
  // The near and far edges have distinct notches, keys and inset square pockets.
  block([295, 485], [[0, 0], [37, 0], [37, 18], [20, 18], [20, 35],
    [8, 35], [8, 51], [25, 51], [25, 73], [0, 73]], 34);
  block([493, 449], [[0, 0], [117, 0], [117, 85], [62, 85], [62, 66],
    [36, 66], [36, 32], [0, 32]], 40);
  const onDeck = (u, v) => [493 + u - v, 449 + (u + v) * .57];
  for (const u of [76, 97]) path(base, "ax-detail", line([onDeck(u, 0), onDeck(u, 85)]));
  for (const [v, start] of [[19, 0], [42, 36], [64, 36]]) {
    path(base, "ax-detail", line([onDeck(start, v), onDeck(117, v)]));
  }
  slab([490, 367], 28, 33, 70, "ax-top");
  block([514, 414], [[0, 0], [20, 0], [20, 12], [38, 12], [38, 29], [0, 29]], 29);
  slab([470, 433], 33, 26, 35);
  slab([502, 465], 34, 18, 19, "ax-top");
  block([447, 409], [[0, 0], [20, 0], [20, 30], [35, 30], [35, 44],
    [19, 44], [19, 64], [0, 64]], 37);
  slab([607, 413], 19, 27, 45);
  for (let k = 0; k < 3; k++) slab([595, 442 - 8 * k], 25, 29, 6, k === 2 ? "ax-top" : "ax-face");
  block([371, 477], [[0, 0], [36, 0], [36, 13], [48, 13], [48, 29],
    [33, 29], [33, 48], [0, 48]], 28);
  slab([397, 490], 12, 11, 14, "ax-top");
  block([430, 515], [[0, 0], [36, 0], [36, 69], [17, 69], [17, 19], [0, 19]], 31);
  block([349, 519], [[0, 0], [20, 0], [20, 17], [39, 17], [39, 6],
    [49, 6], [49, 46], [0, 46]], 40, "ax-top");
}

// Each pair of tip corners fixes that leaf's width and bearing on the shared hinge.
const leaves = swatchEnds.map(([[x0, y0], [x1, y1]], i) => {
  const y = 336 + (swatchEnds.length - 1 - i) * 13;
  const across = [(x1 - x0) / 96, (y1 - y0) / 96];
  const along = [((x0 + x1) / 2 - pivotX - 12 * across[0]) / 300,
    ((y0 + y1) / 2 - y - 12 * across[1]) / 300];
  return { y, across, along };
});

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const scene = mk("g", {}, svg);
  constructionLines(scene);
  assembly(scene);
  const cards = leaves.map((_, i) => {
    const group = mk("g", {}, scene);
    return { wall: path(group, "ax-side"), top: path(group, "ax-face"),
      fields: samples.map((__, j) => path(group, (i + j) % 3 === 0 ? "ax-top" : "ax-face")),
      turn: tween(0), lift: tween(0), previousTurn: NaN, previousLift: NaN };
  });
  const screw = stagePoint([pivotX, 336]);
  mk("ellipse", { cx: screw[0], cy: screw[1] + 1, rx: 8.5, ry: 5.3, class: "ax-side" }, scene);
  mk("ellipse", { cx: screw[0], cy: screw[1] - 1.2, rx: 8.5, ry: 4.8, class: "ax-top" }, scene);
  let active = -1, spread = value;

  function draw(card, leaf, turn, lift) {
    if (card.previousTurn === turn && card.previousLift === lift) return;
    card.previousTurn = turn;
    card.previousLift = lift;
    const angle = rad(turn), c = Math.cos(angle), s = Math.sin(angle);
    const at = ({ u, v }) => {
      const x = u * leaf.across[0] + v * leaf.along[0];
      const y = u * leaf.across[1] + v * leaf.along[1];
      return [pivotX + c * x - s * y / .7, leaf.y + s * x * .7 + c * y - v / 300 * lift];
    };
    const face = leafOutline.map(at);
    const lower = face.map(([x, y]) => [x, y + 17]);
    card.wall.setAttribute("d", polygon(hull([...face, ...lower])));
    card.top.setAttribute("d", polygon(face));
    samples.forEach((sample, i) => card.fields[i].setAttribute("d", polygon(sample.map(at))));
  }
  const loop = register(stage, (_dt, now) => {
    let moving = false;
    cards.forEach((card, i) => {
      draw(card, leaves[i], tval(card.turn, now), tval(card.lift, now));
      if (!tdone(card.turn, now) || !tdone(card.lift, now)) moving = true;
    });
    return moving;
  });
  bag.add(loop.unregister);

  // Use the resting outlines so lifting a swatch doesn't move the hit region out from under the pointer.
  function hit([stageX, stageY]) {
    const x = (stageX + 7) / .59 - pivotX;
    const py = (stageY + 28) / .53;
    for (let i = leaves.length - 1; i >= 0; i--) {
      const { y, across, along } = leaves[i];
      const det = across[0] * along[1] - across[1] * along[0];
      const u = (x * along[1] - (py - y) * along[0]) / det;
      const v = (across[0] * (py - y) - across[1] * x) / det;
      if (u >= -36 && u <= 60 && v >= 17 && v <= 300) return i;
    }
    return -1;
  }
  function aim(from) {
    const now = performance.now();
    cards.forEach((card, i) => {
      const distance = i - active;
      const turn = active < 0 ? 0 : Math.sign(distance) * spread * .75 *
        Math.max(0, 1 - (Math.abs(distance) - 1) / 3);
      const delay = Math.abs(i - from) * 34;
      tset(card.turn, turn, now, delay);
      tset(card.lift, active === i ? 8 + spread * .62 : 0, now, delay);
      card.top.classList.toggle("hi", i === active);
    });
    read.textContent = active < 0 ? "rest" : "leaf " + (active + 1);
    loop.wake();
  }
  function select(index) {
    if (index === active) return;
    const from = index < 0 ? active : index;
    active = index;
    aim(from);
  }
  bag.add(pointer(stage, { move: point => select(hit(point)), leave: () => select(-1) }));
  bag.add(() => scene.remove());
  return { set(v) { spread = v; if (active >= 0) aim(active); }, destroy: bag.dispose };
}

hairline({
  name: "swatch-fan",
  means: "Choose a swatch and the neighboring leaves fan away around their binding screw.",
  rules: [1, 2, 4, 5, 8], range: [5, 12, 20],
  tour: [[78, 98], [186, 51], [312, 79], null], mount,
});
