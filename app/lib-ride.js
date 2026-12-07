(function(){
const L=window.LIB;
const RIDE_SECONDS=30,RAMP=3.2,SC=.62;
const PA=4.45,PR=10.2,PERCH={x:39+Math.cos(PA)*PR,y:22.75,z:-83+Math.sin(PA)*PR,yaw:Math.atan2(-Math.cos(PA),-Math.sin(PA))};
const MOUNT={x:39+Math.cos(PA)*4.2,z:-83+Math.sin(PA)*4.2},CASTLE=[0,6,15];
const BRIDGE={z0:113,z1:181,pz:188,p1:128,p2:164};
const RD={lk:{yaw:0,pitch:0,idle:9,ly:0},on:false,t:0,curve:null,len:0,d:null,saddle:null,save:null,bank:0,tan:null,only:[],cloud:null,far0:0,ui:null,fade:null,ending:false,hid:[]};
L.ride=RD;

const PATH=[[PERCH.x,PERCH.y,PERCH.z],[30,27,-122],[62,36,-140],[118,46,-118],[168,48,-40],[176,40,40],[128,26,122],[64,2,151],[0,-10,146],[-66,6,148],[-140,34,96],[-172,52,0],[-140,58,-92],[-62,48,-140],[0,34,-132],[24,26,-116],[PERCH.x,PERCH.y,PERCH.z]];

function rand(seed){let s=seed%2147483646+1;return()=>(s=s*16807%2147483647)/2147483647}
const ROCK=['#6b6f6a','#5a605d','#7a7d74','#4d5452','#85827a','#636a66'],MOSS=['#6f7d5c','#7c8a63','#65734f'];
function rock(rnd,x,y,z,r,top){const g=new T.DodecahedronGeometry(1,0);g.scale(r*(.8+rnd()*.5),r*(.75+rnd()*.9),r*(.8+rnd()*.5));
 put(CUR,g,top&&rnd()<.35?MOSS[Math.floor(rnd()*MOSS.length)]:ROCK[Math.floor(rnd()*ROCK.length)],0,x,y,z,rnd()*3,rnd()*6.3,rnd()*3,0)}
const KEEP=[[12,-86,10.5],[39,-83,8.5]];
function crag(low){const rnd=rand(41);const pts=[[-62,-81],[60,-81],[60,-36],[22,-36],[22,12],[60,12],[60,112],[-62,112],[-62,-30],[-50,-30],[-50,-62],[-62,-62],[-62,-81]];
 const lv=low?[[-3,1.5,5.5],[-22,7,9.5],[-46,15,13],[-70,24,16]]:[[-2,1.2,4.6],[-11,4,7],[-23,8,9],[-37,13,11],[-53,19,13],[-71,26,15],[-90,34,17]];
 for(let i=0;i<pts.length-1;i++){const [ax,az]=pts[i],[bx,bz]=pts[i+1],l=Math.hypot(bx-ax,bz-az),nx=(bz-az)/l,nz=-(bx-ax)/l;
  for(const [y,out,r] of lv){const n=Math.max(1,Math.ceil(l/(r*(low?1.5:1.15))));for(let j=0;j<n;j++){const t=(j+rnd())/n,o=out+rnd()*r*.6,x=ax+(bx-ax)*t+nx*o,z=az+(bz-az)*t+nz*o;
   if(y>-12&&KEEP.some(k=>Math.hypot(x-k[0],z-k[1])<k[2]))continue;if(y>-8&&Math.abs(x)<5&&z>108)continue;rock(rnd,x,y+(rnd()-.5)*3,z,r,y>-14)}}}
 for(let k=0;k<(low?6:10);k++){const y=-2-k*9.5,r=5.5+k*1.7,n=low?5:7;for(let j=0;j<n;j++){const a=j/n*6.283+rnd()*.6,o=r*.55+rnd()*2;rock(rnd,Math.cos(a)*o,y,BRIDGE.pz+Math.sin(a)*o,r*.75,k<2)}}}
function bridge(){const st='#b9ab8a',stL=C.stoneL,len=BRIDGE.z1-BRIDGE.z0,mz=(BRIDGE.z0+BRIDGE.z1)/2;
 box(6.4,1.2,len,0,-.6,mz,st,1);for(const sx of[-3.05,3.05]){box(.5,1.1,len,sx,.55,mz,st,1);box(.66,.16,len,sx,1.18,mz,stL)}
 for(const z of[BRIDGE.p1,BRIDGE.p2]){box(5.6,80,5.6,0,-41,z,st,1);box(6.4,1,6.4,0,-1.7,z,stL)}
 const arch=(z0,z1)=>{const R=(z1-z0)/2,cz=(z0+z1)/2;for(const sx of[-2.6,2.6])put(CUR,new T.TorusGeometry(R,1.15,4,24,Math.PI),stL,1,sx,-1.3-R,cz,0,Math.PI/2,0,0)};
 arch(BRIDGE.p1+2.8,BRIDGE.p2-2.8);arch(BRIDGE.z0+1,BRIDGE.p1-2.8);arch(BRIDGE.p2+2.8,BRIDGE.z1);
 const z=BRIDGE.pz;cyl(4.2,4.6,17,0,7.5,z,'#c2b391',1,14);cyl(4.9,4.9,.7,0,16.2,z,stL,0,14);for(let k=0;k<12;k++){const a=k*Math.PI/6;box(1,1.2,.7,Math.cos(a)*4.6,17.1,z+Math.sin(a)*4.6,stL,0,0,-a+Math.PI/2,0)}
 put(CUR,new T.ConeGeometry(5,10,14),C.red,0,0,22,z,0,0,0,1);box(.12,3,.12,0,28.4,z,C.ink);box(1.8,1,.06,.9,29.3,z,C.gold);box(2.6,4.6,.4,0,2.3,z-4.35,'#3a2a1a');for(const a of[1.2,2.4,3.6,4.8])box(.5,1.5,.12,Math.cos(a)*4.25,10,z+Math.sin(a)*4.25,C.ink,0,-a+Math.PI/2,0)}
function cloudSea(){const m=new T.Mesh(new T.PlaneGeometry(5200,5200,1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:U.uT,a:{value:new T.Color(NIGHT?'#2a3b52':'#f4ead6')},b:{value:new T.Color(NIGHT?'#16233a':'#a9b9bd')}},
  vertexShader:'varying vec2 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform float uT;uniform vec3 a;uniform vec3 b;varying vec2 vW;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}float fb(vec2 p){float v=0.,k=.5;for(int i=0;i<5;i++){v+=k*n(p);p*=2.03;k*=.5;}return v;}void main(){vec2 p=vW*.0055+vec2(uT*.012,uT*.005);float c=fb(p);vec3 col=mix(b,a,smoothstep(.3,.72,c));float d=length(vW);gl_FragColor=vec4(col,smoothstep(2500.,1300.,d));}'}));
 m.rotation.x=-Math.PI/2;m.position.y=-64;m.renderOrder=1;m.visible=false;scene.add(m);RD.only.push(m);
 const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d'),gr=c.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(255,250,240,.95)');gr.addColorStop(.55,'rgba(245,240,228,.55)');gr.addColorStop(1,'rgba(240,236,226,0)');c.fillStyle=gr;c.fillRect(0,0,128,128);
 const tex=new T.CanvasTexture(cv),rnd=rand(77),spots=[];for(let i=0;i<34;i++){const a=i/34*6.283,rx=i%2?118:96,rz=i%3?128:112;spots.push([Math.cos(a)*rx,-44+rnd()*26,16+Math.sin(a)*rz,70+rnd()*70])}for(let i=0;i<6;i++)spots.push([(rnd()-.5)*40,-40+rnd()*20,BRIDGE.pz+(rnd()-.5)*40,50+rnd()*40]);
 for(const [x,y,z,s] of spots){const sp=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,opacity:NIGHT?.35:.6,color:NIGHT?'#7a8aa8':'#ffffff'}));sp.position.set(x,y,z);sp.scale.set(s,s*.55,1);sp.visible=false;scene.add(sp);RD.only.push(sp)}}

