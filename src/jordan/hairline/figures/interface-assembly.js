const { clamp, disposer, mk, pointer, poly, register, rrect, seg, spring, stepS } = HL;

// A point on the window has an across coordinate, a depth and an elevation.
// Across recedes to the right; depth approaches the viewer on the other 30° axis.
const cos30 = Math.sqrt(3) / 2;
const project = (u, v, z) => [50 + (u + v) * cos30, 211 + (v - u) / 2 - z];
const corners = (u, v, w, d, z) => [
  project(u, v, z), project(u + w, v, z),
  project(u + w, v + d, z), project(u, v + d, z),
];
const path = (group, d, kind) => mk("path", { d, class: kind }, group);

function plate(group, u, v, w, d, z, thickness, cap) {
  const top = corners(u, v, w, d, z);
  const foot = corners(u, v, w, d, z - thickness);
  path(group, poly([top[0], top[3], foot[3], foot[0]]), "ax-side");
  path(group, poly([top[3], top[2], foot[2], foot[3]]), "ax-face");
  path(group, poly(top), cap);
}

function pocket(group, u, v, w, d) {
  path(group, poly(corners(u, v, w, d, 0)), "ax-side");
  // The near rim masks part of the floor. Its visible floor meets two inner walls.
  path(group, poly(corners(u, v + 3, w - 3, d - 3, 0)), "ax-face");
  path(group, seg(project(u+w, v, 0), project(u+w, v, -3)), "ax-detail");
}

function inset(group, u, v, w, d, z, radius = 0) {
  const points = radius
    ? rrect(u, v, u+w, v+d, radius, 4).map(({u, v}) => project(u, v, z))
    : corners(u, v, w, d, z);
  path(group, poly(points), "ax-detail");
}

