(function(){
const L=window.LIB;if(!L||!window.THREE||!window.GARDEN)return;
const RU=GARDEN.rules,SKEY='rm-maze';
const load=()=>{try{const v=JSON.parse(localStorage.getItem(SKEY)||'null');return v&&typeof v==='object'?v:{}}catch(e){return{}}};
const ST=Object.assign({found:[],coin:''},load());if(!Array.isArray(ST.found))ST.found=[];
const save=()=>{try{localStorage.setItem(SKEY,JSON.stringify(ST))}catch(e){}};
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const has=id=>ST.found.includes(id);
const mark=id=>{if(!has(id)){ST.found.push(id);save()}};
const DX=[1,-1,0,0],DY=[0,0,1,-1];
let gd=null,O=null,N=9,CELL=5,MH=22,KY=null,EX=null,PREV=null,QU=null,maze=null,mazeT=0,frame=0,MAT=null,INK=null,ink=true,root=null;
const OG={x:0,z:0,yaw:0,at:0,to:0,prev:-1,st:'patrol',t:0,lost:0,walk:0,sp:0,direct:false,fired:false,stepPh:0,launches:0,notices:0,g:null,body:null,armL:null,armR:null,legL:null,legR:null,eyeM:null,eyeG:null,bang:null,ask:null,fan:null,fanP:null,fanM:null,R:13};
const FL={on:false,t:0,T:2.2,V:22,sx:0,sz:0,tx:0,tz:0,peak:0,lx:0,lz:0,land:-1};
const TH={coin:null,coinT:-1,cx:0,cz:0,c0:[0,0,0],rip:[],stash:null,nCoins:0,head:null,hx:0,hz:0,hy:0,book:null,bookG:null,shadow:null,shT:0,cells:{}};
const RANGE=15,HALF=.95,PATROL=2.1,CHARGE=8.2;
const cx=i=>-MH+((i%N)+.5)*CELL,cz=i=>-MH+(Math.floor(i/N)+.5)*CELL;
const cellAt=(lx,lz)=>{if(lx<=-MH||lz<=-MH||lx>=MH||lz>=MH)return -1;return Math.min(N-1,Math.floor((lx+MH)/CELL))+Math.min(N-1,Math.floor((lz+MH)/CELL))*N};
const openD=(i,d)=>{const k=KY[i*4+d];return !!k&&maze.open.has(k)};
const nb=(i,d)=>i+DX[d]+DY[d]*N;
const dirTo=(a,b)=>b-a===1?0:a-b===1?1:b-a===N?2:a-b===N?3:-1;
function pass(a,b){const ax=a%N,ay=(a-ax)/N,bx=b%N,by=(b-bx)/N;
 if(ax!==bx&&ay!==by){if(Math.abs(ax-bx)>1||Math.abs(ay-by)>1)return false;const sx=bx>ax?0:1,sy=by>ay?2:3;return(openD(a,sx)&&openD(nb(a,sx),sy))||(openD(a,sy)&&openD(nb(a,sy),sx))}
 const d=dirTo(a,b);return d>=0&&openD(a,d)}
function sight(ax,az,bx,bz){const dx=bx-ax,dz=bz-az,d=Math.hypot(dx,dz);if(d<.01)return 0;const n=Math.ceil(d/.22);let p=cellAt(ax,az);if(p<0)return 0;
 for(let k=1;k<=n;k++){const t=k/n,c=cellAt(ax+dx*t,az+dz*t);if(c<0)return d*(k-1)/n;if(c!==p){if(!pass(p,c))return d*(k-1)/n;p=c}}return d}
function firstStep(a,b){if(a===b)return a;if(b<0||EX[b])return -1;PREV.fill(-1);PREV[a]=a;let h=0,t=0;QU[t++]=a;
 while(h<t){const c=QU[h++];if(c===b)break;for(let d=0;d<4;d++){if(!openD(c,d))continue;const n=nb(c,d);if(PREV[n]>=0||EX[n])continue;PREV[n]=c;QU[t++]=n}}
 if(PREV[b]<0)return -1;let c=b;while(PREV[c]!==a)c=PREV[c];return c}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const hearV=(x,z,f)=>L.hear?L.hear(x+O.x,z+O.z,f||28):.5;
function roar(){if(!L.ac||!L.ac())return;const v=Math.max(.35,hearV(OG.x,OG.z,40));L.noise(0,1.1,240,80,.55*v,1.1);L.note(82.4,0,1.1,.55*v);L.note(110,.08,.9,.35*v);L.note(73.4,.3,.9,.3*v)}
function thud(v){if(!L.note||v<=0)return;L.note(49,0,.28,.45*v);L.noise(0,.12,180,90,.25*v,1.2)}
function whoosh(){if(!L.ac||!L.ac())return;L.noise(0,.35,160,90,.7,1.1);L.note(65.4,0,.4,.6);L.noise(.05,1.3,500,2600,.45,.7);L.noise(1.2,.9,2400,600,.25,.7)}
function chime(){if(!L.ac||!L.ac())return;L.note(1318.5,0,1.4,.35);L.note(1760,.12,1.6,.28);L.note(2093,.26,1.8,.2)}
function chord(fs){if(!L.ac||!L.ac())return;fs.forEach((f,i)=>L.note(f,i*.09,1.2,.35))}
const say=(t,ms)=>{if(L.ltoast)L.ltoast(t,ms||3200);else toast(t)};
function spriteTex(ch,col){const cv=document.createElement('canvas');cv.width=96;cv.height=160;const c=cv.getContext('2d');c.font='bold 140px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=12;c.strokeStyle=C.ink;c.lineJoin='round';c.strokeText(ch,48,84);c.fillStyle=col;c.fillText(ch,48,84);const t=new T.CanvasTexture(cv);return t}
function mkPart(fn){const b=new Batch();fn(b);const g=geoOf(b,true);g.computeBoundingSphere();const grp=new T.Group();const a=new T.Mesh(g,MAT);grp.add(a);if(ink)grp.add(new T.Mesh(g,INK));return grp}
const P0=(b,geo,col,x,y,z,rx,ry,rz)=>put(b,geo,col,0,x,y,z,rx,ry,rz,0);
const PB=(b,geo,col,x,y,z,rx,ry,rz)=>put(b,geo,col,0,x,y,z,rx,ry,rz,1);
const sp=(r,sx,sy,sz,w,h)=>{const g=new T.SphereGeometry(r,w||12,h||9);g.scale(sx,sy,sz);return g};
const ico=r=>new T.IcosahedronGeometry(r,0);
function buildOgre(){const MO='#5d7d3a',MD='#466429',ML='#86a35a',NOSE='#8b6b44',POT='#b5643a',POTD='#8a4627',TU='#efe2c4',rnd=RU.mulberry32(4077);
 const g=new T.Group(),body=new T.Group();g.add(body);
 body.add(mkPart(b=>{P0(b,sp(1,1.15,1,.95,14,10),MO,0,1.8,0);P0(b,sp(.8,1,.95,.55,12,8),ML,0,1.62,.45);P0(b,sp(.09,1,1,.6,6,5),MD,0,1.45,.86);
  for(let i=0;i<26;i++){const a=rnd()*6.283,y=rnd()*1.4-.3,q=Math.sqrt(Math.max(0,1-y*y));if(Math.sin(a)>.3&&y<.55)continue;P0(b,ico(.17+rnd()*.15),rnd()<.5?MD:MO,Math.cos(a)*q*1.1,1.8+y*.95,Math.sin(a)*q*.9,rnd()*3,rnd()*3,0)}
  P0(b,sp(.62,1.15,.9,1,14,10),MO,0,2.95,.2);PB(b,new T.CylinderGeometry(.58,.66,.32,12),MD,0,3.42,.14);
  const FLC=['#e9a6b8','#f3d27a','#efe2c4','#e9a6b8','#c4505a'];for(let i=0;i<6;i++){const a=i*1.05+.3,r=.18+(i%2)*.2;P0(b,ico(.09),FLC[i%5],Math.cos(a)*r,3.62,.14+Math.sin(a)*r,i,i*2,0);P0(b,ico(.05),'#d9a441',Math.cos(a)*r,3.69,.14+Math.sin(a)*r)}
  P0(b,sp(.21,1,.85,1.2,10,8),NOSE,0,2.86,.86);P0(b,sp(.05,1,1,1,6,5),'#5a4128',.08,2.92,1.08);
  for(const s of[-1,1]){PB(b,new T.BoxGeometry(.34,.09,.14),MD,s*.24,3.12,.74,-.25,0,s*-.28);P0(b,sp(.2,.45,1,1,8,6),MD,s*.74,3.0,.12,0,0,s*.5);PB(b,new T.ConeGeometry(.06,.22,5),TU,s*.2,2.62,.84,.15,0,0)}
  P0(b,sp(.34,1.25,.32,.5,12,6),'#24301c',0,2.55,.72)}));
 const eyeM=new T.MeshBasicMaterial({color:'#e8b040'}),eg=new T.SphereGeometry(.085,8,6);for(const s of[-1,1]){const e=new T.Mesh(eg,eyeM);e.position.set(s*.25,2.99,.78);body.add(e)}
 const eyeG=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ff6a3a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));eyeG.position.set(0,2.99,.95);eyeG.scale.set(1.2,.7,1);body.add(eyeG);
 const arm=s=>{const a=mkPart(b=>{PB(b,new T.CylinderGeometry(.24,.3,1.25,8),MO,0,-.62,0);P0(b,sp(.38,1,.9,1.1,10,8),MD,0,-1.38,.05);P0(b,sp(.15,1,1,1.3,8,6),MO,-s*.3,-1.22,.2);
  for(let i=0;i<6;i++)P0(b,ico(.12+rnd()*.08),i%2?MD:ML,(rnd()-.5)*.42,-.25-rnd()*.85,(rnd()-.5)*.42,rnd()*3,rnd()*3,0)});a.position.set(s*1.08,2.25,.05);a.rotation.z=s*.12;body.add(a);return a};
 const leg=s=>{const l=mkPart(b=>{PB(b,new T.CylinderGeometry(.27,.3,.55,8),MO,0,-.27,0);PB(b,new T.CylinderGeometry(.4,.3,.5,10),POT,0,-.72,.04);PB(b,new T.CylinderGeometry(.45,.45,.12,10),POTD,0,-.47,.04);P0(b,ico(.12),MD,.18,-.42,.2,1,1,0);P0(b,ico(.1),ML,-.15,-.4,.24,2,1,0)});l.position.set(s*.5,.95,0);g.add(l);return l};
 OG.armL=arm(-1);OG.armR=arm(1);OG.legL=leg(-1);OG.legR=leg(1);
 const bang=new T.Sprite(new T.SpriteMaterial({map:spriteTex('!','#e0523a'),transparent:true,depthWrite:false}));bang.scale.set(.66,1.1,1);bang.position.set(0,4.45,0);bang.visible=false;bang.renderOrder=6;g.add(bang);
 const ask=new T.Sprite(new T.SpriteMaterial({map:spriteTex('?','#efe2c4'),transparent:true,depthWrite:false}));ask.scale.set(.66,1.1,1);ask.position.set(0,4.45,0);ask.visible=false;ask.renderOrder=6;g.add(ask);
 Object.assign(OG,{g,body,eyeM,eyeG,bang,ask});root.add(g);
 const R=OG.R=L.tier==='low'?9:13,pos=new Float32Array((R+1)*3),idx=[];for(let i=1;i<R;i++)idx.push(0,i,i+1);const fg=new T.BufferGeometry();fg.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));fg.setIndex(idx);
 const fm=new T.MeshBasicMaterial({color:'#f3d27a',transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});const fan=new T.Mesh(fg,fm);fan.frustumCulled=false;fan.renderOrder=2;root.add(fan);OG.fan=fan;OG.fanP=pos;OG.fanM=fm}