function saddle(grp){const b=new Batch();into(b,()=>{box(1.5,.32,1.7,0,.98,.5,C.plum);box(1.6,.08,1.8,0,.82,.5,C.gold);box(1.2,.5,.25,0,1.28,1.32,C.plum);box(.2,.7,.2,0,1.5,1.45,C.gold);for(const sx of[-.85,.85])box(.08,.9,.3,sx,.45,.5,C.woodD)});RD.rider=new Batch();into(RD.rider,()=>{box(.72,.95,.46,0,1.72,.35,C.teal);sph(.3,0,2.45,.4,'#e6b98f');sph(.31,0,2.55,.34,C.woodD);for(const sx of[-.46,.46]){cyl(.1,.09,.75,sx,1.62,.72,C.teal,0,6,1.1,0,0);box(.2,.55,.6,sx*.9,1.15,.5,C.ink)}});
 const m=new T.Mesh(geoOf(b,true),toon({batch:1,out:1}));grp.add(m);const rm=new T.Mesh(geoOf(RD.rider,true),toon({batch:1,out:1}));rm.visible=false;grp.add(rm);RD.riderMesh=rm;return m}

function ui(){const st=document.createElement('style');st.textContent='#ridePill{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:60;display:none;align-items:center;gap:12px;padding:8px 10px 8px 16px;border-radius:14px;background:#0f2a33;color:#efe2c4;font:600 16px system-ui,sans-serif;border:2px solid #d9a441}#ridePill button{font:700 16px system-ui,sans-serif;min-height:44px;padding:0 18px;border-radius:10px;border:0;background:#d9a441;color:#0f2a33}body.riding #ridePill{display:flex}#rideFade{position:fixed;inset:0;background:#0f2a33;opacity:0;pointer-events:none;transition:opacity .35s;z-index:59}#rideFade.on{opacity:1}body.riding #rkeys,body.riding #ramm,body.riding #rmk,body.riding #rbuild,body.riding #rx,body.riding #keys,body.riding #rhud,body.riding #tip,body.riding #rtut,body.riding #rbrk,body.riding .touch,body.riding #pad,body.riding #joy,body.riding #rpad,body.riding #act,body.riding #ringT{display:none!important}';document.head.appendChild(st);
 const p=document.createElement('div');p.id='ridePill';p.innerHTML='<span id="rideT">Dragon ride</span><button id="rideLand">Land</button>';document.body.appendChild(p);
 const f=document.createElement('div');f.id='rideFade';document.body.appendChild(f);RD.fade=f;
 p.querySelector('#rideLand').addEventListener('click',e=>{e.stopPropagation();if(RD.on&&!RD.ending)endRide()});RD.ui=p}

