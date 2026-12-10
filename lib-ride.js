(function(){
const L=window.LIB;
const RIDE_SECONDS=30,RAMP=3.2,SC=.62;
const PA=4.45,PR=10.2,PERCH={x:39+Math.cos(PA)*PR,y:22.75,z:-83+Math.sin(PA)*PR,yaw:Math.atan2(-Math.cos(PA),-Math.sin(PA))};
const MOUNT={x:39+Math.cos(PA)*4.2,z:-83+Math.sin(PA)*4.2},CASTLE=[0,6,15];
const BRIDGE={z0:113,z1:181,pz:188,p1:128,p2:164};
const QS=new URLSearchParams(location.search),EXPLORE=QS.get('explore')==='1',TESTER=(()=>{try{return QS.get('open')==='1'||localStorage.getItem('rm-open-all')==='1'}catch(e){return false}})(),TOUCH=('ontouchstart' in window)||navigator.maxTouchPoints>0;
const N={slow:12,cruise:24,fast:44,acc:11,turn:1.15,autoTurn:.5,ceil:190,hard:3.5,soft:8,edge:960,rim:1055,sea:300,lead:10,disc:6,step:1.6,clear:2.6,body:.96,tower:30,reach:12,callMin:3.5,callMax:12,books:12};
const RD={N,mode:'perch',x:0,y:0,z:0,yaw:0,pit:0,bank2:0,sp:0,vy:0,sl:1,wet:0,lx:0,lz:0,auto:0,lift:0,can:5,fr:0,kW:0,kS:0,kU:0,kD:0,bU:0,bD:0,sy:0,tid:null,ty0:0,flown:false,landed:false,pend:0,pendT:0,gy:0,cb:0,c0x:0,c0y:0,c0z:0,cx:0,cy:0,cz:0,noteT:0,uk:-1,us:-1,tapT:0,ln:{t:0,dur:1,ax:0,ay:0,az:0,ayaw:0,bx:0,by:0,bz:0,byaw:0,fx:0,fy:0,fz:0,fyaw:0,cyaw:0,lift:0,tower:false},lk:{yaw:0,pitch:0,idle:9,ly:0},on:false,t:0,curve:null,len:0,d:null,saddle:null,save:null,bank:0,tan:null,only:[],cloud:null,far0:0,ui:null,fade:null,ending:false,hid:[]};
L.ride=RD;

const PATH=[[PERCH.x,PERCH.y,PERCH.z],[30,27,-122],[62,36,-140],[118,46,-118],[168,48,-40],[176,40,40],[128,26,122],[64,2,151],[0,-10,146],[-66,6,148],[-140,34,96],[-172,52,0],[-140,58,-92],[-62,48,-140],[0,34,-132],[24,26,-116],[PERCH.x,PERCH.y,PERCH.z]];

function rand(seed){let s=seed%2147483646+1;return()=>(s=s*16807%2147483647)/2147483647}
const ROCK=['#6b6f6a','#5a605d','#7a7d74','#4d5452','#85827a','#636a66'],MOSS=['#6f7d5c','#7c8a63','#65734f'];
function rock(rnd,x,y,z,r,top){const g=new T.DodecahedronGeometry(1,0);g.scale(r*(.8+rnd()*.5),r*(.75+rnd()*.9),r*(.8+rnd()*.5));
 const col=top&&rnd()<.35?MOSS[Math.floor(rnd()*MOSS.length)]:ROCK[Math.floor(rnd()*ROCK.length)],rx=rnd()*3,ry=rnd()*6.3,rz=rnd()*3;if(L.rockOK&&!L.rockOK(x,y,z,r))return;put(CUR,g,col,0,x,y,z,rx,ry,rz,0)}
const KEEP=[[12,-86,10.5],[39,-83,8.5]],BAY=(x,y,z)=>x>18&&x<66&&z>-42&&z<18&&y>-30;
function crag(low){const rnd=rand(41);const pts=[[-62,-81],[60,-81],[60,-36],[22,-36],[22,12],[60,12],[60,112],[-62,112],[-62,-30],[-50,-30],[-50,-62],[-62,-62],[-62,-81]];
 const lv=low?[[-3,1.5,5.5],[-22,7,9.5],[-46,15,13],[-70,24,16]]:[[-2,1.2,4.6],[-11,4,7],[-23,8,9],[-37,13,11],[-53,19,13],[-71,26,15],[-90,34,17]];
 for(let i=0;i<pts.length-1;i++){const [ax,az]=pts[i],[bx,bz]=pts[i+1],l=Math.hypot(bx-ax,bz-az),nx=(bz-az)/l,nz=-(bx-ax)/l;
  for(const [y,out,r] of lv){const n=Math.max(1,Math.ceil(l/(r*(low?1.5:1.15))));for(let j=0;j<n;j++){const t=(j+rnd())/n,o=out+rnd()*r*.6,x=ax+(bx-ax)*t+nx*o,z=az+(bz-az)*t+nz*o;
   if(y>-12&&KEEP.some(k=>Math.hypot(x-k[0],z-k[1])<k[2]))continue;if(BAY(x,y,z))continue;if(y>-8&&Math.abs(x)<5&&z>108)continue;rock(rnd,x,y+(rnd()-.5)*3,z,r,y>-14)}}}
 for(let k=0;k<(low?6:10);k++){const y=-2-k*9.5,r=5.5+k*1.7,n=low?5:7;for(let j=0;j<n;j++){const a=j/n*6.283+rnd()*.6,o=r*.55+rnd()*2;rock(rnd,Math.cos(a)*o,y,BRIDGE.pz+Math.sin(a)*o,r*.75,k<2)}}}
function bridge(){const st='#b9ab8a',stL=C.stoneL,len=BRIDGE.z1-BRIDGE.z0,mz=(BRIDGE.z0+BRIDGE.z1)/2;
 box(6.4,1.2,len,0,-.6,mz,st,1);const GP=L.bridgeGap;for(const sx of[-3.05,3.05])for(const [za,zb] of(GP&&sx<0?[[BRIDGE.z0,GP[0]],[GP[1],BRIDGE.z1]]:[[BRIDGE.z0,BRIDGE.z1]])){box(.5,1.1,zb-za,sx,.55,(za+zb)/2,st,1);box(.66,.16,zb-za,sx,1.18,(za+zb)/2,stL)}
 for(const z of[BRIDGE.p1,BRIDGE.p2]){box(5.6,80,5.6,0,-41,z,st,1);box(6.4,1,6.4,0,-1.7,z,stL)}
 const arch=(z0,z1)=>{const R=(z1-z0)/2,cz=(z0+z1)/2;for(const sx of[-2.6,2.6])put(CUR,new T.TorusGeometry(R,1.15,4,24,Math.PI),stL,1,sx,-1.3-R,cz,0,Math.PI/2,0,0)};
 arch(BRIDGE.p1+2.8,BRIDGE.p2-2.8);arch(BRIDGE.z0+1,BRIDGE.p1-2.8);arch(BRIDGE.p2+2.8,BRIDGE.z1);
 const z=BRIDGE.pz;cyl(4.2,4.6,17,0,7.5,z,'#c2b391',1,14);cyl(4.9,4.9,.7,0,16.2,z,stL,0,14);for(let k=0;k<12;k++){const a=k*Math.PI/6;box(1,1.2,.7,Math.cos(a)*4.6,17.1,z+Math.sin(a)*4.6,stL,0,0,-a+Math.PI/2,0)}
 put(CUR,new T.ConeGeometry(5,10,14),C.red,0,0,22,z,0,0,0,1);box(.12,3,.12,0,28.4,z,C.ink);box(1.8,1,.06,.9,29.3,z,C.gold);box(2.6,4.6,.4,0,2.3,z-4.35,'#3a2a1a');for(const a of[1.2,2.4,3.6,4.8])box(.5,1.5,.12,Math.cos(a)*4.25,10,z+Math.sin(a)*4.25,C.ink,0,-a+Math.PI/2,0)}
function saddle(grp){const b=new Batch();into(b,()=>{box(1.5,.32,1.7,0,.98,.5,C.plum);box(1.6,.08,1.8,0,.82,.5,C.gold);box(1.2,.5,.25,0,1.28,1.32,C.plum);box(.2,.7,.2,0,1.5,1.45,C.gold);for(const sx of[-.85,.85])box(.08,.9,.3,sx,.45,.5,C.woodD)});RD.rider=new Batch();into(RD.rider,()=>{box(.72,.95,.46,0,1.72,.35,C.teal);sph(.3,0,2.45,.4,'#e6b98f');sph(.31,0,2.55,.34,C.woodD);for(const sx of[-.46,.46]){cyl(.1,.09,.75,sx,1.62,.72,C.teal,0,6,1.1,0,0);box(.2,.55,.6,sx*.9,1.15,.5,C.ink)}});
 const m=new T.Mesh(geoOf(b,true),toon({batch:1,out:1}));grp.add(m);const rm=new T.Mesh(geoOf(RD.rider,true),toon({batch:1,out:1}));rm.visible=false;grp.add(rm);RD.riderMesh=rm;return m}

function ui(){const st=document.createElement('style');st.textContent='#ridePill{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:60;display:none;align-items:center;gap:12px;padding:8px 10px 8px 16px;border-radius:14px;background:#0f2a33;color:#efe2c4;font:600 16px system-ui,sans-serif;border:2px solid #d9a441}#ridePill button{font:700 16px system-ui,sans-serif;min-height:44px;padding:0 18px;border-radius:10px;border:0;background:#d9a441;color:#0f2a33}body.riding #ridePill{display:flex}#rideFade{position:fixed;inset:0;background:#0f2a33;opacity:0;pointer-events:none;transition:opacity .35s;z-index:59}#rideFade.on{opacity:1}body.riding #rkeys,body.riding #ramm,body.riding #rmk,body.riding #rbuild,body.riding #rx,body.riding #keys,body.riding #rhud,body.riding #tip,body.riding #rtut,body.riding #rbrk,body.riding .touch,body.riding #pad,body.riding #joy,body.riding #rpad,body.riding #act,body.riding #ringT{display:none!important}';document.head.appendChild(st);
 const p=document.createElement('div');p.id='ridePill';p.innerHTML='<span id="rideT">Dragon ride</span><button id="rideLand">Land</button>';document.body.appendChild(p);
 const f=document.createElement('div');f.id='rideFade';document.body.appendChild(f);RD.fade=f;
 p.querySelector('#rideLand').addEventListener('click',e=>{e.stopPropagation();if(RD.on&&!RD.ending)endRide()});RD.ui=p}

function canRide(){const r=window.RUN;return!(r&&r.ph==='wave'&&!r.explore)}
const open=()=>EXPLORE&&!!L.chests;
function reins(){const c=L.chests;return EXPLORE&&!!c&&(TESTER||c.opened()>=N.books)}
function asleep(){const c=L.chests;return!!(c&&c.locked&&c.locked('dragon'))}
function roost(){const ry=Math.atan2(Math.cos(PA),Math.sin(PA)),st=C.stoneL;at(39,0,-83,ry,()=>{box(7.6,.7,8.2,0,21.4,9.7,st,2);cyl(3.8,3.8,.7,0,21.4,13.4,st,2,20);
 for(const sx of[-3.75,3.75])box(.45,.55,7.6,sx,22,9.6,'#c2b391',1);for(let k=0;k<=10;k++){const a=k/10*Math.PI;box(.45,.55,1.25,Math.cos(a)*3.75,22,13.4+Math.sin(a)*3.75,'#c2b391',1,0,-a+Math.PI/2,0)}
 box(6.2,1.2,6.2,0,20.4,8.9,'#c2b391',1);box(4.6,1.2,4.6,0,19.2,8,'#c2b391',1);box(3.1,1.2,3.1,0,18,7.2,'#c2b391',1);cyl(.25,1.5,2.6,0,16.1,6.7,'#c2b391',1,8);
 cyl(2.3,2.3,.03,0,21.77,11.2,C.plum,0,24);put(CUR,new T.TorusGeometry(2.35,.09,4,32),C.gold,0,0,21.8,11.2,Math.PI/2,0,0,0);
 cyl(.17,.22,1.3,0,22.4,15.4,C.iron,0,8);put(CUR,new T.TorusGeometry(.36,.06,4,14),C.gold,0,0,23.1,15.4,0,0,0,0);
 box(2.2,4.2,.1,0,18.9,17.25,C.plum);box(2.4,.22,.16,0,21,17.25,C.gold);box(.9,.9,.14,0,19.3,17.3,C.gold,0,0,0,Math.PI/4);for(const sx of[-.8,0,.8])box(.5,.35,.1,sx,16.7,17.25,C.plum,0,0,0,Math.PI/4);
 for(const sx of[-3.6,3.6]){cyl(.07,.09,1.4,sx,22.4,6.2,C.iron,0,6);sph(.2,sx,23.2,6.2,C.gold)}})}
function build(){const low=L.tier==='low',rb=new Batch();into(rb,()=>{crag(low);bridge();roost()});
 const m=new T.Mesh(geoOf(rb,true),toon({batch:1,out:1,haze:.05}));scene.add(m);L.PANO.push(m);if(!low){const ink=new T.Mesh(m.geometry,inkMat({batch:1,haze:.05}));scene.add(ink);L.PANO.push(ink)}
 const d=L.dragon('#a63a2a','#6b2a1a',SC);RD.d=d;RD.saddle=saddle(d.grp);d.grp.rotation.order='YXZ';d.grp.position.set(PERCH.x,PERCH.y,PERCH.z);d.grp.rotation.set(0,PERCH.yaw,0);home(null);
 RD.curve=new T.CatmullRomCurve3(PATH.map(q=>new T.Vector3(q[0],q[1],q[2])),false,'centripetal');RD.len=RD.curve.getLength();RD.tan=new T.Vector3();RD.prev=new T.Vector3();RD.look=new T.Vector3();RD.q=new T.Quaternion();RD.qy=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI);RD.qx=new T.Quaternion();RD.seat=new T.Vector3();
 ui();
 L.pt({lv:'t',x:MOUNT.x,z:MOUNT.z,reach:2.8,prio:true,label:()=>open()?(reins()?'Take the reins':'Ride the dragon round the castle. Open '+N.books+' golden books to take the reins.'):asleep()?'the dragon sleeps: bring home 12 golden books to wake it':canRide()?'ride the dragon around the castle':'the dragon flies between waves',btn:'Ride',on:()=>P.y>21&&!RD.on&&RD.mode==='perch'&&!RD.pend,use:()=>{if(open()){if(reins())takeReins();else startRide();return}if(asleep()){toast(L.chests.why('dragon'));return}if(!canRide()){toast('The dragon flies between waves. Hold the doors first.');return}startRide()}});Object.defineProperty(L.PTS[L.PTS.length-1],'btn',{get:()=>!open()&&asleep()?'Look':'Ride'});
 const r0=renderer.render.bind(renderer);renderer.render=function(s,c){if(c===cam){if(RD.on)rideCam();else if(RD.mode==='fly'||RD.mode==='landing'){const h=L.heldGun;if(h)h.visible=false}}return r0(s,c)}}

function progress(t){const T0=RIDE_SECONDS,top=T0-RAMP;const area=t<RAMP?t*t/(2*RAMP):t<T0-RAMP?RAMP/2+(t-RAMP):top-(T0-t)*(T0-t)/(2*RAMP);return Math.max(0,Math.min(1,area/top))}
L.rideProgress=progress;

function showWorld(on){if(on){L.vis=new Set(['EXT','PAN']);L.ext=true;L.cur='ride';for(const id in L.R){const q=L.R[id];if(id==='world'){q.sm.forEach(m=>m.visible=true);continue}q.sm.forEach(m=>m.visible=q.lv==='g');q.im.forEach(m=>m.visible=false)}(L.hallShell||[]).forEach(m=>m.visible=true);(L.hallInner||[]).forEach(m=>m.visible=false);L.PANO.forEach(m=>m.visible=true);L.pd=true}
 RD.only.forEach(m=>m.visible=on)}

L.showWorld=showWorld;
function startRide(){if(RD.on)return;RD.fade.classList.add('on');L.busy=true;setTimeout(()=>{RD.save={x:P.x,y:P.y,z:P.z,ey:P.ey,yaw:P.yaw,pitch:P.pitch};RD.on=true;RD.ending=false;RD.t=0;RD.bank=0;L.riding=true;document.body.classList.add('riding');
  RD.hid=cam.children.filter(o=>o.visible);RD.lk.yaw=0;RD.lk.pitch=0;RD.lk.idle=9;RD.lk.ly=P.yaw;P.pitch=0;if(RD.riderMesh)RD.riderMesh.visible=true;RD.hid.forEach(o=>o.visible=false);RD.far0=cam.far;cam.far=Math.max(cam.far,3200);cam.updateProjectionMatrix();showWorld(true);
  RD.curve.getTangentAt(0,RD.prev);setTimeout(()=>{RD.fade.classList.remove('on');L.busy=false},120)},360)}
function endRide(){RD.ending=true;RD.fade.classList.add('on');setTimeout(()=>{RD.on=false;L.riding=false;document.body.classList.remove('riding');if(RD.riderMesh)RD.riderMesh.visible=false;showWorld(false);RD.hid.forEach(o=>o.visible=true);RD.hid=[];cam.far=RD.far0||cam.far;cam.updateProjectionMatrix();
  P.x=MOUNT.x;P.z=MOUNT.z+.6;P.y=22;P.ey=22;P.vy=0;P.yaw=0;P.pitch=-.05;L.cur='';L.applyVis(true);perch(0);setTimeout(()=>{RD.fade.classList.remove('on');toast('The dragon sets you down on the tower. Ride again any time.')},140)},380)}

function sit(x,y,z,ry){const d=RD.d;if(!d)return;d.grp.position.set(x,y+Math.sin(tt*1.6)*.04,z);d.grp.rotation.set(0,ry,Math.sin(tt*.7)*.03);const f=Math.sin(tt*1.1);for(let i=0;i<d.wings.length;i++){const w=d.wings[i];w[0].scale.x=.5;w[0].rotation.z=w[1]*(1.15+f*.04)}}
function perch(dt){sit(PERCH.x,PERCH.y,PERCH.z,PERCH.yaw)}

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

const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const WHY=['','Water below. Find open ground.','Trees below. Find open ground.','No room to land. Find open ground.','Too steep to land. Find open ground.','No room to land. Find open ground.'];
const CX={land:{label:'Land here',go:()=>land()},tower:{label:'Land on the tower',go:()=>land()},busy:{label:'The dragon lands',go:()=>{}},mount:{label:'Ride the dragon',go:()=>mount()},no:WHY.map(w=>({label:w||'Land here',go:()=>land()}))};
const CALL=[12,18,26,36,50,68,90],FAN=[0,.785,-.785,1.571,-1.571,2.356,-2.356,3.142];
const RING=[];for(let k=0;k<4;k++){const a=k*1.5708+.785;RING.push(Math.cos(a)*N.disc*.5,Math.sin(a)*N.disc*.5,1)}for(let k=0;k<8;k++){const a=k*.7854;RING.push(Math.cos(a)*N.disc,Math.sin(a)*N.disc,N.step)}
const GC=4,GN=560,GO=1120,CN=280;let GF=null,GB=null,GQ=null,GS=0,gj=0,LH=0;
function gput(x,z,y){const i=Math.floor((x+GO)/GC),j=Math.floor((z+GO)/GC);if(i<0||j<0||i>=GN||j>=GN)return;const k=j*GN+i;if(y>GF[k])GF[k]=y}
function gridStart(){if(GS||typeof scene==='undefined')return;GS=1;GF=new Float32Array(GN*GN).fill(-1e9);GB=new Float32Array(CN*CN).fill(-1e9);GQ=[];const seen=new Set();
 scene.traverse(m=>{if(!m.isMesh||m.parent!==scene||m.userData.nofoot||(m.material&&m.material.side===1))return;const g=m.geometry,pa=g&&g.attributes&&g.attributes.position;if(!pa)return;
  if(m.isInstancedMesh){if(!m.count)return;if(!g.boundingBox)g.computeBoundingBox();if(g.boundingBox.max.y-g.boundingBox.min.y<6)return;m.updateMatrixWorld();GQ.push({m,i:0,n:m.count});return}
  if(!g.attributes.aCol||pa.count<200||seen.has(g))return;seen.add(g);m.updateMatrixWorld();GQ.push({m,p:pa.array,i:0,n:pa.count})})}
function gridTrees(q,M){const m=q.m,bb=m.geometry.boundingBox,w=m.matrixWorld.elements,top=bb.max.y,rad=Math.max(bb.max.x,-bb.min.x,bb.max.z,-bb.min.z),end=Math.min(q.n,q.i+400);
 for(let i=q.i;i<end;i++){m.getMatrixAt(i,M);const e=M.elements,x=e[12]+w[12],y=e[13]+w[13],z=e[14]+w[14],r=rad*Math.hypot(e[0],e[1],e[2])*.8,ty=y+top*Math.hypot(e[4],e[5],e[6]);for(let dz=-r;dz<=r+.01;dz+=GC*.5)for(let dx=-r;dx<=r+.01;dx+=GC*.5)if(dx*dx+dz*dz<=r*r+1)gput(x+dx,z+dz,ty)}q.i=end}
function gridStep(ms){const t0=performance.now();
 if(GS===1){const M=RD.m4||(RD.m4=new T.Matrix4());while(GQ.length){const q=GQ[0];if(q.m.isInstancedMesh)gridTrees(q,M);else{const p=q.p,e=q.m.matrixWorld.elements,end=Math.min(q.n,q.i+20000);for(let i=q.i;i<end;i++){const o=i*3,x=p[o],y=p[o+1],z=p[o+2];gput(e[0]*x+e[4]*y+e[8]*z+e[12],e[2]*x+e[6]*y+e[10]*z+e[14],e[1]*x+e[5]*y+e[9]*z+e[13])}q.i=end}
   if(q.i>=q.n)GQ.shift();if(performance.now()-t0>ms)return}GS=2;gj=0}
 if(GS===2){while(gj<CN){const j=gj++;for(let i=0;i<CN;i++){let h=-1e9;for(let b=j*2-2;b<j*2+4;b++){if(b<0||b>=GN)continue;const row=b*GN;for(let a=i*2-2;a<i*2+4;a++){if(a<0||a>=GN)continue;const v=GF[row+a];if(v>h)h=v}}GB[j*CN+i]=h}if(performance.now()-t0>ms)return}GS=3;GQ=null}}
function gridAll(){if(GS!==3){gridStart();gridStep(1e9)}}
function topAt(x,z){if(typeof L.landH!=='function'||!L.land||!L.foot)return 0;let h=L.landH(x,z);LH=h;const s=L.land.sea;if(h<s)h=s;const f=L.foot.floor(x,z,1e9);if(f>h)h=f;if(GS===3){const i=Math.floor((x+GO)/8),j=Math.floor((z+GO)/8);if(i>=0&&j>=0&&i<CN&&j<CN){const v=GB[j*CN+i];if(v>h)h=v}}return h}
function fine(x,z){const i=Math.floor((x+GO)/GC),j=Math.floor((z+GO)/GC);return i<0||j<0||i>=GN||j>=GN?-1e9:GF[j*GN+i]}
function gAt(x,z){if(typeof L.landH!=='function'||!L.land||!L.foot)return 0;let h=L.landH(x,z);const s=L.land.sea;if(h<s)h=s;const f=L.foot.floor(x,z,1e9);return f>h?f:h}
function baseOK(x,z,g){if(typeof L.landH!=='function'||!L.land)return false;if(g-L.landH(x,z)<=N.step)return true;const P=L.land.port,K=L.port,R=L.tierRoute;
 if(P&&K&&K.level&&x>P.qx-40.3&&x<P.qx+.3&&z>P.z0-2.3&&z<P.z1+2.3&&Math.abs(g-K.level.qy)<1)return true;
 if(R){const k=R.band(x,z,0);if(k>=0&&Math.abs(g-R.floors[k])<1.2)return true}
 return x>-80&&x<80&&z>-100&&z<135&&Math.abs(g)<N.step}
function wooded(x,z){const fs=L.land.forests;if(fs)for(let i=0;i<fs.length;i++){const f=fs[i];if(Math.hypot(x-f.x,z-f.z)<f.r+6)return true}return false}
function canLandAt(x,z){if(GS!==3||!L.foot||!L.foot.ready||!L.landH)return 5;const sea=L.land.sea,gc=gAt(x,z);if(gc<=sea+.5)return 1;if(Math.hypot(x,z-15)>N.edge)return 3;const wd=wooded(x,z);if(!baseOK(x,z,gc))return wd?2:3;
 if(fine(x,z)>gc+N.clear)return wd?2:3;
 for(let k=0;k<RING.length;k+=3){const px=x+RING[k],pz=z+RING[k+1],g=gAt(px,pz);if(g<=sea+.5)return 1;const d=g-gc,lim=RING[k+2];if(d>lim||d<-lim)return d>3?(wd?2:3):4;if(fine(px,pz)>gc+N.clear)return wd?2:3}
 for(let k=12;k<RING.length;k+=3)if(L.foot.hit(x,z,x+RING[k]*1.15,z+RING[k+1]*1.15,gc))return 3;
 return 0}

function note(t,s){const el=RD.elN;if(!el)return;el.textContent=t;el.classList.add('on');RD.noteT=s||5}
function strip(F){const st=document.createElement('style');st.textContent='#flyui .rdbar{position:absolute;top:calc(10px + env(safe-area-inset-top));left:0;right:0;margin:0 auto;width:max-content;max-width:calc(100vw - 20px);box-sizing:border-box;display:none;align-items:center;gap:12px;min-height:44px;background:rgba(15,42,51,.82);border:2px solid #d9a441;border-radius:14px;padding:6px 16px;white-space:nowrap;font:700 15px Inter,system-ui,sans-serif}#flyui .rdbar span{color:#f3d27a;min-width:76px;text-align:right}#flyui.rdfly .rdbar{display:flex}#flyui.rdfly .ctx{max-width:calc(100vw - 176px)}@media (max-height:430px){#flyui .rdbar{left:auto;right:calc(10px + env(safe-area-inset-right));margin:0}}#flyui.rdfly .bar,#flyui.rdfly .places,#flyui.rdfly .help,#flyui.rdfly .ud{display:none}'+
  '#flyui .rdud{position:absolute;right:calc(14px + env(safe-area-inset-right));bottom:calc(24px + env(safe-area-inset-bottom));display:none;flex-direction:column;gap:10px;pointer-events:auto}#flyui.rdfly .rdud{display:flex}#flyui .rdud button,#flyui .rdwh{width:58px;height:58px;border-radius:50%;font-size:14px;padding:0}#flyui .rdwh{position:absolute;left:calc(14px + env(safe-area-inset-left));bottom:calc(88px + env(safe-area-inset-bottom));display:none;pointer-events:auto;font-size:12px}#flyui.rdcall .rdwh{display:block}'+
  '#flyui.rdno .ctx button{background:#22424c;color:#a9bcbb;box-shadow:none;border:2px solid #56727a}#flyui.rdbusy .ctx{display:none}body.rdmount #storygun{display:none!important}#flyui .rdnote{position:absolute;left:0;right:0;margin:0 auto;width:max-content;max-width:min(520px,calc(100vw - 170px));bottom:calc(156px + env(safe-area-inset-bottom));box-sizing:border-box;background:rgba(15,42,51,.9);border:2px solid #d9a441;border-radius:12px;padding:8px 14px;font:600 15px/1.35 Georgia,serif;color:#f6efdc;white-space:normal;text-align:center;display:none}#flyui .rdnote.on{display:block}';document.head.appendChild(st);
 const mk=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;F.ui.appendChild(e);return e};
 RD.bar=mk('div','rdbar','<b>Flying the dragon</b><span></span>');RD.elS=RD.bar.lastChild;
 if(TOUCH){mk('div','rdud','<button data-f="rd" data-rd="up">Up</button><button data-f="rd" data-rd="down">Down</button>');const w=mk('button','rdwh','Whistle');w.dataset.f='rd';w.dataset.rd='whistle'}
 RD.elN=mk('div','rdnote','');RD.uiOf=F.ui}
