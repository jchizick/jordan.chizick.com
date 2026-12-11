const { Cam, fit, proj, circ, hull, poly, open, seg, clamp, lerp, rad,
  rings, prism, facing, solid, put, spring, stepS, mk, register, pointer, disposer } = HL;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(48,.52,2.2);
  fit(C,[[-55,-28,8],[-55,28,66],[56,28,66],[66,-28,8],
    [65,28,12],[15,19,0]],201,158);
  const P = proj(C), root = mk("g",{},svg);
  const line = (group,d,cls) => mk("path",{d,class:cls},group);
  const center = 38, circle = circ(1,76);
  // Every circular section is normal to the optical axis, which runs along x.
  const ring = (x,r) => circle.map(({u,v})=>P(x,r*u,center+r*v));
  const point = (x,r,t) => P(x,r*Math.cos(t),center+r*Math.sin(t));
  function barrel(group,x0,x1,r0,r1) {
    line(group,poly(hull(ring(x0,r0).concat(ring(x1,r1)))),"sil");
    line(group,poly(ring(x1,r1-.85)),"nf lo");
  }
  const sole = rings(-31,-17,8,18,3,1);
  put(solid(root),prism(P,facing(C),sole[0],sole[1],0,4));
  const shoe = rings(-25,-10,3,11,2,.8);
  put(solid(root),prism(P,facing(C),shoe[0],shoe[1],4,15));
  barrel(root,-56,-51,20.5,23);
  barrel(root,-51,-43,26.5,26.5);
  barrel(root,-43,-37,25.2,24.3);

  // Longitudinal cut: a far cut face, an inner wall and the near lip, in that order.
  const farAngle=rad(151), nearAngle=rad(350);
  const left=-36.8, right=20;
  const rim=(x,r)=>Array.from({length:54},(_,i)=>point(x,r,lerp(farAngle,nearAngle,i/53)));
  const edge=(angle,r0,r1)=>[point(left,r0,angle),point(right,r0,angle),point(right,r1,angle),point(left,r1,angle)];
  line(root,poly([...rim(left,24.5),...rim(right,24.5).reverse()]),"sil");
  line(root,poly(edge(farAngle,24.5,21.9)),"lo");
  line(root,open(rim(left,21.9)),"nf lo");

  // The curved optical group translates along the cutaway on its carrier.
  const carriage = mk("g",{},root);
  const lensBody=poly(hull(ring(-7,1).concat(ring(-5,12.5),ring(-2.6,18.8),
    ring(2.6,18.8),ring(5,12.5),ring(7,1))));
  line(carriage,lensBody,"sil");
  barrel(carriage,-2.7,2.7,19.8,19.8);
  const movingEdge=line(carriage,poly(ring(2.9,18.05)),"nf");
  const glassProfile = Array.from({length:27},(_,i)=>{
    const t=Math.PI*i/26;
    return P(2.9+3.9*Math.sin(t),0,center+18*Math.cos(t));
  });
  line(carriage,open(glassProfile),"nf lo");
  // The outside lip hides the bottom of the optical element.
  line(root,poly([...rim(left,24.45).slice(-15),...rim(right,24.45).slice(-15).reverse()]),"sil");
  line(root,poly(edge(nearAngle,24.45,21.9)),"lo");

  barrel(root,20,47,25,25);
  const collar=mk("g",{},root);
  barrel(collar,20,24,25,28);
  barrel(collar,24,43,28.3,28.3);
  const grip=line(collar,"","nf lo");
  const datum=line(collar,"","nf");
  barrel(root,43,48,27.1,25.5);
  barrel(root,48,55,24.3,24.3);
  line(root,poly(ring(55.1,20.8)),"nf");
  line(root,poly(ring(54.8,17.4)),"nf lo");

  let travel=value, aim=null;
  const focus=spring(.16);
  const camY=Math.sin(rad(48))*Math.sqrt(1-.52*.52);
  function paint() {
    const t=clamp(focus.x,0,1);
    const position=-29+t*travel;
    const a=P(0,0,center),b=P(position,0,center);
    carriage.setAttribute("transform","translate("+(b[0]-a[0])+" "+(b[1]-a[1])+")");
    const pitch=P(4*t,0,center);
    collar.setAttribute("transform","translate("+(pitch[0]-a[0])+" "+(pitch[1]-a[1])+")");
    const turn=rad(-59+119*t), grooves=[];
    for(let i=0;i<30;i++){
      const angle=2*Math.PI*i/30+turn;
      if(camY*Math.cos(angle)+.52*Math.sin(angle)>.13)
        grooves.push(seg(point(i%5===0?29.2:25.4,28.35,angle),point(41.6,28.35,angle)));
    }
    grip.setAttribute("d",grooves.join(""));
    const tick=rad(40)+turn;
    datum.setAttribute("d",seg(point(23.5,28.6,tick),point(33.2,28.6,tick)));
  }
  function target() {
    focus.t=aim===null?.16:clamp((aim[0]-78)/230,0,1);
    datum.classList.toggle("hi",aim===null);
    movingEdge.classList.toggle("hi",aim!==null);
    read.textContent=aim===null?"rest":(focus.t*travel).toFixed(1)+" mm";
    loop.wake();
  }
  const loop=register(stage,dt=>{const moving=stepS(focus,dt);paint();return moving;});
  bag.add(loop.unregister);
  bag.add(pointer(stage,{move(p){aim=p;target();},leave(){aim=null;target();}}));
  bag.add(()=>svg.replaceChildren());
  paint();target();
  return {set(v){travel=v;target();},destroy:bag.dispose};
}

hairline({
  name:"focusing-lens",
  means:"Turn the focus collar with the pointer and watch the optical group travel inside the open barrel.",
  rules:[1,3,4,6,8], range:[20,31,42],
  tour:[[287,173],[201,151],[107,135],null], mount,
});
