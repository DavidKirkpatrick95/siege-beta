(function(){
const LP=window.LIBRARY_PLAY;if(!LP)return;
const KNOCKOUT_HITS=2,KNOCKOUT_HITS_WARDEN=3,STUN_GUARD_SECONDS=1.5;
const SIEGE_WAVES=5,SIEGE_MAX_ON_SCREEN=8,SIEGE_WIN_SHARE=.7,SIEGE_BREAK_SECONDS=20,SIEGE_SHELVES=8,SIEGE_BOOKS_PER_SHELF=6,CAPTAIN_ARMFUL=5,KNOCKOUT_HITS_CAPTAIN=4,SIEGE_STUN_GUARD_SECONDS=STUN_GUARD_SECONDS;
const RAIDER_KINDS=['burner','runner','warden','chaser','captain'];
const BASE={burner:{speed:2.4,carry:1,hits:KNOCKOUT_HITS,chases:false},runner:{speed:3.8,carry:1,hits:KNOCKOUT_HITS,chases:false},warden:{speed:2.6,carry:2,hits:KNOCKOUT_HITS_WARDEN,chases:false},chaser:{speed:4.2,carry:0,hits:KNOCKOUT_HITS,chases:true},captain:{speed:2.2,carry:CAPTAIN_ARMFUL,hits:KNOCKOUT_HITS_CAPTAIN,chases:false}};
const SIEGE_WAVE_TABLE=[[3,0,0,0,0,0],[4,1,0,0,0,1],[4,2,1,0,0,1],[4,2,2,2,0,2],[3,2,2,2,1,2]];
function siegeWaveNumber(wave){const n=typeof wave==='number'&&Number.isFinite(wave)?Math.floor(wave):1;return Math.max(1,Math.min(SIEGE_WAVES,n))}
function siegeWave(wave){const w=siegeWaveNumber(wave),row=SIEGE_WAVE_TABLE[w-1]||SIEGE_WAVE_TABLE[0],[burners,runners,wardens,chasers,captains,fires]=row;
 const queues=[Array(burners).fill('burner'),Array(runners).fill('runner'),Array(wardens).fill('warden'),Array(chasers).fill('chaser')],order=[];
 while(queues.some(q=>q.length)){for(const q of queues){const k=q.shift();if(k)order.push(k)}}for(let i=0;i<captains;i++)order.push('captain');
 let firesLeft=fires;const raiders=order.map(kind=>{const fire=kind==='burner'&&firesLeft>0;if(fire)firesLeft--;return Object.assign({kind},BASE[kind],{fire})});
 return{wave:w,raiders,maxOnScreen:SIEGE_MAX_ON_SCREEN,spawnGapSeconds:Math.round((3.5-.45*(w-1))*100)/100}}
function readShelves(list){if(!Array.isArray(list))return[];const out=[];for(const s of list){if(!s||typeof s!=='object')continue;if(typeof s.id!=='string'||!s.id||out.some(q=>q.id===s.id))continue;
 const start=typeof s.start==='number'&&Number.isFinite(s.start)&&s.start>0?Math.floor(s.start):0,books=typeof s.books==='number'&&Number.isFinite(s.books)?Math.max(0,Math.min(start,Math.floor(s.books))):start;out.push({id:s.id,start,books,sealed:s.sealed===true})}return out}
function newSiege(shelfIds,booksPerShelf){const b=booksPerShelf===undefined?SIEGE_BOOKS_PER_SHELF:booksPerShelf,per=typeof b==='number'&&Number.isFinite(b)&&b>=1?Math.floor(b):SIEGE_BOOKS_PER_SHELF;
 const ids=Array.isArray(shelfIds)?shelfIds.filter(s=>typeof s==='string'&&s.length>0):[];return ids.filter((s,i)=>ids.indexOf(s)===i).slice(0,SIEGE_SHELVES).map(id=>({id,start:per,books:per,sealed:false}))}
function mix(seed){let h=(typeof seed==='number'&&Number.isFinite(seed)?Math.floor(Math.abs(seed)):0)>>>0;h=Math.imul(h^(h>>>16),2246822507)>>>0;h=Math.imul(h^(h>>>13),3266489909)>>>0;return(h^(h>>>16))>>>0}
const byFill=(a,b)=>b.books-a.books||(a.id<b.id?-1:a.id>b.id?1:0);
function waveTargets(wave,shelvesIn,seed){const plan=siegeWave(wave),open=readShelves(shelvesIn).filter(s=>!s.sealed&&s.books>0).sort(byFill);if(!open.length)return plan.raiders.map(()=>null);
 let k=mix(seed)%open.length;return plan.raiders.map(r=>{if(r.chases)return null;if(r.kind==='captain')return open[0]?open[0].id:null;const s=open[k%open.length],id=s?s.id:null;k++;return id})}
function stealBooks(shelvesIn,id,want){const shelves=readShelves(shelvesIn),n=typeof want==='number'&&Number.isFinite(want)&&want>0?Math.floor(want):0,s=shelves.find(q=>q.id===id);if(!s||s.sealed||!n)return{shelves,taken:0};
 const taken=Math.min(n,s.books);return{shelves:shelves.map(q=>q===s?Object.assign({},q,{books:q.books-taken}):q),taken}}
function returnBooks(shelvesIn,id,n){const shelves=readShelves(shelvesIn),k=typeof n==='number'&&Number.isFinite(n)&&n>0?Math.floor(n):0;return shelves.map(q=>q.id===id?Object.assign({},q,{books:Math.min(q.start,q.books+k)}):q)}
function shelfToSeal(shelvesIn){const open=readShelves(shelvesIn).filter(s=>!s.sealed&&s.books>0).sort(byFill);return open[0]?open[0].id:null}
function sealShelf(shelvesIn,id,correct){const shelves=readShelves(shelvesIn);if(correct!==true)return shelves;if(shelves.some(q=>q.sealed))return shelves;return shelves.map(q=>q.id===id&&q.books>0?Object.assign({},q,{sealed:true}):q)}
function clearSeals(shelvesIn){return readShelves(shelvesIn).map(q=>Object.assign({},q,{sealed:false}))}
function siegeTally(shelvesIn){const shelves=readShelves(shelvesIn),start=shelves.reduce((a,s)=>a+s.start,0),kept=shelves.reduce((a,s)=>a+s.books,0);return{kept,start,share:start?Math.round(kept/start*1000)/1000:0}}
function siegeWon(shelvesIn){const t=siegeTally(shelvesIn);return t.start>0&&t.kept*10>=t.start*SIEGE_WIN_SHARE*10}
function siegeRewards(won){return won===true?{banner:true,sealedTreasure:true,booksReturn:'tomorrow'}:{banner:false,sealedTreasure:false,booksReturn:'tomorrow'}}
function booksBack(siegeDate,today){if(!LP.isDateKey(siegeDate))return true;if(!LP.isDateKey(today))return false;return today>siegeDate}
function raiderHitsNeeded(kind){if(kind==='captain')return KNOCKOUT_HITS_CAPTAIN;if(kind==='warden')return KNOCKOUT_HITS_WARDEN;return KNOCKOUT_HITS}
function siegeHit(r){const need=raiderHitsNeeded(r&&r.kind);if(r&&r.stunned===true){const prev=typeof r.hits==='number'&&Number.isFinite(r.hits)&&r.hits>0?Math.floor(r.hits):0,hits=prev+1;return hits>=need?{outcome:'knockout',hits}:{outcome:'stun',hits}}
 if(r&&typeof r.guardLeft==='number'&&r.guardLeft>0)return{outcome:'shove',hits:0};return{outcome:'stun',hits:1}}
function siegeSeed(dateKey,wing,wave){return LP.dateSeed(dateKey,'siege|'+String(wing)+'|'+siegeWaveNumber(wave))}
window.LIBRARY_SIEGE={SIEGE_WAVES,SIEGE_MAX_ON_SCREEN,SIEGE_WIN_SHARE,SIEGE_BREAK_SECONDS,SIEGE_SHELVES,SIEGE_BOOKS_PER_SHELF,CAPTAIN_ARMFUL,KNOCKOUT_HITS_CAPTAIN,SIEGE_STUN_GUARD_SECONDS,KNOCKOUT_HITS,KNOCKOUT_HITS_WARDEN,RAIDER_KINDS,SIEGE_WAVE_TABLE,siegeWaveNumber,siegeWave,newSiege,waveTargets,stealBooks,returnBooks,shelfToSeal,sealShelf,clearSeals,siegeTally,siegeWon,siegeRewards,booksBack,raiderHitsNeeded,siegeHit,siegeSeed};
})();
(function(){
const L=window.LIB,Q=window.LIBRARY_PLAY,R=window.LIBRARY_SIEGE;if(!L||!Q||!R||!window.THREE)return;
const QS=new URLSearchParams(location.search),TZ=new Date().getTimezoneOffset(),today=()=>Q.localDateKey(Date.now(),TZ);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const WINGS={stacks:{name:'the Genre Stacks',d:[0,-45]},fire:{name:'the Fireplace lounge',d:[-25.5,19.5]},kitchen:{name:'the Kitchen',d:[-33,-58]},nooks:{name:'the Reading nooks',d:[-33,-45]},music:{name:'the Music room',d:[20,26]}};
const ENTRIES=[{n:'the garden doors',x:0,z:31.5},{n:'the fire terrace door',x:-29.5,z:32.6},{n:'the music terrace door',x:25,z:32.6},{n:'the hearth trapdoor',x:-30.2,z:24.5,trap:0},{n:'the East Stacks trapdoor',x:17.7,z:-64.2,trap:1},{n:'the West Stacks trapdoor',x:-18,z:-57.2,trap:2},{n:'Portal 1 in the hall',x:7.6,z:13},{n:'Portal 2 in the Map room',x:35.6,z:-41.6}];
const KNAME={burner:'Burner',runner:'Fast Burner',warden:'Warden',chaser:'Chaser',captain:'Burner Captain'};
const KCOL={burner:'#a63a2a',runner:'#c0582e',warden:'#1c2a2e',chaser:'#5e1150',captain:'#55361f'};
const STUN_S={burner:2.6,runner:2.6,warden:1.6,chaser:2.2,captain:1.8};
const SG=L.SG={ph:'off',wing:null,shelves:[],wave:0,queue:[],spawnT:0,raiders:[],piles:[],fires:[],proj:[],carry:{},ammo:4,water:1,t:0,lost:0,ko:0,escaped:0,entries:[],sealed:null,paused:false,bk:null};
const AMMO=4;
L.siegeOn=()=>SG.ph!=='off'&&SG.ph!=='end';
const S=()=>L.QS;
const css=document.createElement('style');css.textContent=`#sgbar{position:fixed;left:50%;top:10px;transform:translateX(-50%);padding:4px 12px;font-size:12px;font-weight:700;white-space:nowrap;max-width:min(720px,70vw);overflow:hidden;text-overflow:ellipsis;z-index:2;display:flex;gap:10px;align-items:center}
#sgbar b{color:#1f5a66}#sgbar .k{font-weight:600;opacity:.7}#sgbar button{padding:2px 9px;font-size:11px;border-radius:7px;background:#efe2c4;pointer-events:auto}
#sgpad{display:none;position:fixed;right:max(16px,env(safe-area-inset-right));bottom:156px;gap:8px;flex-direction:column;z-index:2}#sgpad button{width:84px;height:44px;border-radius:12px;font-weight:700;font-size:13px}
body.phone #sgpad.on{display:flex}body.phone #sgbar{font-size:11px;max-width:60vw}body.phone #sgbar .k{display:none}`;document.head.appendChild(css);
const BAR=document.createElement('div');BAR.id='sgbar';BAR.className='card';BAR.hidden=true;document.body.appendChild(BAR);
const PAD=document.createElement('div');PAD.id='sgpad';PAD.innerHTML='<button id="sgT">Throw</button><button id="sgB" class="g">Splash</button>';document.body.appendChild(PAD);
let bell=null,cart=null,barrel=null,guides=[],sealGlow=null;
function wingSecs(w){const W=L.WSEC&&L.WSEC[w];if(!W)return[];const [dx,dz]=WINGS[w].d;return W.slice().sort((a,b)=>Math.hypot(a.x-dx,a.z-dz)-Math.hypot(b.x-dx,b.z-dz)).slice(0,R.SIEGE_SHELVES)}
function access(sec){const [x,z]=L.qFree(sec.x+sec.nx*1.05,sec.z+sec.nz*1.05,.42);return{x,z}}
function showShelf(id){const s=SG.shelves.find(q=>q.id===id),sec=L.SECT[id];if(s&&sec)L.qShow(sec,s.start?s.books/s.start:1)}
function showAll(){for(const s of SG.shelves)showShelf(s.id)}
function shelfName(id){const sec=L.SECT[id];if(!sec)return'a shelf';const g=sec.f&&sec.f.genre;return g?'the '+(L.SHORT&&L.SHORT[g]||g)+' shelf':'a shelf'}
const RG={};
function buildRaiderMeshes(){const robe=new T.CylinderGeometry(.16,.42,1.3,8);robe.translate(0,.65,0);const head=new T.SphereGeometry(.22,9,6);head.translate(0,1.5,0);const hood=new T.ConeGeometry(.26,.38,8);hood.translate(0,1.78,0);
 const carry=new T.BoxGeometry(.5,1,.34);carry.translate(0,.5,0);const N=R.SIEGE_MAX_ON_SCREEN;
 const mk=(g,m,col)=>{const im=new T.InstancedMesh(g,m,N);im.frustumCulled=false;for(let i=0;i<N;i++){dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);im.setColorAt(i,tc.set(col))}scene.add(im);return im};
 RG.robe=mk(robe,toon({}),'#a63a2a');RG.head=mk(head,toon({}),'#e3d6b4');RG.hood=mk(hood,toon({}),'#1c2a2e');RG.carry=mk(carry,toon({}),'#d9a441');RG.ink=mk(robe,inkMat({}),'#000000');RG.inkH=mk(hood,inkMat({}),'#000000');
 RG.lab=[];for(let i=0;i<N;i++){const cv=document.createElement('canvas');cv.width=256;cv.height=64;const tx=new T.CanvasTexture(cv),sp=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false}));sp.scale.set(1.6,.4,1);sp.visible=false;sp.renderOrder=5;scene.add(sp);RG.lab.push({sp,cv,tx,txt:''})}
 const pb=new T.BoxGeometry(.5,.18,.36);pb.translate(0,.09,0);RG.pile=new T.InstancedMesh(pb,toon({}),16);RG.pile.frustumCulled=false;for(let i=0;i<16;i++){dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.updateMatrix();RG.pile.setMatrixAt(i,dummy.matrix);RG.pile.setColorAt(i,tc.set(['#a63a2a','#1f5a66','#2f6b55','#d9a441'][i%4]))}scene.add(RG.pile);
 RG.proj=new T.InstancedMesh(new T.BoxGeometry(.3,.08,.22),toon({}),12);RG.proj.frustumCulled=false;for(let i=0;i<12;i++){dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.updateMatrix();RG.proj.setMatrixAt(i,dummy.matrix);RG.proj.setColorAt(i,tc.set(['#1f5a66','#a63a2a','#2f6b55','#5e1150'][i%4]))}scene.add(RG.proj);
 const fg=new T.PlaneGeometry(1,1.5);fg.translate(0,.75,0);const f2=fg.clone();f2.rotateY(Math.PI/2);RG.fire=[];for(let i=0;i<3;i++){const g=new T.Group();g.add(new T.Mesh(fg,fireMat),new T.Mesh(f2,fireMat));const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffb060',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.8}));gl.scale.setScalar(2.4);gl.position.y=.8;g.add(gl);g.visible=false;scene.add(g);RG.fire.push(g)}
 for(const k of['robe','head','hood','carry','ink','inkH','pile','proj'])RG[k].visible=false}