function canRide(){const r=window.RUN;return!(r&&r.ph==='wave'&&!r.explore)}
function roost(){const ry=Math.atan2(Math.cos(PA),Math.sin(PA)),st=C.stoneL;at(39,0,-83,ry,()=>{box(7.6,.7,8.2,0,21.4,9.7,st,2);cyl(3.8,3.8,.7,0,21.4,13.4,st,2,20);
 for(const sx of[-3.75,3.75])box(.45,.55,7.6,sx,22,9.6,'#c2b391',1);for(let k=0;k<=10;k++){const a=k/10*Math.PI;box(.45,.55,1.25,Math.cos(a)*3.75,22,13.4+Math.sin(a)*3.75,'#c2b391',1,0,-a+Math.PI/2,0)}
 box(6.2,1.2,6.2,0,20.4,8.9,'#c2b391',1);box(4.6,1.2,4.6,0,19.2,8,'#c2b391',1);box(3.1,1.2,3.1,0,18,7.2,'#c2b391',1);cyl(.25,1.5,2.6,0,16.1,6.7,'#c2b391',1,8);
 cyl(2.3,2.3,.03,0,21.77,11.2,C.plum,0,24);put(CUR,new T.TorusGeometry(2.35,.09,4,32),C.gold,0,0,21.8,11.2,Math.PI/2,0,0,0);
 cyl(.17,.22,1.3,0,22.4,15.4,C.iron,0,8);put(CUR,new T.TorusGeometry(.36,.06,4,14),C.gold,0,0,23.1,15.4,0,0,0,0);
 box(2.2,4.2,.1,0,18.9,17.25,C.plum);box(2.4,.22,.16,0,21,17.25,C.gold);box(.9,.9,.14,0,19.3,17.3,C.gold,0,0,0,Math.PI/4);for(const sx of[-.8,0,.8])box(.5,.35,.1,sx,16.7,17.25,C.plum,0,0,0,Math.PI/4);
 for(const sx of[-3.6,3.6]){cyl(.07,.09,1.4,sx,22.4,6.2,C.iron,0,6);sph(.2,sx,23.2,6.2,C.gold)}})}
