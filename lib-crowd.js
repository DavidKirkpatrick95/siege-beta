(function(){
const L=window.LIB;
const CIRCLE_CAP=8;
const CROWD_BUDGETS={low:{full:6,simple:14},mid:{full:10,simple:20},high:{full:12,simple:28}};
const LIBRARY_ROOM_CAP=40;
function planCrowd(viewer,others,tier){const budget=CROWD_BUDGETS[tier]||CROWD_BUDGETS.low;const vx=Number.isFinite(viewer&&viewer.x)?viewer.x:0,vz=Number.isFinite(viewer&&viewer.z)?viewer.z:0;
 const ranked=(Array.isArray(others)?others:[]).filter(o=>o&&typeof o.id==='string').map(o=>{const dx=(Number.isFinite(o.x)?o.x:1e9)-vx,dz=(Number.isFinite(o.z)?o.z:1e9)-vz;return{id:o.id,friend:o.friend===true,d:dx*dx+dz*dz}})
  .sort((a,b)=>Number(b.friend)-Number(a.friend)||a.d-b.d||a.id.localeCompare(b.id));
 const friends=Math.min(CIRCLE_CAP,ranked.filter(r=>r.friend).length),fullCount=Math.max(budget.full,friends),ids=ranked.map(r=>r.id);
 return{full:ids.slice(0,fullCount),simple:ids.slice(fullCount,fullCount+budget.simple),markers:ids.slice(fullCount+budget.simple)}}
const RATE_BANDS=[{hz:10,enter:12,leave:14},{hz:4,enter:30,leave:34}];
function updateRateHz(distance,moving=true,previousHz=0){if(!moving)return 0;if(!Number.isFinite(distance)||distance<0)return 1;for(const band of RATE_BANDS){const limit=previousHz>=band.hz?band.leave:band.enter;if(distance<=limit)return band.hz}return 1}
function interpolationDelayMs(hz){return Number.isFinite(hz)&&hz>0?Math.round(2000/hz):0}
const CHAT_BURST=5,CHAT_REFILL_MS=2000,CHAT_SLOW_REFILL_MS=5000,CHAT_BUSY_ROOM=25;
function whole(n,fallback=0){return typeof n==='number'&&Number.isFinite(n)&&n>0?Math.floor(n):fallback}
function chatKindWith(theyAreFriends){return theyAreFriends===true?'free':'phrases'}
function chatAllowed(sentAtMs,nowMs,roomReaders){if(!Number.isFinite(nowMs))return false;const refill=whole(roomReaders)>=CHAT_BUSY_ROOM?CHAT_SLOW_REFILL_MS:CHAT_REFILL_MS;
 const times=(Array.isArray(sentAtMs)?sentAtMs:[]).filter(t=>Number.isFinite(t)&&t<=nowMs).sort((a,b)=>a-b);let tokens=CHAT_BURST,last=-Infinity;
 for(const t of times){if(last>-Infinity)tokens=Math.min(CHAT_BURST,tokens+(t-last)/refill);tokens-=1;last=t}if(last>-Infinity)tokens=Math.min(CHAT_BURST,tokens+(nowMs-last)/refill);return tokens>=1}
L.chatKindWith=chatKindWith;const SENT=[];L.chatOk=()=>{const n=performance.now(),ok=chatAllowed(SENT,n,(typeof bots!=='undefined'?bots.length:0)+1);if(ok){SENT.push(n);if(SENT.length>20)SENT.shift()}return ok};L.chatAllowed=chatAllowed;L.interpolationDelayMs=interpolationDelayMs;
L.planCrowd=planCrowd;L.updateRateHz=updateRateHz;L.CROWD_BUDGETS=CROWD_BUDGETS;
const qs=new URLSearchParams(location.search),qt=qs.get('q'),touchDev=('ontouchstart' in window)||navigator.maxTouchPoints>0,small=Math.min(screen.width,screen.height)<=540;
L.tier=['low','mid','high'].includes(qt)?qt:(touchDev&&small)||qs.get('phone')==='1'?'low':'high';
L.nBots=Math.max(0,Math.min(LIBRARY_ROOM_CAP-1,parseInt(qs.get('bots')||'20',10)||0));
L.prBase=()=>Math.min(devicePixelRatio||1,L.tier==='low'?1.5:2);
L.eagerN=()=>Math.min(L.nBots,CROWD_BUDGETS[L.tier].full);
L.stubAv=()=>({group:new THREE.Group(),simple:true,stub:true,rig:{},lod:-1,config:{},setPose(p){return p},update(){}});
const NAMES=['Maya','Jon','Priya','Tobi','Elena','Ravi','Noor','Sam','Iris','Kit','Moss','Zoe','Lee','Ana','Eli','Bo','Ines','Omar','Hana','Luca','Mina','Theo','Ada','Femi','Yuki','Sol','Rosa','Ivan','Leila','Nico','Aria','Kofi','Lena','Raj','Tess','Hugo','Mara','Otto','Pia','Quinn'];
L.extendBots=function(D){const K=window.AVATAR_KIT,base=D.slice(),bk=['Walden','Dune','Emma','Meditations','Moby Dick','The Odyssey','Jane Eyre','Treasure Island','Sapiens','Range','Mindset','The Hobbit'];
 for(let i=base.length;i<L.nBots;i++){const b=base[i%base.length],cfg=JSON.parse(JSON.stringify(b.cfg));if(K&&K.skins)cfg.skin=K.skins[i%K.skins.length];if(K&&K.hairColors)cfg.hairColor=K.hairColors[(i*5)%K.hairColors.length];cfg.height=.9+((i*37)%24)/100;
  D.push({name:NAMES[i]||('Reader '+(i+1)),tier:['common','rare','epic','common'][i%4],rank:'Reader',book:bk[i%bk.length],col:[C.red,C.teal,C.gold,C.plum,C.green][i%5],cfg})}
 D.length=Math.min(D.length,L.nBots)};
L.spawnPt=function(i){if(i<5){const a=i*1.26+.5;return[Math.cos(a)*2.7,4+Math.sin(a)*2.5]}const R=[[-12,12,-28,28],[-20,20,-76,-42],[-43,-24,-76,-53],[16,29,17,32],[-33,-16,17,32],[23,37,-77,-50]];let s=i*7919;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let k=0;k<60;k++){const q=R[(i+k)%R.length],x=q[0]+r()*(q[1]-q[0]),z=q[2]+r()*(q[3]-q[2]);if(!blocked(x,z,.6))return[x,z]}return[0,0]};
let caps=null,planT=0,statD=null,frames=0,fpsT=0,fps=0;
function promote(b){try{const d=BOTDEF[b.i],av=makeAvatar(d.cfg,d.col);nightTint(av.group);bake(av,1);b.g.remove(b.av.group);b.g.add(av.group);b.av=av;b.pose=null;return true}catch(e){return false}}
const TIERS=['low','mid','high'];
L.governor=function(lv){const i=TIERS.indexOf(L.tier0||(L.tier0=L.tier));L.tier=TIERS[Math.max(0,i-lv)]};
let marks=null;
L.crowdStep=function(dt,stepBot){const now=performance.now();if(!caps){const g=new THREE.CylinderGeometry(.26,.3,1.5,8);g.translate(0,.75,0);const h=new THREE.SphereGeometry(.24,8,6);h.translate(0,1.68,0);const b=new Batch();put(b,g,'#fff',0,0,0,0);put(b,h,'#e6b98f',0,0,0,0);const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));gg.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));
  caps=new THREE.InstancedMesh(gg,toon({}),Math.max(1,bots.length));caps.frustumCulled=false;bots.forEach((q,i)=>caps.setColorAt(i,tc.set(BOTDEF[i].col)));scene.add(caps);
  marks=new THREE.InstancedMesh(new THREE.SphereGeometry(.16,6,4),new THREE.MeshBasicMaterial({color:'#ffd27a'}),Math.max(1,bots.length));marks.frustumCulled=false;scene.add(marks);
  if(L.roomLabel)L.roomLabel(bots.length);else if(document.getElementById('cnt'))document.getElementById('cnt').textContent='Library room 3, '+(bots.length+1)+' of '+LIBRARY_ROOM_CAP}
 planT-=dt;if(planT<=0){planT=.5;const plan=planCrowd({x:P.x,z:P.z},bots.map((b,i)=>({id:String(i),x:b.x,z:b.z,friend:!!b.friend})),L.tier),full=new Set(plan.full),simple=new Set(plan.simple);let pr=0;
  bots.forEach((b,i)=>{const k=String(i);b.crowd=full.has(k)?'full':simple.has(k)?'simple':'marker';if(b.crowd==='full'&&b.av.stub&&pr<1){if(promote(b))pr++}if(b.crowd==='full'&&b.av.stub)b.crowd='simple'});L.plan=plan}
 for(let i=0;i<bots.length;i++){const b=bots[i],d=Math.hypot(b.x-P.x,b.z-P.z),mv=b.state==='go'||b.state==='flee'||b.state==='fetch'||b.state==='race'||b.state==='aim'||b.state==='enter'||b.state==='exit'||b.cheerT>0||b.y>0;
  const hz=updateRateHz(d,mv,b.hz||0),simHz=hz||1;b.hz=hz;b.acc2=(b.acc2||0)+dt;
  if(b.acc2>=1/simHz){let left=b.acc2;b.acc2=0;while(left>1e-4){const st=Math.min(.25,left);stepBot(b,st);left-=st}const q=b.smp||(b.smp=[]);q.push({t:now,x:b.x,y:b.g.position.y,z:b.z});if(q.length>4)q.shift()}
  const q=b.smp;if(q&&q.length){const tt2=now-interpolationDelayMs(hz||1);let a=q[0],c=q[q.length-1];for(let k=0;k<q.length-1;k++)if(q[k].t<=tt2&&q[k+1].t>=tt2){a=q[k];c=q[k+1];break}const f=c.t>a.t?Math.max(0,Math.min(1,(tt2-a.t)/(c.t-a.t))):1;if(tt2<a.t){b.g.position.x=a.x;b.g.position.z=a.z}else{b.g.position.x=a.x+(c.x-a.x)*f;b.g.position.z=a.z+(c.z-a.z)*f}}
  if(b.crowd==='marker'){b.inView=false;b.g.visible=false;b.sh.visible=false}else if(b.crowd==='simple'){b.av.group.visible=false}else b.av.group.visible=true;
  const seen=LIB.seen(b.x,b.z);
  if(b.crowd==='simple'&&seen){dummy.position.copy(b.g.position);dummy.rotation.set(0,b.yaw,0);dummy.scale.setScalar(1)}else dummy.scale.setScalar(0);dummy.updateMatrix();caps.setMatrixAt(i,dummy.matrix);
  if(b.crowd==='marker'&&seen){dummy.position.set(b.g.position.x,1.2,b.g.position.z);dummy.scale.setScalar(1)}else dummy.scale.setScalar(0);dummy.updateMatrix();marks.setMatrixAt(i,dummy.matrix)}
 caps.instanceMatrix.needsUpdate=true;marks.instanceMatrix.needsUpdate=true;
 {let cd=document.getElementById('rcard');if(!cd){cd=document.createElement('div');cd.id='rcard';cd.className='card';cd.style.cssText='position:fixed;left:50%;top:calc(56% + 30px);transform:translateX(-50%);padding:4px 8px;font-size:12px;display:flex;gap:6px;align-items:center;z-index:3';cd.innerHTML='<span id="rcN"></span><button id="rcR" style="padding:2px 8px;font-size:11px;border-radius:7px;background:#efe2c4">Report</button><button id="rcB" style="padding:2px 8px;font-size:11px;border-radius:7px;background:#efe2c4">Block</button>';document.body.appendChild(cd);
   cd.querySelector('#rcR').onclick=()=>{const b=L.cardBot;if(b){toast('Reported '+b.name+'. A moderator reviews it within 24 hours.');log('You','reported '+b.name)}};cd.querySelector('#rcB').onclick=()=>{const b=L.cardBot;if(b){b.blocked=!b.blocked;toast(b.blocked?b.name+' is blocked. You will not see their messages.':b.name+' is unblocked.')}}}
  const b=LOOK.b&&LOOK.b.dp<9?LOOK.b:null;if(b!==L.cardBot){L.cardBot=b;cd.hidden=!b;if(b)cd.querySelector('#rcN').textContent=b.name+(b.friend?', a friend':'')+', bot guide'}}
 frames++;fpsT+=dt;if(fpsT>=1){fps=Math.round(frames/fpsT);frames=0;fpsT=0}
 if(qs.get('stats')==='1'){if(!statD){statD=document.createElement('div');statD.style.cssText='position:fixed;left:calc(8px + env(safe-area-inset-left));bottom:calc(150px + env(safe-area-inset-bottom));background:rgba(15,42,51,.85);color:#efe2c4;font:600 11px/1.35 ui-monospace,monospace;padding:4px 7px;border-radius:6px;z-index:7;pointer-events:none;white-space:pre';document.body.appendChild(statD)}
  if(frames%10===0){const ri=renderer.info.render,p=L.plan;statD.textContent=fps+' fps  '+ri.calls+' draws  '+Math.round(ri.triangles/1000)+'k tris\ntier '+L.tier+'  px '+renderer.getPixelRatio().toFixed(2)+'  bots '+bots.length+(p?' ('+p.full.length+' full, '+p.simple.length+' simple, '+p.markers.length+' dots)':'')+'\n'+String(L.cur)}}};
})();
(function(){const L=window.LIB;
L.botAct=function(b,a,dt){b.actT=(b.actT==null?4+Math.random()*10:b.actT)-dt;if(b.listenT>0&&b.sitK<=0){b.listenT-=dt;b.yaw+=(Math.atan2(22.5-b.x,22.6-b.z)-b.yaw)*Math.min(1,dt*3)}if(b.actT>0)return;b.actT=14+Math.random()*16;const q=b.dp>16;
 if(a.piano&&b.sitK>=1){L.melody(22.5,22.6,b.i*977+Math.floor(tt));for(const o of bots)if(o!==b&&o.sitK<=0&&Math.hypot(o.x-22.5,o.z-22.6)<14)o.listenT=6;if(!q)log(b.name+' (bot)','plays the piano')}
 else if(a.eat&&b.sitK>=1){L.botEat(b);if(Math.random()<.5)botSay(b,rpick(['This bread is still warm.','Try the soup.','Who cut the cake?','Apples are fresh today.']),null,q)}
 else if(a.k==='browse'&&a.genre){const bk=L.bookAt(a.genre,b.i+Math.floor(tt));botSay(b,'Found '+bk.t+' on the '+(L.SHORT[a.genre]||a.genre)+' shelf.',null,q)}
 else if(a.k==='rail')botSay(b,rpick(['Look, a dragon over the falls.','You can see the whole valley.','The wind is strong up here.']),null,q)};
const ap=L.actsPlay;L.actsPlay=function(act){ap(act);for(const [x,z] of L.RAIL||[])act({k:'rail',x,z,yaw:Math.PI});act({k:'warm',x:-31.2,z:23.4,yaw:-Math.PI/2});act({k:'warm',x:-31.2,z:25.6,yaw:-Math.PI/2});
 const f=(L.R.stacks&&L.R.stacks.faces)||[];for(let i=0;i<f.length;i+=11){const q=f[i];act({k:'browse',x:q.x+q.nx*.9,z:q.z+q.nz*.9,yaw:Math.atan2(-q.nx,-q.nz),genre:q.genre})}};
})();
