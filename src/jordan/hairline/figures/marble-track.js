const { Cam, fit, proj, clamp, lerp, rings, prism, facing, solid, put, poly, open, circ,
  spring, stepS, mk, register, pointer, disposer } = HL;

function mount({ stage, svg, read }, value) {
  const bag=disposer();
  const scale=2.2, C=Cam(48,.55,scale);
  fit(C,[[-66,-41,0],[-66,-41,49],[41,-16,31],[40,25,0],[-53,37,12],
    [-61,37,0],[7,38,12]],202,160);
  const P=proj(C), front=facing(C), root=mk("g",{},svg);
  const start=-63, tangent=7, radius=27, y0=-33;
  const s1=tangent-start, s2=s1+Math.PI*radius, length=s2+65;
  function guide(s) {
    if(s<=s1) return [start+s,y0,1,0];
    if(s<=s2){
      const a=(s-s1)/radius;
      return [tangent+radius*Math.sin(a),y0+radius*(1-Math.cos(a)),Math.cos(a),Math.sin(a)];
    }
    return [tangent-(s-s2),y0+2*radius,-1,0];
  }
  const floorZ=s=>46-.159*s;
  function at(s,offset,lift) {
    const [x,y,dx,dy]=guide(s);
    return P(x-offset*dy,y+offset*dx,floorZ(s)+lift);
  }
  function strip(a,b,of,z,steps) {
    return Array.from({length:steps+1},(_,i)=>at(lerp(a,b,i/steps),of,z));
  }
  const path=(d,cls)=>mk("path",{d,class:cls},root);
  function post(x,y,z) {
    const foot=rings(x-6,y-7,x+6,y+7,2.3,.65);
    put(solid(root),prism(P,front,foot[0],foot[1],0,2.4));
    const stem=rings(x-3.15,y-4.5,x+3.15,y+4.5,1.2,.55);
    put(solid(root),prism(P,front,stem[0],stem[1],2.4,z));
  }
  for(const s of [10,s1+38,length-8]) {
    const [x,y]=guide(s);post(x,y,floorZ(s)-2.9);
  }

  const pieces=[[0,s1,1],[s1,s2,45],[s2,length,1]];
  // Sweep the floor continuously. The two transverse joints separate the
  // tracks without doubling the outline of a shared face.
  function continuous(offset,z) {
    return pieces.flatMap(([a,b,n],i)=>strip(a,b,offset,z,n).slice(i===0?0:1));
  }
  function ribbon(a,b) {return poly([...a,...b.slice().reverse()]);}
  const near=continuous(10.4,0),far=continuous(-10.4,0);
  const lowNear=continuous(10.4,-3.2),lowFar=continuous(-10.4,-3.2);
  path(ribbon(lowNear,lowFar),"sil");
  path(ribbon(near,lowNear),"sil");
  path(ribbon(far,lowFar),"sil");
  path(ribbon(near,far),"sil");
  path(poly([at(length,-10.4,-3.2),at(length,10.4,-3.2),at(length,10.4,0),at(length,-10.4,0)]),"sil");
  for(const side of [-1,1]) {
    const outside=side*10.4,inside=side*7.9;
    const topInner=continuous(inside,3.4);
    path(ribbon(continuous(inside,0),topInner),"sil");
    path(ribbon(continuous(outside,3.4),topInner),"sil");
  }
  for(const s of [s1,s2]){
    path(open([at(s,-10.4,3.4),at(s,-7.9,3.4),at(s,-7.9,0),
      at(s,7.9,0),at(s,7.9,3.4),at(s,10.4,3.4)]),"nf");
  }

  // The immutable projected centre line is also the picking line. At a crossing,
  // height is already included, so the upper and lower channels remain distinct.
  const samples=Array.from({length:181},(_,i)=>{
    const s=length*i/180;
    return {s,p:at(s,0,6.13)};
  });
  const ball=mk("g",{},root);
  const circle=circ(scale*6.25,48).map(({u,v})=>[u,v]);
  const sphere=mk("path",{d:poly(circle),class:"sil"},ball);
  const score=mk("path",{class:"nf hi"},ball);
  const parked=length*.17, motion=spring(parked), names=["feed","bend","runout"];
  let reach=value, over=null;
  function paint() {
    const s=clamp(motion.x,6.25,length-6.25),p=at(s,0,6.13);
    ball.setAttribute("transform","translate("+p[0]+" "+p[1]+")");
    const bend=Math.sin(s/6.25)*8;
    score.setAttribute("d","M -2.7 -11 Q "+bend+" 0 2.7 11");
  }
  function target() {
    let s=parked;
    if(over!==null){
      let nearest=Infinity;
      for(let i=1;i<samples.length;i++){
        const a=samples[i-1],b=samples[i],dx=b.p[0]-a.p[0],dy=b.p[1]-a.p[1];
        const u=clamp(((over[0]-a.p[0])*dx+(over[1]-a.p[1])*dy)/(dx*dx+dy*dy),0,1);
        const distance=(over[0]-a.p[0]-u*dx)**2+(over[1]-a.p[1]-u*dy)**2;
        if(distance<nearest){nearest=distance;s=lerp(a.s,b.s,u);}
      }
      // The slider sets the maximum travel available on the fitted channel.
      s=clamp(s,6.25,Math.min(length-6.25,reach*length));
    }
    motion.t=s;
    const i=s<s1?0:s<s2?1:2;
    sphere.classList.toggle("hi",over!==null);
    score.classList.toggle("hi",over===null);
    read.textContent=over===null?"rest":names[i]+" "+Math.round(100*s/length)+"%";
    loop.wake();
  }
  const loop=register(stage,dt=>{const moving=stepS(motion,dt);paint();return moving;});
  bag.add(loop.unregister);
  bag.add(pointer(stage,{move(p){over=p;target();},leave(){over=null;target();}}));
  bag.add(()=>svg.replaceChildren());
  paint();target();
  return {set(v){reach=v;target();},destroy:bag.dispose};
}

hairline({
  name:"marble-track",
  means:"Carry a marble down a feed channel, around a half-turn and onto the third fitted piece.",
  rules:[1,3,5,8], range:[.65,.88,1],
  tour:[[148,74],[239,131],[290,190],[140,176],null],mount,
});
