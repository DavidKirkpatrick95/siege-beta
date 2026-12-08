(function(){
const L=window.LIB,T=window.THREE||window.AVATAR_KIT;
const G={gates:[],raid:null,wait:9,kills:0,ready:false};L.guard=G;
const dummy=new T.Object3D();
function knightGeo(){const b=new Batch();into(b,()=>{box(.5,.95,.36,0,.5,0,'#6f777d',0);box(.95,1,.6,0,1.42,0,'#9aa2a8',0);box(1.12,.36,.72,0,1.86,0,'#7d858c',0);box(.62,.66,.62,0,2.34,0,'#b8bec4',0);box(.5,.1,.06,0,2.36,.32,'#1c2226',0);box(.12,.56,.5,0,2.9,0,'#a63a2a',0);box(1,1.55,.08,0,1.22,-.36,'#2f5a62',0);box(.08,3.3,.08,.66,1.65,.12,'#55361f',0);box(.14,.5,.14,.66,3.5,.12,'#d7dde2',0);box(.72,.95,.12,-.62,1.25,.36,'#a63a2a',0);box(.3,.4,.14,-.62,1.25,.38,'#d9a441',0)});return geoOf(b,true)}
function burnerGeo(){const b=new Batch();into(b,()=>{box(.8,1.5,.5,0,.75,0,'#2a2224',0);box(.9,.5,.6,0,1.6,0,'#3a2c2a',0);box(.56,.56,.56,0,2.06,0,'#1c1618',0);box(.36,.12,.06,0,2.04,.29,'#e8602c',0);box(.09,1.5,.09,.56,1.7,.2,'#55361f',0);box(.26,.34,.26,.56,2.56,.2,'#f08a2c',0);box(.16,.26,.16,.56,2.84,.2,'#ffd35a',0);box(.3,.44,.05,-.5,1.1,.28,'#d7dde2',0)});return geoOf(b,true)}
function hOut(x,z){return L.landH?L.landH(x,z):0}
function build(){const R=L.tierRoute,P=L.port,defs=[];
 if(R&&R.gates)for(const g of R.gates)defs.push(g);
 if(P&&P.gates)for(const [gx,gz,ox,oz] of P.gates){const px=-oz,pz=ox,pts=[];for(let k=0;k<=6;k++){const d=40-k*5.4,x=gx+ox*d+px*(6-k)*.9,z=gz+oz*d+pz*(6-k)*.9;pts.push([x,hOut(x,z),z])}
  defs.push({sc:.72,posts:[-1,1].map(s=>{const x=gx+ox*2.2+px*s*4.6,z=gz+oz*2.2+pz*s*4.6;return[x,hOut(x,z),z]}),path:pts,out:[ox,oz]})}
 if(!defs.length)return false;
 const n=defs.length*2;G.km=new T.InstancedMesh(knightGeo(),toon({batch:1,out:1}),n);G.bm=new T.InstancedMesh(burnerGeo(),toon({batch:1,out:1}),1);
 for(const m of[G.km,G.bm]){m.frustumCulled=false;m.visible=!!L.pd;scene.add(m);if(L.PANO)L.PANO.push(m)}
 defs.forEach((d,i)=>{const yaw=Math.atan2(d.out[0],d.out[1]);G.gates.push({sc:d.sc||1,path:d.path,yaw,k:d.posts.map((p,j)=>({i:i*2+j,home:p,x:p[0],y:p[1],z:p[2],yaw,lean:0}))})});
 G.gates.forEach(g=>g.k.forEach(k=>setK(g,k)));G.km.instanceMatrix.needsUpdate=true;hideB();G.ready=true;return true}
function setK(g,k){dummy.position.set(k.x,k.y,k.z);dummy.rotation.set(k.lean,k.yaw,0,'YXZ');dummy.scale.setScalar(g.sc);dummy.updateMatrix();G.km.setMatrixAt(k.i,dummy.matrix)}
function hideB(){dummy.position.set(0,-900,0);dummy.rotation.set(0,0,0);dummy.scale.setScalar(.001);dummy.updateMatrix();G.bm.setMatrixAt(0,dummy.matrix);G.bm.instanceMatrix.needsUpdate=true}
function along(path,s){let i=0;while(i<path.length-2&&s>path[i+1].s)i++;const a=path[i],b=path[i+1],f=Math.max(0,Math.min(1,(s-a.s)/((b.s-a.s)||1)));return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f,Math.atan2(b[0]-a[0],b[2]-a[2])]}
function start(){const F=L.fly,cx=F&&F.on?F.x:0,cz=F&&F.on?F.z:60,near=G.gates.filter(g=>Math.hypot(g.k[0].home[0]-cx,g.k[0].home[2]-cz)<420),pool=near.length?near:G.gates,g=pool[Math.floor(Math.random()*pool.length)];
 let s=0;g.path.forEach((p,i)=>{if(i)s+=Math.hypot(p[0]-g.path[i-1][0],p[1]-g.path[i-1][1],p[2]-g.path[i-1][2]);p.s=s});
 const e=g.path[g.path.length-1],k=g.k.slice().sort((a,b)=>Math.hypot(a.home[0]-e[0],a.home[2]-e[2])-Math.hypot(b.home[0]-e[0],b.home[2]-e[2]))[0];
 G.raid={g,k,s:0,len:s,ph:'walk',t:0,bx:0,by:0,bz:0,byaw:0}}
function moveK(k,tx,ty,tz,v,dt){const dx=tx-k.x,dy=ty-k.y,dz=tz-k.z,d=Math.hypot(dx,dz);if(d<.05)return true;const m=Math.min(d,v*dt);k.x+=dx/d*m;k.z+=dz/d*m;k.y+=dy*(m/d);k.yaw=Math.atan2(dx,dz);return d-m<.05}
G.step=dt=>{if(!L.pd)return;if(!G.ready){if(G.tried>240)return;G.tried=(G.tried||0)+1;if(!(L.port&&L.port.level)||!build())return}
 dt=Math.min(dt,.1);const r=G.raid;if(!r){G.wait-=dt;if(G.wait<=0)start();return}
 const g=r.g,k=r.k,e=g.path[g.path.length-1];r.t+=dt;let fall=0,sc=g.sc;
 if(r.ph==='walk'){r.s=Math.min(r.len,r.s+3.1*g.sc*dt);const p=along(g.path,r.s);r.bx=p[0];r.by=p[1];r.bz=p[2];r.byaw=p[3];
  if(r.len-r.s<17*g.sc)moveK(k,e[0],e[1],e[2],6.5*g.sc,dt);
  if(Math.hypot(k.x-r.bx,k.z-r.bz)<1.7*g.sc){r.ph='strike';r.t=0;k.yaw=Math.atan2(r.bx-k.x,r.bz-k.z)}}
 else if(r.ph==='strike'){k.lean=Math.sin(Math.min(1,r.t/.3)*Math.PI)*.55;if(r.t>.3){r.ph='down';r.t=0;k.lean=0;G.kills++}}
 else if(r.ph==='down'){fall=Math.min(1,r.t/.4)*1.5;if(r.t>1.9)sc=g.sc*Math.max(.001,1-(r.t-1.9)/.6);if(r.t>2.5){r.ph='back';r.t=0}}
 else if(r.ph==='back'){if(moveK(k,k.home[0],k.home[1],k.home[2],3.4*g.sc,dt)){k.yaw=g.yaw;setK(g,k);G.km.instanceMatrix.needsUpdate=true;hideB();G.raid=null;G.wait=16+Math.random()*22;return}}
 setK(g,k);G.km.instanceMatrix.needsUpdate=true;
 if(r.ph==='back')hideB();else{dummy.position.set(r.bx,r.by+Math.sin(r.t*9)*(r.ph==='walk'?.05:0),r.bz);dummy.rotation.set(-fall,r.byaw,0,'YXZ');dummy.scale.setScalar(sc);dummy.updateMatrix();G.bm.setMatrixAt(0,dummy.matrix);G.bm.instanceMatrix.needsUpdate=true}};
})();