function build(){const low=L.tier==='low',rb=new Batch();into(rb,()=>{crag(low);bridge();roost()});
 const m=new T.Mesh(geoOf(rb,true),toon({batch:1,out:1,haze:.05}));scene.add(m);L.PANO.push(m);if(!low){const ink=new T.Mesh(m.geometry,inkMat({batch:1,haze:.05}));scene.add(ink);L.PANO.push(ink)}
 cloudSea();
 const d=L.dragon('#a63a2a','#6b2a1a',SC);RD.d=d;RD.saddle=saddle(d.grp);d.grp.position.set(PERCH.x,PERCH.y,PERCH.z);d.grp.rotation.set(0,PERCH.yaw,0);
 RD.curve=new T.CatmullRomCurve3(PATH.map(q=>new T.Vector3(q[0],q[1],q[2])),false,'centripetal');RD.len=RD.curve.getLength();RD.tan=new T.Vector3();RD.prev=new T.Vector3();RD.look=new T.Vector3();RD.q=new T.Quaternion();RD.qy=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI);RD.qx=new T.Quaternion();RD.seat=new T.Vector3();
 ui();
 L.pt({lv:'t',x:MOUNT.x,z:MOUNT.z,reach:2.8,prio:true,label:()=>canRide()?'ride the dragon around the castle':'the dragon flies between waves',btn:'Ride',on:()=>P.y>21&&!RD.on,use:()=>{if(!canRide()){toast('The dragon flies between waves. Hold the doors first.');return}startRide()}});
 const r0=renderer.render.bind(renderer);renderer.render=function(s,c){if(c===cam&&RD.on)rideCam();return r0(s,c)}}

function progress(t){const T0=RIDE_SECONDS,top=T0-RAMP;const area=t<RAMP?t*t/(2*RAMP):t<T0-RAMP?RAMP/2+(t-RAMP):top-(T0-t)*(T0-t)/(2*RAMP);return Math.max(0,Math.min(1,area/top))}
L.rideProgress=progress;

function showWorld(on){if(on){L.vis=new Set(['EXT','PAN']);L.ext=true;L.cur='ride';for(const id in L.R){const q=L.R[id];if(id==='world'){q.sm.forEach(m=>m.visible=true);continue}q.sm.forEach(m=>m.visible=q.lv==='g');q.im.forEach(m=>m.visible=false)}(L.hallShell||[]).forEach(m=>m.visible=true);(L.hallInner||[]).forEach(m=>m.visible=false);L.PANO.forEach(m=>m.visible=true);L.pd=true}
 RD.only.forEach(m=>m.visible=on)}

function startRide(){if(RD.on)return;RD.fade.classList.add('on');L.busy=true;setTimeout(()=>{RD.save={x:P.x,y:P.y,z:P.z,ey:P.ey,yaw:P.yaw,pitch:P.pitch};RD.on=true;RD.ending=false;RD.t=0;RD.bank=0;L.riding=true;document.body.classList.add('riding');
  RD.hid=cam.children.filter(o=>o.visible);RD.lk.yaw=0;RD.lk.pitch=0;RD.lk.idle=9;RD.lk.ly=P.yaw;P.pitch=0;if(RD.riderMesh)RD.riderMesh.visible=true;RD.hid.forEach(o=>o.visible=false);RD.far0=cam.far;cam.far=Math.max(cam.far,3200);cam.updateProjectionMatrix();if(U.uFD&&U.uFDo)U.uFD.value.copy(U.uFDo.value);showWorld(true);
  RD.curve.getTangentAt(0,RD.prev);setTimeout(()=>{RD.fade.classList.remove('on');L.busy=false},120)},360)}
function endRide(){RD.ending=true;RD.fade.classList.add('on');setTimeout(()=>{RD.on=false;L.riding=false;document.body.classList.remove('riding');if(RD.riderMesh)RD.riderMesh.visible=false;showWorld(false);RD.hid.forEach(o=>o.visible=true);RD.hid=[];cam.far=RD.far0||cam.far;cam.updateProjectionMatrix();
  P.x=MOUNT.x;P.z=MOUNT.z+.6;P.y=22;P.ey=22;P.vy=0;P.yaw=0;P.pitch=-.05;L.cur='';L.applyVis(true);perch(0);setTimeout(()=>{RD.fade.classList.remove('on');toast('The dragon sets you down on the tower. Ride again any time.')},140)},380)}

function perch(dt){const d=RD.d;if(!d)return;d.grp.position.set(PERCH.x,PERCH.y+Math.sin(tt*1.6)*.04,PERCH.z);d.grp.rotation.set(0,PERCH.yaw,Math.sin(tt*.7)*.03);const f=Math.sin(tt*1.1);for(const [p,sd] of d.wings){p.scale.x=.5;p.rotation.z=sd*(1.15+f*.04)}}

