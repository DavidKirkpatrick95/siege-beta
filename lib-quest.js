(function(){
const WING_RELIGHT_SHELVES=5;
const LIBRARY_WINGS=[{id:'stacks',name:'the Genre Stacks'},{id:'fire',name:'the Fireplace lounge'},{id:'music',name:'the Music room'},{id:'kitchen',name:'the Kitchen'},{id:'cellar',name:'the hidden reading cellar'},{id:'cata',name:'the catacomb archive'},{id:'curators',name:"the Curators' Gallery"}];
const FINAL_WING='curators';
const CARD_ROOMS=['the Grand Hall','the Fireplace lounge','the Music room','the Genre Stacks','the Kitchen','the Reading nooks',"the Curators' Gallery",'the Map room','the Overlook','the Observatory','the hidden reading cellar','the catacomb archive','the Whispering gallery','the Hedge Garden'];
const CARD_SECRETS=['red-book','fire-case','cookbook','piano','stacks-case','sconce','stuck-book','green-book','vault'];
const DAILY_SPOTS=[{id:'stacks-ring',area:'the Genre Stacks',riddle:'Where the shelves run in circles, one book lies flat.'},{id:'fire-hearth',area:'the Fireplace lounge',riddle:'Something is warming its pages by the fire.'},{id:'kitchen-oven',area:'the Kitchen',riddle:'A book that smells of bread is hiding near the oven.'},{id:'music-piano',area:'the Music room',riddle:'It sleeps where the notes are played.'},{id:'nooks-window',area:'the Reading nooks',riddle:'It waits on a window seat, as if someone just left.'},{id:'map-table',area:'the Map room',riddle:'It lies on the shelf behind the map.'},{id:'overlook-rail',area:'the Overlook',riddle:'It is watching the dragons from the rail.'},{id:'cellar-candles',area:'the hidden reading cellar',riddle:'Below the hearth, among the candles.'},{id:'cata-pillars',area:'the catacomb archive',riddle:'Deep under the stacks, between the pillars.'},{id:'garden-hedge',area:'the Hedge Garden',riddle:'The hedges are hiding it today.'},{id:'tower-top',area:'the Observatory',riddle:'It is at the top of the tower, beside the telescope.'}];
const DAILY_TITLES=['The Odyssey','Meditations','Walden','Jane Eyre','Treasure Island','Moby Dick','Frankenstein','Don Quixote','Emma','The Time Machine','Robinson Crusoe','The Republic'];
const SEALED_TREASURES=['A sealed brass compass','A sealed glass inkwell','A sealed silver bookmark','A sealed wax-stamped letter','A sealed pocket globe','A sealed lantern of green glass','A sealed carved chess knight','A sealed star chart'];
const DESK_LAMPS=['Brass lamp',"Green banker's lamp",'Candle lantern'];
const DESK_RUGS=['Red and gold rug','Plum rug','Teal rug'];
const LANTERN_NEAR_M=2,LANTERN_FAR_M=60;
const WING_IDS=LIBRARY_WINGS.map(w=>w.id);
const whole=n=>typeof n==='number'&&Number.isFinite(n)&&n>0?Math.floor(n):0;
const strings=l=>Array.isArray(l)?l.filter(s=>typeof s==='string'&&s.length>0):[];
const unique=l=>l.filter((s,i)=>l.indexOf(s)===i);
const isWing=id=>typeof id==='string'&&WING_IDS.includes(id);
const shelvesToRelight=c=>Math.min(WING_RELIGHT_SHELVES,Math.max(1,whole(c)));
const wingLit=(r,c)=>whole(r)>=shelvesToRelight(c);
const finalWingOpens=lw=>{const lit=strings(lw);return WING_IDS.filter(w=>w!==FINAL_WING).every(w=>lit.includes(w))};
function readLight(raw){const o=raw&&typeof raw==='object'?raw:{};const relit=unique(strings(o.relit).filter(s=>isWing(s.split(':')[0])&&s.split(':')[0]!==FINAL_WING&&s.includes(':')));const wings=unique(strings(o.wings).filter(w=>isWing(w)));return{relit,wings}}
const relitIn=(s,w)=>s.relit.filter(x=>x.startsWith(w+':')).length;
function relightShelf(stateIn,sectionId,count){const state=readLight(stateIn);if(typeof sectionId!=='string')return{state,sectionNew:false,wingNew:false};const wing=sectionId.split(':')[0]||'';
 if(!isWing(wing)||wing===FINAL_WING||!sectionId.includes(':')||sectionId.endsWith(':'))return{state,sectionNew:false,wingNew:false};if(state.relit.includes(sectionId))return{state,sectionNew:false,wingNew:false};
 const relit=[...state.relit,sectionId];let wings=state.wings,wingNew=false;if(!wings.includes(wing)&&wingLit(relit.filter(s=>s.startsWith(wing+':')).length,count)){wings=[...wings,wing];wingNew=true}
 if(wingNew&&!wings.includes(FINAL_WING)&&finalWingOpens(wings))wings=[...wings,FINAL_WING];return{state:{relit,wings},sectionNew:true,wingNew}}
const stampId=(k,key)=>k+':'+key;
const cardCatalogue=()=>[...CARD_ROOMS.map(key=>({id:stampId('room',key),kind:'room',key})),...CARD_SECRETS.map(key=>({id:stampId('secret',key),kind:'secret',key})),...WING_IDS.map(key=>({id:stampId('wing',key),kind:'wing',key}))];
const CAT_IDS=cardCatalogue().map(c=>c.id);
function isDateKey(k){if(typeof k!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(k))return false;const [y,m,d]=k.split('-').map(Number),t=new Date(Date.UTC(y,m-1,d));return t.getUTCFullYear()===y&&t.getUTCMonth()===m-1&&t.getUTCDate()===d}
const isStamp=id=>typeof id==='string'&&(CAT_IDS.includes(id)||(id.startsWith('daily:')&&isDateKey(id.slice(6))));
function addStamp(card,id){const l=unique(strings(card).filter(isStamp));if(typeof id!=='string'||!isStamp(id)||l.includes(id))return l;return[...l,id]}
function cardProgress(card){const l=unique(strings(card).filter(isStamp)),got=k=>l.filter(s=>s.startsWith(k+':')).length;return{room:{got:got('room'),total:CARD_ROOMS.length},secret:{got:got('secret'),total:CARD_SECRETS.length},wing:{got:got('wing'),total:WING_IDS.length},daily:got('daily')}}
function localDateKey(ms,tz){if(typeof ms!=='number'||!Number.isFinite(ms))return null;const sh=typeof tz==='number'&&Number.isFinite(tz)?tz:0,d=new Date(ms-sh*60000);if(!Number.isFinite(d.getTime()))return null;return d.toISOString().slice(0,10)}
function dateSeed(key,salt){if(!isDateKey(key))return 0;let h=2166136261;const s=key+'|'+String(salt==null?'':salt);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}h^=h>>>15;h=Math.imul(h,2246822507)>>>0;h^=h>>>13;return h>>>0}
function dailyHiddenBook(k){if(!isDateKey(k))return null;const spot=DAILY_SPOTS[dateSeed(k,'spot')%DAILY_SPOTS.length],title=DAILY_TITLES[dateSeed(k,'title')%DAILY_TITLES.length];if(!spot||!title)return null;return{date:k,spot:spot.id,area:spot.area,riddle:spot.riddle,title}}
function lanternWarmth(d){if(typeof d!=='number'||Number.isNaN(d))return 0;if(d<=LANTERN_NEAR_M)return 1;if(d>=LANTERN_FAR_M)return 0;const t=1-(d-LANTERN_NEAR_M)/(LANTERN_FAR_M-LANTERN_NEAR_M);return Math.round(t*t*1000)/1000}
function dailyTreasure(k,size,salt){const n=whole(size);if(!n||!isDateKey(k))return-1;return dateSeed(k,'treasure|'+(salt==null?'daily':salt))%n}
function sealedTreasureName(k,salt){const i=isDateKey(k)?dateSeed(k,'sealed|'+(salt==null?'daily':salt))%SEALED_TREASURES.length:0;return SEALED_TREASURES[i]||SEALED_TREASURES[0]}
const deskChoice=(i,o)=>{const n=typeof i==='number'&&Number.isInteger(i)?i:0;return n>=0&&n<o.length?n:0};
const wpm=(wordCount,seconds)=>!(wordCount>0)||!(seconds>0)?0:Math.round(wordCount/(seconds/60));
window.LIBRARY_PLAY={wpm,WING_RELIGHT_SHELVES,LIBRARY_WINGS,FINAL_WING,CARD_ROOMS,CARD_SECRETS,DAILY_SPOTS,DAILY_TITLES,SEALED_TREASURES,DESK_LAMPS,DESK_RUGS,LANTERN_NEAR_M,LANTERN_FAR_M,isWing,shelvesToRelight,wingLit,finalWingOpens,readLight,relitIn,relightShelf,stampId,cardCatalogue,isDateKey,isStamp,addStamp,cardProgress,localDateKey,dateSeed,dailyHiddenBook,lanternWarmth,dailyTreasure,sealedTreasureName,deskChoice};
})();
(function(){
const L=window.LIB,Q=window.LIBRARY_PLAY;if(!L||!window.THREE)return;
const QS=new URLSearchParams(location.search),TZ=new Date().getTimezoneOffset();
const today=()=>Q.localDateKey(Date.now(),TZ);
const KEY='rm-lib-play';
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'null');return v&&typeof v==='object'?v:{}}catch(e){return{}}};
const S=L.QS=Object.assign({v:1,light:{relit:[],wings:[]},card:[],found:[],daily:{},treasures:[],desk:{claimed:null,lamp:0,rug:0},banners:0,siege:null},load());
S.light=Q.readLight(S.light);S.card=Q.addStamp(S.card,null);S.found=Array.isArray(S.found)?S.found.filter(n=>typeof n==='string'):[];S.treasures=Array.isArray(S.treasures)?S.treasures.filter(t=>t&&typeof t==='object'):[];
S.desk=Object.assign({claimed:null,lamp:0,rug:0},S.desk&&typeof S.desk==='object'?S.desk:{});S.desk.lamp=Q.deskChoice(S.desk.lamp,Q.DESK_LAMPS);S.desk.rug=Q.deskChoice(S.desk.rug,Q.DESK_RUGS);S.banners=Math.max(0,Math.floor(+S.banners||0));if(!S.daily||typeof S.daily!=='object')S.daily={};
L.qSave=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
if(QS.get('fresh')==='1'){try{localStorage.removeItem(KEY)}catch(e){}location.replace(location.pathname+'?'+[...QS].filter(([k])=>k!=='fresh').map(([k,v])=>k+'='+v).join('&'));}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const css=document.createElement('style');css.textContent=`#qm{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,94vw);max-height:90vh;overflow:auto;padding:12px 14px;z-index:6;touch-action:pan-y;font-size:14px}
#qm h3{font-family:Georgia,serif;font-size:20px;margin:0 0 4px}#qm .lv{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#1f5a66}#qm p{margin:0 0 8px}#qm .note{font-size:12px;opacity:.75}
#qm .btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#qm .btns button,#qm .opt{padding:6px 12px;font-size:13px;border-radius:8px}#qm .g{background:#efe2c4}#qm .opt{display:block;width:100%;text-align:left;margin:6px 0;background:#fff8e6}#qm button[disabled]{background:#efe2c4;opacity:.55;box-shadow:none}
#qm .read{font:16px/1.55 Georgia,serif;background:#fbf3df;border:2px solid #0f2a33;border-radius:8px;padding:10px 12px;margin:8px 0;user-select:text;-webkit-user-select:text}
#qm .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px;margin:6px 0 10px}#qm .st{border:2px dashed rgba(15,42,51,.35);border-radius:50%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;text-align:center;font:600 10.5px/1.2 Inter,system-ui,sans-serif;padding:8px;color:rgba(15,42,51,.5)}
#qm .st.on{border:3px double #a63a2a;color:#a63a2a;background:rgba(217,164,65,.18);transform:rotate(-6deg);font-family:Georgia,serif;font-weight:700}#qm h4{margin:8px 0 2px;font:700 13px Georgia,serif}
#qm .row{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}#qm .row button{padding:4px 10px;font-size:12px;border-radius:8px;background:#fff8e6}#qm .row button.on{background:#d9a441}#qm ul{margin:4px 0 8px;padding-left:18px}
#qlan{position:fixed;left:50%;transform:translateX(-50%);bottom:128px;display:flex;align-items:center;gap:8px;padding:3px 10px 3px 4px;font-size:12px;font-weight:700;max-width:min(560px,80vw);pointer-events:none;z-index:2}#qlan span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#qlan i{flex:0 0 28px;height:34px;display:block;position:relative}#qlan i:before{content:"";position:absolute;left:8px;top:0;width:12px;height:5px;border:2px solid #0f2a33;border-bottom:0;border-radius:6px 6px 0 0}
#qlan i:after{content:"";position:absolute;left:4px;top:5px;width:16px;height:22px;border:2px solid #0f2a33;border-radius:5px;background:var(--lw,#5a4c3c);box-shadow:0 0 var(--lg,0px) var(--lg2,0px) rgba(255,190,90,.85)}
body.phone #qlan{bottom:52px}body.compact:not(.phone) #qlan{bottom:70px}`;document.head.appendChild(css);
const QM=document.createElement('div');QM.id='qm';QM.className='card';QM.hidden=true;document.body.appendChild(QM);
let qOn=null,qClick=null,qLock=false;
L.qOpen=function(kind,html,onClick,lock){qOn=kind;qClick=onClick||null;qLock=!!lock;for(const k in keys)keys[k]=false;document.exitPointerLock&&document.exitPointerLock();QM.innerHTML=html;QM.hidden=false;QM.scrollTop=0};
L.qSet=html=>{QM.innerHTML=html;QM.scrollTop=0};L.qKind=()=>qOn;
L.qClose=function(){if(!qOn)return;qOn=null;qClick=null;qLock=false;QM.hidden=true;QM.innerHTML=''};
QM.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b||b.disabled)return;const a=b.dataset.q;if(a==='close'){L.qClose();return}if(qClick)qClick(a)});
const m0=L.modal;L.modal=()=>m0()||!!qOn;
const k0=L.key;L.key=function(e){if(qOn){const c=e.code;if((c==='Escape'||c==='KeyE')&&!qLock){L.qClose();return true}if(/^Digit[1-9]$/.test(c)){const bs=QM.querySelectorAll('[data-q]:not([disabled])'),q=bs[+c.slice(5)-1];if(q)q.click()}return true}return k0(e)};
const u0=L.use;L.use=function(){if(qOn){if(!qLock)L.qClose();return true}return u0()};
const P_=()=>P;
let atlas=null;const PLQ=[];
L.qPlaque=(t,sub,x,y,z,nx,nz,w,h,o)=>PLQ.push({t,sub,x,y,z,nx,nz,w,h,o:o||{}});
function mountPlaques(){if(atlas||!PLQ.length)return;const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const c=cv.getContext('2d'),p=[],n=[],uv=[];
 PLQ.forEach((q,i)=>{const x0=(i%2)*512,y0=Math.floor(i/2)*96;if(y0+96>1024)return;c.save();c.translate(x0,y0);c.fillStyle=q.o.bg||C.ink;c.fillRect(0,0,512,96);c.strokeStyle=q.o.edge||C.gold;c.lineWidth=5;c.strokeRect(6,6,500,84);c.fillStyle=q.o.fg||C.ivory;c.textAlign='center';c.textBaseline='middle';
  if(q.sub){L.fit(c,q.t,36,470,'bold #px Georgia,serif');c.fillText(q.t,256,34);c.fillStyle=q.o.sub||C.gold;L.fit(c,q.sub,22,470,'600 #px Inter,system-ui,sans-serif');c.fillText(q.sub,256,70)}else{L.fit(c,q.t,40,470,'bold #px Georgia,serif');c.fillText(q.t,256,50)}c.restore();
  const u0=x0/1024+.001,u1=(x0+512)/1024-.001,v0=1-(y0+96)/1024+.0005,v1=1-y0/1024-.0005,rx=q.nz,rz=-q.nx,hw=q.w/2,hh=q.h/2,Pq=[[q.x-rx*hw,q.y-hh,q.z-rz*hw,u0,v0],[q.x+rx*hw,q.y-hh,q.z+rz*hw,u1,v0],[q.x+rx*hw,q.y+hh,q.z+rz*hw,u1,v1],[q.x-rx*hw,q.y+hh,q.z-rz*hw,u0,v1]];
  for(const k of[0,1,2,0,2,3]){p.push(Pq[k][0]+q.nx*.012,Pq[k][1],Pq[k][2]+q.nz*.012);n.push(q.nx,0,q.nz);uv.push(Pq[k][3],Pq[k][4])}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));const tx=new T.CanvasTexture(cv);tx.anisotropy=renderer.capabilities.getMaxAnisotropy();
 atlas=new T.Mesh(g,new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));atlas.frustumCulled=false;scene.add(atlas)}