function hud(F){if(!F.ui)return;if(RD.uiOf!==F.ui)strip(F);const m=RD.mode,fl=m==='fly'||m==='landing',key=(fl?1:0)|(m==='fly'&&RD.can>0?2:0)|(m==='landing'?4:0)|(!fl&&m!=='come'&&F.foot&&reins()&&!(m==='landed'&&Math.hypot(F.x-RD.x,F.z-RD.z)<N.reach)?8:0);
 if(key!==RD.uk){RD.uk=key;const c=F.ui.classList;document.body.classList.toggle('rdmount',fl);c.toggle('rdfly',fl);c.toggle('rdno',(key&2)>0);c.toggle('rdbusy',(key&4)>0);c.toggle('rdcall',(key&8)>0)}
 if(fl){const s=Math.round(RD.sp*3.6/5)*5;if(s!==RD.us){RD.us=s;RD.elS.textContent=s+' km/h'}}}
function ctx(x,y,z){const F=L.fly,m=RD.mode;if(!F||!F.on||m==='perch'||m==='come')return null;if(m==='fly')return RD.can===0?CX.land:RD.can<0?CX.tower:CX.no[RD.can];if(m==='landing')return CX.busy;
 return F.foot&&!F.lock&&reins()&&Math.hypot(x-RD.x,z-RD.z)<N.reach&&Math.abs(y-1.5-RD.gy)<6?CX.mount:null}