function look(dt){const k=RD.lk,dy=P.yaw-k.ly,dp=P.pitch;k.ly=P.yaw;P.pitch=0;if(Math.abs(dy)>1e-4||Math.abs(dp)>1e-4){k.idle=0;k.yaw+=dy;k.pitch=Math.max(-.9,Math.min(.55,k.pitch+dp))}else k.idle+=dt;
 if(k.idle>1.6){const e=Math.min(1,dt*1.8);k.yaw-=Math.atan2(Math.sin(k.yaw),Math.cos(k.yaw))*e;k.pitch-=k.pitch*e}}
L.rideLook=()=>({yaw:RD.lk.yaw,pitch:RD.lk.pitch});
function fly(dt){const d=RD.d;look(dt);RD.t=Math.min(RIDE_SECONDS,RD.t+dt);const u=progress(RD.t),pos=RD.curve.getPointAt(u);RD.curve.getTangentAt(u,RD.tan);
 const turn=RD.prev.x*RD.tan.z-RD.prev.z*RD.tan.x,rate=dt>0?turn/dt:0;RD.bank+=(Math.max(-.7,Math.min(.7,-rate*1.6))-RD.bank)*Math.min(1,dt*2.5);RD.prev.copy(RD.tan);
 d.grp.position.copy(pos);RD.look.copy(pos).add(RD.tan);d.grp.up.set(0,1,0);d.grp.lookAt(RD.look);d.grp.rotateZ(RD.bank);
 for(const [p] of d.wings)p.scale.x=Math.min(1,.36+RD.t*.9);const climb=RD.tan.y,flap=RD.t<RAMP||RD.t>RIDE_SECONDS-RAMP||climb>.08,f=Math.sin(tt*(flap?5.2:2.2));for(const [p,sd] of d.wings)p.rotation.z=sd*(flap?f*.62:.1+f*.05);
 if(RD.ui){const left=Math.ceil(RIDE_SECONDS-RD.t);RD.ui.querySelector('#rideT').textContent='Dragon ride, '+left+' s'}
 if(RD.t>=RIDE_SECONDS&&!RD.ending)endRide()}

function rideCam(){const g=RD.d.grp;P.x=RD.save.x;P.z=RD.save.z;P.y=RD.save.y;P.ey=RD.save.ey;g.updateMatrixWorld(true);RD.seat.set(0,8.6,-15);g.localToWorld(RD.seat);const ly=RD.lk.yaw,cy=Math.cos(ly),sy=Math.sin(ly),ox=RD.seat.x-g.position.x,oz=RD.seat.z-g.position.z;cam.position.set(g.position.x+ox*cy+oz*sy,RD.seat.y,g.position.z-ox*sy+oz*cy);
 const w=.2*Math.max(0,Math.min(1,RD.t/4,(RIDE_SECONDS-RD.t)/4)),pos=g.position;RD.look.set(pos.x+RD.tan.x*45,pos.y+RD.tan.y*45-4,pos.z+RD.tan.z*45);RD.look.x+=(CASTLE[0]-RD.look.x)*w;RD.look.y+=(CASTLE[1]-RD.look.y)*w;RD.look.z+=(CASTLE[2]-RD.look.z)*w;
 {const vx=RD.look.x-g.position.x,vz=RD.look.z-g.position.z;RD.look.x=g.position.x+vx*cy+vz*sy;RD.look.z=g.position.z-vx*sy+vz*cy}cam.up.set(0,1,0);cam.lookAt(RD.look);cam.rotateZ(RD.bank*.45*Math.cos(ly));cam.rotateX(RD.lk.pitch);cam.updateMatrixWorld(true);if(L.sky)L.sky.position.copy(cam.position)}

L.rideStart=()=>startRide();L.rideEnd=()=>{if(RD.on&&!RD.ending)endRide()};L.rideStatus=()=>({on:RD.on,t:RD.t,len:RD.len,pos:RD.d?RD.d.grp.position.toArray().map(v=>+v.toFixed(1)):null});
L.rideClearance=function(n){const pts=[];const p=new T.Vector3();for(let i=0;i<=n;i++){RD.curve.getPointAt(i/n,p);pts.push([+p.x.toFixed(1),+p.y.toFixed(1),+p.z.toFixed(1)])}return pts};

const b0=L.build;L.build=function(){b0.apply(this,arguments);try{build()}catch(e){console.warn('The dragon ride did not build',e)}};
const u0=L.update;L.update=function(dt){u0(dt);if(!RD.d)return;if(RD.on)fly(Math.min(dt,.05));else perch(dt)};
})();
