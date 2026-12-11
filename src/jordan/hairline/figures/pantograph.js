const { Cam, clamp, disposer, fit, hull, mk, open, pointer, poly, prism, proj, put,
  register, rings, rrect, seg, solid, spring, stepS } = HL;

const incline = -.52, cs = Math.cos(incline), sn = Math.sin(incline);
const diag = Math.SQRT1_2, rest = .61, arm = 34, link = 39;
function world(u,v,z) {
  const a=u*cs-v*sn, d=u*sn+v*cs;
  return [(d+a)*diag,(d-a)*diag,z];
}
// One hand-cut curved master. The remote nib follows a scaled copy of it.
function master(t) {
  const a = -.48 + t*5.88, bend = 1 + .17*Math.cos(3*a-.4) - .07*Math.sin(2*a);
  return [53 + 13.7*bend*Math.cos(a), 2 + 20*bend*Math.sin(a)];
}
const steps = Array.from({length:97},(_,i)=>master(i/96));
const circle = r => rrect(-r,-r,r,r,r,9);
const front = q => q.nu*sn + q.nv*cs >= 0;

function mount({stage,svg,read},value) {
  const bag = disposer(), C = Cam(45,.5,1.88);
  const bounds = [[-14,-16,-3],[-14,13,-3],[72,-51,1],[161,-51,1],[161,58,-3],
    [72,58,-3],[74,-48,17],[145,-17,34]];
  fit(C,bounds.map(p=>world(...p)),200,164);
  const P=proj(C), project=(u,v,z)=>P(...world(u,v,z));
  const g=mk("g",{},svg);
  function block(x0,y0,x1,y1,z0,z1,r) {
    put(solid(g),prism(project,front,...rings(x0,y0,x1,y1,r,1),z0,z1));
  }
  function paper(x0,y0,x1,y1) {
    block(x0,y0,x1,y1,-2,0,2.5);
    mk("path",{class:"nf lo",d:poly(rrect(x0+2,y0+2,x1-2,y1-2,1.4,5)
      .map(q=>project(q.u,q.v,.1)))},g);
  }
  function hole(u,v,z,r) {
    return poly(circle(r).map(q=>project(u+q.u,v+q.v,z)));
  }
  paper(33,-25,71,28);
  mk("path",{class:"nf",d:open(steps.map(([u,v])=>project(u,v,.2)))},g);
  paper(72,-51,161,58);
  const tracing = mk("path",{class:"nf"},g);
  block(-13,-14,8,12,-3,4,3.6);
  mk("path",{class:"nf lo",d:hole(-8,-9,4,1.45)+hole(-8,7,4,1.45)},g);

  function piston() {
    return {body:solid(g), top:mk("path",{class:"nf lo"},g)};
  }
  function stand(el, p, z0, z1, radius) {
    const at=(u,v,z)=>project(p[0]+u,p[1]+v,z);
    put(el.body,prism(at,front,circle(radius),circle(radius-.55),z0,z1));
    el.top.setAttribute("d",seg(at(-radius*.4,-radius*.23,z1),at(radius*.4,radius*.23,z1)));
  }
  const pivotStand=piston();
  stand(pivotStand,[0,0],4,12,4.1);
  const followerStand=piston(), tipPoint=mk("path",{class:"sil"},g), nibStand=piston();
  function beam() { return {body:solid(g), ports:mk("path",{class:"nf lo"},g)}; }
  const primary=beam(), bearing=piston(), parallel=beam(), rocker=beam(), pencilArm=beam();
  const joints=Array.from({length:4},piston);
  const lead=piston(), pencil=piston();
  const collar=mk("path",{class:"nf"},g);
  const tip=(p,z,r)=>poly(circle(r).map(q=>project(p[0]+q.u,p[1]+q.v,z)));
  const progress=spring(rest,{eps:.0005});
  let ratio=value, active=false, previous=NaN, previousRatio=NaN;

  function bar(el,p,q,z,w,holes) {
    const dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy);
    const ux=dx/len,uy=dy/len;
    const at=(a,b,h)=>project(p[0]+a*ux-b*uy,p[1]+a*uy+b*ux,h);
    const normal=s=>s.nu*(ux*sn+uy*cs)+s.nv*(-uy*sn+ux*cs)>=0;
    const outside=rrect(-w,-w,len+w,w,w,8);
    const inside=rrect(-w+.85,-w+.85,len+w-.85,w-.85,w-.85,8);
    put(el.body,prism(at,normal,outside,inside,z,z+1.7));
    el.ports.setAttribute("d",holes.map(f=>poly(circle(1).map(s=>at(f*len+s.u,s.v,z+1.7)))).join(""));
  }
  function draw(t) {
    if (previous===t && previousRatio===ratio) return;
    previous=t; previousRatio=ratio;
    const d=master(t), radius=Math.hypot(...d);
    const x=(arm*arm-link*link+radius*radius)/(2*radius);
    const h=Math.sqrt(Math.max(0,arm*arm-x*x));
    const a=[(x*d[0]+h*d[1])/radius,(x*d[1]-h*d[0])/radius];
    const b=a.map(v=>v*ratio), v=[d[0]-a[0],d[1]-a[1]];
    const c=[b[0]+v[0],b[1]+v[1]], remote=d.map(n=>n*ratio);
    const trace=steps.slice(0,Math.floor(t*96)+1).concat([d]);
    tracing.setAttribute("d",open(trace.map(([u,v])=>project(u*ratio,v*ratio,.2))));
    stand(followerStand,d,.5,14,1.25);
    const nibFoot=circle(.25).map(q=>project(remote[0]+q.u,remote[1]+q.v,.25));
    const nibHead=circle(1.35).map(q=>project(remote[0]+q.u,remote[1]+q.v,4.5));
    tipPoint.setAttribute("d",poly(hull(nibFoot.concat(nibHead))));
    stand(nibStand,remote,4.5,11,1.35);
    bar(primary,[0,0],b,12,2.8,[.18,.32,.66,.8]);
    stand(bearing,b,13.7,18.2,2.3);
    bar(parallel,a,d,14,2.4,[]);
    bar(rocker,d,c,16,2.5,[.35,.57,.77]);
    bar(pencilArm,b,remote,18,2.8,[.19,.32,.77,.88]);
    [[0,0],a,b,c].forEach((p,i)=>stand(joints[i],p,[13.7,15.7,19.7,19.7][i],[15,17,21,21][i],2.3));
    stand(lead,d,17.7,23,2);
    stand(pencil,remote,11,34,2.15);
    collar.setAttribute("d",tip(remote,22,2.4));
    lead.body.sil.classList.toggle("hi",!active);
    pencil.body.sil.classList.toggle("hi",active);
  }
  draw(rest);
  const loop=register(stage,dt=>{
    const moving=stepS(progress,dt);draw(clamp(progress.x,0,1));return moving;
  });
  bag.add(loop.unregister);
  function retarget(p) {
    let best=Infinity, choice=rest, source="";
    if (p) for (const scale of [1,ratio]) {
      steps.forEach(([u,v],i)=>{
        const q=project(u*scale,v*scale,.2), distance=Math.hypot(p[0]-q[0],p[1]-q[1]);
        if (distance<best) {best=distance;choice=i/96;source=scale===1?"trace":"copy";}
      });
    }
    active=best<=34;
    progress.t=active?choice:rest;
    read.textContent=active?source+" · "+Number(ratio.toFixed(2))+"×":"rest";
    previous=NaN;loop.wake();
  }
  let held=null;
  bag.add(pointer(stage,{move:p=>{held=p;retarget(p);},leave:()=>{held=null;retarget(null);}}));
  bag.add(()=>svg.replaceChildren());
  return {set(v){ratio=v;retarget(held);},destroy:bag.dispose};
}

hairline({
  name:"pantograph",
  means:"Trace the small master and the pantograph carries the same curve to the larger sheet.",
  rules:[1,3,4,6,8],range:[1.9,2.1,2.27],
  tour:[[171,181],[154,155],[275,170],null],mount,
});
