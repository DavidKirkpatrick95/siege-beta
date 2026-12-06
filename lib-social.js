(function(){
const CIRCLE_CAP=8,FRIENDS_ROOM_CAP=CIRCLE_CAP;
const ECHO_SAMPLE_MS=500,ECHO_MIN_STEP_M=.4,ECHO_MAX_MS=180000,ECHO_MAX_BYTES=6000,ECHO_MAX_EVENTS=40,ECHO_TITLE_MAX=40;
const ECHO_SHOWN={low:4,mid:6,high:8};
const ECHO_EVENT_KINDS=['sit','stand','book','piano'];
const BOOK_NOTES=['Changed my mind','Read this twice','Hard but worth it','Start here','Not for me'];
const whole=(n,fallback=0)=>typeof n==='number'&&Number.isFinite(n)&&n>0?Math.floor(n):fallback;
function chatKindWith(f){return f===true?'free':'phrases'}
function chatKindIn(room,f){return room==='friends'?chatKindWith(f):'phrases'}
function newEcho(id,reader,name,at){return{id:String(id),reader:String(reader),name:String(name).slice(0,24),at:Number.isFinite(at)?at:0,p:[],e:[]}}
function utf8Length(s){let n=0;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);if(c<0x80)n+=1;else if(c<0x800)n+=2;else if(c>=0xd800&&c<=0xdbff){n+=4;i++}else n+=3}return n}
function echoBytes(e){return utf8Length(JSON.stringify(e))}
function addEchoPoint(echo,tMs,x,z){if(![tMs,x,z].every(Number.isFinite)||tMs<0||tMs>ECHO_MAX_MS)return echo;const t=Math.round(tMs/100),qx=Math.round(x*10),qz=Math.round(z*10),p=echo.p,n=p.length;let add=[t,qx,qz];
 if(n>=3){const lt=p[n-3]??0,lx=p[n-2]??0,lz=p[n-1]??0,step=ECHO_SAMPLE_MS/100;if(t-lt<step)return echo;if(Math.hypot(qx-lx,qz-lz)/10<ECHO_MIN_STEP_M)return echo;if(t-step-lt>=step)add=[t-step,lx,lz,t,qx,qz]}
 const next=Object.assign({},echo,{p:[...p,...add]});return echoBytes(next)<=ECHO_MAX_BYTES?next:echo}
function addEchoEvent(echo,tMs,kind,title){if(!Number.isFinite(tMs)||tMs<0||tMs>ECHO_MAX_MS)return echo;if(!ECHO_EVENT_KINDS.includes(kind))return echo;if(echo.e.length>=ECHO_MAX_EVENTS)return echo;
 const ev={t:Math.round(tMs/100),k:kind};if(kind==='book'&&typeof title==='string'&&title.trim())ev.b=title.trim().slice(0,ECHO_TITLE_MAX);const next=Object.assign({},echo,{e:[...echo.e,ev]});return echoBytes(next)<=ECHO_MAX_BYTES?next:echo}
function echoDurationMs(echo){const p=Array.isArray(echo&&echo.p)?echo.p:[];return p.length>=3?(p[p.length-3]??0)*100:0}
function echoPoseAt(echo,tMs){const p=Array.isArray(echo&&echo.p)?echo.p:[],count=Math.floor(p.length/3);if(count<1)return null;const t=(Number.isFinite(tMs)?tMs:0)/100,at=i=>({t:p[i*3]??0,x:(p[i*3+1]??0)/10,z:(p[i*3+2]??0)/10});
 let i=0;while(i<count-2&&at(i+1).t<=t)i++;const a=at(i),b=at(Math.min(count-1,i+1)),f=b.t>a.t?Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t))):1;let yaw=0;
 for(let k=Math.min(count-1,i+1);k>0;k--){const q0=at(k-1),q1=at(k);if(q1.x!==q0.x||q1.z!==q0.z){yaw=Math.atan2(q1.x-q0.x,q1.z-q0.z);break}}
 let sitting=false,doing=null,title=null;for(const ev of Array.isArray(echo.e)?echo.e:[]){if(!ev||ev.t>t)continue;if(ev.k==='sit')sitting=true;else if(ev.k==='stand')sitting=false;else if(t-ev.t<=30){doing=ev.k;title=ev.k==='book'&&typeof ev.b==='string'?ev.b:null}}
 return{x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f,yaw,sitting,doing,title}}