function fanUpdate(){const o=OG,R=o.R,p=o.fanP,ox=o.x+Math.sin(o.yaw)*.6,oz=o.z+Math.cos(o.yaw)*.6;p[0]=ox;p[1]=.07;p[2]=oz;
 for(let i=0;i<R;i++){const a=o.yaw-HALF+2*HALF*i/(R-1),dx=Math.sin(a),dz=Math.cos(a),d=Math.max(.3,sight(ox,oz,ox+dx*RANGE,oz+dz*RANGE)),k=(i+1)*3;p[k]=ox+dx*d;p[k+1]=.07;p[k+2]=oz+dz*d}
 o.fan.geometry.attributes.position.needsUpdate=true}
function corner(i,sx,sz,k){return[cx(i)+sx*(k||1.35),cz(i)+sz*(k||1.35)]}
function pickCell(list){for(const [x,y] of list){if(x<0||y<0||x>=N||y>=N)continue;const i=x+y*N;if(!EX[i]&&!TH.used.has(i)){TH.used.add(i);return i}}for(let i=0;i<N*N;i++)if(!EX[i]&&!TH.used.has(i)){TH.used.add(i);return i}return 0}
function signTex(){const W=640,H=960,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle='#f4ecd8';c.fillRect(0,0,W,H);c.strokeStyle=C.ink;c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);c.strokeStyle=C.gold;c.lineWidth=5;c.strokeRect(24,24,W-48,H-48);
 let y=96;c.textAlign='center';c.fillStyle=C.ink;c.font='bold 58px Georgia,serif';c.fillText('The Hedge Maze',W/2,y);y+=22;c.fillStyle=C.gold;c.fillRect(W/2-120,y,240,5);y+=46;c.textAlign='left';
 const wrapT=(t,font,col,lh,ind)=>{c.font=font;c.fillStyle=col;const words=t.split(' ');let line='';const x=48+(ind||0),mw=W-96-(ind||0);for(const w of words){const q=line?line+' '+w:w;if(c.measureText(q).width>mw&&line){c.fillText(line,x,y);y+=lh;line=w}else line=q}if(line){c.fillText(line,x,y);y+=lh}};
 const head=(t,col)=>{y+=18;c.font='bold 40px Georgia,serif';c.fillStyle=col;c.fillText(t,48,y);y+=50};
 wrapT('The hedges move. Every few seconds one path closes and another opens, so no walk is the same twice.','31px Georgia,serif',C.ink,40);
 head('Inside',C.teal);
 for(const t of['A fountain at the centre. Toss a coin.','A sundial that keeps the real time.','A stone bench with a note under it.','A statue that watches you.','A lost book. Find it.']){c.fillStyle=C.gold;c.beginPath();c.arc(58,y-9,6,0,7);c.fill();wrapT(t,'30px Georgia,serif',C.ink,40,24)}
 head('Watch out',C.red);
 wrapT('The Hedge Ogre walks the paths. If it sees you, it roars, waits a beat, then charges and throws you high over the hedges. That is all it does.','30px Georgia,serif',C.ink,39);y+=12;
 wrapT('Its eyes glow and a red mark shows when it spots you. Step behind a hedge to break its sight. It never comes to the fountain.','italic 29px Georgia,serif',C.teal,37);
 const t=new T.CanvasTexture(cv);t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t}