(L.flyCtx=L.flyCtx||[]).push(ctx);

function still(){RD.kW=RD.kS=RD.kU=RD.kD=RD.bU=RD.bD=0;RD.sy=0;RD.tid=null}
function home(F){if(RD.mode==='fly'||RD.mode==='landing'){if(F)F.lock=false;RD.uk=-1;document.body.classList.remove('rdmount')}RD.mode='perch';RD.x=PERCH.x;RD.y=PERCH.y;RD.z=PERCH.z;RD.yaw=wrap(PERCH.yaw-Math.PI);RD.pit=0;RD.bank2=0;RD.pend=0;still();if(RD.riderMesh)RD.riderMesh.visible=false}
function pose(flap){const d=RD.d,g=d.grp;g.position.set(RD.x,RD.y,RD.z);g.rotation.set(-RD.pit,RD.yaw+Math.PI,RD.bank2);const f=Math.sin(tt*(flap?5.2:2.2));for(let i=0;i<d.wings.length;i++){const w=d.wings[i],p=w[0];p.scale.x+=(1-p.scale.x)*.12;p.rotation.z=w[1]*(flap?f*.62:.1+f*.05)}}
function chase(F){const po=clamp(F.pitch,-1.1,.45)-.06,c=Math.cos(po)*14;RD.cx=RD.x+Math.sin(F.yaw)*c;RD.cz=RD.z+Math.cos(F.yaw)*c;RD.cy=RD.y-Math.sin(po)*14+1.8}
function takeoff(F){RD.mode='fly';RD.flown=true;F.lock=true;F.glide=null;RD.lift=0;RD.sp=N.slow+4;RD.vy=3;RD.pit=0;RD.bank2=0;RD.wet=0;RD.auto=0;RD.sl=1;RD.can=5;RD.fr=0;RD.lx=RD.x;RD.lz=RD.z;RD.c0x=F.x;RD.c0y=F.y;RD.c0z=F.z;RD.cb=1;still();RD.riderMesh.visible=true;
 note(TOUCH?'Drag to steer. Left thumb up and down sets the speed. Land when the button lights.':'Look where you want to fly. W faster, S slower, Space climbs. E lands when Land here is lit.',7)}