function echoWhen(atMs,nowMs,tz=0){if(!Number.isFinite(atMs)||!Number.isFinite(nowMs)||atMs>nowMs)return null;const shift=(Number.isFinite(tz)?tz:0)*60000,day=ms=>Math.floor((ms-shift)/86400000),gap=day(nowMs)-day(atMs);return gap===0?'earlier today':gap===1?'yesterday':null}
function isEcho(q){return!!q&&typeof q.id==='string'&&typeof q.reader==='string'&&typeof q.name==='string'&&Number.isFinite(q.at)&&Array.isArray(q.p)&&q.p.length>=6&&q.p.every(Number.isFinite)&&Array.isArray(q.e)}
function chooseEchoes(echoes,c){const blocked=new Set(Array.isArray(c.blocked)?c.blocked:[]),friends=new Set(Array.isArray(c.friends)?c.friends:[]),newest=new Map();
 for(const echo of Array.isArray(echoes)?echoes:[]){if(!isEcho(echo)||blocked.has(echo.reader))continue;const own=c.viewer!==undefined&&echo.reader===c.viewer;if(own&&c.showOwn!==true)continue;if(c.onlyFriends===true&&!own&&!friends.has(echo.reader))continue;const when=echoWhen(echo.at,c.nowMs,c.tzOffsetMinutes);if(!when)continue;
  const prev=newest.get(echo.reader);if(prev&&(prev.echo.at>echo.at||(prev.echo.at===echo.at&&prev.echo.id<echo.id)))continue;newest.set(echo.reader,{echo,when,friend:friends.has(echo.reader),label:echo.name+', '+when})}
 const limit=ECHO_SHOWN[c.tier]??ECHO_SHOWN.low;return[...newest.values()].sort((a,b)=>Number(b.friend)-Number(a.friend)||b.echo.at-a.echo.at||a.echo.id.localeCompare(b.echo.id)).slice(0,limit)}