const SIGN_HTML='<div class="lv">The Hedge Garden</div><h3>The Hedge Maze</h3><p>The hedges move. Every few seconds one path closes and another opens, so no walk is the same twice.</p><p><b>Inside</b></p><ul><li>A fountain at the centre. Toss a coin.</li><li>A sundial that keeps the real time.</li><li>A stone bench with a note under it.</li><li>A statue that watches you.</li><li>A lost book. Find it.</li></ul><p><b>Watch out</b></p><p>The Hedge Ogre walks the paths. If it sees you, it roars, waits a beat, then charges and throws you high over the hedges. That is all it does.</p><p>Its eyes glow and a red mark shows when it spots you. Step behind a hedge to break its sight. It never comes to the fountain.</p><div class="btns"><button class="g" data-q="close">Close<span class="dk"> (E)</span></button></div>';
const NOTES=['If you found this, you found the quiet bench. Sit a while. The hedges will still be moving when you get up.','Whoever reads this: the ogre is not angry. It just likes to see how high readers fly.','I came in for ten minutes and stayed for a chapter. The fountain sounds like turning pages.','A tip from a regular: count the turns. The maze forgets, but you do not have to.'];
function wpt(lx,lz){return{x:O.x+lx,z:O.z+lz}}
function buildThings(){TH.used=new Set();const b=new Batch(),ST1=C.stone,STL=C.stoneL,STD=C.stoneD;
 {const sx=-2.5,sz=-24.7-0,ry=Math.atan2(.4,-1);const m=new T.Matrix4().makeRotationY(ry).setPosition(sx,0,sz);const loc=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(m);
  for(const px of[-.72,.72]){const q=loc(px,0,-.06);PB(b,new T.BoxGeometry(.12,2.9,.12),C.woodD,q.x,1.45,q.z,0,ry,0)}
  {const q=loc(0,0,-.06);PB(b,new T.BoxGeometry(1.66,2.36,.08),C.wood,q.x,1.8,q.z,0,ry,0);PB(b,new T.BoxGeometry(1.8,.12,.2),C.woodD,q.x,3.02,q.z,0,ry,0)}
  const pl=new T.Mesh(new T.PlaneGeometry(1.5,2.25),toon({map:signTex()}));const q=loc(0,1.8,-.01);pl.position.set(q.x,1.8,q.z);pl.rotation.y=ry;root.add(pl);
  for(const px of[-.72,0,.72]){const c=loc(px,0,-.06),w=wpt(c.x,c.z);L.cir('g',w.x,w.z,.3)}const f=loc(0,0,1.1),wf=wpt(f.x,f.z);L.pt({x:wf.x,z:wf.z,reach:2.4,label:'read the maze sign',btn:'Read',use:()=>{if(L.qOpen)L.qOpen('maze-sign',SIGN_HTML);mark('sign')}})}
 {const coinG=new T.CylinderGeometry(.09,.09,.02,10);const cm=new T.MeshBasicMaterial({color:'#e2b64a'});const st=new T.InstancedMesh(coinG,cm,10);st.count=0;st.frustumCulled=false;root.add(st);TH.stash=st;
  const coin=new T.Mesh(coinG,cm);coin.visible=false;root.add(coin);TH.coin=coin;
  const rg=new T.RingGeometry(.8,1,36);for(let i=0;i<2;i++){const m=new T.Mesh(rg,new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(0,.45,0);m.visible=false;m.renderOrder=4;root.add(m);TH.rip.push({m,t:-1})}
  const w=wpt(0,0);L.pt({x:w.x,z:w.z,reach:2.6,label:'toss a coin in the fountain',btn:'Toss',use:tossCoin})}
 {const i=pickCell([[1,2],[2,1],[1,3]]),[x,z]=corner(i,-1,1);TH.cells.sundial=i;
  PB(b,new T.CylinderGeometry(.42,.48,.16,12),STD,x,.08,z);PB(b,new T.CylinderGeometry(.2,.26,.8,10),ST1,x,.56,z);PB(b,new T.CylinderGeometry(.5,.46,.1,16),STL,x,1.01,z);
  for(let h=0;h<12;h++){const a=h/12*Math.PI*2;PB(b,new T.BoxGeometry(.03,.02,h%3?.08:.14),C.ink,x+Math.sin(a)*.4,1.07,z+Math.cos(a)*.4,0,a,0)}
  PB(b,new T.BoxGeometry(.03,.3,.3),C.gold,x,1.06,z,Math.PI/4,0,0);
  const shp=new T.PlaneGeometry(.06,.4);shp.translate(0,.2,0);const sh=new T.Mesh(shp,new T.MeshBasicMaterial({color:'#0f2a33',transparent:true,opacity:.45,depthWrite:false}));sh.rotation.x=-Math.PI/2;const shg=new T.Group();shg.position.set(x,1.08,z);shg.add(sh);root.add(shg);TH.shadow=shg;
  const w=wpt(x,z);L.cir('g',w.x,w.z,.5);L.pt({x:w.x,z:w.z,reach:2,label:'read the sundial',btn:'Look',use:()=>{mark('sundial');say(sundialText(),4200);chime()}})}
 {const i=pickCell([[7,1],[6,2],[7,2]]),[x,z]=corner(i,1,-1,1.3);TH.cells.bench=i;const ry=-Math.PI/4;
  const m=new T.Matrix4().makeRotationY(ry).setPosition(x,0,z),loc=(a,c)=>new T.Vector3(a,0,c).applyMatrix4(m);
  {const q=loc(0,0);PB(b,new T.BoxGeometry(1.3,.12,.46),STL,q.x,.5,q.z,0,ry,0)}for(const s of[-.5,.5]){const q=loc(s,0);PB(b,new T.BoxGeometry(.16,.44,.38),ST1,q.x,.22,q.z,0,ry,0)}
  {const q=loc(.18,.05);PB(b,new T.BoxGeometry(.18,.01,.13),'#fff8e6',q.x,.43,q.z,0,ry+.3,0)}
  const w=wpt(x,z);L.cir('g',w.x,w.z,.6);L.pt({x:w.x,z:w.z,reach:2,label:'look under the bench',btn:'Look',use:()=>{const first=!has('bench');mark('bench');const n=NOTES[(new Date().getDate())%NOTES.length];if(L.qOpen)L.qOpen('maze-note','<div class="lv">A folded note under the bench</div><h3>'+(first?'You found a note':'The note again')+'</h3><p class="read">'+n+'</p><div class="btns"><button class="g" data-q="close">Fold it back<span class="dk"> (E)</span></button></div>');if(L.ac&&L.ac())L.noise(0,.25,2400,3400,.18)}})}
 {const i=pickCell([[2,7],[1,6],[2,6]]),[x,z]=corner(i,-1,-1,1.3);TH.cells.statue=i;
  PB(b,new T.BoxGeometry(.9,.5,.9),STD,x,.25,z);PB(b,new T.BoxGeometry(.76,.12,.76),STL,x,.56,z);
  P0(b,sp(.3,1,1.6,.8,10,8),ST1,x,1.25,z);PB(b,new T.BoxGeometry(.36,.5,.26),ST1,x,.84,z);
  for(const s of[-1,1]){PB(b,new T.CylinderGeometry(.08,.09,.6,6),ST1,x+s*.3,1.3,z+.12,-.9,0,s*.2)}
  PB(b,new T.BoxGeometry(.24,.05,.32),STL,x-.12,1.34,z+.42,-.6,0,.25);PB(b,new T.BoxGeometry(.24,.05,.32),STL,x+.12,1.34,z+.42,-.6,0,-.25);PB(b,new T.BoxGeometry(.04,.06,.32),C.red,x,1.31,z+.42,-.6,0,0);
  TH.head=mkPart(hb=>{P0(hb,sp(.2,1,1.1,1,10,8),ST1,0,.12,0);P0(hb,sp(.06,1,1,1.2,6,5),STL,0,.12,.2);PB(hb,new T.BoxGeometry(.3,.05,.06),STD,0,.2,.17);PB(hb,new T.CylinderGeometry(.16,.2,.08,10),STD,0,.3,0)});TH.head.position.set(x,1.72,z);root.add(TH.head);TH.hx=x;TH.hz=z;
  const w=wpt(x,z);L.cir('g',w.x,w.z,.6);L.pt({x:w.x,z:w.z,reach:2.2,label:'look at the statue',btn:'Look',use:()=>{mark('statue');say('A stone reader. You look away, and its head turns to keep watching you.',3600);if(L.ac&&L.ac())L.noise(0,.6,300,140,.25,2)}})}
 {const i=pickCell([[7,6],[8,5],[6,7]]),[x,z]=corner(i,-1,1,1.2);TH.cells.book=i;
  TH.book=mkPart(bb=>{PB(bb,new T.BoxGeometry(.36,.09,.48),'#a63a2a',0,.05,0);PB(bb,new T.BoxGeometry(.34,.07,.44),'#fff8e6',.02,.05,0);PB(bb,new T.BoxGeometry(.37,.095,.06),C.gold,0,.05,.12)});TH.book.position.set(x,0,z);TH.book.rotation.y=.6;root.add(TH.book);
  const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffd27a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.55}));gl.scale.setScalar(1.1);gl.position.set(x,.35,z);root.add(gl);TH.bookG=gl;
  const found=has('lost-book');TH.book.visible=!found;gl.visible=!found;if(found&&L.found)L.found.add('the lost book in the maze');
  const w=wpt(x,z);L.pt({x:w.x,z:w.z,reach:1.9,label:'pick up the lost book',btn:'Take',on:()=>!has('lost-book'),use:()=>{mark('lost-book');TH.book.visible=false;TH.bookG.visible=false;if(L.found)L.found.add('the lost book in the maze');chord([523.3,659.3,784,1046.5]);if(L.dust)L.dust(w.x,.5,w.z,14,'#ffd27a');say('A secret found: a lost book, The Map That Moves. Someone dropped it here a long time ago.',4200);if(typeof log==='function')log('You','found the lost book in the hedge maze')}})}
 const g=geoOf(b,true);g.computeBoundingSphere();const m=new T.Mesh(g,MAT);m.frustumCulled=false;root.add(m);if(ink){const k=new T.Mesh(g,INK);k.frustumCulled=false;root.add(k)}}
