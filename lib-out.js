(function(){
const L=window.LIB;
L.PANO=[];L.DRAGONS=[];L.FALLS=[];
const vc=(g,fn)=>{const P=g.attributes.position,c=[];for(let i=0;i<P.count;i++){const q=fn(P.getX(i),P.getY(i),P.getZ(i));c.push(q.r,q.g,q.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3))};
const RG={p:[],c:[],l:[]};L.RG=RG;
function ridge(z,base,amp,col,top,seed,span,snow,ry,px,pz){const s=new T.Shape(),n=70,pts=[];for(let i=0;i<=n;i++){const x=-span+2*span*i/n,h=base+amp*(.55*Math.sin(x*.0042+seed)+.3*Math.sin(x*.011+seed*2)+.18*Math.abs(Math.sin(x*.023+seed*3)));pts.push([x,h])}
 s.moveTo(-span,-330);pts.forEach(p=>s.lineTo(p[0],p[1]));s.lineTo(span,-330);s.lineTo(-span,-330);let g=new T.ShapeGeometry(s);g=g.toNonIndexed();const c0=new T.Color(col),c1=new T.Color(top),cs=new T.Color('#f4ecd8');
 const M=new T.Matrix4().compose(new T.Vector3(px||0,0,(pz||0)+z),new T.Quaternion().setFromEuler(new T.Euler(0,ry||0,0)),new T.Vector3(1,1,1)),P=g.attributes.position,v=new T.Vector3();
 for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const y=v.y,t=Math.max(0,Math.min(1,(y+330)/(base+amp+330))),c=c0.clone().lerp(c1,t);if(snow&&y>snow)c.lerp(cs,Math.min(1,(y-snow)/40));v.applyMatrix4(M);RG.p.push(v.x,v.y,v.z);RG.c.push(c.r,c.g,c.b)}
 if(L.tier!=='low')for(let i=0;i<n;i++){const a=new T.Vector3(pts[i][0],pts[i][1],.5).applyMatrix4(M),b=new T.Vector3(pts[i+1][0],pts[i+1][1],.5).applyMatrix4(M);RG.l.push(a.x,a.y,a.z,b.x,b.y,b.z)}
 return x=>{const i=Math.max(0,Math.min(n-1,Math.floor((x+span)/(2*span)*n)));return pts[i][1]}}
L.ridge=ridge;L.finishRidges=function(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(RG.p,3));g.setAttribute('color',new T.Float32BufferAttribute(RG.c,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));m.frustumCulled=false;scene.add(m);L.PANO.push(m);
 if(RG.l.length){const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(RG.l,3));const ln=new T.LineSegments(lg,new T.LineBasicMaterial({color:C.ink,transparent:true,opacity:.45}));ln.frustumCulled=false;scene.add(ln);L.PANO.push(ln)}};
function fall(x,y0,y1,z,w){const m=new T.Mesh(new T.PlaneGeometry(w,y0-y1),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:U.uT},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float uT;varying vec2 vU;void main(){float s=fract(vU.y*9.+uT*.9+sin(vU.x*30.)*.08);float e=smoothstep(0.,.18,vU.x)*smoothstep(1.,.82,vU.x);vec3 c=mix(vec3(.55,.78,.8),vec3(.97,.98,.95),step(.55,s));gl_FragColor=vec4(c,e*.92);}'}));
 m.position.set(x,(y0+y1)/2,z);scene.add(m);L.PANO.push(m);glow(x,y1+6,z+6,w*4,.5)}
