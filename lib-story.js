(function(){
const L=window.LIB,T=window.THREE;if(!L||!T)return;
const QS=new URLSearchParams(location.search);if(QS.get('explore')!=='1')return;
const FLY=QS.get('fly')==='1';
const OPEN=QS.get('open')==='1'||(()=>{try{return localStorage.getItem('rm-open-all')==='1'}catch(e){return false}})();
const TKEY='rm-towns',GKEY='rm-book-gun',SKEY='rm-story',AKEY='rm-pages';
const GOLD='#d9a441',WOOD='#55361f',WOODL='#6b4a30',GLASS='#7fd0ff',WARM='#ffd27a';
const N={walk:.55,chase:1.7,notice:11,chasers:2,leash:9,reach:1.1,dazzle:1.4,rest:5,cone:.93,need:2,shots:10,far:450,wake:.6,drift:240,load:12,cap:36,five:5,wand:2.6,wanderers:8,
 hand:{cool:.45,range:45,speed:40,power:1},gun:{cool:.15,range:80,speed:90,power:2}};
const CAMPS=[['camp-a','The camp by the city stair',16,147],['camp-b','The camp by the east wall',85,124],['camp-c','The camp by the south wall',22,198]];
const BOOK_CAMP='camp-b',SHELF=[5,30.95],MAN=[1.1,29.4],STAGES=[1,3,6,9,12];
const EDDA='Edda, the Librarian';
const BEATS=[
 {live:'man',act:1,say:'There you are. Take a book from the table and throw it to the man in the doorway. He will not mind.'},
 {live:'man',who:'The man in the doorway',say:'Oh. How long have I been standing here?'},
 {live:'man',say:'One book, one person. That is all it takes, and it is all I have left to give. Let me show you why I need you.'},
 {pic:'story/port-before.jpg',say:'This was the port. Every evening someone read on the quay, and the whole town argued about it until the lamps went out.'},
 {pic:'story/port-after.jpg',cold:1,say:'Then the Feed came. Nobody was forced. They looked down at the glass, and one by one they stopped talking.'},
 {pic:'story/heal.jpg',say:'The Burners finished it. They took the twelve golden books, one from every place, and buried them where no one reads.'},
 {live:'shelf',say:'This shelf held them. Bring one home and you will see what a single book does to this house.'},
 {live:'shelf',say:'I cannot leave, or they take the library too. A burner camp stands past the city stair with four people in it. Start there.'}];
const WOKE=['I was going to bake today.','Did it rain?','My tea has gone cold.','Is that the sea? I had forgotten it made a sound.','Who left this book open?','I owe my sister a letter.','The lamps need lighting.','What day is it?','I was told these were dangerous. This one is about a boy and a river.','Has the tide turned yet?'];
const S={N,gun:false,ammo:0,sites:[],byId:{},shots:[],wand:[],cool:0,dazzle:0,ready:false,at:null,fired:0,opening:false,seen:false,camps:CAMPS,bookCamp:BOOK_CAMP,shelfAt:SHELF,manAt:MAN,beats:BEATS,stages:STAGES,stg:{},wk:0};L.story=S;
let store={};try{const s=JSON.parse(localStorage.getItem(TKEY)||'{}');if(s&&typeof s==='object')store=s}catch(e){}
try{S.gun=localStorage.getItem(GKEY)==='1';S.seen=localStorage.getItem(SKEY)==='1';S.ammo=Math.max(0,Math.min(N.cap,parseInt(localStorage.getItem(AKEY)||'0',10)||0))}catch(e){}
if(OPEN||FLY){S.gun=true;if(!S.ammo)S.ammo=N.cap}
const keep=()=>{const o={};for(const s of S.sites){const h=[];s.people.forEach((u,i)=>{if(u.st)h.push(i)});if(h.length||s.done||s.dim||s.five)o[s.id]={h,d:s.done?1:0,m:s.dim?1:0,w:s.five?1:0}}for(const k in store)if(!S.byId[k])o[k]=store[k];try{localStorage.setItem(TKEY,JSON.stringify(o))}catch(e){}};
const keepAmmo=()=>{try{localStorage.setItem(AKEY,String(S.ammo))}catch(e){}};
const dummy=new T.Object3D();
const loaded=()=>S.gun&&S.ammo>0;
const weapon=()=>loaded()?N.gun:N.hand;
const sound=()=>!!(L.note&&L.ac&&L.ac());
const lower=t=>t.replace(/^The/,'the');
S.loaded=loaded;
S.spend=()=>{if(!loaded())return;S.ammo--;keepAmmo()};
S.load=k=>{S.ammo=Math.min(N.cap,S.ammo+k);keepAmmo()};
S.done=id=>{const s=S.byId[id];if(s)return s.done;return!!(store[id]&&store[id].d)};
S.count=kind=>S.sites.filter(s=>s.kind===kind&&s.done).length;
S.takenAt=()=>!!(S.at&&!S.at.done);
S.chip=()=>{const s=S.at;if(!s||s.done)return null;return{label:s.kind==='camp'?'A burner camp':'Taken by the feed: '+s.name,n:s.healed,all:s.people.length}};
S.haven=(x,z)=>{let best=null,bd=1e9;for(const s of S.sites){if(!s.done||!s.hv)continue;const d=Math.hypot(s.x-x,s.z-z);if(d<bd){bd=d;best=s.hv}}return best};
S.wander=(x,y,z)=>{const h=S.haven(x,z);if(!h||S.wand.length>=N.wanderers)return null;S.wand.push({x,y,z,h,t:0,ph:0,yaw:0});return h.name};

function healedGeo(){const b=new Batch();into(b,()=>{const C='#1f8a8a',K='#e0b890',D='#2b3340';
 for(const k of[-1,1]){box(.17,.86,.19,k*.135,.43,0,D,0);box(.17,.1,.3,k*.135,.05,.05,'#1c2a2e',0);box(.14,.36,.15,k*.32,1.4,.05,C,0,.45);box(.13,.13,.34,k*.25,1.2,.26,C,0);box(.11,.11,.11,k*.2,1.2,.44,K,0)}
 box(.44,.22,.26,0,.95,0,D,0);box(.5,.64,.3,0,1.36,0,C,0);box(.52,.1,.32,0,1.68,0,GOLD,0);box(.3,.32,.3,0,1.88,.04,K,0,.2);box(.32,.09,.33,0,2.06,0,'#4a3324',0,.2);
 box(.56,.03,.36,0,1.24,.5,GOLD,0,-.6);box(.25,.02,.33,-.135,1.26,.51,'#f4ecd8',0,-.6);box(.25,.02,.33,.135,1.26,.51,'#f4ecd8',0,-.6)});return geoOf(b,true)}
function goldBookGeo(){const b=new Batch();into(b,()=>{box(.36,.62,.1,0,.31,0,'#fbf3d0',0);box(.4,.66,.035,0,.31,.06,'#e8b84a',0);box(.4,.66,.035,0,.31,-.06,'#e8b84a',0);box(.05,.66,.15,-.19,.31,0,'#b8862e',0);box(.16,.16,.02,.02,.36,.082,'#fff1b8',0)});return geoOf(b,true)}
S.goldBookGeo=goldBookGeo;
function inst(g,m,n){const q=new T.InstancedMesh(g,m,n);q.count=0;q.frustumCulled=false;q.userData.nocull=true;q.visible=!!L.pd;scene.add(q);if(L.PANO)L.PANO.push(q);return q}
function pano(g){g.visible=!!L.pd;scene.add(g);if(L.PANO)L.PANO.push(g);return g}
function hazeTex(){const c=document.createElement('canvas');c.width=4;c.height=64;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,64);gr.addColorStop(0,'rgba(127,208,255,0)');gr.addColorStop(.55,'rgba(127,208,255,.16)');gr.addColorStop(1,'rgba(127,208,255,.5)');g.fillStyle=gr;g.fillRect(0,0,4,64);return new T.CanvasTexture(c)}
function hazeFor(s,tex){const g=new T.Group(),m=new T.Mesh(new T.CylinderGeometry(s.hr,s.hr,70,40,1,true),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false}));
 m.position.set(s.x,s.y+33,s.z);m.frustumCulled=false;m.renderOrder=4;m.visible=!s.done;g.add(m);pano(g);s.haze=m}