L.qMesh=function(fn,room){const b=new Batch();into(b,fn);if(!b.p.length)return null;const m=new T.Mesh(geoOf(b,true),toon({batch:1}));scene.add(m);if(room&&L.R[room])L.R[room].im.push(m);if(L.tier!=='low'){const o=new T.Mesh(m.geometry,inkMat({batch:1}));scene.add(o);if(room&&L.R[room])L.R[room].im.push(o);m.userData.ink=o}return m};
L.qFree=function(x,z,r){r=r||.5;if(!blocked(x,z,r))return[x,z];for(let k=1;k<14;k++)for(let a=0;a<12;a++){const q=a/12*Math.PI*2,nx=x+Math.cos(q)*k*.35,nz=z+Math.sin(q)*k*.35;if(!blocked(nx,nz,r))return[nx,nz]}return[x,z]};
const chord=(fs,v)=>{if(!L.ac())return;fs.forEach((f,i)=>L.note(f,i*.09,1.6,v||.5))};L.qChord=chord;
const SECT=L.SECT={},WSEC={},SROOMS=['stacks','fire','music','kitchen','cellar','cata','nooks'];const MESH=new Map();
function buildSections(){for(const id of SROOMS){const r=L.R[id];if(!r)continue;WSEC[id]=[];r.faces.forEach((f,fi)=>{const ns=Math.max(1,Math.round(f.len/2.2)),sl=f.len/ns;for(let s=0;s<ns;s++){const lat=-f.len/2+sl*(s+.5),sec={id:id+':'+fi+'-'+s,wing:id,f,lat0:lat-sl/2,lat1:lat+sl/2,x:f.x+f.tx*lat,y:f.y,z:f.z+f.tz*lat,nx:f.nx,nz:f.nz,parts:new Map(),n:0,maxD:0};WSEC[id].push(sec);SECT[sec.id]=sec}});
  for(const m of r.im){if(!m.isInstancedMesh||!m.instanceColor||!m.material.defines||!m.material.defines.SPINE)continue;const A=m.instanceMatrix.array;if(!MESH.has(m))MESH.set(m,{orig:Float32Array.from(m.instanceColor.array),mat:Float32Array.from(A)});
   for(let i=0;i<m.count;i++){const px=A[i*16+12],py=A[i*16+13],pz=A[i*16+14];let best=null,bd=.5;for(const sec of WSEC[id]){const f=sec.f;if(Math.abs(py-f.y)>2.6)continue;const rx=px-f.x,rz=pz-f.z,dn=Math.abs(rx*f.nx+rz*f.nz);if(dn>=bd)continue;const lat=rx*f.tx+rz*f.tz;if(lat<sec.lat0-.05||lat>sec.lat1+.05)continue;bd=dn;best=sec}
    if(best){let pt=best.parts.get(m);if(!pt){pt={idx:[],d:[]};best.parts.set(m,pt)}const lat=(px-best.f.x)*best.f.tx+(pz-best.f.z)*best.f.tz,d=Math.max(0,(lat-best.lat0)/(best.lat1-best.lat0))*.45+(py-best.f.y+1.3)*.08;pt.idx.push(i);pt.d.push(d);best.n++;best.maxD=Math.max(best.maxD,d)}}}
  WSEC[id]=WSEC[id].filter(s=>{if(s.n)return true;delete SECT[s.id];return false})}}