function sundialText(){const d=new Date();let h=d.getHours(),m=Math.round(d.getMinutes()/5)*5;if(m===60){m=0;h=(h+1)%24}const h12=h%12===0?12:h%12,mm=m<10?'0'+m:''+m,part=h<5?'at night':h<12?'in the morning':h<17?'in the afternoon':h<21?'in the evening':'at night';
 return(h>=7&&h<19?'The shadow says it is about ':'There is no sun to cast a shadow, but the dial still says about ')+h12+':'+mm+' '+part+'.'}
function tossCoin(){const st=TH.coin;if(TH.coinT>=0)return;const lx=P.x-O.x,lz=P.z-O.z,a=Math.random()*6.283,r=Math.random()*.55;TH.c0[0]=lx;TH.c0[1]=P.y+1.3;TH.c0[2]=lz;TH.cx=Math.cos(a)*r;TH.cz=Math.sin(a)*r;TH.coinT=0;st.visible=true;st.position.set(lx,P.y+1.3,lz);
 if(L.ac&&L.ac())L.note(2637,0,.18,.15);mark('fountain')}
function coinLands(){TH.coin.visible=false;TH.coinT=-1;for(const r of TH.rip){if(r.t<0){r.t=0;r.m.visible=true;r.m.position.set(TH.cx,.45,TH.cz);break}}setTimeout(()=>{const r=TH.rip.find(q=>q.t<0);if(r){r.t=0;r.m.visible=true;r.m.position.set(TH.cx,.45,TH.cz)}},220);
 if(L.ac&&L.ac())L.noise(0,.22,900,300,.25,1.5);chime();
 const s=TH.stash;if(s.count<10){const k=s.count;const M=new T.Matrix4().makeRotationFromEuler(new T.Euler(0,k*1.3,0)).setPosition(TH.cx,.43,TH.cz);s.setMatrixAt(k,M);s.count=k+1;s.instanceMatrix.needsUpdate=true}
 const dk=dayKey();if(ST.coin!==dk){ST.coin=dk;save();let t=null;if(L.qTreasure){try{t=L.qTreasure('maze-fountain')}catch(e){t=null}}if(L.dust)L.dust(O.x+TH.cx,1.1,O.z+TH.cz,14,'#ffd27a');
  say(t&&t.n?'The fountain gives something back: '+t.n+'. It is on your reading desk.':'The water glows. The fountain gives you a little luck for today.',4600);if(typeof log==='function')log('You','tossed a coin in the maze fountain')}
 else say('The coin sinks with the others. The fountain gives one gift a day.',3000)}