function person(hx,hz,yaw,ring,i){return{hx,hz,x:hx,z:hz,y:0,yaw,home:yaw,ring:i%3===0?0:ring,a:i*2.4,dir:i%2?1:-1,ph:i*1.7,st:0,hp:N.need,t:0,stun:0,mode:0,rest:0}}
function site(id,kind,name,x,z,y,gy,homes){const s={id,kind,name,x,z,y,gy,people:homes.map((h,i)=>person(h[0],h[1],h[2],h[3],i)),healed:0,done:false,dim:false,five:false,need:0,gone:[],chasing:0,swapT:0,swapped:false,hr:15};
 const k=store[id];if(k){s.done=!!k.d;s.dim=!!k.m||s.done;s.five=!!k.w;for(const i of(k.h||[]))if(s.people[i]){s.people[i].st=1;s.people[i].hp=0}if(s.done)for(const u of s.people){u.st=1;u.hp=0}}
 s.healed=s.people.filter(u=>u.st).length;s.need=Math.ceil(s.people.length*N.wake);for(const u of s.people)u.y=gy(u.x,u.z);S.sites.push(s);S.byId[id]=s;return s}
function hideFolk(s,test){const ST=L.port.kit.ST;for(const w of ST.walk)if(w.pal!==5&&test(w.pts[0][0],w.pts[0][1]))s.gone.push(w);for(const q of ST.stand)if(!q.talk&&test(q.x,q.z))s.gone.push(q);for(const q of s.gone)q.gone=!s.done}
function props(R){const b=new Batch(),y=R.floors[0];into(b,()=>{
 for(const c of CAMPS){const x=c[2],z=c[3];cyl(.95,.6,.5,x,y+.95,z,'#3a3f45',0,10);cyl(1.02,1.02,.08,x,y+1.22,z,'#23282c',0,10);for(let k=0;k<3;k++){const a=k*2.094;box(.12,.8,.12,x+Math.cos(a)*.6,y+.4,z+Math.sin(a)*.6,'#23282c',0)}
  for(let k=0;k<14;k++){const a=k*1.7+x,rr=1.9+(k%4)*.32,col=['#a63a2a','#2f5a62',GOLD,'#efe2c4','#5e1150'][k%5];box(.42,.1,.3,x+Math.cos(a)*rr,y+.06+(k%3)*.1,z+Math.sin(a)*rr,col,0,0,a*2,0)}
  box(1.3,.5,.9,x+2.6,y+.25,z-1.2,WOODL,0,0,.5,0);for(let k=0;k<5;k++)box(.3,.42,.09,x+2.25+k*.17,y+.72,z-1.05-k*.09,['#a63a2a',GOLD,'#2f5a62','#efe2c4','#5e1150'][k],0,0,.5,.12)}});
 const m=new T.Mesh(geoOf(b,true),toon({batch:1,out:1}));m.frustumCulled=false;m.userData.nofoot=1;pano(m);
 const fg=new T.ConeGeometry(.55,1.5,7);fg.translate(0,.75,0);S.flame=inst(fg,new T.MeshBasicMaterial({color:'#ff9a3c',transparent:true,opacity:.9,depthWrite:false}),CAMPS.length*2)}
function clearSpot(bx,bz,gy,r0){for(let r=r0;r<r0+44;r+=4)for(let k=0;k<8;k++){const a=k*.785+r,x=bx+Math.cos(a)*r,z=bz+Math.sin(a)*r,y=gy(x,z);
  if(L.foot&&(L.foot.floor(x,z,y+40)>y+.6||L.foot.hit(x-1.6,z,x+1.6,z,y)||L.foot.hit(x,z-1.6,x,z+1.6,y)))continue;return[x,y,z]}return[bx,gy(bx,bz),bz]}
function rack(K,y){const R=K.rooms&&K.rooms.find(r=>r.id==='books');if(!R)return;const cx=(R.x0+R.x1)/2,cz=(R.z0+R.z1)/2,dx=R.door.x-cx,dz=R.door.z-cz,d=Math.hypot(dx,dz)||1,ox=dx/d,oz=dz/d,rx=R.door.x+ox*3.2-oz*3,rz=R.door.z+oz*3.2+ox*3;
 const b=new Batch();into(b,()=>{box(1.5,.12,.7,0,.06,0,WOOD,0);for(const k of[-1,1]){box(.12,1.25,.12,k*.6,.68,0,WOOD,0);box(.2,.1,.4,k*.6,1.3,0,WOODL,0);box(.08,.9,.08,k*.6,1.7,-.2,WOOD,0)}box(1.4,.5,.06,0,2.1,-.2,GOLD,0);box(1.26,.38,.04,0,2.1,-.16,'#0f2a33',0)});
 const gb=new Batch();into(gb,()=>{box(.14,.16,.7,0,0,0,'#3a2c2a',0);cyl(.06,.07,.5,0,.03,-.5,GOLD,0,8,Math.PI/2,0,0);box(.26,.16,.26,0,.15,-.05,WOODL,0);box(.08,.22,.1,0,-.16,.18,'#3a2c2a',0);for(let k=0;k<4;k++)box(.2,.035,.16,0,.26+k*.04,-.05,['#a63a2a',GOLD,'#2f5a62','#efe2c4'][k],0)});
 const g=new T.Group(),at=new T.Group(),stand=new T.Mesh(geoOf(b,true),toon({batch:1,out:1})),gun=new T.Mesh(geoOf(gb,true),toon({batch:1,out:1})),beam=new T.Mesh(new T.CylinderGeometry(.35,.5,30,10,1,true),new T.MeshBasicMaterial({color:WARM,transparent:true,opacity:.26,depthWrite:false,side:T.DoubleSide}));
 gun.position.set(0,1.5,0);gun.rotation.y=Math.PI/2;gun.scale.setScalar(1.5);beam.position.set(0,15,0);beam.renderOrder=5;for(const m of[stand,gun,beam]){m.frustumCulled=false;m.userData.nofoot=1;at.add(m)}
 at.position.set(rx,y,rz);at.rotation.y=Math.atan2(ox,oz);g.add(at);pano(g);S.rackAt=[rx,y,rz];S.rackGun=gun;S.rackBeam=beam;S.rackWas=null}