L.WSEC=WSEC;
const DIM=[.06,.05,.045];
function paint(sec,k){for(const [m,pt] of sec.parts){const O=MESH.get(m).orig,a=m.instanceColor.array;for(let j=0;j<pt.idx.length;j++){const i=pt.idx[j]*3;for(let c=0;c<3;c++)a[i+c]=k?O[i+c]:O[i+c]*.16+DIM[c]}m.instanceColor.needsUpdate=true}}
const ANIM=[];
function sweep(sec,delay){ANIM.push({sec,t:-(delay||0)})}
function animStep(dt){for(let q=ANIM.length-1;q>=0;q--){const an=ANIM[q];an.t+=dt;if(an.t<0)continue;const sec=an.sec;for(const [m,pt] of sec.parts){const O=MESH.get(m).orig,a=m.instanceColor.array;for(let j=0;j<pt.idx.length;j++){const i=pt.idx[j]*3,k=Math.max(0,Math.min(1,(an.t-pt.d[j])/.9));for(let c=0;c<3;c++){const dim=O[i+c]*.16+DIM[c],fl=[1.25,1.05,.6][c];a[i+c]=k<.45?dim+(fl-dim)*(k/.45):fl+(O[i+c]-fl)*((k-.45)/.55)}}m.instanceColor.needsUpdate=true}if(an.t>sec.maxD+1){paint(sec,1);ANIM.splice(q,1)}}}
L.qShow=function(sec,frac){for(const [m,pt] of sec.parts){const M=MESH.get(m).mat,A=m.instanceMatrix.array,keep=Math.round(pt.idx.length*Math.max(0,Math.min(1,frac)));for(let j=0;j<pt.idx.length;j++){const i=pt.idx[j]*16;if(j<keep)for(let c=0;c<16;c++)A[i+c]=M[i+c];else{for(let c=0;c<16;c++)A[i+c]=0}}m.instanceMatrix.needsUpdate=true}};
const isLitWing=w=>S.light.wings.includes(w);
const dimWing=w=>Q.isWing(w)&&!isLitWing(w);
L.qDimWing=dimWing;L.qWingName=w=>(Q.LIBRARY_WINGS.find(x=>x.id===w)||{name:w==='nooks'?'the Reading nooks':w}).name;
function applyDim(){for(const id in WSEC){const lit=!dimWing(id);for(const sec of WSEC[id])paint(sec,lit||S.light.relit.includes(sec.id))}}
const WCEN={stacks:[0,3,-59],fire:[-24.5,2.5,24.5],music:[22.5,2.5,24.5],kitchen:[-33,2.5,-64],cellar:[-24,-6,24.5],cata:[0,-5,-59],curators:[30,2.5,-64]};
function burst(sec){const g=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffd27a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));g.position.set(sec.x+sec.nx*.3,sec.y,sec.z+sec.nz*.3);g.renderOrder=6;scene.add(g);FX.push({g,t:0});L.dust(sec.x+sec.nx*.4,sec.y-.6,sec.z+sec.nz*.4,12,'#ffd27a')}
const FX=[];function fxStep(dt){for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t+=dt;const k=f.t/1.6;f.g.scale.setScalar(1+k*4);f.g.material.opacity=Math.max(0,.9*(1-k));if(k>=1){scene.remove(f.g);f.g.material.dispose();FX.splice(i,1)}}}
function stamp(id,quiet){const nx=Q.addStamp(S.card,id);if(nx.length===S.card.length)return false;S.card=nx;L.qSave();drawMap();if(!quiet){const k=id.split(':')[0],key=id.slice(k.length+1),nm=k==='secret'?'a secret':k==='wing'?L.qWingName(key)+' relit':k==='daily'?"today's hidden book":key;L.ltoast('Library card stamped: '+nm,2600);L.ac()&&(L.note(784,0,.5,.25),L.note(1047,.08,.6,.2))}return true}
L.qStamp=stamp;
function relight(secId){const sec=SECT[secId];if(!sec)return null;const wing=sec.wing;if(!Q.isWing(wing)){toast('The Reading nooks are already lit.');return null}if(isLitWing(wing))return{already:true};
 const r=Q.relightShelf(S.light,secId,WSEC[wing].length);if(!r.sectionNew)return{already:true};S.light=r.state;L.qSave();sweep(sec,0);burst(sec);chord([523.3,659.3,784],.35);
 const need=Q.shelvesToRelight(WSEC[wing].length),got=Q.relitIn(S.light,wing);log('Library','A shelf in '+L.qWingName(wing)+' is lit again, '+Math.min(got,need)+' of '+need);
 if(r.wingNew)setTimeout(()=>wingBeat(wing),900);drawMap();return{got,need,wingNew:r.wingNew}}