function thingsStep(dt,lx,lz){if(TH.coinT>=0){TH.coinT+=dt;const k=Math.min(1,TH.coinT/.75),c=TH.c0;TH.coin.position.set(c[0]+(TH.cx-c[0])*k,c[1]+(.45-c[1])*k+Math.sin(k*Math.PI)*1.1,c[2]+(TH.cz-c[2])*k);TH.coin.rotation.x+=dt*14;if(k>=1)coinLands()}
 for(const r of TH.rip){if(r.t<0)continue;r.t+=dt;const k=r.t/1.3;if(k>=1){r.t=-1;r.m.visible=false;continue}const s=.08+.75*k;r.m.scale.set(s,s,s);r.m.material.opacity=.95*(1-k)}
 if(TH.head){const dx=lx-TH.hx,dz=lz-TH.hz,d=Math.hypot(dx,dz);let tgt=0;if(d<11&&d>.3)tgt=Math.max(-1.7,Math.min(1.7,Math.atan2(dx,dz)));TH.hy+=(tgt-TH.hy)*Math.min(1,dt*2.2);TH.head.rotation.y=TH.hy}
 if(TH.bookG&&TH.bookG.visible)TH.bookG.material.opacity=.4+.2*Math.sin(frame*.08);
 TH.shT-=dt;if(TH.shT<=0&&TH.shadow){TH.shT=5;const d=new Date(),h=d.getHours()+d.getMinutes()/60;TH.shadow.rotation.y=Math.PI-(h-12)/12*Math.PI*2*.5;TH.shadow.visible=h>=7&&h<19}}