function label(i,txt,col){const l=RG.lab[i];if(l.txt===txt)return;l.txt=txt;const c=l.cv.getContext('2d');c.clearRect(0,0,256,64);if(!txt)return;c.font='bold 30px Georgia,serif';const w=Math.min(250,c.measureText(txt).width+24);c.fillStyle=col||'#0f2a33';c.beginPath();c.roundRect?c.roundRect(128-w/2,8,w,46,12):c.rect(128-w/2,8,w,46);c.fill();c.fillStyle='#efe2c4';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,128,32);l.tx.needsUpdate=true}
function buildBell(){const x=3.8,z=-24.5;L.qMesh(()=>{at(x,0,z,0,()=>{for(const sx of[-.7,.7])box(.14,2.8,.14,sx,1.4,0,C.woodD,3);box(1.7,.16,.22,0,2.82,0,C.wood,3);box(.9,.1,.5,0,.05,0,C.stoneD);cyl(.08,.36,.6,0,2.25,0,C.gold,0,12);sph(.08,0,1.92,0,C.iron);box(.04,.9,.04,.5,.9,.1,C.red)})},'hall');
 L.cir('g',x,z,.9);L.qPlaque('Alarm bell','Ring it to defend a wing from the Burners',x,3.3,z+.14,0,1,2.1,.4);
 bell={x,z};L.pt({x,z:z+1.3,reach:2.2,label:()=>L.siegeOn()?'the siege is on':'ring the alarm bell',btn:'Ring',use:()=>{if(L.siegeOn()){toast('The siege is already on.');return}choosePanel()}})}
