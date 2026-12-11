const { disposer, hull, mk, open, pointer, poly, register, rrect,
  tdone, tset, tval, tween } = HL;

// Each enclosure shares the same drawing axes: along the panel, out from it, and up.
const frame = (x, y) => (u, v, z) => [x + u + v, y - .575 * u + .575 * v - z];
const panel = frame(164, 432), terminal = frame(471, 428), junction = frame(204, 527);
const jackPositions = [57, 101, 145], jackHeight = 101;
const toStage = ([x, y]) => [x * .7 - 20.8, y * .63 - 37.15];
const makePath = (group, cls, d) => mk("path", {class: cls, d}, group);
const facingLeft = (P, v) => (u, reach, z) => P(-reach, v+u, z);

function deck(group, P, corners, bottom, top) {
  // Trace the visible walls of the stepped footprint before closing it with the lid.
  const walls = corners.map((a, i) => [a, corners[(i + 1) % corners.length]])
    .filter(([[u, v], [x, y]]) => x < u || y < v)
    .sort((a, b) => a.reduce((s, [u, v]) => s + v - u, 0) - b.reduce((s, [u, v]) => s + v - u, 0));
  for (const [a, b] of walls) {
    makePath(group, a[1] === b[1] ? "ax-face" : "ax-side",
      poly([P(...a, top), P(...b, top), P(...b, bottom), P(...a, bottom)]));
  }
  makePath(group, "ax-top", poly(corners.map(([u, v]) => P(u, v, top))));
}

function block(group, P, u, v, w, d, z, h) {
  deck(group, P, [[u,v], [u+w,v], [u+w,v+d], [u,v+d]], z, z+h);
}

function plate(group, P, v, u, z, w, h, radius, cls) {
  return makePath(group, cls, poly(rrect(u,z,u+w,z+h,radius).map(q => P(q.u,v,q.v))));
}

function ring(P, u, v, z, r) {
  return Array.from({length:24}, (_, i) => {
    const a = Math.PI * i / 12;
    return P(u + Math.cos(a) * r, v, z + Math.sin(a) * r);
  });
}

// A round sleeve seen along the front panel's normal, with its open end facing the viewer.
function sleeve(group, P, u, z, v, length, r) {
  const back = ring(P,u,v,z,r), front = ring(P,u,v+length,z,r);
  makePath(group,"ax-side",poly(hull([...back, ...front])));
  return makePath(group,"ax-face",poly(front));
}

function screw(group, P, u, v, z, r) {
  makePath(group,"ax-detail",poly(ring(P,u,v,z,r)));
  makePath(group,"ax-detail",open([P(u-r*.55,v,z-r*.36),P(u+r*.55,v,z+r*.36)]));
}

function lidScrew(group, P, u, v, z) {
  const points = Array.from({length:16}, (_, i) => P(u+2.7*Math.cos(i*Math.PI/8),v+2.7*Math.sin(i*Math.PI/8),z));
  makePath(group,"ax-detail",poly(points));
}

function socket(group, u, z, r) {
  sleeve(group,panel,u,z,0,3.7,r);
  const rim = sleeve(group,panel,u,z,3.7,6,r*.79);
  makePath(group,"ax-detail",poly(ring(panel,u,10,z,r*.57)));
  return rim;
}

function plug(group, u, z, length, radius) {
  sleeve(group,panel,u,z,3,7,radius*1.15);
  const grip = sleeve(group,panel,u,z,10,length-17,radius);
  for (const depth of [length-18,length-13,length-8]) {
    makePath(group,"ax-detail",open(ring(panel,u,depth,z,radius).slice(6,19)));
  }
  sleeve(group,panel,u,z,length-7,7,radius*.68);
  return grip;
}

function cableOutline(points, radius) {
  // Sample the cubic centreline, then offset both edges by the cable radius.
  const centers = [points[0]];
  for (let i = 0; i < points.length-1; i += 3) {
    const [a,b,c,d] = points.slice(i,i+4);
    for (let j = 1; j <= 14; j++) {
      const t = j / 14, s = 1-t;
      centers.push([0,1].map(k => s*s*s*a[k] + 3*s*s*t*b[k] + 3*s*t*t*c[k] + t*t*t*d[k]));
    }
  }
  const left = [], right = [];
  centers.forEach(([x,y], i) => {
    const a = centers[Math.max(0,i-1)], b = centers[Math.min(centers.length-1,i+1)];
    const dx = b[0]-a[0], dy = b[1]-a[1], amount = radius / (Math.hypot(dx,dy) || 1);
    left.push([x-dy*amount,y+dx*amount]); right.push([x+dy*amount,y-dx*amount]);
  });
  return poly([...left, ...right.reverse()]);
}