L.qRelight=relight;
function wingBeat(wing){stamp('wing:'+wing,true);const c=WCEN[wing]||[0,2,0],here=String(L.cur).split('|').includes(wing);
 const secs=WSEC[wing]||[];secs.forEach(s=>{if(!S.light.relit.includes(s.id))sweep(s,Math.min(2.2,Math.hypot(s.x-P.x,s.z-P.z)*.06))});chord([392,493.9,587.3,784],.55);setTimeout(()=>chord([523.3,659.3,784,1046.5],.45),500);
 if(here)L.reveal({x:c[0],y:c[1],z:c[2],dur:2.2});L.ltoast(L.qWingName(wing).replace(/^the /,'The ')+' is lit again.',4200);log('Library',L.qWingName(wing)+' is lit again');
 if(S.light.wings.includes(Q.FINAL_WING)&&!S.card.includes('wing:'+Q.FINAL_WING))setTimeout(()=>{stamp('wing:'+Q.FINAL_WING,true);L.reveal({x:37.3,y:2.7,z:-64,view:[29.5,0,-58],dur:3.4,msg:"The Curators' Gallery has reopened. Every wing is lit."});chord([392,523.3,659.3,784,1046.5],.6)},here?3200:600);drawMap()}
L.qWingBeat=wingBeat;
let dimV=0,ambOn=false,dimMsg=null;
function wingHere(){const ids=String(L.cur).split('|');for(const id of ids)if(Q.isWing(id))return id;return null}
const MAPR={stacks:[-21.5,21.5,-78,-40],fire:[-34,-15,16,33],music:[15,30,16,33],kitchen:[-44.5,-22.3,-78,-51.3],curators:[22.3,37.5,-78,-49],nooks:[-44.5,-22.3,-50.5,-40],maproom:[22.3,37.5,-48.2,-40],hall:[-14,14,-32,32],overlook:[4.4,19.6,-93.6,-78.4],cellar:[-33,-16,17,32],cata:[-19,19,-76,-42],garden:[-30,30,36,40],towerB:[34,44,-88,-78]};
const MAPN={stacks:'the Genre Stacks',fire:'the Fireplace lounge',music:'the Music room',kitchen:'the Kitchen',curators:"the Curators' Gallery",nooks:'the Reading nooks',maproom:'the Map room',hall:'the Grand Hall',overlook:'the Overlook',cellar:'the hidden reading cellar',cata:'the catacomb archive',garden:'the Hedge Garden',towerB:'the Observatory'};
let base0=null;
function drawMap(){if(!L.mapCv)return;const c=L.mapCv.getContext('2d');if(!base0)base0=c.getImageData(0,0,512,320);c.putImageData(base0,0,0);c.save();c.beginPath();c.rect(9,9,494,302);c.clip();
 for(const k in MAPR){const [x0,x1,z0,z1]=MAPR[k],a=L.mapXY(x0,z0),b=L.mapXY(x1,z1),w=b[0]-a[0],h=b[1]-a[1],found=S.found.includes(MAPN[k]),wing=Q.isWing(k),under=k==='cellar'||k==='cata';if(under&&!found)continue;
  if(wing&&!isLitWing(k)){c.fillStyle='rgba(28,22,18,.5)';c.fillRect(a[0],a[1],w,h);c.strokeStyle='rgba(15,42,51,.5)';c.lineWidth=1;for(let q=-h;q<w;q+=6){c.beginPath();c.moveTo(a[0]+Math.max(0,q),a[1]+Math.max(0,-q));c.lineTo(a[0]+Math.min(w,q+h),a[1]+Math.min(h,h-(q+h-Math.min(w,q+h))));c.stroke()}
   const lit=Q.relitIn(S.light,k);for(let i=0;i<Math.min(lit,5);i++){c.beginPath();c.arc(a[0]+6+i*9,a[1]+h-7,3.4,0,7);c.fillStyle='#ffd27a';c.fill()}}
  else if(wing||found){const g=c.createRadialGradient(a[0]+w/2,a[1]+h/2,2,a[0]+w/2,a[1]+h/2,Math.max(w,h)*.7);g.addColorStop(0,'rgba(255,214,140,.55)');g.addColorStop(1,'rgba(255,214,140,.08)');c.fillStyle=g;c.fillRect(a[0],a[1],w,h)}
  else{c.fillStyle='rgba(230,210,164,.75)';c.fillRect(a[0],a[1],w,h)}
  if(under){c.setLineDash([5,4]);c.strokeStyle=C.ink;c.lineWidth=1.5;c.strokeRect(a[0],a[1],w,h);c.setLineDash([])}}
 c.restore();
 if(DB&&!S.daily.found&&DB.spot){const sp=SPOT[DB.spot];if(sp){const q=L.mapXY(sp.x,sp.z);c.font='bold 16px Georgia,serif';c.fillStyle=C.red;c.textAlign='center';c.fillText('?',q[0],q[1]+5)}}
 L.mapBase=c.getImageData(0,0,512,320);L.mapTex.needsUpdate=true}