function bellSound(){if(!L.ac())return;for(let i=0;i<3;i++){L.note(587.3,i*.45,1.4,.45);L.note(880,i*.45+.02,1.1,.25)}}
function choosePanel(){bellSound();const s=S(),gone=sieged(s);
 const row=Object.keys(WINGS).map((w,i)=>{const n=wingSecs(w).length,off=!!gone[w]||n<2;return`<button class="opt" data-q="w:${w}" ${off?'disabled':''}>${i+1}. ${esc(WINGS[w].name.replace(/^the /,'The '))}${gone[w]?': the Burners already came today. The books return tomorrow.':''}</button>`}).join('');
 L.qOpen('siege',`<div class="lv">The alarm bell</div><h3>Burners are coming for the books</h3><p>Pick the wing to defend. Five waves come through the garden doors, the trapdoors and the portals. Knock them out with thrown books, put out fires with the bucket, and take back what they steal. Keep 70 percent of the books to win.</p>${row}
 <button class="opt" disabled>Defend with your reading circle: coming soon</button><p class="note">Throw: click or G. Splash the bucket: B. Refill books at the cart and water at the barrel. Between waves, read a passage and answer one question to seal a shelf.</p><div class="btns"><button class="g" data-q="close">Not now<span class="dk"> (E)</span></button></div>`,a=>{if(a.startsWith('w:'))startSiege(a.slice(2))})}
function pickEntries(w){const [dx,dz]=WINGS[w].d,list=[];for(const e of ENTRIES){const [ex,ez]=L.qFree(e.x,e.z,.45),p=findPath(ex,ez,dx,dz);if(!p)continue;let len=0,a={x:ex,z:ez};for(const q of p){len+=Math.hypot(q.x-a.x,q.z-a.z);a=q}list.push(Object.assign({},e,{x:ex,z:ez,len}))}
 list.sort((a,b)=>a.len-b.len);return list.slice(0,3)}
function placeProps(w){const [dx,dz]=WINGS[w].d;const c=L.qFree(dx+1.6,dz+1.2,.6),b=L.qFree(dx-1.6,dz+1.2,.6);
 const g=new T.Group(),cb=new Batch();into(cb,()=>{box(1.1,.5,.6,0,.55,0,C.wood,3);for(const sx of[-.45,.45])cyl(.18,.18,.08,sx,.2,.32,C.woodD,3,10,Math.PI/2,0,0);for(let i=0;i<6;i++)box(.12,.32,.4,-.4+i*.16,.95,0,['#a63a2a','#1f5a66','#2f6b55','#d9a441','#5e1150','#3c3a6b'][i])});
 g.add(new T.Mesh(geoOf(cb,true),toon({batch:1})));g.position.set(c[0],0,c[1]);scene.add(g);cart={g,x:c[0],z:c[1]};
 const h=new T.Group(),bb=new Batch();into(bb,()=>{cyl(.42,.36,.9,0,.45,0,C.woodL,3,12);cyl(.43,.43,.06,0,.2,0,C.iron,0,12);cyl(.43,.43,.06,0,.75,0,C.iron,0,12);cyl(.36,.36,.02,0,.88,0,'#3f7f95',0,12)});
 h.add(new T.Mesh(geoOf(bb,true),toon({batch:1})));h.position.set(b[0],0,b[1]);scene.add(h);barrel={g:h,x:b[0],z:b[1]};
 guides=[];[[2.6,-1.4],[-2.6,-1.4]].forEach(([ox,oz],i)=>{const [gx,gz]=L.qFree(dx+ox,dz+oz,.5),o=new T.Group(),bd=solo(new T.CylinderGeometry(.18,.34,1.2,8),C.teal,1);bd.position.y=.6;const hd=solo(new T.SphereGeometry(.2,9,6),C.stoneL,1);hd.position.y=1.42;const ey=solo(new T.BoxGeometry(.26,.06,.05),'#9ad7ff',0);ey.position.set(0,1.46,-.19);o.add(bd,hd,ey);
  const cv=document.createElement('canvas');cv.width=256;cv.height=64;const c2=cv.getContext('2d');c2.fillStyle=C.teal;c2.fillRect(14,8,228,48);c2.fillStyle=C.ivory;c2.font='bold 28px Georgia,serif';c2.textAlign='center';c2.textBaseline='middle';c2.fillText('Guide bot',128,32);
  const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(1.4,.35,1);sp.position.y=2.1;o.add(sp);o.position.set(gx,0,gz);scene.add(o);guides.push({o,x:gx,z:gz,t:1+i*1.3})})}