function chassis(scene) {
  const P = panel;
  block(scene,P,0,-55,266,55,0,133);
  const lid = [[0,-55],[38,-55],[38,-46],[66,-46],[66,-55],[205,-55],[205,-46],[238,-46],[238,-55],
    [266,-55],[266,0],[235,0],[235,-31],[171,-31],[171,0],[91,0],[91,-12],[33,-12],[33,0],[0,0]];
  deck(scene,P,lid,133,148);
  for (const [u,z] of [[10,13],[253,12],[21,116],[254,125]]) screw(scene,P,u,0,z,5.2);
  // The left wall carries a service hatch and a mounting ear.
  for (const [a,b,c,d] of [[-48,11,-17,125],[-43,18,-23,117],[-40,71,-26,105]]) {
    makePath(scene,"ax-detail",poly([[a,b],[c,b],[c,d],[a,d]].map(([v,z]) => P(0,v,z))));
  }
  block(scene,P,-21,-51,21,5,42,46);
  const strip = [[14,14],[14,81],[28,88],[77,88]];
  makePath(scene,"ax-detail",open(strip.map(([u,z]) => P(u,0,z))));
  plate(scene,P,0,160,53,84,68,4,"ax-detail");
  plate(scene,P,0,164,58,76,58,3.5,"ax-detail");
  plate(scene,P,1.5,168,64,36,47,1.5,"ax-side");
  plate(scene,P,5,172,68,25,37,1,"ax-detail");
  plate(scene,P,5,198,82,5,9,1,"ax-face");
  const rims = jackPositions.map(u => socket(scene,u,jackHeight,9.4));
  for (const [u,z,r] of [[60,66,7],[145,62,9],[184,63,7.5],[220,95,8.5],[218,27,9],[174,27,8],[136,26,7.5]]) socket(scene,u,z,r);
  return rims;
}

function remoteBoxes(scene) {
  const P = terminal;
  block(scene,P,0,-59,73,59,0,35);
  block(scene,P,0,-59,73,9,35,12);
  block(scene,P,0,-9,73,9,35,12);
  block(scene,P,7,-47,10,32,35,7);
  block(scene,P,32,-44,18,12,35,19);
  block(scene,P,45,-32,14,13,35,9);
  for (const [u,v] of [[6,-54],[66,-54],[6,-4],[66,-4]]) lidScrew(scene,P,u,v,47);
  const J = junction;
  block(scene,J,0,-64,32,64,0,9);
  block(scene,J,0,-64,32,9,9,13);
  block(scene,J,0,-47,32,8,9,8);
  block(scene,J,0,-29,32,29,9,18);
  for (const u of [6,26]) for (const v of [-23,-5]) lidScrew(scene,J,u,v,27);
}