function masts(){const b=new Batch();into(b,()=>{box(2.4,.5,2.4,0,.25,0,'#23282c',0);cyl(.34,.7,20,0,10.5,0,'#3a3f45',0,8);for(const h of[6,11,16])box(2.6,.2,.2,0,h,0,'#23282c',0,0,h,0);cyl(2.4,.5,.8,0,20.6,.7,'#3a3f45',0,10,.9,0,0);box(.1,2.4,.1,0,22,0,'#23282c',0)});
 const geo=geoOf(b,true),gg=new T.SphereGeometry(1.1,10,8);let towns=0;
 for(const s of S.sites){if(s.kind!=='town')continue;towns+=s.people.length;const q=clearSpot(s.mx,s.mz,s.gy,s.mr||0),g=new T.Group(),pv=new T.Group(),m=new T.Mesh(geo,toon({batch:1,out:1})),gl=new T.Mesh(gg,new T.MeshBasicMaterial({color:GLASS,fog:false}));
  gl.position.y=21.4;for(const k of[m,gl]){k.frustumCulled=false;k.userData.nofoot=1;pv.add(k)}pv.position.set(q[0],q[1],q[2]);g.add(pv);pano(g);s.mast={x:q[0],y:q[1],z:q[2]};s.pole=pv;s.lamp=gl;s.hv={x:q[0]+3,y:q[1],z:q[2]+3,name:s.name,r:10};mastLook(s)}
 const lg=new T.BoxGeometry(.34,.46,.34);S.lant=inst(lg,new T.MeshBasicMaterial({color:WARM,fog:false}),towns);S.lantDirty=true}
function mastLook(s){if(!s.pole)return;s.lamp.visible=!s.done;s.lamp.material.color.set(s.dim?'#3f5f7a':GLASS);s.lamp.scale.setScalar(s.dim?.7:1.6);s.pole.scale.y=s.done?.18:1}
function lanterns(){S.lantDirty=false;let n=0;for(const s of S.sites){if(s.kind!=='town')continue;for(const u of s.people){if(!u.st)continue;dummy.position.set(u.hx,s.gy(u.hx,u.hz)+3.1,u.hz);dummy.rotation.set(0,u.a,0);dummy.scale.setScalar(1);dummy.updateMatrix();S.lant.setMatrixAt(n++,dummy.matrix)}}S.lant.count=n;S.lant.instanceMatrix.needsUpdate=true}
function build(){const K=L.port,P=L.land&&L.land.port;if(!K||!K.info||!K.kit||!P||!L.landH||!K.pine||!K.hill||!L.outland||!L.outland.geo||typeof scene==='undefined')return;
 const R=L.tierRoute,ST=K.kit.ST,G=L.outland.geo,lv=K.level,tm=()=>toon({batch:1,out:1});
 const inPort=(x,z)=>x>P.x0-14&&x<P.qx+95&&z>P.z0-14&&z<P.z1+20,inPine=(x,z)=>Math.hypot(x-K.pine.x,z-K.pine.z)<K.pine.r+14,inHill=(x,z)=>Math.hypot(x-K.hill.x,z-K.hill.z)<K.hill.r+4;
 const rd=ST.stand.filter(q=>q.rd).map(q=>q.rd===2?[q.x-1.6,q.z,q.ry,.7]:q.rd===3?[q.x+Math.sin(q.ry)*1.1,q.z+Math.cos(q.ry)*1.1,q.ry,.6]:[q.x,q.z,q.ry,.8]);
 const port=site('port','town','The port',(P.x0+P.qx)/2+20,(P.z0+P.z1)/2,lv.y,x=>x>P.qx-40.3?lv.qy:lv.y,rd);port.inside=inPort;port.hr=128;port.mx=rd.length?rd[0][0]:port.x;port.mz=rd.length?rd[0][1]:port.z;port.mr=4;
 const pv=K.pine,bf=pv.bonfire,hl=pv.hall,ph=[];for(let k=0;k<6;k++){const a=k*1.047+.3;ph.push([bf[0]+Math.cos(a)*6.6,bf[1]+Math.sin(a)*6.6,Math.atan2(-Math.cos(a),-Math.sin(a)),1.1])}
 ph.push([hl[0]+10.5,hl[1]-3,1.57,1],[hl[0]+11,hl[1]+5.5,1.57,1],[pv.x-.5,pv.z+pv.r-14,0,1.2],[pv.x+1,pv.z+24,3.1,1.2]);
 const pine=site('pine','town','The forest village',pv.x,pv.z,pv.y,()=>pv.y,ph);pine.inside=inPine;pine.hr=pv.r+16;pine.mx=bf[0];pine.mz=bf[1];pine.mr=12;
 const hv=K.hill,pz=hv.plaza,ch=hv.chapel,hh=[];for(let k=0;k<6;k++){const a=k*1.047+.5;hh.push([pz[0]+Math.cos(a)*11,pz[1]+Math.sin(a)*11,Math.atan2(-Math.cos(a),-Math.sin(a)),1.1])}
 hh.push([ch[0]-1.5,ch[1]+9.6,0,.9],[ch[0]+3.6,ch[1]+10.2,0,.9],[hv.x-9,hv.z+6,1.2,1.2],[hv.x-8,hv.z-8,-1,1.2]);
 const hill=site('hill','town','The hill village',hv.x,hv.z,hv.y,()=>hv.y+.2,hh);hill.inside=inHill;hill.hr=hv.r+8;hill.mx=pz[0];hill.mz=pz[1];hill.mr=4;
 hideFolk(port,inPort);hideFolk(pine,inPine);hideFolk(hill,inHill);if(K.readerBooks)K.readerBooks.visible=port.done;port.swapped=port.done;if(port.healed>=N.five&&!S.gun)port.five=true;
 if(R){const y=R.floors[0];for(const c of CAMPS){const hs=[];for(let k=0;k<4;k++){const a=k*1.571+.8;hs.push([c[2]+Math.cos(a)*3.1,c[3]+Math.sin(a)*3.1,Math.atan2(-Math.cos(a),-Math.sin(a)),0])}const s=site(c[0],'camp',c[1],c[2],c[3],y,()=>y,hs);s.inside=(x,z)=>Math.hypot(x-c[2],z-c[3])<15;for(const u of s.people)u.ring=0}props(R)}
 rack(K,lv.y);if(!S.rackAt)S.gun=true;masts();
 let n=0;for(const s of S.sites)n+=s.people.length;S.total=n;
 S.body=inst(G.body(),tm(),n);S.legs=inst(G.legs(),tm(),n*2);S.glow=inst(G.glow(),new T.MeshBasicMaterial({color:GLASS}),n);S.read=inst(healedGeo(),tm(),n+N.wanderers);S.book=inst(G.book(),tm(),N.shots);
 const tex=hazeTex();for(const s of S.sites)if(s.kind==='town')hazeFor(s,tex);
 (L.flyCtx=L.flyCtx||[]).push(ctx);S.ready=true;draw(null,0)}