function readersHereToday(echoes,nowMs,botCount,blocked=[],tz=0){const skip=new Set(Array.isArray(blocked)?blocked:[]),readers=new Set();for(const echo of Array.isArray(echoes)?echoes:[]){if(!isEcho(echo)||skip.has(echo.reader))continue;if(echoWhen(echo.at,nowMs,tz)==='earlier today')readers.add(echo.reader)}return readers.size+whole(botCount)}
const isBookNote=n=>BOOK_NOTES.includes(n);
function setBookNote(entries,reader,book,note,at){const list=Array.isArray(entries)?entries:[];if(typeof reader!=='string'||!reader||typeof book!=='string'||!book)return[...list];const kept=list.filter(e=>!(e&&e.reader===reader&&e.book===book));if(note===null)return kept;if(!isBookNote(note))return[...list];return[...kept,{reader,book,note,at:Number.isFinite(at)?at:0}]}
function latestNotes(entries,book,blocked){const skip=new Set(Array.isArray(blocked)?blocked:[]),latest=new Map();for(const e of Array.isArray(entries)?entries:[]){if(!e||e.book!==book||typeof e.reader!=='string'||skip.has(e.reader)||!isBookNote(e.note))continue;const prev=latest.get(e.reader),at=Number.isFinite(e.at)?e.at:0;if(!prev||at>=prev.at)latest.set(e.reader,Object.assign({},e,{at}))}return latest}
function tallyBookNotes(entries,book,blocked=[]){const counts=BOOK_NOTES.map(()=>0);for(const e of latestNotes(entries,book,blocked).values())counts[BOOK_NOTES.indexOf(e.note)]+=1;return counts}
function myBookNote(entries,reader,book){const e=latestNotes(entries,book,[]).get(reader);return e?e.note:null}
window.LIBRARY_SOCIAL={FRIENDS_ROOM_CAP,ECHO_SAMPLE_MS,ECHO_MIN_STEP_M,ECHO_MAX_MS,ECHO_MAX_BYTES,ECHO_MAX_EVENTS,ECHO_TITLE_MAX,ECHO_SHOWN,ECHO_EVENT_KINDS,BOOK_NOTES,chatKindIn,newEcho,echoBytes,addEchoPoint,addEchoEvent,echoDurationMs,echoPoseAt,echoWhen,chooseEchoes,readersHereToday,setBookNote,tallyBookNotes,myBookNote};
})();
(function(){
const L=window.LIB,S=window.LIBRARY_SOCIAL;if(!L||!window.THREE)return;
const qs=new URLSearchParams(location.search);
L.friendsRoom=qs.get('friends')==='1';
if(L.friendsRoom)L.nBots=Math.min(L.nBots,S.FRIENDS_ROOM_CAP-1);
L.chatKindIn=f=>S.chatKindIn(L.friendsRoom?'friends':'public',f);
const TZ=new Date().getTimezoneOffset(),ME='me';
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v&&typeof v==='object'?v:d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let blocked=Array.isArray(load('rm-blocked',[]))?load('rm-blocked',[]):[];
const stored=()=>{const v=load('rm-echoes',{list:[]});return Array.isArray(v.list)?v.list:[]};
const SEEDN=[['Grace',40,1],['Tomas',95,0],['Aiko',190,0],['Dev',330,1],['Lucia',1200,0],['Felix',1400,0]];
let seeds=null;
function seedPath(i,at){const acts=(HANG.acts||[]).filter(a=>a.k==='sit'&&!a.piano&&Math.abs(a.x)<13.5&&Math.abs(a.z)<31&&(a.y0||0)===0),fp=HANG.findPath;let s=97+i*131;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 let e=S.newEcho('seed-'+i,'seed-'+i,SEEDN[i][0],at),t=0,x=0,z=29.5;e=S.addEchoPoint(e,0,x,z);
 const go=(tx,tz)=>{let pts=null;try{pts=fp&&fp(x,z,tx,tz)}catch(er){pts=null}if(!pts||!pts.length)pts=[[tx,tz]];for(const q of pts){const px=Array.isArray(q)?q[0]:q.x,pz=Array.isArray(q)?q[1]:q.z;let d=Math.hypot(px-x,pz-z);const n=Math.max(1,Math.ceil(d/.65));const x0=x,z0=z;for(let k=1;k<=n;k++){t+=500;x=x0+(px-x0)*k/n;z=z0+(pz-z0)*k/n;e=S.addEchoPoint(e,t,x,z)}}};
 const stops=1+Math.floor(r()*2);for(let k=0;k<stops&&acts.length;k++){const a=acts[Math.floor(r()*acts.length)];go(a.ax,a.az);x=a.x;z=a.z;t+=500;e=S.addEchoPoint(e,t,a.x,a.z);e=S.addEchoEvent(e,t,'sit');
  if(r()<.7){t+=4000;e=S.addEchoEvent(e,t,'book',(typeof TITLES!=='undefined'?TITLES:['Walden','Emma','Middlemarch','The Odyssey','Meditations'])[Math.floor(r()*5)])}t+=12000+r()*16000;e=S.addEchoEvent(e,t,'stand');x=a.ax;z=a.az;t+=500;e=S.addEchoPoint(e,t,x,z)}
 go((r()-.5)*6,-28+r()*20);t+=500;go((r()-.5)*4,29);return e}
function seedEchoes(){if(seeds)return seeds;const now=Date.now();seeds=SEEDN.map((q,i)=>seedPath(i,now-q[1]*60000));return seeds}
const seedFriends=()=>SEEDN.map((q,i)=>q[2]?'seed-'+i:null).filter(Boolean);
L.allEchoes=()=>seedEchoes().concat(stored().filter(e=>!rec||e.id!==rec.id));
L.readersToday=()=>S.readersHereToday(L.allEchoes(),Date.now(),typeof bots!=='undefined'?bots.length:0,blocked,TZ);
L.roomLabel=function(n){const c=document.getElementById('cnt'),sm=document.querySelector('#info small');if(L.friendsRoom){if(c)c.textContent='Friends room, '+(n+1)+' of '+S.FRIENDS_ROOM_CAP;if(sm)sm.textContent='Your friends here are bots, labelled. Free text is on between friends.';return}
 if(c)c.textContent=L.readersToday()+' readers here today';if(sm)sm.textContent='Bots and recorded visits, all labelled. Nobody is live.'};
let shown=[],ghosts=null,tagBox=null,chooseT=0,rec=null,recT=0,saveT=0,recOn=false,wasSit=false,wasPiano=false;
function choose(){shown=S.chooseEchoes(L.allEchoes(),{tier:L.tier,nowMs:Date.now(),friends:seedFriends(),blocked,viewer:ME,showOwn:true,onlyFriends:L.friendsRoom,tzOffsetMinutes:TZ});
 shown.forEach((s,i)=>{s.dur=S.echoDurationMs(s.echo);s.off=i*7919%Math.max(1,s.dur)});if(tagBox){tagBox.textContent='';shown.forEach(s=>{const d=document.createElement('div');d.className='etag';d.innerHTML='<b></b><span></span>';d.querySelector('b').textContent=s.label;d.onclick=()=>hideReader(s);tagBox.appendChild(d);s.el=d;s.sp=d.querySelector('span')})}}
function hideReader(s){if(s.echo.reader===ME){toast('That is your own recorded visit.');return}if(!blocked.includes(s.echo.reader))blocked.push(s.echo.reader);save('rm-blocked',blocked);toast(s.echo.name+' is blocked. Their recorded visits are hidden.');log('You','blocked '+s.echo.name);choose();L.roomLabel(bots.length)}
L.unblockAll=()=>{blocked=[];save('rm-blocked',blocked);choose()};
function build(){const g=new THREE.CylinderGeometry(.24,.3,1.45,10);g.translate(0,.72,0);const h=new THREE.SphereGeometry(.23,10,8);h.translate(0,1.66,0);const b=new Batch();put(b,g,'#fff',0,0,0,0);put(b,h,'#fff',0,0,0,0);const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));gg.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));
 ghosts=new THREE.InstancedMesh(gg,new THREE.MeshBasicMaterial({color:NIGHT?'#cfe6ff':'#1f6f86',transparent:true,opacity:NIGHT?.42:.5,depthWrite:false}),8);ghosts.frustumCulled=false;ghosts.count=0;ghosts.renderOrder=2;scene.add(ghosts);
 const css=document.createElement('style');css.textContent='#etags{position:fixed;inset:0;pointer-events:none;z-index:2}.etag{position:absolute;transform:translate(-50%,-100%);padding:2px 7px 3px;border:1.5px dashed rgba(15,42,51,.75);border-radius:9px;background:rgba(239,226,196,.82);font:600 11px/1.25 Inter,system-ui,sans-serif;color:#0f2a33;white-space:nowrap;text-align:center;pointer-events:auto;cursor:pointer}.etag b{font-weight:700}.etag span{display:block;font-size:10px;opacity:.8}.etag span:empty{display:none}#lib .notes{margin-top:8px;padding-top:6px;border-top:1.5px solid rgba(15,42,51,.22)}#lib .notes .nb{display:flex;flex-wrap:wrap;gap:6px;margin:5px 0}#lib .notes button{padding:4px 9px;font-size:12px;border-radius:14px;background:#fff8e6;box-shadow:1.5px 1.5px 0 #0f2a33}#lib .notes button.mine{background:#d9a441}#lib .notes button i{font-style:normal;opacity:.7;margin-left:4px}';document.head.appendChild(css);
 tagBox=document.createElement('div');tagBox.id='etags';document.body.appendChild(tagBox);choose()}