function mount({stage,svg,read}, value) {
  const bag = disposer();
  const scene = mk("g",{transform:"translate(-20.8 -37.15) scale(.7 .63)"},svg);
  makePath(scene,"ax-guide","M58 240L355 68M96 295L421 107M80 441L470 216M129 508L473 309M207 548L547 352M87 190L183 246M275 103L469 215M136 419L353 545M401 313L571 412");
  makePath(scene,"ax-measure","M78 300L78 380M73 304L84 297M73 384L84 377M86 297L102 288M85 376L102 366");

  const staticCable = (p,r) => makePath(scene,"ax-face",cableOutline(p,r));
  // Rear jumper and bracket behind the enclosure.
  staticCable([[482,199],[497,207],[499,207],[499,224],[499,237],[499,249],[499,254],
    [499,263],[481,259],[488,263],[513,277],[574,290],[527,316],[520,320],[511,325],[498,331]],3.3);
  const bracket = frame(472,276);
  block(scene,bracket,0,-8,16,8,0,18);
  block(scene,bracket,0,-8,16,8,65,28);
  for (const z of [12,81]) sleeve(scene,bracket,3,z,-54,53,5.4);

  const sockets = chassis(scene);
  // The fixed lines terminate at the two remote enclosures; the large lead is free to reroute.
  staticCable([[129,370],[111,381],[84,393],[76,399],[62,407],[64,418],[80,427],
    [107,443],[124,452],[151,469]],2.9);
  sleeve(scene,facingLeft(panel,-35),0,42,0,12,5.4);
  const bridged = panel(65,44,25);
  staticCable([bridged,[311,409],[328,411],[348,421],[368,431],[381,419],[430,394]],2.8);
  plug(scene,65,25,44,6.7);
  const nearFeed = panel(26,39,24);
  staticCable([nearFeed,[268,428],[276,436],[276,465],[276,491],[282,521],[269,526],
    [253,533],[248,522],[229,513]],3.1);
  plug(scene,26,24,39,7.4);
  remoteBoxes(scene);
  // Cable glands on the left faces of the remote boxes.
  sleeve(scene,facingLeft(terminal,-35),0,19,0,8,6.2);
  sleeve(scene,facingLeft(terminal,-4),0,12,0,8,6.1);
  sleeve(scene,junction,21,11,0,8,5.5);
  const outlet = terminal(40,8,15);
  staticCable([outlet,[530,402],[545,410],[559,418]],2.7);
  sleeve(scene,terminal,40,15,0,8,5.6);

  const cable = makePath(scene,"ax-face","");
  const plugGroup = mk("g",{},scene);
  const plugBody = plug(plugGroup,jackPositions[0],jackHeight,63,9.3);
  const socketCenters = jackPositions.map(u => toStage(panel(u,6,jackHeight)));
  const live = tween(0), slack = tween(value);
  let chosen = -1, lastIndex, lastSlack;
  function draw(index, depth) {
    if (lastIndex === index && lastSlack === depth) return;
    lastIndex = index; lastSlack = depth;
    const u = jackPositions[0]+44*index;
    const withdraw = Math.abs(Math.sin(index*Math.PI))*11;
    const dx = u-jackPositions[0];
    plugGroup.setAttribute("transform","translate("+(dx+withdraw)+" "+(-.575*dx+.575*withdraw)+")");
    const [x,y] = panel(u,63+withdraw,jackHeight);
    const elbow = x+37, floor = 483-.26*dx+(depth-28)*.75;
    const end = facingLeft(terminal,-4)(0,8,12);
    const bend = Math.min(34,(end[0]-elbow)*.52);
    cable.setAttribute("d",cableOutline([[x,y],[x+23,y+13],[elbow,y+19],[elbow,y+52],
      [elbow,y+73],[elbow,floor-35],[elbow,floor-24],
      [elbow,floor+3],[elbow+bend*.4,floor+10],[elbow+bend,floor],
      [elbow+bend+8,floor-4.6],[end[0]-9,end[1]+5.2],end],4.25));
  }
  const loop = register(stage,(_dt,now) => {
    draw(tval(live,now),tval(slack,now));
    return !tdone(live,now) || !tdone(slack,now);
  });
  function select(index) {
    if (chosen === index) return;
    chosen = index;
    tset(live,Math.max(0,index),performance.now(),0);
    sockets.forEach((rim,i) => rim.classList.toggle("hi",i === index));
    plugBody.classList.toggle("hi",index < 0);
    read.textContent = index < 0 ? "rest" : "jack 0"+(index+1);
    loop.wake();
  }
  bag.add(pointer(stage,{move([x,y]) {
    const distances = socketCenters.map(([cx,cy]) => Math.hypot(cx-x,cy-y));
    const closest = Math.min(...distances);
    select(closest < 16 ? distances.indexOf(closest) : -1);
  },leave() { select(-1); }}));
  draw(0,value); plugBody.classList.add("hi"); read.textContent = "rest";
  bag.add(loop.unregister);
  bag.add(() => svg.replaceChildren());
  return {set(v) { tset(slack,v,performance.now(),0); loop.wake(); },destroy:bag.dispose};
}

hairline({
  name:"patch-bay",
  means:"An upright field patch panel with two remote modules. Choose a socket to move the patch lead.",
  rules:[1,4,5,8,9], range:[16,28,40], tour:jackPositions.map(u=>toStage(panel(u,6,jackHeight))).concat([null]), mount,
});