L.dragon=(c,w,s)=>dragon(c,w,s);function dragon(col,wcol,sc){const b=new Batch();const P=(geo,c,x,y,z,rx,ry,rz)=>put(b,geo,c,0,x,y,z,rx,ry,rz,0);
 {const g=new T.SphereGeometry(1,10,8);g.scale(1,.9,2.6);P(g,col,0,0,0)}{const g=new T.ConeGeometry(.55,3,8);P(g,col,0,.7,3.1,1.2,0,0)}{const g=new T.SphereGeometry(.6,8,6);g.scale(.8,.7,1.4);P(g,col,0,1.6,4.6)}
 P(new T.ConeGeometry(.22,.9,5),wcol,.3,2.05,4.2,-.6,0,0);P(new T.ConeGeometry(.22,.9,5),wcol,-.3,2.05,4.2,-.6,0,0);
 for(let i=0;i<4;i++){const g=new T.ConeGeometry(.75-i*.17,2.4,7);P(g,col,0,-.1*i,-2.6-i*2.1,-1.57,0,0)}P(new T.ConeGeometry(.5,.9,4),wcol,0,-.3,-11.2,-1.57,0,0);
 for(const sx of[-.6,.6])P(new T.CylinderGeometry(.18,.14,1.2,5),col,sx,-.9,.8,.8,0,0);
 const grp=new T.Group(),body=new T.Mesh(geoOf(b,true),toon({batch:1,out:1,haze:NIGHT?.4:.25}));grp.add(body);grp.add(new T.Mesh(body.geometry,inkMat({batch:1,haze:.25})));
 const wings=[];for(const sd of[-1,1]){const s=new T.Shape();s.moveTo(0,0);s.lineTo(sd*7,2.2);s.lineTo(sd*12,-1.5);s.lineTo(sd*8,-2.6);s.lineTo(sd*5,-1.8);s.lineTo(sd*2.6,-3.4);s.lineTo(0,-2.6);s.lineTo(0,0);const g=new T.ShapeGeometry(s);g.rotateX(-Math.PI/2);
  const piv=new T.Group();piv.position.set(sd*.6,.4,1.2);const w=new T.Mesh(g,new T.MeshBasicMaterial({color:wcol,side:T.DoubleSide}));piv.add(w);grp.add(piv);wings.push([piv,sd])}
 grp.scale.setScalar(sc);scene.add(grp);L.PANO.push(grp);return{grp,wings}}