const _v=new THREE.Vector3(),_o=new THREE.Object3D();
function drawGhosts(){if(!ghosts)return;const now=performance.now(),hw=innerWidth/2,hh=innerHeight/2;let n=0;
 for(const s of shown){const pose=S.echoPoseAt(s.echo,(now+s.off)%(s.dur+6000));const el=s.el;if(!pose){if(el)el.style.display='none';continue}
  const seen=LIB.seen(pose.x,pose.z),d=Math.hypot(pose.x-P.x,pose.z-P.z),y=typeof floorH==='function'?floorH(pose.x,pose.z,0):0;
  if(seen&&n<8){_o.position.set(pose.x,y+(pose.sitting?-.42:0),pose.z);_o.rotation.set(0,pose.yaw,0);_o.scale.set(1,pose.sitting?.82:1,1);_o.updateMatrix();ghosts.setMatrixAt(n++,_o.matrix)}
  if(!el)continue;_v.set(pose.x,y+(pose.sitting?1.75:2.2),pose.z).project(cam);const on=P.on&&seen&&d<16&&_v.z<1&&Math.abs(_v.x)<1.05&&Math.abs(_v.y)<1.05&&!LIB.modal();
  if(!on){if(el.style.display!=='none')el.style.display='none';continue}el.style.display='';const ew=(el.offsetWidth||120)/2+6;el.style.left=Math.max(ew,Math.min(innerWidth-ew,hw+_v.x*hw))+'px';el.style.top=(hh-_v.y*hh)+'px';
  const sub=pose.doing==='book'?'pulled '+(pose.title||'a book'):pose.doing==='piano'?'played the piano':pose.sitting?'sat here to read':'';if(s.sp.textContent!==sub)s.sp.textContent=sub}
 ghosts.count=n;ghosts.instanceMatrix.needsUpdate=true}
