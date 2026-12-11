/** A survey telescope on a three-legged stand. Its sight turns and tilts onto the centre of a prism target. */
const { Cam, disposer, facing, fillet, fit, hull, mk, open, pointer, poly, prism, proj,
  put, register, rings, seg, solid, tdone, tset, tval, tween } = HL;

function mount({ stage, svg, read }, value) {
  const bag = disposer(), camera = Cam(45, 0.5, 2.14);
  const cx = -8, cy = 6, height = 63, tau = Math.PI * 2;
  const markers = [[-65, 20, 17], [-12, -68, 23], [66, -4, 15]];
  fit(camera, [[-67, 23, 0], [-12, -70, 26], [66, -6, 0], [17, 32, 0], [-24, -1, 77]], 200, 164);
  const P = proj(camera), front = facing(camera), scene = mk("g", {}, svg);
  const path = (group, cls, d = "") => mk("path", { class: cls, d }, group);
  const disk = Array.from({ length: 40 }, (_, i) => [Math.cos(i * tau / 40), Math.sin(i * tau / 40)]);
  const groundRing = (x, y, z, r) => disk.map(([u, v]) => P(x + u * r, y + v * r, z));
  const ray = path(scene, "nf dash");
  const targets = markers.map(([x, y, z]) => {
    path(scene, "nf lo", open(groundRing(x, y, 0, 4.8)));
    const bottom = groundRing(x, y, 0, 1.2), top = groundRing(x, y, z - 1, 1.2);
    path(scene, "", poly(hull([...bottom, ...top])));
    // A forward-facing prism on a short survey rod, with the circular glass recessed in a square housing.
    const yaw = Math.atan2(cy - y, cx - x);
    const face = (u, v) => P(x - Math.sin(yaw) * u, y + Math.cos(yaw) * u, z + v);
    const outline = fillet([[-6.8, -4], [0, -7.8], [6.8, -4], [6.8, 4.4], [0, 7.8], [-6.8, 4.4]], [1.1, 1, 1.1, 1.1, 1, 1.1]);
    const target = path(scene, "sil", poly(outline.map(([u, v]) => face(u, v))));
    path(scene, "lo", poly(disk.map(([u, v]) => face(u * 4.4, v * 4.4))));
    return target;
  });

  const feet = [[-20, -14], [18, -17], [1, 27]].sort((a, b) => a[0] + a[1] - b[0] - b[1]);
  for (const [dx, dy] of feet) {
    const length = Math.hypot(dx, dy), sx = -dy / length, sy = dx / length;
    const shaft = (t, w, depth = 0) => P(cx + dx * (1 - 0.8 * t) + sx * w - sy * depth,
      cy + dy * (1 - 0.8 * t) + sy * w + sx * depth, 44 * t);
    const cap = (t, w) => disk.map(([u, v]) => shaft(t, u * w, v * w * 0.68));
    const section = (lo, hi, w0, w1) => poly(hull([...cap(lo, w0), ...cap(hi, w1)]));
    path(scene, "", section(0, 0.61, 1.1, 1.9));
    path(scene, "sil", section(0.36, 1, 2.1, 3.1));
    path(scene, "nf lo", seg(shaft(0.41, 0), shaft(0.94, 0)));
    path(scene, "", section(0.36, 0.43, 2.6, 2.7));
  }
  function pedestal(radius, base, top) {
    const ring = rings(cx - radius, cy - radius, cx + radius, cy + radius, radius - 0.1, 0.7);
    put(solid(scene), prism(P, front, ...ring, base, top));
  }
  pedestal(10.7, 41, 45); pedestal(6.5, 45, 48.5); pedestal(10, 48.5, 52);

  const restYaw = -0.48, restTilt = 0.12;
  const bearing = tween(restYaw), elevation = tween(restTilt);
  let zoom = value, chosen = -1, lastYaw = NaN, lastTilt = NaN, lastZoom = NaN;
  const optic = mk("g", {}, scene), farArm = path(optic, ""), body = mk("g", {}, optic), nearArm = path(optic, "");
  const bearingPin = path(optic, "nf lo");
  // Eyecup, focuser, barrel and sunshade: the objective is much broader than the ocular end.
  const barrels = [[-19, -15, 4.1, 4.3], [-15, -9, 3.4, 3.8], [-9, 5, 6.1, 6.5], [5, 12, 7, 7.8], [12, 20, 8.3, 8.3]];
  const parts = barrels.map(() => {
    const group = mk("g", {}, body);
    return { group, outside: path(group, "sil"), lens: path(group, "nf lo") };
  });
  const arm = fillet([[-6.5, 51.3], [-5.3, 63.4], [-2.8, 67], [2.8, 67], [5.5, 63.3], [6.5, 51.3]], [1, 1, 2, 2, 1, 1]);
  function draw(yaw, tilt) {
    if (yaw === lastYaw && tilt === lastTilt && zoom === lastZoom) return;
    lastYaw = yaw; lastTilt = tilt; lastZoom = zoom;
    const c = Math.cos(yaw), s = Math.sin(yaw), ct = Math.cos(tilt), st = Math.sin(tilt);
    const tube = (u, v, w) => P(cx + c * (ct * u - st * w) - s * v,
      cy + s * (ct * u - st * w) + c * v, height + st * u + ct * w);
    const lip = (u, r) => disk.map(([v, w]) => tube(u, v * r, w * r));
    const frontIsLens = (c + s) * ct * 0.612 + st * 0.5 > 0;
    const sections = frontIsLens ? [0, 1, 2, 3, 4] : [4, 3, 2, 1, 0];
    for (const i of sections) {
      const [start, fixedEnd, r0, r1] = barrels[i], stop = fixedEnd + (i === 4 ? zoom : 0);
      const el = parts[i];
      el.outside.setAttribute("d", poly(hull([...lip(start, r0), ...lip(stop, r1)])));
      const end = frontIsLens ? stop : start, r = frontIsLens ? r1 : r0;
      el.lens.setAttribute("d", poly(lip(end, r * 0.78)));
    }
    if (frontIsLens !== body.frontIsLens) {
      for (const i of sections) body.append(parts[i].group);
      body.frontIsLens = frontIsLens;
    }
    const hand = c - s >= 0 ? 1 : -1;
    const wall = (u, v, z) => P(cx + c * u - s * v, cy + s * u + c * v, z);
    farArm.setAttribute("d", poly(arm.map(([u, z]) => wall(u, -hand * 7.2, z))));
    nearArm.setAttribute("d", poly(arm.map(([u, z]) => wall(u, hand * 7.2, z))));
    bearingPin.setAttribute("d", poly(disk.map(([u, v]) => wall(2.7 * u, hand * 7.3, height + v * 2.7))));
    // The short sight extension follows the actual barrel while it turns; the selected target stays fixed.
    const distance = chosen < 0 ? 0 : Math.hypot(markers[chosen][0] - cx, markers[chosen][1] - cy, markers[chosen][2] - height);
    ray.setAttribute("d", chosen < 0 ? "" : seg(tube(21 + zoom, 0, 0), tube(distance, 0, 0)));
  }
  const loop = register(stage, (_dt, now) => {
    draw(tval(bearing, now), tval(elevation, now)); return !tdone(bearing, now) || !tdone(elevation, now);
  });
  const centers = markers.map(point => P(...point));
  function select(index) {
    if (chosen === index) return;
    chosen = index;
    const now = performance.now(), current = tval(bearing, now), target = markers[index];
    const targetYaw = target ? Math.atan2(target[1] - cy, target[0] - cx) : restYaw;
    const turn = Math.atan2(Math.sin(targetYaw - current), Math.cos(targetYaw - current));
    const targetTilt = target ? Math.atan2(target[2] - height, Math.hypot(target[0] - cx, target[1] - cy)) : restTilt;
    tset(bearing, current + turn, now, 0); tset(elevation, targetTilt, now, 0);
    targets.forEach((el, i) => el.classList.toggle("hi", i === index));
    parts[4].outside.classList.toggle("hi", index < 0);
    read.textContent = index < 0 ? "rest" : "station 0" + (index + 1);
    lastYaw = NaN; loop.wake();
  }
  bag.add(pointer(stage, { move: ([x, y]) => {
    const dist = centers.map(([px, py]) => Math.hypot(px - x, py - y)), nearest = Math.min(...dist);
    select(nearest < 34 ? dist.indexOf(nearest) : -1);
  }, leave: () => select(-1) }));
  parts[4].outside.classList.add("hi"); read.textContent = "rest"; draw(restYaw, restTilt);
  bag.add(loop.unregister); bag.add(() => svg.replaceChildren());
  return { set(v) { zoom = v; loop.wake(); }, destroy: bag.dispose };
}

hairline({
  name: "survey-instrument",
  means: "Sight a survey marker to turn the telescope and lower its optical axis onto the prism.",
  rules: [1, 3, 4, 5, 8], range: [0, 3, 8],
  tour: [[85, 157], [298, 119], [320, 241], null],
  mount,
});