L.qDrawMap=()=>drawMap();
const SAMPLE_READ=['Atomic Habits','Deep Work','Meditations','The Hobbit','Dune','Sapiens','Walden','Emma','Treasure Island','Frankenstein','Mindset','Range'];
const RELIC_KINDS=['lighthouse','volcano','temple-ruins','stone-fort','jungle-waterfall','rock-arch','doodle-park','shipwreck','twin-peaks','observatory','windmill','pagoda','giant-tree','skull-rock','ice','library-tower','colossus','market-harbour','stone-circle','treasure'];
function relicKit(){const kit=window.TREASURE_KIT;if(!kit)return[];let a;try{a=JSON.parse(localStorage.getItem('rm-relics'));if(!Array.isArray(a))a=[]}catch(e){a=[]}const isl=kit.catalogue.map((c,i)=>c.group==='islands'?i:-1).filter(i=>i>=0);if(!isl.length)return[];const out=new Set();
 for(const r of a){if(typeof r!=='string')continue;const m=/^([a-z-]+):([0-2])$/.exec(r);if(!m)continue;const ki=m[1]==='stilt-village'?6:RELIC_KINDS.indexOf(m[1]);if(ki<0)continue;out.add(isl[(ki*3+ +m[2])%isl.length])}return[...out]}
L.qTreasure=function(salt){const d=today(),kit=window.TREASURE_KIT;let t;if(kit&&kit.catalogue&&kit.catalogue.length){const i=Q.dailyTreasure(d,kit.catalogue.length,salt);t={k:'kit',i,n:kit.catalogue[i].name}}else t={k:'named',n:Q.sealedTreasureName(d,salt)};S.treasures.push(t);L.qSave();buildDesk();return t};
const DESKS=[{x:-33.5,z:-49.75},{x:-28.4,z:-49.75}];let deskG=null,deskDyn=[];
function buildDeskStatic(){L.qMesh(()=>{for(const d of DESKS){at(d.x,0,d.z,0,()=>{box(1.6,.08,.72,0,.78,0,C.wood,3);box(1.5,.1,.62,0,.7,0,C.woodD,3);for(const sx of[-.72,.72])for(const sz of[-.28,.28])box(.08,.7,.08,sx,.35,sz,C.woodD,3);
   box(1.6,.9,.08,0,1.27,-.33,C.woodD,3);box(1.6,.05,.26,0,1.25,-.22,C.wood,3);box(1.6,.06,.28,0,1.7,-.21,C.wood,3);for(const sx of[-.78,.78])box(.06,.9,.28,sx,1.27,-.21,C.wood,3);box(.6,.4,.55,0,.22,.85,C.woodD,3);box(.62,.06,.58,0,.46,.85,C.red)});L.cir('g',d.x,d.z,.85)}},'nooks')}