function startRec(){rec=S.newEcho('me-'+Date.now(),ME,'You',Date.now());recT=0;recOn=true;rec=S.addEchoPoint(rec,0,P.x,P.z)}
function saveRec(){if(!rec||rec.p.length<6)return;const now=Date.now(),list=stored().filter(e=>e&&e.id!==rec.id&&S.echoWhen(e.at,now,TZ));list.push(rec);list.sort((a,b)=>b.at-a.at);save('rm-echoes',{v:1,list:list.slice(0,24)})}
L.recEvent=(k,b)=>{if(rec&&recOn)rec=S.addEchoEvent(rec,recT*1000,k,b)};
L.recording=()=>({on:recOn,points:rec?rec.p.length/3:0,bytes:rec?S.echoBytes(rec):0,secs:recT});
addEventListener('pagehide',saveRec);addEventListener('visibilitychange',()=>{if(document.hidden)saveRec()});
const ob=L.openBook;L.openBook=function(b){ob(b);L.recEvent('book',b&&b.t)};
L.updateSocial=function(dt){if(!ghosts)build();if(P.on&&!rec)startRec();
 if(recOn){recT+=dt;if(recT*1000>S.ECHO_MAX_MS){recOn=false;saveRec()}else if(L.lvAt(P.x,P.z,P.y)!=='g'||P.y>3){recOn=false;saveRec()}else{const n=rec.p.length,lx=(rec.p[n-2]||0)/10,lz=(rec.p[n-1]||0)/10;if(Math.hypot(P.x-lx,P.z-lz)>9&&!LIB.flying()){recOn=false;saveRec()}else rec=S.addEchoPoint(rec,recT*1000,P.x,P.z)}
  const sit=!!P.sit,pia=!!(P.sit&&P.sit.piano);if(sit!==wasSit)L.recEvent(sit?'sit':'stand');if(pia&&!wasPiano)L.recEvent('piano');wasSit=sit;wasPiano=pia;saveT+=dt;if(saveT>5){saveT=0;saveRec()}}
 chooseT-=dt;if(chooseT<=0){chooseT=10;choose();if(typeof bots!=='undefined')L.roomLabel(bots.length)}drawGhosts()};
const notes=()=>{const v=load('rm-book-notes',{entries:[]});return Array.isArray(v.entries)?v.entries:[]};
function seedCounts(title){let h=2166136261;for(let i=0;i<title.length;i++){h^=title.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return S.BOOK_NOTES.map((_,i)=>{h=Math.imul(h^(h>>>13),1103515245)>>>0;return(h%7)+(i===3?2:0)})}
L.notesHTML=function(title){if(!title)return'';const mine=S.myBookNote(notes(),ME,title),add=S.tallyBookNotes(notes(),title,blocked),seed=seedCounts(title);
 return'<div class="notes"><b>Notes readers left</b><div class="nb">'+S.BOOK_NOTES.map((n,i)=>'<button data-l="note:'+i+'" class="'+(mine===n?'mine':'')+'">'+n+'<i>'+(seed[i]+add[i])+'</i></button>').join('')+'</div><div class="note">'+(mine?'Your note: '+mine+'. Tap it again to take it back.':'Leave one note for the next reader. One per book.')+' Sample counts in this prototype.</div></div>'};
L.pickNote=function(title,i){const n=S.BOOK_NOTES[i];if(!n||!title)return;const cur=S.myBookNote(notes(),ME,title),next=S.setBookNote(notes(),ME,title,cur===n?null:n,Date.now());save('rm-book-notes',{v:1,entries:next});if(cur!==n){log('You','left a note on '+title+': '+n);toast('Note left: '+n)}else toast('Note taken back')};
})();