function clearProps(){for(const o of[cart&&cart.g,barrel&&barrel.g,...guides.map(g=>g.o),sealGlow])if(o)scene.remove(o);cart=barrel=sealGlow=null;guides=[]}
function startSiege(w){if(!WINGS[w])return;const secs=wingSecs(w);if(secs.length<2){toast('That wing has too few shelves to defend.');return}L.qClose();if(!RG.robe)buildRaiderMeshes();
 Object.assign(SG,{ph:'prep',wing:w,wave:0,queue:[],raiders:[],piles:[],fires:[],proj:[],carry:{},ammo:AMMO,water:1,t:8,lost:0,ko:0,escaped:0,sealed:null,paused:false,bk:null,date:today()});
 SG.shelves=R.newSiege(secs.map(s=>s.id),Math.max(R.SIEGE_BOOKS_PER_SHELF,Math.min(24,Math.round(R.SIEGE_SHELVES*R.SIEGE_BOOKS_PER_SHELF/secs.length))));SG.acc={};for(const s of secs)SG.acc[s.id]=access(s);SG.entries=pickEntries(w);if(!SG.entries.length)SG.entries=[{n:'the garden doors',x:0,z:31.5,len:0}];
 showAll();placeProps(w);for(const k of['robe','head','hood','carry','ink','inkH','pile','proj'])RG[k].visible=true;
 for(const t of(L.SEC&&L.SEC.T)||[]){t.open=1e4;t.remote=false}
 const [dx,dz]=WINGS[w].d,sc=secs.reduce((a,s)=>[a[0]+s.x/secs.length,a[1]+s.z/secs.length],[0,0]),yaw=Math.atan2(-(sc[0]-dx),-(sc[1]-dz));
 L.tp(dx,0,dz,yaw,'The siege of '+WINGS[w].name+'. The first Burners come in 8 seconds.');log('Library','The alarm bell rang for '+WINGS[w].name);
 L.ltoast('They come through '+SG.entries.map(e=>e.n).join(', ')+'. The trapdoors stay open: they are your escape routes too.',5200);PAD.classList.add('on');BAR.hidden=false;hud()}
function startWave(){SG.wave++;SG.shelves=R.clearSeals(SG.shelves);if(sealGlow){scene.remove(sealGlow);sealGlow=null}SG.sealed=null;const plan=R.siegeWave(SG.wave),tg=R.waveTargets(SG.wave,SG.shelves,R.siegeSeed(SG.date,SG.wing,SG.wave));
 SG.queue=plan.raiders.map((r,i)=>Object.assign({},r,{target:tg[i]}));SG.gap=plan.spawnGapSeconds;SG.spawnT=.3;SG.spawnN=0;SG.ph='wave';
 L.ac()&&(L.note(392,0,.5,.4),L.note(311.1,.25,.8,.4));L.ltoast('Wave '+SG.wave+' of '+R.SIEGE_WAVES+': '+describe(plan.raiders),3800);log('Siege','Wave '+SG.wave+' is coming');hud()}
function describe(rs){const n={};rs.forEach(r=>n[r.kind]=(n[r.kind]||0)+1);return Object.keys(n).map(k=>n[k]+' '+(KNAME[k]+(n[k]>1?'s':'')).replace('Captains','Captain')).join(', ')}
function spawn(spec){const free=[];for(let i=0;i<R.SIEGE_MAX_ON_SCREEN;i++)if(!SG.raiders.some(r=>r.slot===i))free.push(i);if(!free.length)return false;const e=SG.entries[SG.spawnN%SG.entries.length];SG.spawnN++;
 const r={slot:free[0],spec,kind:spec.kind,x:e.x,z:e.z,y:0,yaw:0,st:spec.chases?'chase':'enter',target:spec.target,carry:0,from:{},hits:0,stunT:0,guard:0,t:0,path:null,pi:0,re:0,bob:Math.random()*6,entry:e};
 SG.raiders.push(r);if(!spec.chases)aim(r);L.dust(e.x,.2,e.z,8,'#5a4c3c');return true}
function goTo(r,x,z){const p=findPath(r.x,r.z,x,z);r.path=p&&p.length?p:[{x,z}];r.pi=0}
function aim(r){let id=r.target,s=SG.shelves.find(q=>q.id===id);if(!s||s.sealed||!s.books){const open=SG.shelves.filter(q=>!q.sealed&&q.books>0);if(!open.length){r.target=null;flee(r);return}open.sort((a,b)=>{const A=SG.acc[a.id],B=SG.acc[b.id];return Math.hypot(A.x-r.x,A.z-r.z)-Math.hypot(B.x-r.x,B.z-r.z)});id=open[0].id}
 r.target=id;const a=SG.acc[id];r.st='enter';goTo(r,a.x,a.z)}
