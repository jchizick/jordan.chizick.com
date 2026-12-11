/** Two pinned bridge leaves straighten together and bear on a saddle cut into the opposite bank. */
const { Cam, clamp, disposer, facing, fillet, fit, hull, mk, open, pointer, poly, prism,
  proj, put, rad, register, rings, seg, solid, spring, stepS } = HL;

function mount({ stage, svg, read }, value) {
  const bag = disposer(), camera = Cam(45, 0.5, 2.12);
  fit(camera, [[-37, 29, -4], [112, -27, 0], [108, 28, -7], [3, -16, 67]], 200, 166);
  const P = proj(camera), front = facing(camera), scene = mk("g", {}, svg);
  const path = (parent, cls, d) => mk("path", { class: cls, d: d || "" }, parent);
  const plane = (outline, z) => outline.map(([x, y]) => P(x, y, z));
  function shelf(outline, bottom, top) {
    const ring = fillet(outline, outline.map(() => 3.2));
    path(scene, "sil", poly(hull([...plane(ring, bottom), ...plane(ring, top)])));
    path(scene, "nf lo", open(plane(ring, top)));
  }
  function block(x0, y0, x1, y1, z0, z1, radius) {
    const el = solid(scene);
    put(el, prism(P, front, ...rings(x0, y0, x1, y1, radius, 0.7), z0, z1));
    return el;
  }
  // The two banks have different breaks in the rock, and the opposite seat stands proud of its bank.
  shelf([[-40, -20], [-29, -29], [-2, -25], [5, -16], [4, 24], [-13, 30], [-36, 25]], -4, 13);
  shelf([[-38, -19], [-29, -26], [-3, -23], [2, -14], [0, 21], [-13, 27], [-34, 23]], 13, 19);
  shelf([[78, -20], [95, -28], [111, -23], [117, 5], [111, 24], [85, 29], [74, 17]], -7, 8);
  shelf([[79, -18], [96, -25], [109, -21], [113, 7], [107, 21], [85, 25], [76, 15]], 8, 14);
  block(77, -15, 94, 15, 14, 19.7, 2);
  block(81, -18, 96, -15.5, 14, 22, 1.1);
  block(81, 15.5, 96, 18, 14, 22, 1.1);
  block(-8, -17, 4, 17, 19, 22, 2);

  const length = 41, halfWidth = 14.5;
  const outline = fillet([[0, -halfWidth], [length, -halfWidth], [length, halfWidth], [0, halfWidth]], [1.4, 1.4, 1.4, 1.4]);
  const rail = fillet([[1, 0], [1, 3], [5, 11], [length - 4, 11], [length - 1, 4], [length - 1, 0]], [1, 1, 2, 2, 1, 1]);
  const windows = [
    [[5.5, 2], [12, 8.5], [7.2, 8.5]], [[8.5, 2], [16, 8.5], [22, 2]],
    [[19, 8.5], [25, 2], [31.5, 8.5]], [[28, 2], [35, 8], [37, 2]],
  ].map(points => fillet(points, [0.9, 0.9, 0.9]));
  function leaf() {
    const group = mk("g", {}, scene);
    return { back: path(group, "sil"), deck: path(group, "sil"), ribs: path(group, "nf lo"), end: path(group, "nf lo"),
      front: path(group, "sil"), pin: path(group, "") };
  }
  const nearLeaf = leaf(), farLeaf = leaf();
  const circle = Array.from({ length: 20 }, (_, i) => [Math.cos(i * Math.PI / 10) * 1.75, Math.sin(i * Math.PI / 10) * 1.75]);
  function drawLeaf(el, baseX, baseZ, inclination) {
    const c = Math.cos(inclination), s = Math.sin(inclination);
    const at = (u, y, v) => P(baseX + c * u - s * v, y, baseZ + s * u + c * v);
    const truss = y => [rail, ...windows].map(shape => poly(shape.map(([u, v]) => at(u, y, v)))).join("");
    for (const [face, y] of [[el.back, -halfWidth], [el.front, halfWidth]]) {
      face.setAttribute("fill-rule", "evenodd");
      face.setAttribute("d", truss(y));
    }
    const edge = offset => outline.map(([u, y]) => at(u, y, offset));
    el.deck.setAttribute("d", poly(hull([...edge(-2.4), ...edge(0)])));
    el.ribs.setAttribute("d", [8, 17, 26, 35].map(u => seg(at(u, -halfWidth + 1, 0), at(u, halfWidth - 1, 0))).join(""));
    el.end.setAttribute("d", seg(at(length, -halfWidth + 1, -0.8), at(length, halfWidth - 1, -0.8)));
    el.pin.setAttribute("d", poly(circle.map(([u, v]) => at(u + 1, halfWidth + 0.2, v))));
  }
  const rest = 53, fold = spring(rest);
  let maxFold = value, progress = null, drawn = NaN;
  function draw() {
    if (drawn === fold.x) return;
    drawn = fold.x;
    const a = rad(drawn);
    drawLeaf(nearLeaf, 0, 22, a);
    drawLeaf(farLeaf, length * Math.cos(a), 22 + length * Math.sin(a), -a * 0.62);
  }
  const loop = register(stage, dt => { const moving = stepS(fold, dt); draw(); return moving; });
  const start = P(0, 0, 22), end = P(82, 0, 22);
  function target(t) {
    progress = t;
    fold.t = t === null ? rest : (1 - t) * maxFold;
    nearLeaf.front.classList.toggle("hi", t === null);
    farLeaf.front.classList.toggle("hi", t !== null && t < 0.96);
    farLeaf.end.classList.toggle("hi", t !== null && t >= 0.96);
    read.textContent = t === null ? "rest" : t >= 0.96 ? "seated" : t <= 0.13 ? "hinge" : "span " + Math.round(t * 100) + "%";
    loop.wake();
  }
  bag.add(pointer(stage, { move: ([x, y]) => {
    const t = clamp((x - start[0]) / (end[0] - start[0]), 0, 1);
    const deckY = start[1] + t * (end[1] - start[1]);
    target(x < start[0] - 44 || x > end[0] + 54 || y < deckY - 114 || y > deckY + 36 ? null : t);
  }, leave: () => target(null) }));
  draw(); target(null);
  bag.add(loop.unregister); bag.add(() => svg.replaceChildren());
  return { set(v) { maxFold = v; target(progress); }, destroy: bag.dispose };
}

hairline({
  name: "folding-bridge",
  means: "Move from the hinge to the far bank to unfold both leaves and seat the crossing on its ledge.",
  rules: [1, 3, 4, 5, 8], range: [45, 70, 86],
  tour: [[135, 143], [202, 164], [286, 191], null],
  mount,
});