function moveBooks(){const C=L.chests;if(S.booksMoved||!S.ready||!C||!C.built||!C.built.out)return;S.booksMoved=true;
 for(const id of['pine','hill']){const s=S.byId[id],c=C.list.find(q=>q.id===id);if(!s||!s.mast||!c)continue;c.x=s.mast.x+2.6;c.y=s.mast.y-.05;c.z=s.mast.z;c.g.position.set(c.x,c.y,c.z);c.where='the foot of the fallen mast in '+lower(s.name);c.wait=()=>!s.done}}

function ctx(x,y,z){const F=L.fly;if(!S.ready||!F||!F.on)return null;
 const rk=S.rackAt;if(!S.gun&&rk&&Math.hypot(x-rk[0],z-rk[2])<3.6&&Math.abs(y-1.5-rk[1])<4){const p=S.byId.port;if(p.five||p.done)return{label:'Take the book gun from Wren Aldous',go:askGun};const k=Math.max(1,N.five-p.healed);return{label:'Wake '+k+' more people by hand to earn the book gun',go:()=>say('Wren Aldous keeps the book gun in a glass case.',5,'Wake '+k+' more people in the port by hand and it is yours')}}
 for(const s of S.sites){const m=s.mast;if(!m||s.done||Math.hypot(x-m.x,z-m.z)>5||Math.abs(y-1.5-m.y)>5)continue;if(s.dim)return{label:'Read to pull down the feed mast',go:()=>askMast(s)};const k=s.need-s.healed;return{label:'The feed mast hums: wake '+k+' more people to dim it',go:()=>say('The feed mast is too bright to touch.',5,'Wake '+k+' more people and it dims')}}
 if(S.dazzle>0)return null;const TK=L.port&&L.port.state&&L.port.state.talkers;if(TK)for(const q of TK)if(Math.hypot(x-q.x,(y-1.5-q.y)*.6,z-q.z)<4.4)return null;const W=weapon();let best=null,bd=N.cone;const cp=Math.cos(F.pitch),fx=-Math.sin(F.yaw)*cp,fy=Math.sin(F.pitch),fz=-Math.cos(F.yaw)*cp;
 for(const s of S.sites){if(s.done||Math.hypot(s.x-x,s.z-z)>s.hr+W.range)continue;for(const u of s.people){if(u.st)continue;const dx=u.x-x,dy=u.y+1.3-y,dz=u.z-z,d=Math.hypot(dx,dy,dz);if(d>W.range||d<.4)continue;const dot=(fx*dx+fy*dy+fz*dz)/d;if(dot>bd){bd=dot;best=u}}}
 return best?{label:loaded()?'Fire the book gun at the doom scroller':'Throw a book at the doom scroller',go:()=>fire(best)}:null}
function fire(u){const F=L.fly;if(!F||u.st||S.cool>0||S.shots.length>=N.shots)return false;const W=weapon(),g=W===N.gun;S.cool=W.cool;S.fired++;if(g)S.spend();
 S.shots.push({u,t:0,x:F.x,y:F.y-.3,z:F.z,d:Math.max(.1,Math.hypot(u.x-F.x,u.z-F.z)/W.speed),sp:Math.random()*6,p:W.power,g});if(sound())L.note(g?523:392,0,.1,.25);return true}
S.fire=fire;
function siteOf(u){return S.sites.find(s=>s.people.includes(u))}
function hit(u,p){if(u.st)return;u.hp-=p;if(u.hp>0){u.stun=1.1;u.mode=0;if(L.dust)L.dust(u.x,u.y+1.7,u.z,5,GLASS);if(sound())L.note(330,0,.2,.2);say('They look up for a moment. One more book.',2.5);return}
 const s=siteOf(u),n=s.people.length;u.st=1;u.t=0;u.hp=0;u.mode=0;s.healed++;S.lantDirty=true;if(L.dust)L.dust(u.x,u.y+1.3,u.z,12,GOLD);if(sound()){L.note(523.3,0,.3,.25);L.note(784,.1,.5,.25)}
 if(s.id==='port'&&!S.gun&&!s.five&&s.healed>=N.five){s.five=true;say('A light rises over Aldous Books.',7,'Five awake by hand. Wren Aldous has the book gun for you',true)}
 else if(s.kind==='camp'){if(s.healed>=n)save(s);else say('The glass goes dark and a book opens.',3.5,'Healed '+s.healed+' of '+n)}
 else if(!s.dim&&s.healed>=s.need){s.dim=true;mastLook(s);say('The feed mast flickers and dims.',7,'Walk to the mast and read to pull it down for good',true)}
 else say(WOKE[S.wk++%WOKE.length],3.5,'Awake '+s.healed+' of '+n+(s.dim?'. The mast is dim, read at its foot':'. The mast dims at '+s.need));keep()}
S.hit=hit;
function drift(s,u){u.st=0;u.hp=N.need;u.mode=0;u.rest=N.rest;u.t=0;s.healed--;S.lantDirty=true;keep();if(S.at===s)say('Someone drifts back to the glass.',4,'The mast still stands. Awake '+s.healed+' of '+s.people.length)}
function save(s){s.done=true;s.dim=true;s.swapT=2.6;mastLook(s);S.lantDirty=true;if(sound())for(const k of[0,.9,1.8]){L.note(196,k,2.4,.5);L.note(392,k+.02,1.8,.3);L.note(587.3,k+.04,1.4,.18)}
 let k=0;for(const u of s.people)if(k++<8&&L.dust)L.dust(u.x,u.y+2,u.z,6,GOLD);
 if(s.kind==='camp')say('The fire is out. The books are safe.',6,s.id===BOOK_CAMP?'A golden book lies in the ashes. Take it home.':S.count('camp')+' of '+CAMPS.length+' camps put out',true);
 else say(s.name+' is free for good.',8,'The mast is down and everyone is reading again'+(s.id==='port'?". The captain's cabin is open.":'. A golden book lies at its foot.'),true)}
function free(s){if(s.done)return;for(const u of s.people){if(!u.st)u.t=0;u.st=1;u.hp=0;u.mode=0}s.healed=s.people.length;save(s);keep()}
S.free=id=>{const s=S.byId[id];if(s)free(s)};
function swap(s){s.swapped=true;for(const q of s.gone)q.gone=false;if(s.id==='port'&&L.port.readerBooks)L.port.readerBooks.visible=true}
function askMast(s){const api=window.RUN&&window.RUN.api;if(!api||!api.read){free(s);return}
 api.read({what:'Read to pull down the feed mast in '+lower(s.name),then:ok=>{if(!ok)return 'The mast holds. Read it once more, slower. Nothing here is timed.';free(s);return 'The mast goes dark and comes down. '+s.name+' is free for good, and nobody here drifts back.'}})}
function askGun(){const take=()=>{S.take();if(sound())[392,523,659,784].forEach((f,i)=>L.note(f,i*.09,.4,.4));return 'My mother built this for the book fair. It jams unless you feed it pages you have read yourself. Every read you finish loads '+N.load+' pages.'};
 const api=window.RUN&&window.RUN.api;if(!api||!api.read){say(take(),7);return}api.read({what:'Read to load the book gun for the first time',then:ok=>ok?take():'The spring slips. Read it again, or try another book.'})}