function nearestExit(r){let b=SG.entries[0],bd=1e9;for(const e of SG.entries){const d=Math.hypot(e.x-r.x,e.z-r.z);if(d<bd){bd=d;b=e}}return b}
function flee(r){r.st='flee';const e=nearestExit(r);r.exit=e;goTo(r,e.x,e.z)}
function walk(r,dt,sp){if(!r.path||r.pi>=r.path.length)return true;const p=r.path[r.pi],dx=p.x-r.x,dz=p.z-r.z,d=Math.hypot(dx,dz),st=sp*dt;r.yaw=Math.atan2(dx,dz);if(d<=st){r.x=p.x;r.z=p.z;r.pi++;return r.pi>=r.path.length}r.x+=dx/d*st;r.z+=dz/d*st;return false}
function catchable(){return P.on&&L.lvAt(P.x,P.z,P.y)==='g'&&P.y<3&&!(L.flying&&L.flying())&&!L.modal()}
function speedOf(r){return r.spec.speed*(SG.wave>=4&&r.kind==='burner'?1.1:1)}
function stepRaider(r,dt){r.bob+=dt*8;if(r.guard>0)r.guard-=dt;
 if(r.st==='ko'){r.t-=dt;return r.t>0}
 if(r.st==='stun'){r.stunT-=dt;if(r.stunT<=0){r.hits=0;r.guard=R.SIEGE_STUN_GUARD_SECONDS;r.st=r.prev||'enter';if(r.st==='steal')r.st='enter';if(r.st==='enter')aim(r);else if(r.st==='flee')flee(r);else r.re=0}return true}
 if(r.st==='enter'){if(walk(r,dt,speedOf(r))){const s=SG.shelves.find(q=>q.id===r.target);if(!s||s.sealed||!s.books){aim(r);return true}
   if(r.spec.fire&&!r.lit&&SG.fires.length<3&&!SG.fires.some(f=>f.id===r.target)){r.lit=true;const sec=L.SECT[r.target];SG.fires.push({id:r.target,x:sec.x+sec.nx*.35,y:Math.max(0,sec.y-1.4),z:sec.z+sec.nz*.35,t:3});L.ac()&&L.noise(0,.6,900,300,.6);L.ltoast('A Burner set fire to '+shelfName(r.target)+'. Splash it with the bucket: B.',3200);flee(r);return true}
   r.st='steal';r.t=1.2}return true}
 if(r.st==='steal'){r.t-=dt;if(r.t<=0){const res=R.stealBooks(SG.shelves,r.target,r.spec.carry);SG.shelves=res.shelves;if(res.taken){r.carry+=res.taken;r.from[r.target]=(r.from[r.target]||0)+res.taken;showShelf(r.target);L.ac()&&L.noise(0,.2,1600,700,.4);
   if(Math.hypot(r.x-P.x,r.z-P.z)<30)toast('A '+KNAME[r.kind]+' grabbed '+res.taken+' book'+(res.taken>1?'s':'')+'. Knock it out to drop them.')}flee(r)}return true}
 if(r.st==='flee'){if(walk(r,dt,speedOf(r)*(r.carry>2?.85:1))){if(r.carry){SG.lost+=r.carry;SG.escaped++;L.ltoast('A '+KNAME[r.kind]+' escaped through '+r.exit.n+' with '+r.carry+' book'+(r.carry>1?'s':'')+'.',2600);log('Siege','A '+KNAME[r.kind]+' got away with '+r.carry+' book'+(r.carry>1?'s':''))}L.dust(r.x,.2,r.z,6,'#5a4c3c');return false}return true}
 if(r.st==='chase'||r.st==='scared'){r.re-=dt;const ok=catchable(),d=Math.hypot(P.x-r.x,P.z-r.z);
  if(ok){if(r.st==='scared'){r.st='chase';r.re=0}if(r.re<=0){r.re=.6;goTo(r,P.x,P.z)}walk(r,dt,speedOf(r)*(d<6?1:1.05));if(d<.9)caught(r);return true}
  if(r.st!=='scared'){r.st='scared';const [dx,dz]=WINGS[SG.wing].d;goTo(r,dx+(Math.random()-.5)*6,dz+(Math.random()-.5)*6);if(d<20)toast('The Chaser lost you. Up high or through a trapdoor, they cannot follow.')}if(walk(r,dt,speedOf(r)*.5)){const [dx,dz]=WINGS[SG.wing].d;goTo(r,dx+(Math.random()-.5)*8,dz+(Math.random()-.5)*8)}return true}
 if(r.st==='retreat'){r.t-=dt;walk(r,dt,speedOf(r)*.8);if(r.t<=0){r.st='chase';r.re=0}return true}
 return true}
function caught(r){P.kick=1;const n=Object.values(SG.carry).reduce((a,b)=>a+b,0);if(n){dropPile(P.x,P.z,SG.carry);SG.carry={}}const lost=Math.min(SG.ammo,2);SG.ammo-=lost;
 toast(n?'A Chaser caught you. You dropped the books you were carrying.':'A Chaser caught you'+(lost?' and knocked '+lost+' book'+(lost>1?'s':'')+' out of your satchel':'')+'. Climb or drop through a trapdoor to lose it.');
 r.st='retreat';r.t=3;const ax=r.x-(P.x-r.x)*4,az=r.z-(P.z-r.z)*4;goTo(r,ax,az);L.ac()&&L.noise(0,.25,500,200,.6);hud()}
function dropPile(x,z,from){const n=Object.values(from).reduce((a,b)=>a+b,0);if(!n)return;SG.piles.push({x,z,from:Object.assign({},from),n,t:0})}
function hit(r,dir,fromBot){if(r.st==='ko')return;if(fromBot&&r.st==='stun')return;const res=R.siegeHit({kind:r.kind,stunned:r.st==='stun',hits:r.hits,guardLeft:r.guard});
 if(res.outcome==='shove'||(fromBot&&res.outcome!=='stun')){r.x+=dir.x*.8;r.z+=dir.z*.8;if(blocked(r.x,r.z,.3)){r.x-=dir.x*.8;r.z-=dir.z*.8}if(r.path)r.pi=Math.min(r.pi,r.path.length);if(!fromBot)toast('It shrugged that one off. Wait a moment, then hit it again.');return}
 if(res.outcome==='knockout'){const dropped=r.carry;r.st='ko';r.t=1.6;SG.ko++;dropPile(r.x,r.z,r.from);r.from={};r.carry=0;L.ac()&&(L.note(784,0,.4,.35),L.note(1047,.1,.5,.3),L.noise(0,.2,300,120,.5));L.dust(r.x,.4,r.z,14,'#d9a441');
  if(r.kind==='captain')L.ltoast('The Burner Captain is down. Its armful of books is on the floor: walk over it.',3600);else toast(KNAME[r.kind]+' knocked out.'+(dropped?' It dropped '+dropped+' book'+(dropped>1?'s':'')+': walk over them to take them back.':''));log('You','knocked out a '+KNAME[r.kind]);return}
 if(r.st!=='stun'){r.prev=r.st;r.st='stun';r.stunT=STUN_S[r.kind]||2.6}else r.stunT=Math.max(r.stunT,1.2);r.hits=res.hits;L.ac()&&L.noise(0,.12,1400,600,.4);
 const left=R.raiderHitsNeeded(r.kind)-r.hits;if(!fromBot)toast(KNAME[r.kind]+' dazed. '+(left===1?'Hit it again to knock it out.':left+' more hits while it is dazed.'))}
let _d=null,_v=null;
function throwBook(){if(!_d){_d=new T.Vector3();_v=new T.Vector3()}if(SG.ph!=='wave'&&SG.ph!=='break'&&SG.ph!=='prep')return;if(L.modal())return;if(SG.ammo<=0){toast('Your satchel is empty. Refill it at the book cart.');return}SG.ammo--;
 cam.getWorldDirection(_d);const o=cam.position.clone().addScaledVector(_d,.6);o.y-=.15;let best=null,bd=.965;
 for(const r of SG.raiders){if(r.st==='ko')continue;_v.set(r.x-o.x,1+r.y-o.y,r.z-o.z);const d=_v.length();if(d>16||d<.4)continue;const k=_v.dot(_d)/d;if(k>bd){bd=k;best=r}}
 let v;if(best){const dx=best.x-o.x,dz=best.z-o.z,dh=Math.hypot(dx,dz),t=Math.max(.12,dh/18),dy=1+best.y-o.y;v=new T.Vector3(dx/t,(dy+.5*12*t*t)/t,dz/t)}else v=_d.clone().multiplyScalar(18).add(new T.Vector3(0,2,0));
 fire(o,v,false);L.ac()&&L.noise(0,.08,2200,1200,.3);hud()}