function setState(s){const o=OG;o.st=s;o.t=0;o.fired=false;o.bang.visible=s==='notice'||s==='charge'||s==='swing';o.ask.visible=s==='lost';
 const alert=s==='notice'||s==='charge'||s==='swing';o.eyeM.color.set(alert?'#ff4a24':'#e8b040');o.eyeG.material.opacity=alert?.95:0;o.fanM.color.set(alert?'#e0523a':'#f3d27a');o.fanM.opacity=alert?.34:.18;o.fan.visible=s!=='cool'&&s!=='lost';
 if(s==='notice'){o.notices++;roar()}if(s==='patrol'||s==='lost'||s==='cool'){if(o.direct){o.direct=false;o.to=o.at}}}
function turnTo(a,k){OG.yaw+=wrap(a-OG.yaw)*Math.min(1,k)}
function stepTo(tx,tz,sp,dt){const o=OG,dx=tx-o.x,dz=tz-o.z,d=Math.hypot(dx,dz);if(d<1e-3){o.sp=0;return true}const s=Math.min(d,sp*dt);o.x+=dx/d*s;o.z+=dz/d*s;o.walk+=s;o.sp=s/Math.max(1e-4,dt);turnTo(Math.atan2(dx,dz),dt*9);return s>=d-1e-3}
function pickNext(){const o=OG,c=o.at;let n=0,back=-1;for(let d=0;d<4;d++){if(!openD(c,d))continue;const q=nb(c,d);if(EX[q])continue;if(q===o.prev){back=q;continue}n++}
 if(!n){o.to=back>=0?back:c;return}let k=Math.floor(Math.random()*n);for(let d=0;d<4;d++){if(!openD(c,d))continue;const q=nb(c,d);if(EX[q]||q===o.prev)continue;if(k--===0){o.to=q;return}}}