function takeReins(){if(!reins()){if(open()&&typeof toast==='function')toast('Open '+N.books+' golden books to take the reins. You have '+L.chests.opened()+'.');return false}if(RD.on||RD.pend||RD.mode==='fly'||RD.mode==='landing')return false;const F=L.fly;
 if(F&&F.on)return RD.mode==='landed'?mount():false;if(!L.walkOut||L.busy)return false;RD.pend=1;RD.pendT=3;L.walkOut(0);return true}
function mount(){const F=L.fly;if(RD.mode!=='landed'||!reins()||!F||!F.on||!F.foot||F.lock||F.cage||(F.small||1)<1||Math.hypot(F.x-RD.x,F.z-RD.z)>N.reach)return false;gridAll();takeoff(F);return true}
function land(){if(RD.mode!=='fly')return false;const n=RD.ln,tower=Math.hypot(RD.x-PERCH.x,RD.z-PERCH.z)<N.tower;
 if(tower){n.bx=PERCH.x;n.by=PERCH.y;n.bz=PERCH.z;n.byaw=wrap(PERCH.yaw-Math.PI)}
 else{const fx=-Math.sin(RD.yaw),fz=-Math.cos(RD.yaw),sx=RD.x+fx*N.lead,sz=RD.z+fz*N.lead,c=canLandAt(sx,sz);RD.can=c;if(c)return false;n.bx=sx;n.bz=sz;n.by=gAt(sx,sz)+N.body;n.byaw=RD.yaw;n.fx=sx-fx*2.5-fz*5.2;n.fz=sz-fz*2.5+fx*5.2;n.fy=gAt(n.fx,n.fz)+1.5;n.fyaw=Math.atan2(-(sx+fx*1.5-n.fx),-(sz+fz*1.5-n.fz))}
 n.ax=RD.x;n.ay=RD.y;n.az=RD.z;n.ayaw=RD.yaw;n.cyaw=L.fly.yaw;n.t=0;n.dur=clamp((RD.y-n.by)/20,2.4,7);n.tower=tower;RD.mode='landing';return true}