const TMP=[];
function clearDyn(){for(const o of deskDyn){scene.remove(o);const R=L.R.nooks;const i=R.im.indexOf(o);if(i>=0)R.im.splice(i,1)}deskDyn=[]}
function addDyn(o){scene.add(o);L.R.nooks.im.push(o);deskDyn.push(o);o.visible=L.vis.has('nooks');return o}
const LAMPC=[[1,.72,.42],[.85,.92,.6],[1,.6,.3]],RUGC=[['#a63a2a','#d9a441'],['#5e1150','#d9a441'],['#1f5a66','#efe2c4']],rugT={};
function buildDesk(){clearDyn();const di=S.desk.claimed;if(di==null||!DESKS[di]){if(L.R.nooks.lights)L.R.nooks.lights[2]=undefined;return}const d=DESKS[di];
 const bk=new T.InstancedMesh(new T.BoxGeometry(1,1,1),toon({}),SAMPLE_READ.length);SAMPLE_READ.forEach((t,i)=>{dummy.position.set(d.x-.7+i*.115,1.42,d.z-.24);dummy.rotation.set(0,0,i%5===4?.12:0);dummy.scale.set(.09,.28+((i*37)%7)*.012,.2);dummy.updateMatrix();bk.setMatrixAt(i,dummy.matrix);bk.setColorAt(i,tc.set(['#a63a2a','#1f5a66','#2f6b55','#d9a441','#5e1150','#3c3a6b','#7a4f2e'][i%7]))});addDyn(bk);
 const lb=new Batch(),li=S.desk.lamp,lx=d.x+.55,lz=d.z-.05;into(lb,()=>{if(li===0){cyl(.12,.14,.04,lx,.84,lz,C.gold,0,10);cyl(.02,.02,.42,lx,1.05,lz,C.gold,0,6);cyl(.07,.16,.16,lx,1.28,lz,C.gold,0,10)}else if(li===1){box(.3,.04,.16,lx,.84,lz,C.gold);cyl(.02,.02,.32,lx,1.0,lz,C.gold,0,6);box(.36,.08,.16,lx,1.18,lz,C.green,0,.25,0,0)}else{box(.16,.04,.16,lx,.84,lz,C.iron);for(const sx of[-.07,.07])for(const sz of[-.07,.07])box(.02,.26,.02,lx+sx,.99,lz+sz,C.iron);box(.18,.04,.18,lx,1.14,lz,C.iron);cyl(.03,.03,.12,lx,.92,lz,C.ivory,0,6)}});
 addDyn(new T.Mesh(geoOf(lb,true),toon({batch:1})));const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:li===1?'#e8ffc0':'#ffd27a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.75}));gl.position.set(lx,1.12,lz);gl.scale.setScalar(1.3);addDyn(gl);
 L.R.nooks.lights[2]=[lx,1.3,lz,.75,...LAMPC[li]];
 const rk=S.desk.rug;if(!rugT[rk])rugT[rk]=rugTex(300,200,RUGC[rk][0],RUGC[rk][1]);const rug=flat(2.4,1.6,rugT[rk],d.x,.02,d.z+.75);rug.rotation.x=-Math.PI/2;scene.remove(rug);addDyn(rug);
 const items=relicKit().concat(S.treasures.filter(t=>t.k==='kit').map(t=>t.i)).slice(-5),named=S.treasures.filter(t=>t.k!=='kit').length,kit=window.TREASURE_KIT;
 items.forEach((ix,k)=>{let o=null;try{o=kit.build(ix);bake({group:o,setPose(){},update(){}})}catch(e){o=null}if(!o)return;const h=new T.Group();h.add(o);h.scale.setScalar(.2);h.position.set(d.x-.62+k*.26,.84,d.z+.12);h.rotation.y=k*.7;addDyn(h)});
 for(let k=0;k<Math.min(3,named);k++){const b=solo(new T.BoxGeometry(.16,.12,.12),C.woodL,1);b.position.set(d.x+.2-k*.2,.88,d.z+.22);const s=solo(new T.CylinderGeometry(.035,.035,.02,10),C.red,0);s.rotation.x=Math.PI/2;s.position.set(0,0,.065);b.add(s);addDyn(b)}
 if(S.banners>0){const cv=bannerTex(C.red,1),m=new T.Mesh(new T.PlaneGeometry(.7,1.75),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,side:T.DoubleSide}));m.position.set(d.x,2.75,d.z-.36);addDyn(m)}
 if(L.emberDesk)L.emberDesk(d,addDyn);
 if(L.applyVis)L.applyVis(true)}
L.qBuildDesk=()=>buildDesk();
function deskPanel(){const di=S.desk.claimed,relics=relicKit().length,tr=S.treasures;
 const h=`<div class="lv">Your reading desk</div><h3>Your desk in the Reading nooks</h3><p class="note">Your To read and Have read books come from a sample reader in this prototype.</p><h4>On its shelf: Have read</h4><p>${SAMPLE_READ.map(esc).join(', ')}.</p>
 <h4>On the desk</h4><p>${relics?relics+' island relic'+(relics>1?'s':'')+' from your raids':'No island relics yet. Win a raid to bring one home.'}${tr.length?'. Found in the library: '+tr.map(t=>esc(t.n)).join(', '):''}.</p>${S.banners?'<p>Siege banners won: '+S.banners+'</p>':''}${L.emberLine?L.emberLine():''}
 <h4>Lamp</h4><div class="row">${Q.DESK_LAMPS.map((n,i)=>`<button data-q="lamp:${i}" class="${S.desk.lamp===i?'on':''}">${esc(n)}</button>`).join('')}</div>
 <h4>Rug</h4><div class="row">${Q.DESK_RUGS.map((n,i)=>`<button data-q="rug:${i}" class="${S.desk.rug===i?'on':''}">${esc(n)}</button>`).join('')}</div><div class="btns"><button class="g" data-q="close">Close<span class="dk"> (E)</span></button></div>`;
 L.qOpen('desk',h,a=>{const [k,v]=a.split(':');if(k==='lamp')S.desk.lamp=Q.deskChoice(+v,Q.DESK_LAMPS);else if(k==='rug')S.desk.rug=Q.deskChoice(+v,Q.DESK_RUGS);L.qSave();buildDesk();deskPanel()});void di}
L.qDeskPanel=deskPanel;
const cardBtn=()=>{const p=cardProgress();return p};function cardProgress(){return Q.cardProgress(S.card)}
L.qCard=function(){const p=cardProgress(),has=id=>S.card.includes(id);const sect=(title,kind,list,label,hide)=>`<h4>${title}: ${list.filter(k=>has(Q.stampId(kind,k))).length} of ${list.length}</h4><div class="grid">${list.map(k=>{const on=has(Q.stampId(kind,k));return`<div class="st${on?' on':''}">${on||!hide?esc(label(k)):'?'}</div>`}).join('')}</div>`;
 const dl=S.card.filter(s=>s.startsWith('daily:')).map(s=>s.slice(6)).slice(-7);
 L.qOpen('card',`<div class="lv">Your library card</div><h3>${S.card.length} stamps</h3><p class="note">A stamp for every room you walk into, every secret you open and every wing you light. The map table fills in the places you have found.</p>`+
  sect('Rooms','room',Q.CARD_ROOMS,k=>k.replace(/^the /,''),false)+sect('Secrets','secret',Q.CARD_SECRETS,k=>({'red-book':'The red book','fire-case':'The blue book','cookbook':'The cookbook','piano':'Five notes','stacks-case':'The candle sconce','sconce':'The iron lever','stuck-book':'The stuck book','green-book':'The green book','vault':'The vault'})[k]||k,true)+
  sect('Wings lit','wing',Q.LIBRARY_WINGS.map(w=>w.id),k=>L.qWingName(k).replace(/^the /,''),false)+`<h4>Hidden books found: ${p.daily}</h4><p class="note">${dl.length?dl.join(', '):'None yet. Follow the lantern.'}</p><div class="btns"><button class="g" data-q="close">Close<span class="dk"> (E)</span></button></div>`)};