L.buildOut=function(){
 const sky=new T.Mesh(new T.SphereGeometry(1450,24,12),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{a:{value:new T.Color(NIGHT?'#1b3346':'#f2d79c')},b:{value:new T.Color(NIGHT?'#060f1c':'#7fb2ad')}},vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 a;uniform vec3 b;varying vec3 vP;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){float t=clamp(normalize(vP).y*1.6,0.,1.);vec3 c=mix(a,b,pow(t,.7));'+(NIGHT?'vec3 q=floor(normalize(vP)*300.);c+=step(.997,h(q))*vec3(.8)*t;':'')+'gl_FragColor=vec4(c,1.);}'}));sky.renderOrder=-1;scene.add(sky);L.sky=sky;
 const O=L.mk('overlook',{see:['overlook','stacks','PAN'],name:'the Overlook',lights:[[12,6,-86,1.6,1,.95,.85],[4,4,-88,.8,1,.95,.85],[20,4,-88,.8,1,.95,.85],,,[12,3,-80,.4]]});
 L.circ('g',12,-86,7.6,'overlook');L.rect('g',9.4,14.6,-80.4,-76.8,['stacks','overlook']);
 into(O.shell,()=>{cyl(7.3,7.3,1.4,12,-.7,-86,'#efe2c4',2,32);box(14.6,1.4,7,12,-.72,-82.3,'#efe2c4',2);for(let k=0;k<10;k++){const a=Math.PI*(1.08+k*.085);put(CUR,new T.ConeGeometry(.9,4,6),C.stone,1,12+Math.cos(a)*6.3,-3.4,-86+Math.sin(a)*6.3,Math.PI,0,0,1)}
  for(let k=0;k<40;k++){const a0=k*9*Math.PI/180,a1=(k+1)*9*Math.PI/180,mid=(a0+a1)/2;if(Math.sin(mid)>.84)continue;const r=7.25,x0=12+Math.cos(a0)*r,z0=-86+Math.sin(a0)*r,x1=12+Math.cos(a1)*r,z1=-86+Math.sin(a1)*r;
   at((x0+x1)/2,0,(z0+z1)/2,Math.atan2(-(z1-z0),x1-x0),()=>{const l=Math.hypot(x1-x0,z1-z0)+.06;box(l,.16,.5,0,1.04,0,C.stoneL);box(l,.2,.46,0,.1,0,C.stoneL);for(let i=0;i<3;i++)cyl(.08,.12,.8,-l/2+l*(i+.5)/3,.55,0,C.stoneL,0,6)});if(k%3===0)box(.36,1.24,.6,x0,.62,z0,C.stone,1)}
  for(const x of[7.4,16.6]){box(2.4,.12,.5,x,.5,-81.3,C.stoneL);for(const sx of[-1,1])box(.3,.5,.46,x+sx*.95,.25,-81.3,C.stone,1);L.bx('g',x-1.2,x+1.2,-81.55,-81.05);for(const o of[-.55,.55])L.seat(x+o,-81.3,Math.PI,.55,x+o,-80.1)}});
 L.RAIL=[[9.5,-91.6],[12,-92.3],[14.5,-91.6]];
 if(L.tier!=='low')for(const [col,wc,sc,cx,cz,r,h,sp,ph] of[['#5e1150','#3a0a32',1.1,-120,-420,170,70,.05,0],['#1f5a66','#17434d',1.4,200,-560,200,140,.035,2],['#a63a2a','#6b2a1a',1.8,-40,-700,200,200,.03,4]]){const d=dragon(col,wc,sc);Object.assign(d,{cx,cz,r,h,sp,ph});L.DRAGONS.push(d)}
 if(L.buildTower)L.buildTower();
 const CE=L.mk('cellar',{lv:'u',see:['cellar'],name:'the hidden reading cellar',lights:[[-30,-6,24.5,.9],[-20,-6,20,.8],[-20,-6,29,.8],[-25,-5.5,24.5,.6]]});
 L.rect('u',-33,-16,17,32,'cellar');L.Y0=-8;
 L.keep('cellar','cellar',-33,-16,-8,-4,17,32,.8);L.keep('cata','cata',-19,19,-8,3,-76,-42,.8);L.ceil(-33.5,-15.5,16.5,32.5,-4);
 into(CE.shell,()=>{L.backing(-33.4,-15.6,-8.2,-3.85,16.6,32.4);L.slab(-33,-16,17,32,4,{ceil:'#4a3a2a'});L.wx(16.6,-33.8,-15.2,4);L.wx(32.4,-33.8,-15.2,4);L.wz(-33.4,16.2,32.8,4);L.wz(-15.6,16.2,32.8,4)});
 into(CE.inner,()=>{const Y=-8;for(const [x,z,ry] of[[-22,20.2,0],[-22,28.8,Math.PI]]){at(x,Y,z,ry,()=>{box(3.4,.45,1,0,.32,0,'#6b2a4a');box(3.4,.9,.3,0,.75,-.45,'#6b2a4a');for(const sx of[-1.6,1.6])box(.25,.7,1,sx,.5,0,'#6b2a4a')});L.cir('u',x,z,1.2);for(const o of[-1,0,1])L.seat(x+o*1.05,z+(ry?-.15:.15),ry,.55,x+o*1.05,z+(ry?-1.4:1.4),{y0:Y})}
  for(const [x,z] of[[-30,19],[-30,30],[-18,24.5],[-26,24.5]]){cyl(.12,.16,.1,x,Y+.95,z,C.gold);cyl(.05,.05,.3,x,Y+1.12,z,C.ivory,0,6);flame(x,Y+1.32,z,1);glow(x,Y+1.35,z,2.2,.5);box(.6,.9,.6,x,Y+.45,z,C.woodD,3);L.cir('u',x,z,.45)}
  box(5,.04,4,-22,Y+.02,24.5,'#5e1150');at(-30.2,Y,24.5,Math.PI/2,()=>ladder(0,0,3.9,.6));L.cir('u',-30.2,24.5,.5);
  for(let i=0;i<8;i++)box(1.6,.2,.5,-17.2,Y+.2+i*.45,30.6-i*.5,C.woodD,3);L.bx('u',-18,-16,26.6,32)});
 into(CE.inner,()=>{L.shelfWall(CE,'Classics',-32.6,17,-25,17,3.2,5,{genre:'Classics'})});
 const CA=L.mk('cata',{lv:'u',see:['cata'],name:'the catacomb archive',lights:[[0,-4.6,-49,.9],[-12,-4.6,-60,.8],[12,-4.6,-60,.8],[0,-4.6,-70,.8],[17.7,-4.6,-64.2,.6],[-18,-4.6,-57.2,.6]]});
 L.rect('u',-19,19,-76,-42,'cata');
 into(CA.shell,()=>{L.slab(-19,19,-76,-42,4.5,{ceil:'#3f342a'});L.wx(-41.6,-19.8,19.8,4.5);L.wx(-76.4,-19.8,19.8,4.5);L.wz(-19.4,-76.8,-41.2,4.5);L.wz(19.4,-76.8,-41.2,4.5);for(let z=-74;z<=-44;z+=6)box(38,.4,.5,0,-3.9,z,C.stoneD,1)});
 into(CA.inner,()=>{const Y=-8;for(const x of[-12,-6,6,12])for(const z of[-70,-64,-54,-48]){cyl(.45,.55,4.5,x,Y+2.25,z,C.stone,1,8);L.cir('u',x,z,.6)}
  for(let k=0;k<30;k++){const a0=k/30*Math.PI*2,a1=(k+1)/30*Math.PI*2,m=(a0+a1)/2;if(Math.abs(Math.atan2(Math.sin(m-Math.PI/2),Math.cos(m-Math.PI/2)))<.4)continue;const r=5.6,x0=Math.cos(a0)*r,z0=-59+Math.sin(a0)*r,x1=Math.cos(a1)*r,z1=-59+Math.sin(a1)*r;
   at((x0+x1)/2,0,(z0+z1)/2,Math.atan2(-(z1-z0),x1-x0),()=>box(Math.hypot(x1-x0,z1-z0)+.1,4.5,.6,0,Y+2.25,0,'#5a4c3c',1));L.seg('u',x0,z0,x1,z1,.35)}
  for(const [x,z] of[[-10,-44],[10,-44],[-17,-66],[17,-52],[0,-74],[-8,-74]]){box(.2,.5,.2,x,Y+2.4,z,C.iron);flame(x,Y+2.75,z,1.1);glow(x,Y+2.8,z,2.4,.55)}
  at(17.7,Y,-64.2,0,()=>ladder(0,0,4.4,.5));at(-18,Y,-57.2,0,()=>ladder(0,0,4.4,.5));
  box(2.4,1.8,.5,0,Y+.9,-62.5,'#2a2420');for(let i=0;i<14;i++)box(.1,.5,.35,-1+i*.15,Y+1.15,-62.4,i%3?'#3a2a22':'#e8843a');glow(0,Y+1.2,-62,3,.5)});
 into(CA.inner,()=>{L.shelfWall(CA,'Rare books',-16,-76,-4,-76,3.6,5,{genre:'Rare books'});L.shelfWall(CA,'Rare books',4,-76,16,-76,3.6,5,{genre:'Rare books'});L.shelfWall(CA,'Rare books',16,-42,4,-42,3.6,5,{genre:'Rare books'});L.shelfWall(CA,'Rare books',-4,-42,-16,-42,3.6,5,{genre:'Rare books'})});
 L.Y0=0;
 L.vaultDoorSeg=L.seg('u',-2.2,-53.4,2.2,-53.4,.3);
 const GR=window.GARDEN;let gd=null;
 if(GR&&GR.build){try{gd=GR.build(scene,T,{seed:20261202,origin:{x:0,y:0,z:67},size:60})}catch(e){console.warn('The garden is not ready');gd=null}}
 L.gardenObj=gd;
 const TE=L.mk('terrace',{see:['terrace','hall','fire','music','garden','EXT'],name:'the terrace'});
 into(TE.shell,()=>{box(66,.14,5,-2,.05,35.5,C.stoneL,2);for(const x of[-33,-18,-10,10,18,29])box(.8,1,.8,x,.5,37.6,C.stone,1)});
 if(gd){const EXPL=/[?&]explore=1(&|$)/.test(location.search),segs=[];
  const fence=(ax,az,bx,bz,gc)=>{const alongX=Math.abs(bx-ax)>Math.abs(bz-az),a0=alongX?Math.min(ax,bx):Math.min(az,bz),a1=alongX?Math.max(ax,bx):Math.max(az,bz),c=alongX?az:ax;
   const bar=(u,y,w,h,d)=>alongX?box(w,h,d,u,y,c,C.iron,3):box(d,h,w,c,y,u,C.iron,3),tip=(u,y,k)=>alongX?box(k,k,k,u,y,c,C.gold,3):box(k,k,k,c,y,u,C.gold,3);
   const open=EXPL&&gc!=null,g0=gc!=null?gc-.8:0,g1=gc!=null?gc+.8:0,runs=open?[[a0,g0],[g1,a1]]:[[a0,a1]];
   for(const [r0,r1] of runs){const len=r1-r0;if(len<=.05)continue;const m=(r0+r1)/2;bar(m,1,len,.05,.05);bar(m,.18,len,.05,.05);const n=Math.max(1,Math.round(len/1.25));for(let k=0;k<=n;k++){const u=r0+len*k/n;bar(u,.6,.09,1.2,.09);tip(u,1.23,.12)}for(let u=r0+.16;u<r1-.08;u+=.16)bar(u,.59,.035,.82,.035);segs.push(alongX?[r0,c,r1,c]:[c,r0,c,r1])}
   if(gc!=null){for(const u of[g0,g1]){bar(u,.8,.12,1.6,.12);tip(u,1.66,.16)}if(open){bar(gc,1.62,1.72,.07,.07);tip(gc,1.74,.14)}}};
  into(TE.shell,()=>{fence(-34.25,33,-34.25,38.25,35.6);fence(-34.25,38.25,-30.4,38.25,null);fence(30.25,33,30.25,37,35.2)});
  for(const q of segs)L.seg('g',q[0],q[1],q[2],q[3],.06)}
 const doors=[[-2.2,2.2,33,5.2],[-31.7,-27.3,33.8,4.2],[22.8,27.2,33.8,4.2]],panes=[];
 into(TE.shell,()=>{for(const [x0,x1,zh,h] of doors){const w=(x1-x0)/2;for(const [hx,sx] of[[x0,1],[x1,-1]]){const th=gd?1.3:0,dx=sx*Math.cos(th),dz=Math.sin(th),ry=Math.atan2(-dz,dx);
  at(hx,0,zh,ry,()=>{box(.12,h,.12,.06,h/2,0,C.woodD,3);box(.12,h,.12,w-.06,h/2,0,C.woodD,3);for(const y of[.06,h*.45,h-.06])box(w,.12,.12,w/2,y,0,C.woodD,3);box(.06,h,.06,w/2,h/2,0,C.woodD);const a=wp(.1,.15,0),b=wp(w-.1,.15,0);panes.push([a,b,h-.3])});
  if(gd)L.seg('g',hx,zh,hx+dx*w,zh+dz*w,.12)}}});
 {const p=[];for(const [a,b,h] of panes){p.push(a.x,a.y,a.z,b.x,b.y,b.z,b.x,b.y+h,b.z,a.x,a.y,a.z,b.x,b.y+h,b.z,a.x,a.y+h,a.z)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({color:'#cfe6e8',transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide}));m.renderOrder=3;L.addS(TE,m)}
 if(gd){L.rect('g',-34,30,33,38,'terrace');L.rect('g',-2.2,2.2,30.8,34.2,['hall','terrace']);L.rect('g',-31.7,-27.3,31.8,34.6,['fire','terrace']);L.rect('g',22.8,27.2,31.8,34.6,['music','terrace']);
  L.mk('garden',{see:['garden','terrace','hall','fire','music','EXT'],name:'the Hedge Garden'});L.rect('g',-30,30,36.2,97,'garden');L.garden={collide:gd.collide,x0:-30,x1:30,z0:36}}
 L.gdoors=doors.map(d=>({x:(d[0]+d[1])/2,z:d[2]}));
};
function lamp2(x,z,y){y=y||3;box(.2,.5,.2,x,y,z,C.iron);flame(x,y+.35,z,1);glow(x,y+.4,z,2,.45)}
L.updateOut=function(dt){const pv=L.viewOn();L.pv=pv;const pd=pv&&L.drawOut();if(pd!==L.pd){L.pd=pd;L.PANO.forEach(m=>m.visible=pd)}L.sd=pd||L.skyOpen();if(L.sky){L.sky.visible=!L.sealed&&L.sd;L.sky.position.copy(cam.position)}
 if(pd&&L.updateViews)L.updateViews();if(pd&&L.updatePano)L.updatePano();if(pd)for(const d of L.DRAGONS){const a=d.ph+tt*d.sp,x=d.cx+Math.cos(a)*d.r,z=d.cz+Math.sin(a)*d.r,y=d.h+Math.sin(tt*.3+d.ph)*12;d.grp.position.set(x,y,z);d.grp.rotation.set(0,-a,Math.sin(tt*.2+d.ph)*.12);
  const f=Math.sin(tt*1.9+d.ph),gl=Math.sin(tt*.13+d.ph)>.55;for(const [p,sd] of d.wings)p.rotation.z=sd*(gl?.12:f*.55)}
 const g=L.gardenObj;if(g){const gv=L.vis.has('garden')||L.ext;g.group.visible=gv;try{const rd=[{x:P.x,y:P.y,z:P.z,name:'You'}];for(const b of bots)rd.push({x:b.x,y:0,z:b.z,name:b.name});g.update(dt,rd)}catch(e){}}};
})();