function whistle(){const F=L.fly,m=RD.mode;if(!reins()||!F||!F.on||!F.foot||m==='fly'||m==='landing'||m==='come'||RD.pend)return false;
 if(F.lock||F.cage||F.glide||(F.small||1)<1||(L.port&&L.port.roomAt&&L.port.roomAt(F.x,F.y,F.z))){note('The dragon cannot reach you here. Step out under the open sky and whistle again.',4);return false}
 if(m==='landed'&&Math.hypot(F.x-RD.x,F.z-RD.z)<30){note('The dragon is right here beside you.',3);return false}
 gridAll();if(!L.foot.ready)L.foot.scan(40);const fx=-Math.sin(F.yaw),fz=-Math.cos(F.yaw);let sx=0,sz=0,ok=false;
 for(let ri=0;ri<CALL.length&&!ok;ri++)for(let k=0;k<FAN.length;k++){const c=Math.cos(FAN[k]),s=Math.sin(FAN[k]),x=F.x+(fx*c-fz*s)*CALL[ri],z=F.z+(fx*s+fz*c)*CALL[ri];if(canLandAt(x,z)===0){sx=x;sz=z;ok=true;break}}
 if(!ok){note('No open ground near you. Walk to open ground and whistle again.',5);return false}
 const n=RD.ln,far=Math.hypot(sx-RD.x,sz-RD.z);n.ax=RD.x;n.ay=RD.y;n.az=RD.z;n.bx=sx;n.bz=sz;n.by=gAt(sx,sz)+N.body;n.byaw=Math.atan2(-(sx-RD.x),-(sz-RD.z));n.t=0;n.dur=clamp(far/50,N.callMin,N.callMax);n.lift=Math.min(70,far*.18)+12;RD.mode='come';note('The dragon hears you. It is on its way.',4);return true}