void cardBtn;
const SPOT={'stacks-ring':{x:0,y:.07,z:-48.2,lv:'g',room:'stacks'},'fire-hearth':{x:-27.8,y:.72,z:24.5,lv:'g',room:'fire'},'kitchen-oven':{x:-29.2,y:.07,z:-75.4,lv:'g',room:'kitchen'},'music-piano':{x:22.5,y:.58,z:24.75,lv:'g',room:'music'},'nooks-window':{x:-43.9,y:.68,z:-45,lv:'g',room:'nooks'},'map-table':{x:26,y:1.94,z:-40.45,lv:'g',room:'maproom'},'overlook-rail':{x:13.5,y:.07,z:-91.4,lv:'g',room:'overlook'},'cellar-candles':{x:-20,y:L.YU+.07,z:24.5,lv:'u',room:'cellar'},'cata-pillars':{x:9,y:L.YU+.07,z:-67,lv:'u',room:'cata'},'garden-hedge':{x:0,y:.07,z:40,lv:'g',room:'garden'},'tower-top':{x:37,y:L.YT+.07,z:-81.6,lv:'t',room:'towerT'}};
let DB=null,dbM=null,LAN=null;
function setupDaily(){const d=today();DB=Q.dailyHiddenBook(d);if(!DB)return;if(S.daily.date!==d)S.daily={date:d,found:false};
 const gp=L.gardenObj&&L.gardenObj.portals&&L.gardenObj.portals.find(p=>p.id==='garden-centre');if(gp){const s=SPOT['garden-hedge'];s.x=gp.x+1.8;s.z=gp.z}
 const sp=SPOT[DB.spot];LAN=document.createElement('div');LAN.id='qlan';LAN.className='card';LAN.innerHTML='<i></i><span></span>';document.body.appendChild(LAN);LAN.hidden=true;
 if(!sp||S.daily.found)return drawLan();const g=new T.Group(),b=solo(new T.BoxGeometry(.42,.1,.56),'#3c3a6b',1),pg=solo(new T.BoxGeometry(.38,.07,.58),C.paper,0);pg.position.y=.01;b.add(pg);b.rotation.y=.6;g.add(b);
 const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffd27a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.7}));gl.scale.setScalar(1.2);gl.position.y=.2;g.add(gl);g.position.set(sp.x,sp.y+.05,sp.z);scene.add(g);if(L.R[sp.room])L.R[sp.room].im.push(g);dbM=g;
 L.pt({x:sp.x,z:sp.z,lv:sp.lv,reach:2,label:()=>'pick up the hidden book: '+DB.title,btn:'Take',on:()=>!S.daily.found,use:findDaily});drawLan()}
function findDaily(){if(S.daily.found)return;S.daily.found=true;L.qSave();if(dbM){dbM.visible=false;const R=L.R[SPOT[DB.spot].room];if(R){const i=R.im.indexOf(dbM);if(i>=0)R.im.splice(i,1)}scene.remove(dbM)}
 stamp('daily:'+DB.date,true);const t=L.qTreasure('daily');chord([523.3,659.3,784,1046.5],.55);L.dust(P.x,P.y+.6,P.z,16,'#ffd27a');log('You','found the hidden book: '+DB.title);
 L.qOpen('daily',`<div class="lv">Today's hidden book</div><h3>${esc(DB.title)}</h3><p>You found it in ${esc(DB.area)}. Tucked inside the cover:</p><p style="font:700 18px Georgia,serif">${esc(t.n)}</p><p class="note">${t.k==='kit'?'It is on your reading desk now.':'A sealed treasure. It sits on your reading desk until it opens.'} Your card has a new stamp. A new book hides tomorrow.</p><div class="btns"><button data-q="close">Keep it<span class="dk"> (E)</span></button></div>`);drawLan();drawMap()}
L.qFindDaily=findDaily;L.qDaily=()=>DB;L.qSpot=SPOT;
let lanT=0;function drawLan(){if(!LAN||!DB)return;const sp=LAN.querySelector('span'),i=LAN.querySelector('i');if(S.daily.found){sp.textContent='Found today. A new book hides tomorrow.';i.style.setProperty('--lw','#5a4c3c');i.style.setProperty('--lg','0px');i.style.setProperty('--lg2','0px');return}sp.textContent='Today: '+DB.riddle}
function lanStep(dt){if(!LAN||!DB)return;LAN.hidden=!P.on||L.modal()||!!(L.siegeOn&&L.siegeOn());if(S.daily.found||LAN.hidden)return;lanT-=dt;if(lanT>0)return;lanT=.25;const sp=SPOT[DB.spot];if(!sp)return;
 const lv=L.lvAt(P.x,P.z,P.y),dh=Math.hypot(P.x-sp.x,P.z-sp.z),d=dh+Math.abs(P.y-sp.y)*1.4+(lv!==sp.lv?18:0),w=Q.lanternWarmth(d),i=LAN.querySelector('i');
 const c0=[90,76,60],c1=[255,206,110],col=c0.map((v,k)=>Math.round(v+(c1[k]-v)*w));i.style.setProperty('--lw','rgb('+col.join(',')+')');i.style.setProperty('--lg',Math.round(4+w*26)+'px');i.style.setProperty('--lg2',Math.round(w*8)+'px')}
function buildSigns(){
 L.qMesh(()=>{const x=-2.98,z=-36.9;box(.12,3.1,1.9,x+.02,1.55,z,C.stoneL);box(.1,2.8,1.5,x+.06,1.4,z,'#3a2516',3);for(const y of[.5,1.4,2.3])box(.04,.09,1.52,x+.12,y,z,C.iron);cyl(.09,.09,.05,x+.13,1.35,z-.5,C.gold,0,10,0,0,Math.PI/2);box(.06,.22,.16,x+.14,1.15,z-.5,C.iron)},'corr');
 L.qPlaque('Reading Circle Hall','Opens when friends can join. Your circle: 3 of 8',-2.84,3.35,-36.9,1,0,2.3,.44);
 L.pt({x:-2.3,z:-36.9,reach:1.8,label:'try the Reading Circle Hall door',btn:'Look',use:()=>{L.ac()&&L.noise(0,.25,300,120,1);toast('Locked. It opens when friends can join. Your circle: 3 of 8.')}});
 const ch=[[-29.6,20.8],[-29.6,28.2],[-26.8,27.1]];for(const [x,z] of ch)L.qPlaque('Saved for your circle',null,x+.2,1.78,z,1,0,1.3,.25,{bg:C.ivory,fg:C.ink,edge:C.gold});
 const nb=new T.Group();{const cv=document.createElement('canvas');cv.width=384;cv.height=300;const c=cv.getContext('2d');c.fillStyle='#b88a58';c.fillRect(0,0,384,300);c.strokeStyle=C.ink;c.lineWidth=8;c.strokeRect(4,4,376,292);
  const note=(x,y,w,h,r,col,lines,fs)=>{c.save();c.translate(x,y);c.rotate(r);c.fillStyle=col;c.fillRect(-w/2,-h/2,w,h);c.strokeStyle=C.ink;c.lineWidth=2;c.strokeRect(-w/2,-h/2,w,h);c.fillStyle=C.red;c.beginPath();c.arc(0,-h/2+8,5,0,7);c.fill();c.fillStyle=C.ink;c.textAlign='center';lines.forEach((l,i)=>{c.font=(i?'600 ':'bold ')+(i?fs*.7:fs)+'px Georgia,serif';c.fillText(l,0,-h/2+34+i*fs*1.05)});c.restore()};
  note(192,88,300,120,-.02,C.ivory,['Coming: read together','Reading circles and live rooms'],30);note(110,222,150,110,.05,'#fff8e6',['Circle seats','by the fire'],20);note(282,222,150,110,-.04,'#efe2c4',['Circle hall','in the passage'],20);
  const m=new T.Mesh(new T.PlaneGeometry(1.7,1.33),toon({map:new T.CanvasTexture(cv)}));m.position.set(0,1.62,.06);nb.add(m)}
 const fr=L.qMesh(()=>{at(13.3,0,17,-Math.PI/2,()=>{for(const sx of[-.8,.8])box(.1,2.3,.1,sx,1.15,0,C.woodD,3);box(1.84,1.44,.06,0,1.62,0,C.wood,3);box(1.9,.1,.14,0,2.36,0,C.gold);box(1.2,.08,.4,0,.04,0,C.woodD,3)})},'hall');void fr;
 nb.position.set(13.3,0,17);nb.rotation.y=-Math.PI/2;scene.add(nb);L.R.hall.im.push(nb);L.cir('g',13.3,17,.85);
 L.pt({x:12.4,z:17,reach:2.2,label:'read the notice board',btn:'Read',use:()=>toast('Coming: read together. Reading circles and live rooms are not built yet.')})}