function guardEdge(){const o=OG;if(o.to!==o.at&&!pass(o.at,o.to)){const da=Math.hypot(o.x-cx(o.at),o.z-cz(o.at)),db=Math.hypot(o.x-cx(o.to),o.z-cz(o.to));if(db<da)o.at=o.to;else o.to=o.at;o.prev=-1}}
function walkPatrol(dt,sp){const o=OG;guardEdge();
 if(stepTo(cx(o.to),cz(o.to),sp,dt)){if(o.to!==o.at){o.prev=o.at;o.at=o.to}pickNext()}}
function launch(){const o=OG,lx=P.x-O.x,lz=P.z-O.z;let base=cellAt(lx,lz);if(base<0)base=o.at;const bx=base%N,by=(base-bx)/N;let best=-1,bs=-1;
 for(let i=0;i<N*N;i++){if(EX[i]||i===o.at)continue;const m=Math.abs(i%N-bx)+Math.abs(Math.floor(i/N)-by);if(m<2||m>4)continue;const s=Math.random();if(s>bs){bs=s;best=i}}
 if(best<0)best=o.at;FL.on=true;FL.t=0;FL.sx=P.x;FL.sz=P.z;FL.y0=Math.max(0,P.y);FL.tx=O.x+cx(best);FL.tz=O.z+cz(best);FL.peak=P.y;FL.land=best;
 FL.T=(FL.V+Math.sqrt(FL.V*FL.V+40*FL.y0))/20;if(P.sit&&typeof standUp==='function')standUp();P.vy=FL.V;P.ground=false;o.launches++;whoosh();if(L.dust)L.dust(P.x,.6,P.z,12,'#86a35a');say('The Hedge Ogre swats you up and over the hedges!',2600)}
function flight(dt){FL.t+=dt;const t=Math.min(FL.t,FL.T),k=t/FL.T;P.x=FL.sx+(FL.tx-FL.sx)*k;P.z=FL.sz+(FL.tz-FL.sz)*k;const y=FL.y0+FL.V*t-10*t*t;P.y=Math.max(0,y);P.vy=FL.V-20*t;P.ground=false;if(P.y>FL.peak)FL.peak=P.y;
 if(FL.t>=FL.T){FL.on=false;P.x=FL.tx;P.z=FL.tz;P.y=0;P.vy=0;P.ground=true;thud(1);if(L.dust)L.dust(P.x,.3,P.z,14,'#86a35a');FL.lx=P.x;FL.lz=P.z;say('You land in another part of the maze. No harm done.',2600)}}
function ogreStep(dt,lx,lz){const o=OG;o.t+=dt;const dx=lx-o.x,dz=lz-o.z,d=Math.hypot(dx,dz),pc=cellAt(lx,lz),modal=(L.modal&&L.modal())||L.busy;
 const target=!FL.on&&P.y<2.2&&pc>=0&&!EX[pc]&&!modal,clear=target&&d<RANGE+8&&sight(o.x,o.z,lx,lz)>=d-.35;
 const inCone=target&&d<RANGE&&Math.abs(wrap(Math.atan2(dx,dz)-o.yaw))<HALF&&clear;o.seeing=inCone;
 if(o.st==='patrol'){walkPatrol(dt,PATROL);if(inCone&&o.t>.3)setState('notice')}
 else if(o.st==='notice'){o.sp=0;turnTo(Math.atan2(dx,dz),dt*6);if(o.t>=.95){if(clear){o.lost=0;setState('charge')}else setState('lost')}}
 else if(o.st==='charge'){o.lost=clear?0:o.lost+dt;
  if(o.direct){if(pc!==o.at||!target){o.direct=false;o.to=o.at}else{const c2=CELL/2-.85,ax=cx(o.at),az=cz(o.at);stepTo(Math.max(ax-c2,Math.min(ax+c2,lx)),Math.max(az-c2,Math.min(az+c2,lz)),CHARGE,dt)}}
  if(!o.direct){guardEdge();
   if(stepTo(cx(o.to),cz(o.to),CHARGE,dt)){o.prev=o.at;o.at=o.to;if(target&&pc===o.at)o.direct=true;else{const n=target?firstStep(o.at,pc):-1;if(n<0)setState('lost');else o.to=n}}}
  if(target&&d<1.8)setState('swing');else if(o.lost>2.2||o.t>12||(!target&&!FL.on&&o.t>.5))setState('lost')}
 else if(o.st==='swing'){o.sp=0;if(!o.fired)turnTo(Math.atan2(dx,dz),dt*10);if(!o.fired&&o.t>=.38){o.fired=true;if(target&&d<2.7)launch();else{thud(hearV(o.x,o.z));}}if(o.t>=1)setState(o.fired&&FL.on?'cool':'lost')}
 else if(o.st==='lost'){o.sp=0;o.yaw+=Math.sin(o.t*3.2)*dt*1.4;if(o.t>1.7){setState('patrol');o.prev=-1}}
 else if(o.st==='cool'){if(o.t>1.4)walkPatrol(dt,PATROL*.7);else o.sp=0;if(o.t>4.5)setState('patrol')}}