S.take=()=>{S.gun=true;if(S.ammo<N.load)S.ammo=N.load;keepAmmo();try{localStorage.setItem(GKEY,'1')}catch(e){}};

function ui(){if(S.el)return true;const box=document.getElementById('chestui');if(!box)return false;const css=document.createElement('style');
 css.textContent='#storyban{position:fixed;left:50%;top:19%;transform:translateX(-50%);z-index:96;background:rgba(15,42,51,.94);border:3px solid #7fd0ff;border-radius:14px;padding:10px 22px;color:#efe2c4;font:700 19px Georgia,serif;text-align:center;width:max-content;max-width:min(560px,92vw);box-sizing:border-box;pointer-events:none;display:none}#storyban.on{display:block}#storyban.won{border-color:#0f2a33;background:#d9a441;color:#0f2a33}#storyban small{display:block;font:600 13px system-ui,sans-serif;color:#d9a441;margin-top:3px}#storyban.won small{color:#0f2a33}body.phone #storyban{top:132px;font-size:15px;padding:7px 14px;border-width:2px}@media (max-width:520px){body.phone #storyban{top:calc(190px + env(safe-area-inset-top))}}'+
 '#storycold{position:fixed;inset:0;z-index:89;pointer-events:none;opacity:0;transition:opacity 1.2s;background:radial-gradient(ellipse at 50% 45%,rgba(70,140,220,.05) 30%,rgba(50,110,200,.34) 100%)}#storycold.on{opacity:1}'+
 '#storygun{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(14px + env(safe-area-inset-bottom));z-index:95;background:rgba(15,42,51,.93);border:2px solid #d9a441;border-radius:12px;padding:6px 11px;font:700 13px/1.35 Georgia,serif;color:#efe2c4;pointer-events:none;display:none}#storygun.on{display:block}#storygun small{display:block;font:600 10px system-ui,sans-serif;color:#d9a441}body.phone #storygun{bottom:auto;top:calc(78px + env(safe-area-inset-top));font-size:12px;padding:4px 9px}body.phone #storygun small{display:none}@media (max-width:520px){body.phone #storygun{top:calc(132px + env(safe-area-inset-top))}}'+
 'body.nogun #ramm{display:none!important}';document.head.appendChild(css);
 const mk=id=>{const d=document.createElement('div');d.id=id;box.appendChild(d);return d};S.cold=mk('storycold');S.el=mk('storyban');S.gunEl=mk('storygun');return true}
function say(t,sec,sub,won){if(!ui())return;if(L.oneBan)L.oneBan(S.el);S.el.className=won?'on won':'on';S.el.textContent=t;if(sub){const s=document.createElement('small');s.textContent=sub;S.el.appendChild(s)}S.banT=sec||4}
S.say=say;

function arrive(s){if(s.done)return;const n=s.people.length;if(s.kind==='camp')say('A burner camp. They are feeding books to the fire.',6,'Heal all '+n+' to put it out: '+s.healed+' of '+n);
 else say(s.name+' has been taken by the feed.',7,s.dim?'The mast is dim. Read at its foot to pull it down':'Wake '+s.need+' of '+n+' to dim the feed mast: '+s.healed+' awake')}
function stepTo(u,tx,tz,sp,dt,s,walls){const dx=tx-u.x,dz=tz-u.z,d=Math.hypot(dx,dz);if(d<.05)return true;const st=Math.min(d,sp*dt),nx=u.x+dx/d*st,nz=u.z+dz/d*st;
 if(walls&&L.foot&&L.foot.hit(u.x,u.z,nx,nz,u.y))return false;u.x=nx;u.z=nz;u.y=s.gy(nx,nz);u.yaw=Math.atan2(dx,dz);u.ph+=dt*sp*2.6;return true}
function sim(F,dt){S.cool-=dt;if(S.dazzle>0)S.dazzle-=dt;let at=null;
 for(const s of S.sites){if(s.swapT>0){s.swapT-=dt;if(s.swapT<=0&&!s.swapped)swap(s)}const far=Math.hypot(s.x-F.x,s.z-F.z);if(far>s.hr+60)continue;if(s.inside(F.x,F.z)&&F.y<s.y+40)at=s;if(s.done)continue;
  let chasing=0;for(const u of s.people)if(!u.st&&u.mode===1)chasing++;
  for(const u of s.people){if(u.st){u.t+=dt;if(s.kind==='town'&&u.t>N.drift)drift(s,u);continue}if(u.stun>0){u.stun-=dt;continue}if(u.rest>0)u.rest-=dt;
   const dx=F.x-u.x,dz=F.z-u.z,d=Math.hypot(dx,dz),near=F.foot&&!F.glide&&Math.abs(F.y-1.5-u.y)<2.5;
   if(u.mode===1){if(!near||d>N.notice+4||Math.hypot(u.x-u.hx,u.z-u.hz)>N.leash||!stepTo(u,F.x,F.z,N.chase,dt,s,true)){u.mode=2;u.rest=N.rest;chasing--}
    else if(d<N.reach&&S.dazzle<=0){S.dazzle=N.dazzle;S.cool=N.dazzle;u.stun=1.6;u.mode=2;u.rest=N.rest;chasing--;const O=L.outland;if(O&&O.hit){O.hit.classList.add('on');setTimeout(()=>O.hit.classList.remove('on'),160)}if(sound())L.note(110,0,.3,.3);say('A scroller holds the glass up to your eyes. You cannot aim for a moment.',2.5)}}
   else if(u.mode===2){const tx=u.hx+Math.cos(u.a)*u.ring,tz=u.hz+Math.sin(u.a)*u.ring;if(stepTo(u,tx,tz,N.walk*1.6,dt,s,false)&&Math.hypot(tx-u.x,tz-u.z)<.1)u.mode=0}
   else{if(near&&d<N.notice&&u.rest<=0&&chasing<N.chasers&&s.kind==='town'){u.mode=1;chasing++}
    else if(u.ring>0){u.a+=dt*N.walk/u.ring*u.dir;u.x=u.hx+Math.cos(u.a)*u.ring;u.z=u.hz+Math.sin(u.a)*u.ring;u.yaw=Math.atan2(-Math.sin(u.a)*u.dir,Math.cos(u.a)*u.dir);u.ph+=dt*N.walk*2.6}
    else u.yaw=u.home+Math.sin(u.ph+performance.now()/1700)*.12}}
  s.chasing=chasing}
 if(at!==S.at){S.at=at;if(at)arrive(at)}
 for(let i=S.wand.length-1;i>=0;i--){const w=S.wand[i],dx=w.h.x-w.x,dz=w.h.z-w.z,d=Math.hypot(dx,dz);w.t+=dt;if(d<w.h.r||w.t>150||Math.hypot(w.x-F.x,w.z-F.z)>170){S.wand.splice(i,1);continue}
  if(w.t>1.2){const st=N.wand*dt;w.x+=dx/d*st;w.z+=dz/d*st;const gy=L.landH(w.x,w.z),fy=L.foot?L.foot.floor(w.x,w.z,w.y+.8):-1e9;w.y=fy>gy?fy:gy;w.yaw=Math.atan2(dx,dz);w.ph+=dt*6}}
 for(let i=S.shots.length-1;i>=0;i--){const q=S.shots[i];q.t+=dt/q.d;if(q.t>=1){S.shots.splice(i,1);hit(q.u,q.p)}}}