function fire(o,v,bot){if(SG.proj.length>=12)SG.proj.shift();SG.proj.push({p:o.clone(),v,t:0,bot,spin:Math.random()*6})}
function stepProj(dt){for(let i=SG.proj.length-1;i>=0;i--){const b=SG.proj[i];b.t+=dt;b.v.y-=12*dt;b.p.addScaledVector(b.v,dt);b.spin+=dt*12;let done=b.t>2.4||b.p.y<0||(b.p.y<4&&blocked(b.p.x,b.p.z,.05));
  if(!done)for(const r of SG.raiders){if(r.st==='ko')continue;const dh=Math.hypot(b.p.x-r.x,b.p.z-r.z),dy=b.p.y-(r.y+.95);if(dh<.6&&Math.abs(dy)<1){const h=Math.hypot(b.v.x,b.v.z)||1;hit(r,{x:b.v.x/h,z:b.v.z/h},b.bot);done=true;break}}
  if(done)SG.proj.splice(i,1)}}
function splash(){if(!L.siegeOn()||L.modal())return;if(!SG.water){toast('The bucket is empty. Fill it at the water barrel.');return}SG.water=0;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);L.dust(P.x+fx*1.6,.8,P.z+fz*1.6,18,'#9ad7ff');L.ac()&&L.noise(0,.5,700,2400,.6);let n=0,k=0;
 for(let i=SG.fires.length-1;i>=0;i--){const f=SG.fires[i],dx=f.x-P.x,dz=f.z-P.z,d=Math.hypot(dx,dz);if(d<3.6&&(d<1||(dx*fx+dz*fz)/d>.4)){SG.fires.splice(i,1);n++}}
 for(const r of SG.raiders){if(r.st==='ko')continue;const dx=r.x-P.x,dz=r.z-P.z,d=Math.hypot(dx,dz);if(d<3.2&&(d<1||(dx*fx+dz*fz)/d>.5)){hit(r,{x:fx,z:fz},false);k++}}
 toast(n?'Fire out.':k?'Soaked.':'Splash. Nothing there.');hud()}
function stepFires(dt){for(let i=SG.fires.length-1;i>=0;i--){const f=SG.fires[i];f.t-=dt;if(f.t<=0){f.t=3;const res=R.stealBooks(SG.shelves,f.id,1);SG.shelves=res.shelves;SG.lost+=res.taken;showShelf(f.id);const s=SG.shelves.find(q=>q.id===f.id);if(!s||!s.books){SG.fires.splice(i,1);L.ltoast('The fire burned out. '+shelfName(f.id).replace(/^the /,'The ')+' is empty.',2600)}}}
 RG.fire.forEach((g,i)=>{const f=SG.fires[i];g.visible=!!f;if(f){g.position.set(f.x,f.y,f.z);g.rotation.y=Math.atan2(cam.position.x-f.x,cam.position.z-f.z)}})}
function stepPlayer(dt){if(cart&&Math.hypot(P.x-cart.x,P.z-cart.z)<1.7&&SG.ammo<AMMO){SG.ammo=AMMO;toast('Satchel full: '+AMMO+' books to throw.');L.ac()&&L.noise(0,.15,1800,900,.3);hud()}
 if(barrel&&Math.hypot(P.x-barrel.x,P.z-barrel.z)<1.6&&!SG.water){SG.water=1;toast('Bucket full.');L.ac()&&L.noise(0,.3,500,1500,.4);hud()}
 for(let i=SG.piles.length-1;i>=0;i--){const p=SG.piles[i];if(Math.abs(P.y)<1.5&&Math.hypot(P.x-p.x,P.z-p.z)<1.3){for(const id in p.from)SG.carry[id]=(SG.carry[id]||0)+p.from[id];SG.piles.splice(i,1);toast('You picked up '+p.n+' book'+(p.n>1?'s':'')+'. Take them back to the shelves.');hud()}}
 const n=Object.values(SG.carry).reduce((a,b)=>a+b,0);if(n){const [dx,dz]=WINGS[SG.wing].d;let near=Math.hypot(P.x-dx,P.z-dz)<7;if(!near)for(const id in SG.acc){const a=SG.acc[id];if(Math.hypot(P.x-a.x,P.z-a.z)<2.5){near=true;break}}
  if(near&&Math.abs(P.y)<1.5){for(const id in SG.carry){SG.shelves=R.returnBooks(SG.shelves,id,SG.carry[id]);showShelf(id)}SG.carry={};L.qChord&&L.qChord([523.3,659.3,784],.35);toast(n+' book'+(n>1?'s are':' is')+' back on the shelves.');log('You','put '+n+' book'+(n>1?'s':'')+' back');hud()}}}
function stepGuides(dt){for(const g of guides){let best=null,bd=12;for(const r of SG.raiders){if(r.st==='ko'||r.st==='stun')continue;const d=Math.hypot(r.x-g.x,r.z-g.z);if(d<bd){bd=d;best=r}}
  if(best)g.o.rotation.y=Math.atan2(best.x-g.x,best.z-g.z)+Math.PI;g.t-=dt;if(g.t<=0&&best){g.t=2.6;const o=new T.Vector3(g.x,1.4,g.z),dx=best.x-g.x,dz=best.z-g.z,dh=Math.hypot(dx,dz),t=Math.max(.15,dh/14),miss=Math.random()<.4?1.4:0;
   fire(o,new T.Vector3((dx+miss)/t,(1-.45+.5*12*t*t)/t,dz/t),true)}}}