function ogreAnim(dt){const o=OG,run=o.st==='charge',m=Math.min(1,o.sp/2.2),ph=o.walk*(run?1.55:2.2);
 const sw=Math.sin(ph)*.55*m;o.legL.rotation.x=sw;o.legR.rotation.x=-sw;
 let al=-sw*.7,ar=sw*.7,lean=0;
 if(run){al=-1.15+Math.sin(ph)*.3;ar=-1.15-Math.sin(ph)*.3;lean=.22}
 else if(o.st==='notice'){const k=Math.min(1,o.t/.25);al=-1.9*k;ar=-1.9*k;lean=-.12*k}
 else if(o.st==='swing'){const t=o.t;ar=t<.38?.9*t/.38:.9-3.6*Math.min(1,(t-.38)/.14);al=-.4;lean=t<.38?-.1:.18}
 else if(o.st==='lost'){al=-.3;ar=-2.4+Math.sin(o.t*9)*.15;lean=0}
 else if(o.st==='cool'&&o.t<1.4){al=-2.6;ar=-2.6;lean=-.08}
 const ka=Math.min(1,dt*14);o.armL.rotation.x+=(al-o.armL.rotation.x)*ka;o.armR.rotation.x+=(ar-o.armR.rotation.x)*(o.st==='swing'?Math.min(1,dt*30):ka);
 o.body.rotation.x+=(lean-o.body.rotation.x)*Math.min(1,dt*8);o.body.position.y=Math.abs(Math.sin(ph))*.09*m+(o.st==='notice'?Math.min(1,o.t*5)*.12:0);
 o.g.position.set(o.x,0,o.z);o.g.rotation.y=o.yaw;
 if(o.bang.visible){const s=o.st==='notice'?1+Math.max(0,.4-o.t)*2:1+.08*Math.sin(o.t*14);o.bang.scale.set(.66*s,1.1*s,1)}
 if(o.eyeG.material.opacity>0)o.eyeG.material.opacity=.75+.2*Math.sin(o.t*18);
 if(o.sp>.5){const st=Math.floor(ph/Math.PI);if(st!==o.stepPh){o.stepPh=st;thud(hearV(o.x,o.z,run?32:22)*(run?.9:.45))}}}
function init(){gd=L.gardenObj;if(!gd||!gd.info)return;const I=gd.info;N=I.N;CELL=I.cell;MH=I.mazeHalf;O=gd.group.position;maze=gd.maze();
 MAT=toon({batch:1});INK=inkMat({batch:1});ink=L.tier!=='low';
 KY=new Array(N*N*4).fill(null);for(let y=0;y<N;y++)for(let x=0;x<N;x++)for(let d=0;d<4;d++){const nx=x+DX[d],ny=y+DY[d];if(nx<0||ny<0||nx>=N||ny>=N)continue;KY[(x+y*N)*4+d]=RU.wallKey({x,y},{x:nx,y:ny})}
 EX=new Uint8Array(N*N);PREV=new Int16Array(N*N);QU=new Int16Array(N*N);EX[I.centre.x+I.centre.y*N]=1;for(const p of gd.portals||[]){const c=cellAt(p.x-O.x,p.z-O.z);if(c>=0)EX[c]=1}
 root=new T.Group();root.name='maze-things';gd.group.add(root);
 buildThings();buildOgre();
 let s=(N-2)+(N-2)*N;if(EX[s]||s===TH.cells.statue||s===TH.cells.book){for(let i=N*N-1;i>=0;i--)if(!EX[i]){s=i;break}}
 OG.at=OG.to=s;OG.x=cx(s);OG.z=cz(s);OG.prev=-1;setState('patrol');pickNext();fanUpdate();ogreAnim(0);
 window.MAZE={ogre:OG,flight:FL,things:TH,state:ST,sight,cellAt,cx,cz,maze:()=>maze,ex:()=>EX,
  place(i,yaw){OG.at=OG.to=i;OG.x=cx(i);OG.z=cz(i);OG.prev=-1;if(yaw!=null)OG.yaw=yaw;setState('patrol');OG.to=OG.at;fanUpdate();ogreAnim(0)},
  hold(on){OG.hold=!!on},setState,openDirs:i=>[0,1,2,3].filter(d=>openD(i,d)),refresh:()=>{maze=gd.maze()}}}
function update(dt){if(!gd||!O)return;const lx=P.x-O.x,lz=P.z-O.z,on=P.on&&gd.group.visible&&Math.abs(lx)<34&&lz>-36&&lz<34&&P.y<20;
 if(FL.on)flight(dt);if(!on)return;frame++;mazeT-=dt;if(mazeT<=0){maze=gd.maze();mazeT=.5}
 if(!OG.hold)ogreStep(dt,lx,lz);ogreAnim(dt);const fe=L.tier==='low'?4:2;if(OG.fan.visible&&frame%fe===0)fanUpdate();thingsStep(dt,lx,lz)}
const i0=L.init;L.init=function(){i0();try{init()}catch(e){console.warn('The maze things did not start',e)}};
const u0=L.update;L.update=function(dt){u0(dt);try{update(dt)}catch(e){if(!update.warned){update.warned=1;console.warn('Maze update failed',e)}}};
})();