function draw(F,dt){let n=0,r=0,b=0,f=0;const cx=F?F.x:cam.position.x,cz=F?F.z:cam.position.z,now=performance.now()/1000;
 for(const s of S.sites){if(Math.hypot(s.x-cx,s.z-cz)>N.far+s.hr)continue;const own=!(s.id==='port'&&s.swapped);
  for(const u of s.people){if(u.st){if(!own)continue;const k=u.t<.4?.55+u.t/.4*.7:u.t<.6?1.25-(u.t-.4)/.2*.13:1.12;dummy.position.set(u.x,u.y,u.z);dummy.rotation.set(0,u.yaw+Math.sin(now*.6+u.a)*.1,0);dummy.scale.setScalar(k);dummy.updateMatrix();S.read.setMatrixAt(r++,dummy.matrix);continue}
   const lean=u.stun>0?-Math.sin(Math.min(1,u.stun)*Math.PI)*.4:0,bob=Math.abs(Math.sin(u.ph))*.04;dummy.position.set(u.x,u.y+bob,u.z);dummy.rotation.set(lean,u.yaw,0,'YXZ');dummy.scale.setScalar(1.12);dummy.updateMatrix();S.body.setMatrixAt(n,dummy.matrix);S.glow.setMatrixAt(n,dummy.matrix);
   const c=Math.cos(u.yaw),sn=Math.sin(u.yaw);for(const k of[-1,1]){dummy.position.set(u.x+c*k*.135,u.y+.99+bob,u.z-sn*k*.135);dummy.rotation.set(Math.sin(u.ph)*k*.4,u.yaw,0,'YXZ');dummy.updateMatrix();S.legs.setMatrixAt(n*2+(k>0?1:0),dummy.matrix)}n++}
  if(s.kind==='camp'&&S.flame&&!s.done)for(let k=0;k<2;k++){dummy.position.set(s.x+(k?.18:-.12),s.y+1.2,s.z+(k?-.1:.14));dummy.rotation.set(0,now*(k?1.3:-1.7),0);dummy.scale.set(k?.6:1,(k?.7:1)*(1+.22*Math.sin(now*(9+k*4)+s.x)),k?.6:1);dummy.updateMatrix();S.flame.setMatrixAt(f++,dummy.matrix)}
  if(s.lamp&&!s.done&&!s.dim)s.lamp.scale.setScalar(1.6+.25*Math.sin(now*3+s.x));
  if(s.haze&&s.done&&s.haze.visible){s.haze.material.opacity-=(dt||0)*.5;if(s.haze.material.opacity<=0)s.haze.visible=false}}
 for(const w of S.wand){dummy.position.set(w.x,w.y+Math.abs(Math.sin(w.ph))*.05,w.z);dummy.rotation.set(0,w.yaw,0);dummy.scale.setScalar(w.t<.4?.55+w.t/.4*.57:1.12);dummy.updateMatrix();S.read.setMatrixAt(r++,dummy.matrix)}
 for(const q of S.shots){const t=q.t,ty=q.u.y+1.4;dummy.position.set(q.x+(q.u.x-q.x)*t,q.y+(ty-q.y)*t+Math.sin(t*Math.PI)*(q.g?.25:.8),q.z+(q.u.z-q.z)*t);dummy.rotation.set(q.sp+t*14,0,t*9);dummy.scale.setScalar(1);dummy.updateMatrix();S.book.setMatrixAt(b++,dummy.matrix)}
 S.body.count=n;S.glow.count=n;S.legs.count=n*2;S.read.count=r;S.book.count=b;if(S.flame){S.flame.count=f;S.flame.instanceMatrix.needsUpdate=true}if(S.lant&&S.lantDirty)lanterns();
 S.body.instanceMatrix.needsUpdate=S.glow.instanceMatrix.needsUpdate=S.legs.instanceMatrix.needsUpdate=S.read.instanceMatrix.needsUpdate=S.book.instanceMatrix.needsUpdate=true}

function shelf(){if(S.shelf||!L.R||!L.R.hall||!L.pt||typeof scene==='undefined'||typeof P==='undefined')return;const g=new T.Group(),b=new Batch();
 into(b,()=>{box(4.6,2.5,.08,0,1.75,-.2,'#33200f',0);for(const k of[-1,1])box(.16,2.9,.5,k*2.3,1.65,0,WOOD,0);box(4.9,.5,.6,0,.25,0,WOOD,0);box(4.94,.06,.64,0,.5,0,GOLD,0);
  for(const y of[.55,1.63,2.71])box(4.5,.08,.46,0,y,0,WOODL,0);for(let i=1;i<6;i++)box(.05,2.2,.4,-2.25+i*.75,1.65,0,WOOD,0);
  for(let r=0;r<2;r++)for(let i=0;i<6;i++){const x=-1.875+i*.75,y=.59+r*1.08;box(.36,.62,.02,x,y+.33,-.15,'#4a3320',0);box(.22,.05,.03,x,y+.01,.22,GOLD,0)}
  box(5,.44,.66,0,3,0,WOOD,0);box(5.04,.05,.7,0,2.78,0,GOLD,0);box(3.5,.34,.04,0,3,.33,'#0f2a33',0)});
 const frame=new T.Mesh(geoOf(b,true),toon({batch:1,out:1}));g.add(frame);S.shelfBooks=new T.InstancedMesh(goldBookGeo(),toon({batch:1,out:1}),12);S.shelfBooks.count=0;S.shelfBooks.frustumCulled=false;S.shelfBooks.userData.nocull=true;g.add(S.shelfBooks);
 for(let i=0;i<12;i++){dummy.position.set(-1.875+(i%6)*.75,.59+(i<6?1.08:0),.02);dummy.rotation.set(0,((i*37)%7-3)*.04,0);dummy.scale.setScalar(1);dummy.updateMatrix();S.shelfBooks.setMatrixAt(i,dummy.matrix)}S.shelfBooks.instanceMatrix.needsUpdate=true;
 const c=document.createElement('canvas');c.width=512;c.height=48;S.signC=c;S.signT=new T.CanvasTexture(c);const sign=new T.Mesh(new T.PlaneGeometry(3.4,.32),new T.MeshBasicMaterial({map:S.signT,transparent:true}));sign.position.set(0,3,.36);g.add(sign);
 g.position.set(SHELF[0],0,SHELF[1]);g.rotation.y=Math.PI;scene.add(g);const rm=L.roomAt&&L.roomAt(SHELF[0],SHELF[1]-1),ids=Array.isArray(rm)?rm:[rm||'hall'];S.hallIds=ids;for(const id of ids)if(id&&L.R[id]&&L.R[id].im)L.R[id].im.push(g);
 S.shelf=g;S.shelfN=-1;const carry=()=>L.chests&&L.chests.carry?L.chests.carry.size:0;
 L.pt({x:SHELF[0],z:SHELF[1]-1.5,reach:3,prio:true,label:()=>carry()?'place the golden book on the Great Shelf':'look at the Great Shelf',btn:'Shelf',on:()=>!S.opening,use:place});man()}