function flyStep(dt,F){const sea=L.land.sea;RD.lift+=dt;RD.fr++;F.lock=true;if(!L.foot.ready)L.foot.scan(3);
 RD.sp=clamp(RD.sp+clamp((RD.kW?1:0)-(RD.kS?1:0)-RD.sy,-1,1)*N.acc*dt,N.slow,N.fast);
 let fx=-Math.sin(RD.yaw),fz=-Math.cos(RD.yaw),lim=N.turn;const rx=RD.x,rz=RD.z-15;
 if(!RD.auto){if(rx*rx+rz*rz>N.edge*N.edge&&rx*fx+rz*fz>0){RD.auto=1;note('The dragon turns back at the edge of the valley.',4)}else if(RD.wet>N.sea){RD.auto=2;note('The dragon will not cross the open sea. It turns for the shore.',4)}}
 if(RD.auto){const tx=RD.auto===1?0:RD.lx,tz=RD.auto===1?15:RD.lz,want=Math.atan2(-(tx-RD.x),-(tz-RD.z));F.yaw+=clamp(wrap(want-F.yaw),-1.4*dt,1.4*dt);lim=N.autoTurn;if(Math.abs(wrap(want-RD.yaw))<.2){RD.auto=0;if(RD.wet>N.sea*.5)RD.wet=N.sea*.5}}
 const rate=clamp(wrap(F.yaw-RD.yaw)*2.4,-lim,lim);RD.yaw=wrap(RD.yaw+rate*dt);RD.bank2+=(clamp(-rate*.75,-.8,.8)-RD.bank2)*Math.min(1,dt*3);fx=-Math.sin(RD.yaw);fz=-Math.cos(RD.yaw);
 const pt=clamp(F.pitch,-.7,.7),cl=(RD.kU||RD.bU?1:0)-(RD.kD||RD.bD?1:0),hs=RD.sp*Math.cos(pt)*RD.sl;let vw=RD.sp*Math.sin(pt)+(cl>0?16:cl<0?-20:0);
 RD.x+=fx*hs*dt;RD.z+=fz*hs*dt;{const r=Math.hypot(RD.x,RD.z-15);if(r>N.rim){RD.x*=N.rim/r;RD.z=15+(RD.z-15)*N.rim/r}}
 const tu=topAt(RD.x,RD.z);if(LH<sea+.4)RD.wet+=hs*dt;else{RD.wet=0;RD.lx=RD.x;RD.lz=RD.z}
 const up=RD.lift<2.5,y=RD.y,a1=RD.sp*.6,a2=RD.sp*1.4,a3=RD.sp*2.6;let need=(tu+N.soft-y)*2.5,q=(topAt(RD.x+fx*a1,RD.z+fz*a1)+N.soft-y)/.6;if(q>need)need=q;q=(topAt(RD.x+fx*a2,RD.z+fz*a2)+N.soft-y)/1.4;if(q>need)need=q;q=(topAt(RD.x+fx*a3,RD.z+fz*a3)+N.soft-y)/2.6;if(q>need)need=q;
 if(need>vw)vw=Math.min(need,up?22:70);RD.sl=need>25&&!up?Math.max(.35,25/need):1;if(y>N.ceil-25&&vw>(N.ceil-y)*.9)vw=(N.ceil-y)*.9;
 RD.vy+=(vw-RD.vy)*Math.min(1,dt*(vw>RD.vy?9:3.5));RD.y+=RD.vy*dt;if(!up&&RD.y<tu+N.hard){RD.y=tu+N.hard;if(RD.vy<0)RD.vy=0}
 RD.pit+=(clamp(Math.atan2(RD.vy,hs),-1,1)-RD.pit)*Math.min(1,dt*4);pose(RD.vy>3||up||RD.sp<N.slow+2);
 chase(F);if(RD.cb>0){RD.cb=Math.max(0,RD.cb-dt/.9);const k=RD.cb*RD.cb*(3-2*RD.cb);F.x=RD.cx+(RD.c0x-RD.cx)*k;F.y=RD.cy+(RD.c0y-RD.cy)*k;F.z=RD.cz+(RD.c0z-RD.cz)*k}else{F.x=RD.cx;F.y=RD.cy;F.z=RD.cz}
 if(RD.fr%6===0)RD.can=Math.hypot(RD.x-PERCH.x,RD.z-PERCH.z)<N.tower?-1:canLandAt(RD.x+fx*N.lead,RD.z+fz*N.lead)}
