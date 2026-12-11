const { Cam, clamp, disposer, facing, fit, mk, open, pointer, poly, prism,
  proj, put, register, rings, rrect, seg, solid, spring, stepS } = HL;

const sheet = rings(-47, -35, 47, 35, 3.5, 1);
const round = (x, y, r) => rrect(x-r, y-r, x+r, y+r, r, 10);
const pins = [[-35, -27], [36, 25]];
// Each plate carries a different separation of the same radiating line screen.
// Cropped crescents are printing surfaces, with paper showing between them.
function screen(i) {
  const paths = [];
  for (let n = 0; n < 3; n++) {
    const a = .36 + i * .64, b = a + 3.38;
    const contour = [];
    for (let k = 0; k <= 34; k++) {
      const t = a + (b - a) * k / 34;
      contour.push([Math.cos(t)*(17+n*4), Math.sin(t)*(10+n*3.1)]);
    }
    for (let k = 34; k >= 0; k--) {
      const t = a + (b - a) * k / 34;
      const width = .3 + 1.05*Math.sin(Math.PI*k/34);
      contour.push([Math.cos(t)*(17+n*4-width), Math.sin(t)*(10+n*3.1-width)]);
    }
    paths.push(contour);
  }
  return paths;
}
const targets = [[-34, 22], [34, -22]];
function marks(P, z) {
  return targets.map(([x,y]) => {
    const edge = open(round(x,y,2.3).map(q => P(q.u,q.v,z)));
    return edge + seg(P(x-5,y,z),P(x+5,y,z)) + seg(P(x,y-5,z),P(x,y+5,z));
  }).join("");
}

function mount({ stage, svg, read }, value) {
  const bag = disposer(), C = Cam(45, .5, 1.88);
  fit(C, [[-60,-43,-4], [61,-43,-4], [-60,43,-4], [61,43,-4],
    [-67,-36,68], [-67,24,68], [30,-36,68]], 200, 165);
  const P = proj(C), front = facing(C), g = mk("g", {}, svg);
  const base = rings(-53,-41,53,41,5.5,1.8);
  put(solid(g), prism(P,front,...base,-4.5,0));
  const lip = mk("path",{class:"nf lo"},g);
  lip.setAttribute("d", open(rrect(-47,-35,47,35,2.5,6).map(q=>P(q.u,q.v,.05))));
  for (const [x,y] of pins) {
    put(solid(g), prism(P,front,round(x,y,2),round(x,y,1.35),0,8.6));
  }
  const sheets = [0,1,2].map(i => {
    const group = mk("g",{},g);
    return { metal:solid(group), holes:mk("path",{class:"nf"},group),
      targets:mk("path",{class:"nf"},group),
      screen:mk("path",{class:"nf"},group), pegs:pins.map(()=>solid(group)),
      contours:screen(i), last:NaN, z:NaN };
  });
  const rest = .23, progress = spring(rest, { eps: .0006 });
  let lift = value, pointerHere = false, lastValue = NaN, lastLift = NaN;

  function paint(p) {
    if (p === lastValue && lift === lastLift) return;
    lastValue = p; lastLift = lift;
    const active = pointerHere ? clamp(Math.floor(p * 3),0,2) : 2;
    sheets.forEach((s,i) => {
      const close = clamp(p * 1.55 - i * .275,0,1);
      const remaining = 1 - close * close * (3 - 2 * close);
      // Thickness and the air gaps beneath lower plates carry the upper plate.
      const below = i === 0 ? 0 : sheets[i-1].z;
      const z = below + 1.85 + remaining * lift * [ .56,.9,1 ][i];
      s.metal.sil.classList.toggle("hi",i === active);
      if (s.last === remaining && s.z === z) return;
      s.last = remaining; s.z = z;
      const dx = -remaining * [2,13,22][i], dy = remaining * [-8,3,11][i];
      const turn = remaining * [-.04,.09,-.13][i], c = Math.cos(turn), n = Math.sin(turn);
      const at = (x,y,h) => P(dx+x*c-y*n, dy+x*n+y*c, h);
      put(s.metal,prism(at,front,...sheet,z-1.35,z));
      s.holes.setAttribute("d",pins.map(([x,y]) => poly(round(x,y,2.5).map(q=>at(q.u,q.v,z)))).join(""));
      s.targets.setAttribute("d",marks(at,z));
      s.screen.setAttribute("d",s.contours.map(path=>poly(path.map(([x,y])=>at(x,y,z)))).join(""));
      // Only the exposed segment of a seated pin pierces the plate. The next
      // plate in paint order naturally hides that segment again.
      pins.forEach(([x,y],j) => {
        const aligned = Math.hypot(dx+x*c-y*n-x,dy+x*n+y*c-y) < .5;
        const peg = s.pegs[j];
        put(peg, aligned && z<8.6
          ? prism(P,front,round(x,y,2),round(x,y,1.35),z,8.6)
          : {sil:"",crease:""});
      });
    });
  }
  paint(rest);
  const loop = register(stage,dt => {
    const moving = stepS(progress,dt);
    paint(clamp(progress.x,0,1));
    return moving;
  });
  bag.add(loop.unregister);

  function setPointer(p) {
    const inBed = p && p[0] >= 61 && p[0] <= 339 && p[1] >= 55 && p[1] <= 280;
    pointerHere = !!inBed;
    const amount = pointerHere ? clamp((p[0]-79)/242,0,1) : rest;
    progress.t = amount;
    read.textContent = !pointerHere ? "rest" : amount > .97 ? "in register" : "register " + (clamp(Math.floor(amount*3),0,2)+1);
    lastValue = NaN;
    loop.wake();
  }
  bag.add(pointer(stage,{move:setPointer,leave:()=>setPointer(null)}));
  bag.add(()=>svg.replaceChildren());
  return { set(v) { lift=v; loop.wake(); }, destroy:bag.dispose };
}

hairline({
  name: "registration-plates",
  means: "Move right to lower three printing plates onto the locating pins, bringing their separations into register.",
  rules: [1, 3, 4, 6, 8], range: [12, 20, 27],
  tour: [[97, 133], [204, 150], [326, 193], null], mount,
});