function place(){const C=L.chests;if(!C||!C.say)return;const k=C.place?C.place():0,n=C.found.size;if(!k){C.say(n>=12?'The Great Shelf is full. Every stolen book is home.':'The Great Shelf holds '+n+' of 12. The gaps are books the feed carried off.');return}
 if(sound())[523,659,784,1047].forEach((f,i)=>L.note(f,i*.1,.6,.4));shelfCount();
 C.say(n>=12?'Look at it. Full. He is awake, and he is waiting for you on the tower.':n===1?'Feel that? The lamps over the shelf have not been lit in a year. Eleven more.':n>=9&&n-k<9?'Two readers have come back to stand by the shelf. '+n+' of 12 are home.':n>=6&&n-k<6?'The banners hang over the shelf again. '+n+' of 12 are home.':n>=3&&n-k<3?'A red runner unrolls from the shelf across the hall. '+n+' of 12 are home.':'You set it in its place. '+n+' of 12 are home.')}
S.place=place;
function stage(k){const g=S.shelf,tm=()=>toon({batch:1,out:1}),b=new Batch();let m=null;
 if(k===1){into(b,()=>{for(const s of[-1,1]){box(.08,.5,.08,s*2.75,3.05,.2,WOOD,0);box(.34,.44,.34,s*2.75,2.62,.2,'#ffe9a8',0);box(.4,.06,.4,s*2.75,2.87,.2,GOLD,0)}});m=new T.Mesh(geoOf(b,false),new T.MeshBasicMaterial({color:'#ffe9a8'}))}
 else if(k===3){into(b,()=>{box(1.8,.03,7,0,.02,3.9,'#a63a2a',0);for(const s of[-1,1])box(.12,.035,7,s*.84,.025,3.9,GOLD,0)});m=new T.Mesh(geoOf(b,true),tm())}
 else if(k===6){into(b,()=>{box(4.6,.08,.08,0,5.3,.3,WOOD,0);[['#a63a2a',-1.6],['#2f5a62',0],['#5e1150',1.6]].forEach(q=>{box(.8,1.6,.04,q[1],4.45,.3,q[0],0);box(.8,.12,.05,q[1],3.7,.3,GOLD,0);box(.3,.3,.05,q[1],4.6,.31,GOLD,0,0,0,.785)})});m=new T.Mesh(geoOf(b,true),tm())}
 else if(k===9){m=new T.InstancedMesh(healedGeo(),tm(),2);[-3.4,-4.3].forEach((x,i)=>{dummy.position.set(x,0,1.2+i*1.5);dummy.rotation.set(0,.5+i*.5,0);dummy.scale.setScalar(1.12);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.instanceMatrix.needsUpdate=true}
 else{m=new T.Mesh(new T.CylinderGeometry(2.7,2.4,5,14,1,true),new T.MeshBasicMaterial({color:WARM,transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide}));m.position.set(0,5.6,0);m.renderOrder=5}
 m.frustumCulled=false;g.add(m);S.stg[k]=m}
function shelfCount(){if(!S.shelf)return;const n=Math.min(12,L.chests?L.chests.found.size:0);if(n===S.shelfN)return;S.shelfN=n;S.shelfBooks.count=n;for(const k of STAGES){if(n>=k&&!S.stg[k])stage(k);if(S.stg[k])S.stg[k].visible=n>=k}
 const g=S.signC.getContext('2d');g.clearRect(0,0,512,48);g.fillStyle='#d9a441';g.font='700 30px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('THE GREAT SHELF   '+n+' of 12',256,26);S.signT.needsUpdate=true}

function man(){const G=L.outland&&L.outland.geo;if(S.man||!G)return;const g=new T.Group(),sc=new T.Group(),tm=()=>toon({batch:1,out:1}),woke=S.seen||OPEN||FLY;
 sc.add(new T.Mesh(G.body(),tm()));sc.add(new T.Mesh(G.glow(),new T.MeshBasicMaterial({color:GLASS})));for(const k of[-1,1]){const l=new T.Mesh(G.legs(),tm());l.position.set(k*.135,.99,0);sc.add(l)}
 const rd=new T.Mesh(healedGeo(),tm()),bk=new T.Mesh(G.book(),tm());g.add(sc);g.add(rd);g.add(bk);g.traverse(o=>{o.frustumCulled=false});sc.visible=!woke;rd.visible=woke;bk.visible=false;
 g.position.set(MAN[0],0,MAN[1]);g.rotation.y=Math.PI;g.scale.setScalar(1.12);scene.add(g);for(const id of S.hallIds||['hall'])if(id&&L.R[id]&&L.R[id].im)L.R[id].im.push(g);S.man=g;S.manS=sc;S.manR=rd;S.manB=bk;S.manWoke=woke}
function wakeMan(){S.thr=null;if(!S.man||S.manWoke)return;S.manWoke=true;S.manS.visible=false;S.manR.visible=true;S.manB.visible=false;if(L.dust)L.dust(MAN[0],1.5,MAN[1],12,GOLD);if(sound()){L.note(523.3,0,.3,.25);L.note(784,.1,.5,.25)}}
function throwBook(then){if(!S.man||S.manWoke){then();return}S.thr={t:0,x:-(P.x-MAN[0])/1.12,z:-(P.z-MAN[1])/1.12,then};S.manB.visible=true;if(sound())L.note(392,0,.1,.25)}
function thrown(dt){const q=S.thr;if(!q)return;q.t+=dt/.55;const t=Math.min(1,q.t);S.manB.position.set(q.x*(1-t),1.25+Math.sin(t*Math.PI)*.7,q.z*(1-t));S.manB.rotation.set(t*12,0,t*8);if(q.t>=1){const f=q.then;wakeMan();f()}}

function hands(){if(S.wrapped||typeof renderer==='undefined')return;S.wrapped=true;const r0=renderer.render.bind(renderer);
 renderer.render=function(sc,c){const h=L.heldGun;if(h&&c===cam){const F=L.fly;if(F&&F.on){if(S.gun&&F.foot&&!F.glide&&!F.cage)h.visible=true}else if(!S.gun){h.visible=false;S.hidHand=true}else if(S.hidHand){h.visible=true;S.hidHand=false}}return r0(sc,c)}}
function gunState(){const O=L.outland,pt=S.byId.port,sh=!!(pt&&(pt.five||pt.done));if(S.gunWas===S.gun&&S.ammoWas===S.ammo&&S.shopWas===sh)return;S.gunWas=S.gun;S.ammoWas=S.ammo;S.shopWas=sh;document.body.classList.toggle('nogun',!S.gun);if(O&&O.N){const W=weapon();O.N.cool=W.cool;O.N.range=W.range;O.N.shot=W.speed}
 if(S.rackGun){S.rackGun.visible=!S.gun;S.rackBeam.visible=!S.gun&&sh}
 if(S.gunEl)S.gunEl.innerHTML=S.ammo>0?'Book gun: '+S.ammo+' pages<small>One page heals. Reaches 80 m. Any read loads '+N.load+' more.</small>':'Book gun is empty<small>You throw by hand. Finish any read to load '+N.load+' pages.</small>'}
function pages(){const st=window.RUN&&window.RUN.stats;if(!st)return;if(S.bk==null){S.bk=st.books;return}if(st.books>S.bk){S.load((st.books-S.bk)*N.load);S.bk=st.books}}

function fresh(){if(S.seen||OPEN||FLY)return false;try{const c=JSON.parse(localStorage.getItem('rm-chests')||'[]'),cr=JSON.parse(localStorage.getItem('rm-carry')||'[]'),m=JSON.parse(localStorage.getItem('rm-missions')||'{}'),ex=window.RUN.api.explore();
 return!(c.length||cr.length||(m.done&&m.done.length)||Object.keys(store).length||ex.open.length||ex.tower||localStorage.getItem(GKEY)==='1')}catch(e){return false}}
function seen(){S.seen=true;try{localStorage.setItem(SKEY,'1')}catch(e){}}
function openStory(force){if(S.opening)return false;if(!force&&!fresh()){if(!S.seen&&!OPEN&&!FLY)seen();wakeMan();return false}
 if(!S.openCss){S.openCss=document.createElement('style');S.openCss.textContent='#storyopen{position:fixed;inset:0;z-index:120;font:600 16px Georgia,serif;color:#f6efdc}#storyopen .sopic{position:absolute;inset:0;background:#0b1418 center/cover no-repeat;opacity:0;transition:opacity .5s}#storyopen .sopic.on{opacity:1}#storyopen .sopic.cold:after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(60,120,210,.22) 20%,rgba(30,70,160,.62) 100%)}'+
  '#storyopen .skip{position:absolute;right:max(14px,env(safe-area-inset-right));top:calc(14px + env(safe-area-inset-top));min-height:44px;padding:0 16px;border-radius:10px;border:2px solid #d9a441;background:rgba(15,42,51,.92);color:#efe2c4;font:700 15px Inter,system-ui,sans-serif;cursor:pointer}'+
  '#storyopen .cap{position:absolute;left:0;right:0;margin:0 auto;bottom:calc(18px + env(safe-area-inset-bottom));width:min(720px,calc(100vw - 24px));box-sizing:border-box;background:rgba(15,42,51,.95);border:2px solid #d9a441;border-radius:14px;padding:12px 16px}#storyopen .cap b{display:block;color:#f3d27a;font:700 13px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;margin-bottom:4px}#storyopen .cap p{margin:0 0 10px;font:500 20px/1.4 Georgia,serif}#storyopen .cap div{display:flex;justify-content:space-between;align-items:center;font:600 13px Inter,system-ui,sans-serif;color:#d9a441}'+
  '#storyopen .next{min-height:44px;min-width:110px;padding:0 20px;border-radius:10px;border:0;background:#d9a441;color:#0f2a33;font:700 16px Inter,system-ui,sans-serif;cursor:pointer}@media (max-height:430px){#storyopen .cap{padding:8px 12px;bottom:calc(8px + env(safe-area-inset-bottom))}#storyopen .cap p{font-size:16px;margin-bottom:6px}}';document.head.appendChild(S.openCss)}
 const d=document.createElement('div');d.id='storyopen';d.innerHTML='<div class="sopic"></div><button class="skip" data-s="skip">Skip the story</button><div class="cap"><b></b><p></p><div><span></span><button class="next" data-s="next">Next</button></div></div>';document.body.appendChild(d);
 if(document.exitPointerLock)document.exitPointerLock();for(const q of BEATS)if(q.pic){const im=new Image();im.src=(window.ART_BASE||'')+q.pic}
 if(force&&S.man&&S.manWoke){S.manWoke=false;S.manS.visible=true;S.manR.visible=false}
 S.opening=true;S.open={el:d,i:-1,thrown:false,force:!!force};d.addEventListener('click',e=>{const a=e.target&&e.target.dataset&&e.target.dataset.s;if(a==='skip')closeStory();else if(a==='next')advance()});beat(0);return true}
function advance(){const o=S.open;if(!o||S.thr)return;const q=BEATS[o.i];if(q&&q.act&&!o.thrown){o.thrown=true;throwBook(()=>beat(o.i+1));return}beat(o.i+1)}
function beat(i){const o=S.open;if(!o)return;if(i>=BEATS.length){closeStory();return}o.i=i;const q=BEATS[i],pic=o.el.querySelector('.sopic');if(q.pic){pic.style.backgroundImage='url('+(window.ART_BASE||'')+q.pic+')';pic.classList.add('on');pic.classList.toggle('cold',!!q.cold)}else{pic.classList.remove('on');if(typeof P!=='undefined'){const to=q.live==='shelf'?SHELF:MAN;P.yaw=Math.atan2(-(to[0]-P.x),-(to[1]-P.z));P.pitch=0}}
 o.el.querySelector('b').textContent=q.who||EDDA;o.el.querySelector('p').textContent=q.say;o.el.querySelector('span').textContent=(i+1)+' of '+BEATS.length;o.el.querySelector('.next').textContent=q.act?'Throw the book':i===BEATS.length-1?'Begin':'Next'}
function closeStory(){const o=S.open;if(!o)return;o.el.remove();S.open=null;S.opening=false;wakeMan();seen()}
S.playOpening=()=>openStory(true);S.skipOpening=closeStory;S.beat=()=>S.open?S.open.i:-1;S.advance=advance;
addEventListener('keydown',e=>{if(!S.opening)return;if(e.code==='Enter'||e.code==='Space'){if(!e.repeat)advance();e.preventDefault()}else if(e.code==='Escape')closeStory();e.stopImmediatePropagation()},true);
if(L.modal){const m0=L.modal;L.modal=()=>m0()||S.opening}

let last=0,asked=false;
function busyNow(){const F=L.fly;return!!(F&&F.on)||!!(L.ride&&(L.ride.on||L.ride.pend))||(typeof P!=='undefined'&&(P.y>1||Math.hypot(P.x,P.z-25)>9))}
function tick(t){requestAnimationFrame(tick);const dt=Math.min(.1,(t-last)/1000||0);last=t;hands();shelf();shelfCount();pages();thrown(dt);if(!S.ready&&!S.broke){try{build()}catch(e){S.broke=true;console.warn('The story layer did not build',e)}}
 const F=L.fly,out=!!(F&&F.on);
 if(!asked&&window.RUN&&window.RUN.api&&window.RUN.ph!=='title'&&typeof P!=='undefined'&&P.on&&S.shelf){asked=true;setTimeout(()=>{if(!busyNow())openStory(false);else if(!S.seen&&!OPEN&&!FLY)wakeMan()},700)}
 if(S.opening&&(out||(L.ride&&(L.ride.on||L.ride.pend))||(!S.open.force&&typeof P!=='undefined'&&P.y>1)))closeStory();if(S.banT>0){S.banT-=dt;if(S.banT<=0&&S.el)S.el.className=''}
 if(ui()){gunState();const cold=out&&S.takenAt(),gun=out&&S.gun&&!!F.foot;if(cold!==S.coldOn){S.coldOn=cold;S.cold.classList.toggle('on',cold)}if(gun!==S.gunOn){S.gunOn=gun;S.gunEl.classList.toggle('on',gun)}}
 if(!S.ready)return;moveBooks();if(out){sim(F,dt);draw(F,dt)}else if(S.at)S.at=null}
requestAnimationFrame(tick);
})();