function landStep(dt,F){const n=RD.ln;n.t=Math.min(1,n.t+dt/n.dur);const e=n.t,eh=1-(1-e)*(1-e)*(1-e),ev=e*e*(3-2*e);F.lock=true;
 RD.x=n.ax+(n.bx-n.ax)*eh;RD.z=n.az+(n.bz-n.az)*eh;RD.y=n.ay+(n.by-n.ay)*ev;RD.yaw=wrap(n.ayaw+wrap(n.byaw-n.ayaw)*eh);RD.pit+=((e<.75?-.3:1-e)-RD.pit)*Math.min(1,dt*4);RD.bank2*=1-Math.min(1,dt*4);pose(true);
 if(n.tower){chase(F);F.x=RD.cx;F.y=RD.cy;F.z=RD.cz}else{const k=clamp((e-.4)/.6,0,1),s=k*k*(3-2*k);F.yaw=n.cyaw+wrap(n.fyaw-n.cyaw)*s;F.pitch+=(-.05-F.pitch)*Math.min(1,dt*2.5);chase(F);F.x=RD.cx+(n.fx-RD.cx)*s;F.y=RD.cy+(n.fy-RD.cy)*s;F.z=RD.cz+(n.fz-RD.cz)*s}
 if(e<1)return;still();RD.riderMesh.visible=false;RD.landed=true;RD.pit=0;F.lock=false;F.vy=0;F.gr=true;
 if(n.tower){home(F);L.walkIn({in:[MOUNT.x,MOUNT.z+.6],iy:0});L.tp(MOUNT.x,22,MOUNT.z+.6,0,'The dragon sets you down on the tower. Take the reins again any time.');return}
 RD.mode='landed';RD.gy=n.by-N.body;RD.y=n.by;F.x=n.fx;F.y=n.fy;F.z=n.fz;F.yaw=n.fyaw;if(!TOUCH)note('The dragon waits here. Press E beside it to fly again, or Q to call it to you.',7)}
function comeStep(dt){const n=RD.ln,px=RD.x,py=RD.y,pz=RD.z;n.t=Math.min(1,n.t+dt/n.dur);const e=n.t,s=e*e*(3-2*e),up=Math.sin(Math.PI*e);
 RD.x=n.ax+(n.bx-n.ax)*s;RD.z=n.az+(n.bz-n.az)*s;let y=n.ay+(n.by-n.ay)*s+up*n.lift;const t=topAt(RD.x,RD.z)+N.body+N.soft*Math.min(1,up*3);if(y<t)y+=(t-y)*(e<.8?1:(1-e)/.2);RD.y=y;
 RD.yaw=wrap(RD.yaw+wrap(n.byaw-RD.yaw)*Math.min(1,dt*3));RD.pit+=(clamp(Math.atan2(RD.y-py,Math.hypot(RD.x-px,RD.z-pz)+.01),-.8,.8)*(1-e)-RD.pit)*Math.min(1,dt*4);RD.bank2=0;pose(true);
 if(e>=1){RD.mode='landed';RD.gy=n.by-N.body;RD.y=n.by;RD.pit=0;note('The dragon has landed. Walk up to it to ride.',5)}}