function init(){buildSections();applyDim();buildDeskStatic();buildDesk();buildSigns();setupDaily();for(const n of S.found)L.found.add(n);
 DESKS.forEach((d,i)=>L.pt({x:d.x,z:d.z+.9,reach:1.7,label:()=>S.desk.claimed==null?'claim this reading desk':S.desk.claimed===i?'your reading desk: lamp, rug, shelf':'this desk is saved for your circle',btn:'Desk',use:()=>{if(S.desk.claimed==null){S.desk.claimed=i;L.qSave();buildDesk();chord([523.3,659.3,784],.4);toast('This desk is yours. Your Have read books are on its shelf.');log('You','claimed a reading desk');setTimeout(deskPanel,700)}else if(S.desk.claimed===i)deskPanel();else toast('Saved for your circle. It opens when friends can join.')}}));
 L.qPlaque('Reading desks','One for you, one saved for your circle',-31,2.4,-50.05,0,1,2.2,.42);
 L.pt({x:30,z:-42.2,reach:2.4,label:'open your library card',btn:'Card',on:()=>false,use:()=>L.qCard()});
 const row=document.querySelector('#info .row');if(row){const b=document.createElement('button');b.id='cardB';b.textContent='Card';b.style.background='#efe2c4';b.onclick=()=>{if(P.on)L.qCard()};row.appendChild(b)}
 const mp=L.mapPanel;L.mapPanel=function(){mp();const lb=document.getElementById('lib'),bt=lb&&lb.querySelector('.btns');if(bt){const b=document.createElement('button');b.textContent='Your library card';b.onclick=()=>{L.closeModal();L.qCard()};bt.prepend(b)}
  const ul=lb&&lb.querySelector('ul');if(ul){const p=document.createElement('p');p.className='note';const lit=S.light.wings.length;p.textContent='On the map: warm rooms are lit, hatched rooms are dark. '+lit+' of '+Q.LIBRARY_WINGS.length+' wings lit. A red question mark is where today\'s book hides.';ul.after(p)}};
 const gf=L.guideFor;L.guideFor=function(id){gf(id);if(Q.CARD_SECRETS.includes(id))stamp('secret:'+id)};
 const orm=L.onRoom;L.onRoom=function(id){orm(id);for(const n of L.found){if(!S.found.includes(n)){S.found.push(n);L.qSave();drawMap()}if(Q.CARD_ROOMS.includes(n))stamp('room:'+n)}
  const w=wingHere();if(w&&dimWing(w)&&dimMsg!==w&&P.on){dimMsg=w;if(w===Q.FINAL_WING)L.ltoast("The Curators' Gallery is dark. It reopens when every other wing is lit: "+S.light.wings.filter(x=>x!==Q.FINAL_WING).length+' of 6.',4200);else{const n=Q.shelvesToRelight((WSEC[w]||[]).length),g=Q.relitIn(S.light,w);L.ltoast(L.qWingName(w).replace(/^the /,'The ')+' is dark with soot. Pull a book and pass its reading test to relight a shelf: '+g+' of '+n+'.',4600)}}if(!w)dimMsg=null};
 const ut=L.useT;L.useT=function(h){if(h.kind==='face'){const f=h.f;let sec=null;for(const id in WSEC)for(const s of WSEC[id])if(s.f===f&&h.lat>=s.lat0-.3&&h.lat<=s.lat1+.3){sec=s;break}const r=ut(h);if(L.bk)L.bk.sec=sec?sec.id:null;return r}return ut(h)};
 const db=L.drawBook;L.drawBook=function(){db();const k=L.bk;if(!k||k.st!=='res'||k.qDone||!k.sec)return;if(k.ans!==k.ps.p.a)return;k.qDone=true;const lb=document.getElementById('lib'),bt=lb&&lb.querySelector('.btns');const sec=SECT[k.sec];if(!sec||!Q.isWing(sec.wing))return;
  const r=relight(k.sec);let msg='';if(!r)return;if(r.already){if(isLitWing(sec.wing))return;msg='This shelf already glows.'}else if(r.wingNew)msg='The last shelf. Close the book and watch the wing light up.';else msg='The soot falls away: this shelf is lit again. '+Math.min(r.got,r.need)+' of '+r.need+' to light '+L.qWingName(sec.wing)+'.';
  if(bt&&msg){const p=document.createElement('p');p.style.cssText='font-weight:700;color:#a63a2a';p.textContent=msg;bt.before(p)}};
 drawMap();
 const go=QS.get('go'),GO={desk:[-31,-46.5,0,0],door:[-.5,-36.9,Math.PI/2,0],board:[-3.2,16.4,.3,0],fire:[-24,20.2,1.2,0],stacks:[0,-43,0,0],kitchen:[-33,-58,0,0],bell:[3.8,-21.2,0,0],music:[20.5,27,1.6,0]};if(go&&GO[go]){const a=GO[go];P.x=a[0];P.z=a[1];P.yaw=a[2];P.y=a[3];P.ey=a[3]}
 if(QS.get('daily')&&DB){const sp=SPOT[DB.spot];if(sp&&sp.lv==='g'){P.x=sp.x+3;P.z=sp.z+3}}}
const i0=L.init;L.init=function(){i0();try{init()}catch(e){console.warn('Library play failed to start',e)}};
const up0=L.update;L.update=function(dt){up0(dt);if(!atlas)mountPlaques();animStep(dt);fxStep(dt);lanStep(dt);
 const w=wingHere(),tgt=w&&dimWing(w)?1:0;dimV+=(tgt-dimV)*Math.min(1,dt*(tgt?3:1.3));if(dimV<.002&&!tgt)dimV=0;
 if(dimV>0){for(let i=0;i<6;i++)U.uLP.value[i].w*=1-.75*dimV}
 if(G.kind!=='read'&&(dimV>0||ambOn)){AMB.copy(AMB0).multiplyScalar((L.under?.5:1)*(1-.45*dimV));ambOn=dimV>0}};
window.QUEST={state:S,relight,sections:WSEC,card:()=>L.qCard(),desk:deskPanel,findDaily,daily:()=>DB,spot:SPOT,wingBeat,stamp,reset:()=>{try{localStorage.removeItem(KEY)}catch(e){}}};
})();