function dimension(parent, a, b, dx, dy) {
  const group = mk("g", {}, parent);
  const start = [a[0] + dx, a[1] + dy], end = [b[0] + dx, b[1] + dy];
  // Ticks cut across the measured span. Dashed extensions return to the actual corners.
  const rule = seg(start, end) + [start, end].map(([x,y]) => seg([x,y-3], [x,y+3])).join("");
  path(group, rule, "ax-measure");
  path(group, seg(a, start) + seg(b, end), "ax-guide");
  return group;
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const root = mk("g", {}, svg);
  const frame = mk("g", {}, root);
  const frameWidth = 196, frameDepth = 149;
  for (const [u, v] of [[0,0], [frameWidth,frameDepth]]) {
    const cross = seg(project(u-12,v,-10), project(u+12,v,-10))
      + seg(project(u,v-12,-10), project(u,v+12,-10));
    path(frame, cross, "ax-guide");
  }
  plate(frame, 0, 0, frameWidth, frameDepth, 0, 10, "ax-top");
  pocket(frame, 4, 4, 188, 16);
  pocket(frame, 4, 23, 30, 121);
  pocket(frame, 37, 23, 100, 121);
  pocket(frame, 140, 23, 52, 121);

  const guides = mk("g", {}, root);
  const measurements = mk("g", {}, guides);
  const toolbarDimension = dimension(measurements, project(5,5,.5), project(191,5,.5), -22,-12.7);
  const keysDimension = dimension(measurements, project(187,26,2.5), project(185.5,115.5,2.5), 20,-11.55);
  const sheets = mk("g", {}, root);
  const toolbar = mk("g", {}, root);
  const keycaps = mk("g", {}, root);
  const rail = mk("g", {}, root);
  const layers = [sheets, toolbar, keycaps, rail];

  // Every insert is built in its seated position. Only the elevation changes.
  plate(sheets, 5, 5, 186, 14, -3, 2, "ax-face");
  inset(sheets, 39, 9, 146, 6, -3, 1.5);
  for (const u of [11, 19, 27]) inset(sheets, u, 10, 4, 4, -3, 2);
  plate(sheets, 5, 24, 28, 119, .5, 3.5, "ax-top");
  inset(sheets, 8, 27, 22, 17, .5);
  for (const [row, width] of [[53, 14], [65, 11], [77, 14], [89, 9]]) {
    inset(sheets, 9, row, 3, 3, .5);
    path(sheets, seg(project(15, row+1.5, .5), project(15+width, row+1.5, .5)), "ax-detail");
  }

  plate(sheets, 38, 24, 98, 63, .5, 3.5, "ax-face");
  for (const [u, v] of [[38, 93], [89, 93], [38, 122], [89, 122]]) {
    plate(sheets, u, v, 47, 21, .5, 3.5, "ax-face");
  }
  for (const u of [42, 55, 68]) inset(sheets, u, 97, 10, 12, .5, 1.2);
  inset(sheets, 94, 97, 15, 3, .5, 1);
  inset(sheets, 93, 126, 39, 11, .5, 2);

  plate(sheets, 141, 24, 50, 42, .5, 3.5, "ax-face");
  plate(sheets, 141, 71, 50, 12, .5, 3.5, "ax-top");
  inset(sheets, 144, 74, 13, 6, .5);
  plate(sheets, 141, 89, 50, 54, .5, 3.5, "ax-face");
  inset(sheets, 145, 94, 42, 44, .5);
  for (const u of [155.5, 166, 176.5]) {
    path(sheets, seg(project(u, 94, .5), project(u, 138, .5)), "ax-detail");
  }
  for (const v of [105, 116, 127]) {
    path(sheets, seg(project(145, v, .5), project(187, v, .5)), "ax-detail");
  }

  plate(toolbar, 5, 5, 186, 14, .5, 3.5, "ax-top");
  inset(toolbar, 9, 8, 10, 8, .5, 2);
  inset(toolbar, 23, 8, 103, 8, .5, 3.5);
  inset(toolbar, 132, 8.5, 26, 7, .5, 3.5);
  for (const u of [164, 176]) inset(toolbar, u, 8, 9, 8, .5, 3);
  plate(rail, 24, 9, 101, 6, 2.5, 2, "ax-face");

  // The lifted button groups share footprints with the sidebar, utility tile and grid.
  plate(keycaps, 8, 27, 22, 17, 2.5, 2, "ax-face");
  for (const u of [10, 16.5, 23]) inset(keycaps, u, 31, 5, 8, 2.5, 1.5);
  plate(keycaps, 144, 26, 43, 12, 2.5, 2, "ax-top");
  inset(keycaps, 148, 29, 35, 5, 2.5, 1.5);
  for (const v of [42, 54]) {
    for (const u of [146, 160, 174]) plate(keycaps, u, v, 11, 9, 2.5, 2, "ax-face");
  }
  for (const v of [97, 108]) {
    for (const u of [168, 178.5]) plate(keycaps, u, v, 7, 7.5, 2.5, 2, "ax-face");
  }

  const pins = [[5,24,0], [191,143,0], [5,5,1], [191,5,1],
    [8,27,2], [187,26,2], [185.5,115.5,2], [24,9,3], [125,9,3]];
  const projections = pins.map(() => path(guides, "", "ax-guide"));
  const travel = spring(0, { eps: .0006 });
  let spread = value;
  let last = NaN;
  function paint() {
    if (last === travel.x) return;
    last = travel.x;
    const p = clamp(travel.x, 0, 1);
    const gain = clamp(1 + (spread-46)/100, .8, 1.1);
    const contentLift = gain * 44 * (1 - clamp(p/.68, 0, 1));
    const toolbarLift = gain * 91 * (1 - clamp((p-.09)/.78, 0, 1));
    const controlLift = contentLift + gain * 40 * (1 - clamp((p-.23)/.77, 0, 1));
    const railLift = toolbarLift + gain * 18 * (1 - clamp((p-.42)/.58, 0, 1));
    const heights = [contentLift, toolbarLift, controlLift, railLift];
    layers.forEach((group, i) => group.setAttribute("transform", "translate(0 " + -heights[i] + ")"));
    toolbarDimension.setAttribute("transform", toolbar.getAttribute("transform"));
    keysDimension.setAttribute("transform", keycaps.getAttribute("transform"));
    measurements.setAttribute("opacity", String(1 - clamp(p/.7, 0, 1)));
    pins.forEach(([u, v, layer], i) => {
      const start = layer === 3 ? toolbarLift : layer === 2 ? contentLift : 0;
      const end = heights[layer];
      projections[i].setAttribute("d", end > start+1 ? seg(project(u, v, start), project(u, v, end)) : "");
    });
  }
  const clock = register(stage, dt => {
    const moving = stepS(travel, dt);
    paint();
    return moving;
  });
  bag.add(clock.unregister);
  function aim(p) {
    const phase = p ? clamp((p[0]-65)/264, 0, 1) : 0;
    travel.t = phase;
    read.textContent = !p ? "rest" : phase >= .99 ? "seated" : "assembly " + Math.round(phase*100) + "%";
    clock.wake();
  }
  bag.add(pointer(stage, { move: aim, leave: () => aim(null) }));
  bag.add(() => svg.replaceChildren());
  return { set(v) { spread = v; last = NaN; clock.wake(); }, destroy: bag.dispose };
}

hairline({
  name: "interface-assembly",
  means: "Move right to seat the content panels, toolbar, and control keys in their window frame.",
  rules: [3,4,5,8,9], range: [27,46,61],
  tour: [[69,180], [196,160], [274,140], [336,146], null], mount,
});