function tick(dt){const F=L.fly,out=!!(F&&F.on),m=RD.mode;
 if(RD.noteT>0){RD.noteT-=dt;if(RD.noteT<=0&&RD.elN)RD.elN.classList.remove('on')}
 if(GS===1||GS===2)gridStep(2);else if(!GS&&L.foot&&reins()&&(out||(typeof P!=='undefined'&&P.y>21)))gridStart();
 if(RD.pend){RD.pendT-=dt;if(out){RD.pend=0;gridAll();RD.x=PERCH.x;RD.y=PERCH.y;RD.z=PERCH.z;RD.yaw=wrap(PERCH.yaw-Math.PI);F.yaw=RD.yaw;F.pitch=-.12;takeoff(F);RD.cb=0;flyStep(dt,F);hud(F);return}if(RD.pendT<=0)RD.pend=0}
 if(m==='perch')perch(dt);else if(!out||(m!=='fly'&&m!=='landing'&&L.outland&&L.outland.down)){home(F);perch(dt)}
 else if(m==='fly')flyStep(dt,F);else if(m==='landing')landStep(dt,F);else if(m==='come')comeStep(dt);else sit(RD.x,RD.gy+N.body,RD.z,RD.yaw+Math.PI);
 if(out)hud(F)}
const quiet=()=>!!(L.qKind&&L.qKind());
addEventListener('keydown',e=>{const F=L.fly;if(!F||!F.on||quiet())return;const c=e.code;if(RD.mode==='fly'){if(c==='KeyW')RD.kW=1;else if(c==='KeyS')RD.kS=1;else if(c==='Space')RD.kU=1;else if(c==='KeyC')RD.kD=1}else if(c==='KeyQ'&&!e.repeat)whistle()},true);
addEventListener('keyup',e=>{const c=e.code;if(c==='KeyW')RD.kW=0;else if(c==='KeyS')RD.kS=0;else if(c==='Space')RD.kU=0;else if(c==='KeyC')RD.kD=0},true);
function press(e,down){const b=e.target&&e.target.closest&&e.target.closest('[data-rd]');if(!b)return false;const a=b.dataset.rd;if(a==='up')RD.bU=down;else if(a==='down')RD.bD=down;else if(down&&a==='whistle'){const n=performance.now();if(n-RD.tapT>400){RD.tapT=n;whistle()}}return true}
addEventListener('mousedown',e=>{press(e,1)},true);addEventListener('mouseup',()=>{RD.bU=RD.bD=0},true);
addEventListener('touchstart',e=>{if(press(e,1)||RD.mode!=='fly'||RD.tid!==null)return;if(e.target&&e.target.closest&&e.target.closest('button'))return;for(let i=0;i<e.changedTouches.length;i++){const t=e.changedTouches[i];if(t.clientX<innerWidth/2){RD.tid=t.identifier;RD.ty0=t.clientY;break}}},{capture:true,passive:true});
addEventListener('touchmove',e=>{if(RD.tid===null)return;for(let i=0;i<e.changedTouches.length;i++){const t=e.changedTouches[i];if(t.identifier===RD.tid)RD.sy=clamp((t.clientY-RD.ty0)/50,-1,1)}},{capture:true,passive:true});
const lift=e=>{press(e,0);for(let i=0;i<e.changedTouches.length;i++)if(e.changedTouches[i].identifier===RD.tid){RD.tid=null;RD.sy=0}};addEventListener('touchend',lift,{capture:true,passive:true});addEventListener('touchcancel',lift,{capture:true,passive:true});
RD.reins=reins;RD.takeReins=takeReins;RD.land=land;RD.mount=mount;RD.whistle=whistle;RD.canLandAt=(x,z)=>{gridAll();const c=canLandAt(x,z);return{ok:c===0,why:WHY[c]}};RD.ground=gAt;RD.fine=(x,z)=>{gridAll();return fine(x,z)};RD.top=(x,z)=>{gridAll();return topAt(x,z)};
RD.warp=(x,z,h,yaw)=>{if(RD.mode!=='fly')return false;RD.x=x;RD.z=z;RD.y=topAt(x,z)+(h==null?30:h);RD.vy=0;RD.wet=0;RD.auto=0;RD.lx=x;RD.lz=z;RD.lift=9;if(yaw!=null){RD.yaw=wrap(yaw);L.fly.yaw=yaw}RD.fr=5;return true};
RD.status=()=>({mode:RD.on?'set':RD.mode,x:+RD.x.toFixed(2),y:+RD.y.toFixed(2),z:+RD.z.toFixed(2),yaw:+RD.yaw.toFixed(3),speed:+RD.sp.toFixed(1),reins:reins(),canLand:RD.mode==='fly'&&RD.can<=0,why:RD.mode==='fly'&&RD.can>0?WHY[RD.can]:'',auto:RD.auto,wet:Math.round(RD.wet),grid:GS===3,flown:RD.flown,landed:RD.landed});
L.rideStart=()=>startRide();L.rideEnd=()=>{if(RD.on&&!RD.ending)endRide()};L.rideStatus=()=>({on:RD.on,t:RD.t,len:RD.len,pos:RD.d?RD.d.grp.position.toArray().map(v=>+v.toFixed(1)):null});
L.rideClearance=function(n){const pts=[];const p=new T.Vector3();for(let i=0;i<=n;i++){RD.curve.getPointAt(i/n,p);pts.push([+p.x.toFixed(1),+p.y.toFixed(1),+p.z.toFixed(1)])}return pts};

const b0=L.build;L.build=function(){b0.apply(this,arguments);try{build()}catch(e){console.warn('The dragon ride did not build',e)}};
const u0=L.update;L.update=function(dt){u0(dt);if(!RD.d)return;if(RD.on)fly(Math.min(dt,.05));else if(EXPLORE)tick(Math.min(dt,.05));else perch(dt)};
})();