function render(){const N=R.SIEGE_MAX_ON_SCREEN;for(let i=0;i<N;i++){const r=SG.raiders.find(q=>q.slot===i),l=RG.lab[i];
  if(!r){dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.rotation.set(0,0,0);dummy.updateMatrix();for(const k of['robe','head','hood','carry','ink','inkH'])RG[k].setMatrixAt(i,dummy.matrix);l.sp.visible=false;continue}
  const ko=r.st==='ko',st=r.st==='stun',sc=r.kind==='captain'?1.3:r.kind==='warden'?1.12:r.kind==='runner'?.92:1,bob=ko||st?0:Math.abs(Math.sin(r.bob))*.08;
  dummy.position.set(r.x,r.y+bob+(ko?.25:0),r.z);dummy.rotation.set(ko?-Math.PI/2:st?.25*Math.sin(r.bob*.5):0,r.yaw,0,'YXZ');dummy.scale.setScalar(sc);dummy.updateMatrix();
  for(const k of['robe','head','hood','ink','inkH'])RG[k].setMatrixAt(i,dummy.matrix);RG.robe.setColorAt(i,tc.set(KCOL[r.kind]));RG.hood.setColorAt(i,tc.set(r.kind==='captain'?C.gold:r.kind==='chaser'?'#3c3a6b':C.iron));
  if(r.carry&&!ko){dummy.position.set(r.x+Math.sin(r.yaw)*.42*sc,r.y+bob+.85*sc,r.z+Math.cos(r.yaw)*.42*sc);dummy.rotation.set(0,r.yaw,0);dummy.scale.set(sc,.11*Math.min(8,r.carry),sc);dummy.updateMatrix();RG.carry.setMatrixAt(i,dummy.matrix)}
  else{dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.updateMatrix();RG.carry.setMatrixAt(i,dummy.matrix)}
  const d=Math.hypot(r.x-P.x,r.z-P.z);l.sp.visible=d<14&&!ko;if(l.sp.visible){label(i,st?'Dazed':KNAME[r.kind]+(r.carry?' + '+r.carry:''),st?'#1f5a66':r.kind==='captain'?'#55361f':'#0f2a33');l.sp.position.set(r.x,r.y+2.35*sc,r.z)}}
 for(const k of['robe','head','hood','carry','ink','inkH'])RG[k].instanceMatrix.needsUpdate=true;RG.robe.instanceColor.needsUpdate=true;RG.hood.instanceColor.needsUpdate=true;
 for(let i=0;i<16;i++){const p=SG.piles[i];if(p){dummy.position.set(p.x,0,p.z);dummy.rotation.set(0,i*1.3,0);dummy.scale.set(1,Math.min(4,p.n)*.6,1)}else{dummy.position.set(0,-99,0);dummy.scale.setScalar(0)}dummy.updateMatrix();RG.pile.setMatrixAt(i,dummy.matrix)}RG.pile.instanceMatrix.needsUpdate=true;
 for(let i=0;i<12;i++){const b=SG.proj[i];if(b){dummy.position.copy(b.p);dummy.rotation.set(b.spin,b.spin*.7,0);dummy.scale.setScalar(1)}else{dummy.position.set(0,-99,0);dummy.scale.setScalar(0)}dummy.updateMatrix();RG.proj.setMatrixAt(i,dummy.matrix)}RG.proj.instanceMatrix.needsUpdate=true}
function tally(){return R.siegeTally(SG.shelves)}
let hudT=0;function hud(){if(!L.siegeOn()){BAR.hidden=true;return}const t=tally(),need=Math.ceil(t.start*R.SIEGE_WIN_SHARE-1e-9),carry=Object.values(SG.carry).reduce((a,b)=>a+b,0);
 const ph=SG.ph==='prep'?'First wave in '+Math.ceil(SG.t)+' s':SG.ph==='break'?(SG.paused?'Reading: the clock is stopped':'Wave '+(SG.wave+1)+' in '+Math.ceil(SG.t)+' s'):'Wave '+SG.wave+' of '+R.SIEGE_WAVES;
 BAR.innerHTML=`<span>${esc(ph)}</span><span>Books <b>${t.kept}</b> of ${t.start}, keep ${need}</span><span>Satchel ${SG.ammo}</span><span>${SG.water?'Bucket full':'Bucket empty'}</span>${carry?'<span>Carrying '+carry+'</span>':''}<span class="k">Click or G: throw. B: splash</span><button id="sgEnd">End</button>`;
 const e=document.getElementById('sgEnd');if(e)e.onclick=()=>endSiege(true)}
function breakPanel(){const ps=window.PASSAGES||[];if(!ps.length){return}const seed=R.siegeSeed(SG.date,SG.wing,SG.wave+1),p=ps[seed%ps.length];SG.bk={p,st:'ask'};drawBreak()}
function drawBreak(){const k=SG.bk;if(!k)return;const p=k.p,pick=R.shelfToSeal(SG.shelves);let h='';
 if(k.st==='ask')h=`<div class="lv">Between waves</div><h3>Seal a shelf</h3><p>Read a short passage and answer one question. A right answer seals ${esc(shelfName(pick))}: the next wave cannot steal from it. The clock stops while you read.</p><div class="btns"><button data-q="read">Read<span class="dk"> (1)</span></button><button class="g" data-q="skip">Skip<span class="dk"> (2)</span></button></div>`;
 else if(k.st==='read')h=`<div class="lv">Read, then answer</div><div class="read">${esc(p.p)}</div><div class="btns"><button data-q="done">Done<span class="dk"> (1)</span></button></div>`;
 else if(k.st==='q')h=`<div class="lv">One question</div><p style="font-weight:700">${esc(p.q)}</p>${p.o.map((o,i)=>`<button class="opt" data-q="a:${i}">${i+1}. ${esc(o)}</button>`).join('')}`;
 else if(k.st==='res')h=`<div class="lv">Between waves</div><h3>${k.ok?'Shelf sealed':'Not this time'}</h3><p>${k.ok?esc(shelfName(SG.sealed).replace(/^the /,'The '))+' glows gold. The next wave cannot take from it.':'The passage said: '+esc(p.o[p.a])+'. No seal this wave.'}</p><div class="btns"><button data-q="go">Ready<span class="dk"> (1)</span></button></div>`;
 if(L.qKind()==='sbreak')L.qSet(h);else L.qOpen('sbreak',h,breakAct)}
function breakAct(a){const k=SG.bk;if(!k)return;if(a==='read'){k.st='read';SG.paused=true;k.t0=performance.now();drawBreak()}else if(a==='skip'){SG.bk=null;L.qClose()}else if(a==='done'){k.st='q';drawBreak()}
 else if(a.startsWith('a:')&&k.st==='q'){const ok=+a.slice(2)===k.p.a;k.ok=ok;k.st='res';if(ok){const id=R.shelfToSeal(SG.shelves);SG.shelves=R.sealShelf(SG.shelves,id,true);SG.sealed=id;glow(id);L.qChord&&L.qChord([523.3,659.3,784,1046.5],.45)}SG.paused=false;SG.t=Math.min(SG.t,8);drawBreak();hud()}
 else if(a==='go'){SG.bk=null;L.qClose()}}
function glow(id){const sec=L.SECT[id];if(!sec)return;if(sealGlow)scene.remove(sealGlow);const g=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffd27a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.85}));g.scale.set(3.2,3.2,1);g.position.set(sec.x+sec.nx*.4,sec.y-.6,sec.z+sec.nz*.4);scene.add(g);sealGlow=g;L.dust(g.position.x,g.position.y,g.position.z,14,'#ffd27a')}
function endSiege(quit){if(!L.siegeOn())return;const t=tally(),pend=SG.piles.reduce((a,p)=>a+p.n,0)+Object.values(SG.carry).reduce((a,b)=>a+b,0),won=!quit&&R.siegeWon(SG.shelves),rw=R.siegeRewards(won),s=S();
 SG.ph='end';if(L.qKind())L.qClose();BAR.hidden=true;PAD.classList.remove('on');for(const t2 of(L.SEC&&L.SEC.T)||[]){t2.open=0}
 SG.raiders=[];SG.fires=[];SG.proj=[];SG.piles=[];SG.carry={};render();RG.fire.forEach(g=>g.visible=false);RG.lab.forEach(l=>l.sp.visible=false);for(const k of['robe','head','hood','carry','ink','inkH','pile','proj'])RG[k].visible=false;clearProps();
 const fill={};for(const q of SG.shelves)if(q.books<q.start)fill[q.id]=q.start?q.books/q.start:1;let prize=null;
 if(s){const g=sieged(s);if(t.kept<t.start)g[SG.wing]=fill;else delete g[SG.wing];s.siege=Object.keys(g).length?{date:SG.date,fills:g}:null;if(rw.banner)s.banners=(s.banners||0)+1;if(rw.sealedTreasure){prize=Q.sealedTreasureName(SG.date,'siege-'+SG.wing);s.treasures.push({k:'named',n:prize})}L.qSave&&L.qSave();L.qBuildDesk&&L.qBuildDesk()}
 const pct=Math.round(t.share*100),gone=t.start-t.kept;
 const h=quit?`<div class="lv">The siege</div><h3>You stopped the siege</h3><p>${t.kept} of ${t.start} books are on the shelves.${gone?' The '+gone+' that went missing come back tomorrow.':''}</p>`:
  won?`<div class="lv">The siege of ${esc(WINGS[SG.wing].name)}</div><h3>The wing held</h3><p>You kept ${t.kept} of ${t.start} books, ${pct} percent. ${SG.ko} Burners knocked out.</p><p style="font:700 16px Georgia,serif">Your rewards: a siege banner over your reading desk, and ${esc((prize||'a sealed treasure').replace(/^A /,'a '))}.</p><p class="note">${gone?'The '+gone+' books that left come back tomorrow. ':''}${s&&s.desk&&s.desk.claimed==null?'Claim a desk in the Reading nooks to hang the banner. ':''}Defend with your reading circle: coming soon.</p>`:
  `<div class="lv">The siege of ${esc(WINGS[SG.wing].name)}</div><h3>The Burners got away with too many</h3><p>You kept ${t.kept} of ${t.start} books, ${pct} percent. The wing needed 70 percent.</p><p>Nothing is lost for good: the ${gone} missing books come back to the shelves tomorrow. Ring the bell to defend another wing.</p>`;
 L.qOpen('siege',h+(pend?`<p class="note">${pend} dropped book${pend>1?'s were':' was'} still on the floor.</p>`:'')+`<div class="btns"><button data-q="close">Close<span class="dk"> (E)</span></button></div>`);log('Siege',quit?'The siege stopped':won?'The wing held: '+t.kept+' of '+t.start:'The Burners took too many books');
 L.ac()&&(won?L.qChord([392,493.9,587.3,784],.55):(L.note(392,0,.8,.3),L.note(329.6,.3,1.1,.3)));SG.ph='off'}
function sieged(s){const q=s&&s.siege;if(!q||typeof q!=='object'||R.booksBack(q.date,today())||!q.fills||typeof q.fills!=='object')return{};const out={};for(const w in q.fills)if(WINGS[w]&&q.fills[w]&&typeof q.fills[w]==='object')out[w]=q.fills[w];return out}
function init(){buildBell();const s=S(),g=sieged(s);if(s&&s.siege&&!Object.keys(g).length){s.siege=null;L.qSave&&L.qSave()}for(const w in g)for(const id in g[w]){const sec=L.SECT&&L.SECT[id];if(sec)L.qShow(sec,Math.max(0,Math.min(1,+g[w][id]||0)))}
 document.getElementById('sgT').addEventListener('pointerdown',e=>{e.preventDefault();throwBook()});document.getElementById('sgB').addEventListener('pointerdown',e=>{e.preventDefault();splash()});
 addEventListener('click',e=>{if(!L.siegeOn()||e.target!==renderer.domElement||document.pointerLockElement!==renderer.domElement||L.modal()||P.held)return;e.stopImmediatePropagation();throwBook()},true);
 if(QS.get('siege')&&WINGS[QS.get('siege')])setTimeout(()=>startSiege(QS.get('siege')),400)}
const i0=L.init;L.init=function(){i0();try{init()}catch(e){console.warn('The Siege failed to start',e)}};
const k0=L.key;L.key=function(e){if(L.siegeOn()&&!L.modal()&&P.on){if(e.code==='KeyG'){throwBook();return true}if(e.code==='KeyB'){splash();return true}}return k0(e)};
const u0=L.update;L.update=function(dt){u0(dt);if(!L.siegeOn())return;const d=Math.min(dt,.05);
 if(SG.ph==='prep'){SG.t-=d;if(SG.t<=0)startWave()}
 else if(SG.ph==='break'){if(!SG.paused)SG.t-=d;if(SG.t<=0){if(L.qKind()==='sbreak')L.qClose();SG.bk=null;SG.paused=false;startWave()}}
 else if(SG.ph==='wave'){SG.spawnT-=d;const live=SG.raiders.length;if(SG.queue.length&&SG.spawnT<=0&&live<R.SIEGE_MAX_ON_SCREEN){if(spawn(SG.queue[0]))SG.queue.shift();SG.spawnT=SG.gap}
  if(!SG.queue.length&&SG.raiders.length&&SG.raiders.every(r=>r.spec.chases||r.st==='ko'))for(const r of SG.raiders)if(r.spec.chases&&r.st!=='flee'&&r.st!=='ko'&&r.st!=='stun')flee(r);
  if(!SG.queue.length&&!SG.raiders.length){if(SG.fires.length){SG.fires=[];L.ltoast('The guide bots put out the last fire.',2200)}if(SG.wave>=R.SIEGE_WAVES){endSiege(false);return}SG.ph='break';SG.t=R.SIEGE_BREAK_SECONDS;L.ltoast('Wave '+SG.wave+' is over. '+R.SIEGE_BREAK_SECONDS+' seconds to the next one.',2600);setTimeout(()=>{if(SG.ph==='break')breakPanel()},700)}}
 SG.raiders=SG.raiders.filter(r=>stepRaider(r,d));stepProj(d);stepFires(d);stepPlayer(d);stepGuides(d);render();hudT-=d;if(hudT<=0){hudT=.25;hud()}};
window.SIEGE={state:SG,start:startSiege,choose:choosePanel,throwBook,splash,end:endSiege,hit:(i)=>{const r=SG.raiders[i||0];if(r)hit(r,{x:0,z:1},false);return r&&r.st},skipTo:(w)=>{SG.wave=Math.max(0,Math.min(R.SIEGE_WAVES,w)-1);SG.queue=[];SG.raiders=[];SG.ph='break';SG.t=R.SIEGE_BREAK_SECONDS;breakPanel()},
 steal:(n)=>{for(const s of SG.shelves){if(n<=0)break;const r=R.stealBooks(SG.shelves,s.id,n);SG.shelves=r.shelves;n-=r.taken;showShelf(s.id)}hud()},tally,finish:()=>endSiege(false)};
})();
