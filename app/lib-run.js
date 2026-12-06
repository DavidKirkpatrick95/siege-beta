(function(){
const RUN_HOPPER=5,RUN_RELOAD_SECONDS=1.2,RUN_IDLE_RELOAD_SECONDS=1.2,RUN_BONK_RANGE_M=1.6,RUN_PIP_REGEN_SECONDS=4,RUN_START_HEARTS=3,RUN_MAX_HEARTS=6,RUN_SAFE_SECONDS=2.5,RUN_SECOND_WINDS=3,RUN_EXTRA_READS=2,RUN_EXTRA_READ_BURNERS=2,RUN_SKIM_WPM=1200,RUN_LIBRARY_FLOOR=.5,RUN_MAX_ON_SCREEN=10,RUN_BOOKS_PER_SHELF=6,RUN_FIRE_HURT_SECONDS=2,RUN_PAIR_POINTS=3,RUN_STRENGTH_CAP=.6,RUN_SPEED_STEP=.06,RUN_SPEED_POINTS_CAP=6,RUN_CHAIN_SECONDS=3,RUN_BURNED_PAGE_CHANCE=.125,RUN_BREAK_SECONDS=45,RUN_PLANKS=5,RUN_TEAR_SECONDS=.85,RUN_BUILD_SECONDS=1,RUN_TURN_SECONDS=4;
const RUN_DAMAGE={chaser:1,captain:2,fire:1};
const TIERS=['gilded','bound','worn','dark'],TIER_POINTS={gilded:1.5,bound:1,worn:.5,dark:0};
const BOON_SHELVES=['mending','strength','speed','reach','warmth','rhythm','clarity','ward'];
const SHELF_BOOKS={mending:['power-of-now','7-habits','atomic-habits','power-vs-force','the-one-thing'],strength:['influence','never-split','sell-or-be-sold','flip-the-script','100m-offers','surrounded-by-narcissists'],speed:['deep-work','thinking-fast-slow','lean-startup','built-to-sell','e-myth'],reach:['good-to-great','positioning','business-model-generation','confessions','sociopath-next-door'],warmth:['power-of-now','power-vs-force','surrounded-by-narcissists','thinking-fast-slow'],rhythm:['atomic-habits','deep-work','the-one-thing','7-habits'],clarity:['thinking-fast-slow','positioning','good-to-great','influence'],ward:['never-split','sell-or-be-sold','e-myth','built-to-sell']};
const RUN_ALL_BOOKS=[...new Set(Object.values(SHELF_BOOKS).flat())];
const W=o=>Object.assign({hopper:5,gap:.25,reload:RUN_RELOAD_SECONDS,breaks:1,speed:30,gravity:5,knock:2.6,size:1,spread:1,life:1.6,pierce:false,blast:0,pool:0,spinUp:0,returnAt:0},o);
const RUN_WEAPON_STATS={launcher:W({}),long:W({hopper:4,gap:.9,reload:1.6,breaks:3,speed:70,gravity:0,knock:3,size:.8,pierce:true}),dictionary:W({hopper:3,gap:.8,reload:1.8,breaks:3,speed:18,gravity:6,knock:9,size:2.2}),minigun:W({hopper:40,gap:.07,reload:2.6,speed:34,gravity:2,knock:1.2,size:.6,spinUp:.6}),rocket:W({hopper:2,gap:1.1,reload:2.2,breaks:2,speed:22,gravity:1,knock:7,size:1.5,blast:3.5}),popup:W({hopper:4,gap:.7,reload:1.6,breaks:2,speed:14,gravity:14,knock:5,size:1.3,blast:3}),boomerang:W({hopper:0,gap:.2,reload:0,speed:20,gravity:0,knock:3,size:1.2,life:3,pierce:true,returnAt:14}),volley:W({hopper:6,gap:.45,reload:1.4,speed:26,knock:3,size:.8,spread:5,life:.4}),inkwell:W({hopper:5,gap:.6,reload:1.4,speed:16,gravity:12,knock:1,size:1,pool:2.5})};
const RUN_BOX_WEAPONS=['long','dictionary','minigun','rocket','popup','boomerang','volley','inkwell'];
const RUN_PAIRS=[{id:'charge',a:'strength',b:'speed'},{id:'keeper',a:'mending',b:'reach'},{id:'courier',a:'speed',b:'reach'},{id:'ironwill',a:'strength',b:'mending'}];
const RUN_REGIONS=[{id:'start',rooms:['hall','terrace','fire','music'],holds:['mending','warmth','rhythm']},{id:'stacks',rooms:['corr','stacks','overlook'],holds:['box','clarity']},{id:'west',rooms:['nooks','kitchen'],holds:['strength','speed']},{id:'east',rooms:['maproom','curators','towerB'],holds:['reach','ward']}];
const RUN_GATES=[{id:'hall-corr',from:'start',to:'stacks'},{id:'stacks-nooks',from:'stacks',to:'west'},{id:'stacks-kitchen',from:'stacks',to:'west'},{id:'stacks-maproom',from:'stacks',to:'east'},{id:'stacks-curators',from:'stacks',to:'east'}];
const num=(v,d)=>typeof v==='number'&&Number.isFinite(v)?v:(d===undefined?0:d);
function mixSeed(seed){let h=Math.floor(Math.abs(num(seed)))>>>0;h=Math.imul(h^(h>>>16),2246822507)>>>0;h=Math.imul(h^(h>>>13),3266489909)>>>0;return(h^(h>>>16))>>>0}
function pipsFor(kind,wave){const w=Math.max(1,Math.floor(num(wave,1))),base=w<=3?1:w<=7?2:3;return base+(kind==='warden'?1:kind==='captain'?2:0)}
function strengthChance(points){const s=Math.max(0,num(points));return s>0?Math.round(((RUN_STRENGTH_CAP*s)/(s+3))*1000)/1000:0}
function hitRaider(pips,strengthPoints,roll,breaks){const left=Math.max(0,Math.floor(num(pips)));if(!left)return{pips:0,broke:0,turned:true};const broke=Math.min(left,Math.max(1,Math.floor(num(breaks,1)))+(num(roll,1)<strengthChance(strengthPoints)?1:0));return{pips:left-broke,broke,turned:left-broke<=0}}
function tierFor(correct,total,wpm){const t=Math.max(0,Math.floor(num(total))),c=Math.max(0,Math.min(t,Math.floor(num(correct))));if(!t)return'dark';const wrong=t-c,base=wrong===0?'gilded':wrong===1&&t>=3?'bound':c*2>=t?'worn':'dark';if(base!=='dark'&&num(wpm)>RUN_SKIM_WPM)return TIERS[TIERS.indexOf(base)+1]||'dark';return base}
function capTier(tier,cap){if(!cap)return tier;return TIERS.indexOf(tier)<TIERS.indexOf(cap)?cap:tier}
function boonPoints(boons){const out={mending:0,strength:0,speed:0,reach:0,warmth:0,rhythm:0,clarity:0,ward:0};for(const b of Array.isArray(boons)?boons:[]){if(!b||!(b.shelf in out))continue;out[b.shelf]+=TIER_POINTS[b.tier]||0}return out}
function speedMultiplier(points){return Math.round((1+RUN_SPEED_STEP*Math.min(RUN_SPEED_POINTS_CAP,Math.max(0,num(points))))*1000)/1000}
function hopperSize(reachPoints,base){const b=Math.max(0,Math.floor(num(base,RUN_HOPPER)));return Math.min(b*2,b+Math.floor(b*.2*Math.max(0,num(reachPoints))))}
function reloadSeconds(reachPoints,base){const b=Math.max(0,num(base,RUN_RELOAD_SECONDS));return Math.max(Math.round(b*50)/100,Math.round(b*(1-.1*Math.max(0,num(reachPoints)))*100)/100)}
function healFor(tier){return tier==='gilded'?RUN_MAX_HEARTS:tier==='bound'?2:tier==='worn'?1:0}
function maxHeartsAfter(maxHearts,tier,shelf){const m=Math.max(1,Math.min(RUN_MAX_HEARTS,Math.floor(num(maxHearts,RUN_START_HEARTS))));return shelf==='mending'&&tier==='gilded'?Math.min(RUN_MAX_HEARTS,m+1):m}
function pairsFor(points){return RUN_PAIRS.filter(p=>num(points&&points[p.a])>=RUN_PAIR_POINTS&&num(points&&points[p.b])>=RUN_PAIR_POINTS).map(p=>p.id)}
function boxOffers(seed,tier,holding){if(tier==='dark')return[];let h=mixSeed(seed);if(tier!=='gilded'&&(h%1000)/1000<RUN_BURNED_PAGE_CHANCE)return[{kind:'burned'}];
 const pool=RUN_BOX_WEAPONS.filter(w=>w!==(holding===undefined?null:holding)),out=[],want=tier==='gilded'?2:1;while(out.length<want&&pool.length){h=mixSeed(h+7919);out.push({kind:'weapon',id:pool.splice(h%pool.length,1)[0]})}return out}
function pickBook(shelf,seen,readThisRun,seed){const all=shelf==='any'?[...RUN_ALL_BOOKS]:[...(SHELF_BOOKS[shelf]||[])];if(!all.length)return null;const used=new Set(Array.isArray(readThisRun)?readThisRun:[]),fresh=all.filter(b=>!used.has(b)),pool=fresh.length?fresh:all;
 const count=b=>Math.max(0,Math.floor(num(seen&&seen[b]))),least=Math.min(...pool.map(count)),choices=pool.filter(b=>count(b)===least).sort(),bookId=choices[mixSeed(seed)%choices.length];return pickFor(bookId,count(bookId),seed)}
function pickFor(bookId,n,seed){return{bookId,length:n===1?'full':n===0||mixSeed(seed+1)%2===0?'quick':'full',cap:n>=2?'bound':null}}
const RUN_BOOK_TOPICS={'Persuasion and sales':['influence','flip-the-script','never-split','sell-or-be-sold','confessions','positioning'],Business:['100m-offers','business-model-generation','e-myth','good-to-great','lean-startup','built-to-sell'],'Focus and habits':['deep-work','atomic-habits','7-habits','the-one-thing'],'Mind and people':['thinking-fast-slow','power-of-now','power-vs-force','surrounded-by-narcissists','sociopath-next-door']};
function topicOf(bookId){for(const [t,ids] of Object.entries(RUN_BOOK_TOPICS))if(ids.includes(bookId))return t;return null}
function chooseBook(bookId,seen,seed){if(typeof bookId!=='string'||!RUN_ALL_BOOKS.includes(bookId))return null;return pickFor(bookId,Math.max(0,Math.floor(num(seen&&seen[bookId]))),seed)}
const fold=v=>(typeof v==='string'?v:'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9$ ]+/g,' ').replace(/\s+/g,' ').trim();
function searchBooks(books,query,topic=null){const list=(Array.isArray(books)?books:[]).filter(b=>b&&typeof b.id==='string'&&(!topic||topicOf(b.id)===topic)),q=fold(query),words=q?q.split(' '):[];
 const rank=b=>{const t=fold(b.title);if(!q)return 0;if(t.startsWith(q)||t.replace(/^the /,'').startsWith(q))return 0;if(t.includes(q))return 1;return 2};
 return list.filter(b=>{const hay=fold(b.title)+' '+fold(b.author)+' '+fold(topicOf(b.id));return words.every(w=>hay.includes(w))}).sort((a,b)=>rank(a)-rank(b)||fold(a.title).replace(/^the /,'').localeCompare(fold(b.title).replace(/^the /,''))).map(b=>b.id)}
function readsAllowed(wave,cleanWave){const w=Math.max(0,Math.floor(num(wave))),free=1+(cleanWave===true?1:0)+(w>0&&w%3===0?1:0);return{free,max:free+RUN_EXTRA_READS}}
function extraBurners(readsThisBreak,free){return Math.max(0,Math.floor(num(readsThisBreak))-Math.max(0,Math.floor(num(free))))*RUN_EXTRA_READ_BURNERS}
function breakClock(left,dt,reading){if(reading===true)return Math.max(0,num(left));return Math.max(0,num(left)-Math.max(0,num(dt)))}
function runWave(wave,extra){const n=Math.max(1,Math.floor(num(wave,1))),burners=3+Math.floor(n/2)+Math.max(0,Math.floor(num(extra))),runners=n>=3?Math.floor((n-1)/2):0,wardens=n>=4?Math.floor((n-2)/2):0,chasers=n>=2?Math.min(4,Math.floor(n/2)):0,captains=n%5===0?1:0;let fires=n>=2?Math.min(3,Math.floor(n/3)+1):0;
 const queues=[Array(burners).fill('burner'),Array(runners).fill('runner'),Array(wardens).fill('warden'),Array(chasers).fill('chaser')],order=[];while(queues.some(q=>q.length))for(const q of queues){const k=q.shift();if(k)order.push(k)}for(let i=0;i<captains;i++)order.push('captain');
 const raiders=order.map(kind=>{const fire=kind==='burner'&&fires>0;if(fire)fires--;return{kind,fire}});
 return{wave:n,raiders,speedMultiplier:Math.round(Math.min(1.3,1+.02*(n-1))*100)/100,spawnGapSeconds:Math.round(Math.max(.8,3.2-.15*(n-1))*100)/100}}
function takeHit(hearts,source){const h=Math.max(0,Math.floor(num(hearts))-(RUN_DAMAGE[source]||0));return{hearts:h,down:h<=0}}
function loseNewestBoon(boons){const list=Array.isArray(boons)?[...boons]:[],lost=list.pop()||null;return{boons:list,lost}}
function breakHeal(hearts,maxHearts){const m=Math.max(1,Math.min(RUN_MAX_HEARTS,Math.floor(num(maxHearts,RUN_START_HEARTS))));return Math.min(m,Math.max(0,Math.floor(num(hearts)))+1)}
function gatesOpenable(open){const o=new Set(Array.isArray(open)?open:[]);return RUN_GATES.filter(g=>o.has(g.from)&&!o.has(g.to)).map(g=>g.id)}
function openRegion(open,gate){const g=RUN_GATES.find(q=>q.id===gate),o=Array.isArray(open)?[...open]:[];if(!g||!o.includes(g.from)||o.includes(g.to))return o;return[...o,g.to]}
function plankChange(planks,tearers,building,dt,clock){let p=Math.max(0,Math.min(RUN_PLANKS,Math.floor(num(planks)))),tear=num(clock&&clock.tear),build=num(clock&&clock.build);const d=Math.max(0,num(dt)),n=Math.max(0,Math.floor(num(tearers)));
 if(n>0&&p>0){tear+=d*n;while(tear>=RUN_TEAR_SECONDS&&p>0){tear-=RUN_TEAR_SECONDS;p--}}else tear=0;
 if(building===true&&p<RUN_PLANKS){build+=d;while(build>=RUN_BUILD_SECONDS&&p<RUN_PLANKS){build-=RUN_BUILD_SECONDS;p++}}else build=0;
 return{planks:p,tear,build}}
function runOver(hearts,secondWinds,kept,start){if(Math.floor(num(hearts))<=0&&Math.floor(num(secondWinds))<=0)return'down';const s=num(start);if(s>0&&num(kept)<s*RUN_LIBRARY_FLOOR)return'library';return null}
function chainCount(lastTurnAt,now,chain){if(lastTurnAt==null||num(now)-num(lastTurnAt)>RUN_CHAIN_SECONDS)return 1;return Math.max(1,Math.floor(num(chain)))+1}
const RUN_TUTORIAL_STEPS=['shoot','rebuild','fire','read','box','bell'],RUN_TUTORIAL_SOLO_SECONDS=25;
function tutorialLearned(step,ctx){const c=ctx||{};switch(step){case'shoot':return num(c.turned)>=1;case'rebuild':return num(c.built)>=1;case'fire':return num(c.firesOut)>=1;case'read':return num(c.reads)>=1;case'box':return c.boxRead===true;case'bell':return c.phase==='wave'&&num(c.wave)>=2;default:return false}}
function tutorialHint(done,ctx){const d=new Set(Array.isArray(done)?done:[]),open=s=>!d.has(s)&&!tutorialLearned(s,ctx),ph=ctx&&ctx.phase;
 if(ph==='wave'||ph==='prep'){if(ctx.fireBurning===true&&open('fire'))return'fire';if(ctx.doorHurt===true&&open('rebuild'))return'rebuild';if(open('shoot'))return'shoot';return null}
 if(ph==='break'){if(open('read'))return'read';if(ctx.stacksOpen===true&&open('box'))return'box';if(num(ctx.reads)>=1&&open('bell'))return'bell'}return null}
function tutorialHoldSpawns(done,spawned,turned,sinceFirst){const d=Array.isArray(done)?done:[];return!d.includes('shoot')&&num(spawned)>=1&&num(turned)===0&&num(sinceFirst)<RUN_TUTORIAL_SOLO_SECONDS}
function inTurnedRect(px,pz,cx,cz,yaw,halfW,halfD,r=0){if(![px,pz,cx,cz,yaw,halfW,halfD,r].every(v=>typeof v==='number'&&Number.isFinite(v)))return false;const dx=px-cx,dz=pz-cz,c=Math.cos(yaw),s=Math.sin(yaw),lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<halfW+r&&Math.abs(lz)<halfD+r}
const RUN_HUNT_REACH=1.6,RUN_HUNT_HIT_RANGE=2,RUN_HUNT_WINDUP_SECONDS=.55,RUN_HUNT_SWIPE_COOLDOWN=1.6,RUN_REGEN_SECONDS=8,RUN_TORCH_BURN_SECONDS=20,RUN_TORCH_MIN_METRES=12,RUN_DOUSE_SECONDS=1,RUN_SPAWN_MIN_METRES=8,RUN_HUNT_MAX_ON_SCREEN=12;
function clawHurts(taught){return Array.isArray(taught)&&taught.includes('shoot')}
function regenHeart(hearts,max,quietSeconds,seconds=RUN_REGEN_SECONDS){const h=Math.max(0,Math.floor(num(hearts))),m=Math.max(0,Math.floor(num(max)));if(h<=0||h>=m)return Math.min(h,m);return num(quietSeconds)>=num(seconds,RUN_REGEN_SECONDS)?h+1:h}
const TOUCH_LOOK_BASE=.0085,TOUCH_LOOK_VERTICAL=.6,TOUCH_LOOK_ACCEL=1.4,TOUCH_LOOK_ACCEL_MAX=1.2,TOUCH_LOOK_ACCEL_FROM=.25,STICK_DEAD=.12,STICK_FULL=.75;
function touchLook(dxPx,dyPx,dtMs){const dx=num(dxPx),dy=num(dyPx),speed=Math.hypot(dx,dy)/Math.max(1,num(dtMs,16)),gain=1+Math.min(TOUCH_LOOK_ACCEL_MAX,Math.max(0,speed-TOUCH_LOOK_ACCEL_FROM)*TOUCH_LOOK_ACCEL);return{yaw:dx*TOUCH_LOOK_BASE*gain,pitch:dy*TOUCH_LOOK_BASE*TOUCH_LOOK_VERTICAL*gain}}
function stickAmount(lengthPx,radiusPx){const r=num(radiusPx);if(r<=0)return 0;const n=Math.max(0,num(lengthPx))/r;if(n<=STICK_DEAD)return 0;return Math.min(1,(n-STICK_DEAD)/(STICK_FULL-STICK_DEAD))}
const RUN_HUNTER_SPEED_SCALE=1.35,ptsN=p=>Math.max(0,num(p));
function regenSecondsFor(w){return Math.max(3,Math.round((RUN_REGEN_SECONDS-ptsN(w))*100)/100)}
function fireGapScale(r){return Math.max(.6,Math.round((1-.08*ptsN(r))*1000)/1000)}
function clarityRange(c){const p=ptsN(c);return p>0?Math.min(30,10+5*p):0}
function wardChance(w){return Math.min(.5,Math.round(.1*ptsN(w)*1000)/1000)}
function readsAfterBurns(allowed,burned){const b=Math.max(0,Math.floor(num(burned))),max=Math.max(0,Math.floor(num(allowed&&allowed.max))-b);return{free:Math.min(Math.max(0,Math.floor(num(allowed&&allowed.free))),max),max}}
function regionRank(playerRegion,entryRegion){if(!playerRegion)return entryRegion==='start'?3:1;if(playerRegion===entryRegion)return 3;return RUN_GATES.some(g=>(g.from===playerRegion&&g.to===entryRegion)||(g.to===playerRegion&&g.from===entryRegion))?2:1}
function pickEntry(entries,seed){const list=Array.isArray(entries)?entries:[],score=e=>num(e.rank)*10-(e.seen?6:0);for(const minDist of[RUN_SPAWN_MIN_METRES,RUN_SPAWN_MIN_METRES/2,0]){const ok=list.map((e,i)=>({e,i})).filter(({e})=>e&&e.open===true&&num(e.dist,-1)>=minDist);if(!ok.length)continue;const best=Math.max(...ok.map(({e})=>score(e))),top=ok.filter(({e})=>score(e)===best);return top[mixSeed(seed)%top.length].i}return -1}
function directorPressure(pressure,dt,hitsTaken,closeHunters){const p=num(pressure)+.35*Math.max(0,num(hitsTaken))+.04*Math.max(0,num(closeHunters))*Math.max(0,num(dt))-.12*Math.max(0,num(dt));return Math.min(1,Math.max(0,p))}
function directorGap(baseGap,pressure){return Math.max(0,num(baseGap))*(.75+.9*Math.min(1,Math.max(0,num(pressure))))}
function distanceField(blocked,nx,nz,sources,out){const n=Math.max(0,Math.floor(num(nx)))*Math.max(0,Math.floor(num(nz))),d=out&&out.length===n?out:new Int32Array(n);d.fill(-1);if(!n||!blocked)return d;const q=new Int32Array(n);let head=0,tail=0;
 for(const s of Array.isArray(sources)?sources:[])if(Number.isInteger(s)&&s>=0&&s<n&&!blocked[s]&&d[s]===-1){d[s]=0;q[tail++]=s}
 while(head<tail){const c=q[head++],i=c%nx,j=(c-i)/nx,dc=d[c]+1;if(i>0&&!blocked[c-1]&&d[c-1]===-1){d[c-1]=dc;q[tail++]=c-1}if(i<nx-1&&!blocked[c+1]&&d[c+1]===-1){d[c+1]=dc;q[tail++]=c+1}if(j>0&&!blocked[c-nx]&&d[c-nx]===-1){d[c-nx]=dc;q[tail++]=c-nx}if(j<nz-1&&!blocked[c+nx]&&d[c+nx]===-1){d[c+nx]=dc;q[tail++]=c+nx}}return d}
function fieldStep(field,nx,nz,cell,blocked){const n=Math.floor(num(nx))*Math.floor(num(nz));if(!field||!blocked||!Number.isInteger(cell)||cell<0||cell>=n)return -1;const i=cell%nx,j=(cell-i)/nx,here=field[cell];let best=-1,bestD=here>=0?here:Infinity;
 for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const ni=i+di,nj=j+dj;if(ni<0||nj<0||ni>=nx||nj>=nz)continue;const c=nj*nx+ni;if(blocked[c]||field[c]<0)continue;if(di&&dj&&(blocked[j*nx+ni]||blocked[nj*nx+i]))continue;const dv=field[c]+(di&&dj?.4:0);if(dv<bestD){bestD=dv;best=c}}return best}
const RUN_RISE_SAFE_SECONDS=4,RUN_RISE_STAGGER_SECONDS=2,CASTLE_MOVE_SPEED_SCALE=1.5,CASTLE_JUMP_HEIGHT_SCALE=1.25;
function jumpVelocity(velocity,heightScale=CASTLE_JUMP_HEIGHT_SCALE){const v=num(velocity),s=num(heightScale,1);return s>0?v*Math.sqrt(s):v}
function booksFor(kind,shelf=null){if(kind==='shelf')return shelf&&shelf!=='any'?[...(SHELF_BOOKS[shelf]||[])]:[];if(kind==='gate'||kind==='box')return[...RUN_ALL_BOOKS];return[]}
const RUN_BAR_HALF=.3;
function barPushOut(px,pz,r,bar,half=RUN_BAR_HALF){if(!bar||![px,pz,r,half,bar.x0,bar.x1,bar.line].every(v=>typeof v==='number'&&Number.isFinite(v)))return null;if(px<=bar.x0-r||px>=bar.x1+r)return null;const reach=half+r;if(Math.abs(pz-bar.line)>=reach)return null;return pz<=bar.line?bar.line-reach-.02:bar.line+reach+.02}
window.SIEGE_RUN={RUN_HOPPER,RUN_RELOAD_SECONDS,RUN_IDLE_RELOAD_SECONDS,RUN_BONK_RANGE_M,RUN_PIP_REGEN_SECONDS,RUN_START_HEARTS,RUN_MAX_HEARTS,RUN_SAFE_SECONDS,RUN_SECOND_WINDS,RUN_EXTRA_READS,RUN_EXTRA_READ_BURNERS,RUN_SKIM_WPM,RUN_LIBRARY_FLOOR,RUN_MAX_ON_SCREEN,RUN_BOOKS_PER_SHELF,RUN_FIRE_HURT_SECONDS,RUN_PAIR_POINTS,RUN_STRENGTH_CAP,RUN_SPEED_STEP,RUN_SPEED_POINTS_CAP,RUN_CHAIN_SECONDS,RUN_BURNED_PAGE_CHANCE,RUN_BREAK_SECONDS,RUN_PLANKS,RUN_TEAR_SECONDS,RUN_BUILD_SECONDS,RUN_TURN_SECONDS,RUN_TUTORIAL_STEPS,RUN_TUTORIAL_SOLO_SECONDS,RUN_DAMAGE,TIERS,TIER_POINTS,BOON_SHELVES,SHELF_BOOKS,RUN_WEAPON_STATS,RUN_BOX_WEAPONS,RUN_PAIRS,RUN_REGIONS,RUN_GATES,
 mixSeed,pipsFor,strengthChance,hitRaider,tierFor,capTier,boonPoints,speedMultiplier,hopperSize,reloadSeconds,healFor,maxHeartsAfter,pairsFor,boxOffers,pickBook,readsAllowed,extraBurners,breakClock,runWave,takeHit,loseNewestBoon,breakHeal,gatesOpenable,openRegion,plankChange,runOver,chainCount,tutorialLearned,tutorialHint,tutorialHoldSpawns,RUN_BAR_HALF,barPushOut,inTurnedRect,RUN_HUNT_REACH,RUN_HUNT_HIT_RANGE,RUN_HUNT_WINDUP_SECONDS,RUN_HUNT_SWIPE_COOLDOWN,RUN_REGEN_SECONDS,RUN_TORCH_BURN_SECONDS,RUN_TORCH_MIN_METRES,RUN_DOUSE_SECONDS,RUN_SPAWN_MIN_METRES,RUN_HUNT_MAX_ON_SCREEN,RUN_RISE_SAFE_SECONDS,RUN_RISE_STAGGER_SECONDS,CASTLE_MOVE_SPEED_SCALE,CASTLE_JUMP_HEIGHT_SCALE,jumpVelocity,booksFor,clawHurts,TOUCH_LOOK_BASE,TOUCH_LOOK_VERTICAL,TOUCH_LOOK_ACCEL,TOUCH_LOOK_ACCEL_MAX,TOUCH_LOOK_ACCEL_FROM,STICK_DEAD,STICK_FULL,touchLook,stickAmount,RUN_ALL_BOOKS,RUN_HUNTER_SPEED_SCALE,regenSecondsFor,fireGapScale,clarityRange,wardChance,regenHeart,readsAfterBurns,regionRank,pickEntry,directorPressure,directorGap,distanceField,fieldStep,RUN_BOOK_TOPICS,topicOf,chooseBook,searchBooks};
})();
(function(){
const L=window.LIB,R=window.SIEGE_RUN,BK=window.SIEGE_BOOKS||[];if(!L||!R||!window.THREE)return;
const QS=new URLSearchParams(location.search);if(QS.get('mode')!=='siege'){window.RUN={on:false};return}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const SLOTS=14;
const KNAME={burner:'Burner',runner:'Fast Burner',warden:'Warden',chaser:'Chaser',captain:'Burner Captain'};
const KCOL={burner:'#a63a2a',runner:'#c0582e',warden:'#1c2a2e',chaser:'#5e1150',captain:'#55361f'};
const KSPD={burner:2.4,runner:3.8,warden:2.6,chaser:4.2,captain:2.2},KCARRY={burner:1,runner:1,warden:2,chaser:0,captain:5};
const SHELF={mending:{name:'Mending',col:'#2f6b55',does:'heals you'},strength:{name:'Strength',col:'#a63a2a',does:'hits break more pips'},speed:{name:'Speed',col:'#1f5a66',does:'you move faster'},reach:{name:'Reach',col:'#b8862f',does:'a bigger hopper, a faster reload'},warmth:{name:'Warmth',col:'#c0582e',does:'your hearts come back sooner'},rhythm:{name:'Rhythm',col:'#5e1150',does:'you fire faster'},clarity:{name:'Clarity',col:'#4f8fb5',does:'you see Burners through walls'},ward:{name:'Ward',col:'#7a6a3a',does:'a chance to shrug off a claw'}};
const SHELF_SPOT={mending:[0,-14],strength:[-33,-45],speed:[-33,-62],reach:[30,-44],warmth:[-28,20],rhythm:[22,26],clarity:[10,-68],ward:[30,-66]};
const SHELF_REG={mending:'start',strength:'west',speed:'west',reach:'east',warmth:'start',rhythm:'start',clarity:'stacks',ward:'east'},SHELF_ROOM={mending:'hall',strength:'nooks',speed:'kitchen',reach:'maproom',warmth:'fire',rhythm:'music',clarity:'stacks',ward:'curators'};
const WEAPON={launcher:{name:'Book Launcher',does:'five books, reloads itself',col:'#1f5a66'},long:{name:'The Long Read',does:'a straight fast shot through a whole line, three pips a hit, slow to fire',col:'#efe2c4'},dictionary:{name:'The Dictionary',does:'a heavy tome: three pips and a huge knockback, three a load',col:'#55361f'},minigun:{name:'The Page Gatling',does:'spins up, then forty pages a load, light hits',col:'#f4ecd8'},rocket:{name:'The Hardback Rocket',does:'bursts on impact and hits everyone near it, two a load',col:'#a63a2a'},popup:{name:'The Pop-up Mortar',does:'lobs a pop-up book that bursts open, over walls',col:'#d9a441'},boomerang:{name:'The Bookmark Boomerang',does:'flies through every Burner and comes back, never reloads, one at a time',col:'#5e1150'},volley:{name:'Quill Volley',does:'five books in a fan, short range',col:'#efe2c4'},inkwell:{name:'The Inkwell',does:'lobbed ink that leaves a pool every Burner slows in',col:'#1c2a5e'}};
const PAIRN={charge:'Charge: run into a Burner at full speed to hit it',keeper:'Keeper: every 5 books you return heal a heart',courier:'Courier: you pick up dropped books from further away',ironwill:'Iron Will: one more Second Wind'};
const REGN={start:'the Grand Hall',stacks:'the Genre Stacks',west:'the Reading nooks and the Kitchen',east:"the Map room and the Curators' Gallery"};
const HOLDN={stacks:'The Box is in there: read at it for a new weapon.',west:'The Strength and Speed shelves rise in there.',east:'The Reach shelf rises in there.'};
const ENTRIES=[{n:'the East Stacks trapdoor',x:17.7,z:-64.2,reg:'stacks'},{n:'the West Stacks trapdoor',x:-18,z:-57.2,reg:'stacks'},{n:'Portal 2',x:35.6,z:-41.6,reg:'east'}];
const GARDEN=[[0,46],[-22,42],[22,42]];
const BARDEF=[{id:'garden',n:'the garden doors',a:-4.5,b:4.5,line:32.3},{id:'fire',n:'the fire terrace door',a:-34,b:-25,line:33.1},{id:'music',n:'the music terrace door',a:21,b:29,line:33.1}];
const GEO={'hall-corr':{ax:'z',line:-32.5,a:-4.5,b:4.5,app:1},'stacks-nooks':{ax:'x',line:-21.9,a:-49,b:-41,app:1},'stacks-kitchen':{ax:'x',line:-21.9,a:-68,b:-60,app:1},'stacks-maproom':{ax:'x',line:21.9,a:-48,b:-40,app:-1},'stacks-curators':{ax:'x',line:21.9,a:-68,b:-60,app:-1}};
const BOX_SPOTS={stacks:[[0,-48],[-12,-70],[12,-56]],west:[[-33,-52]],east:[[30,-52]]};
const STORE='rm-siege-run';
function loadStore(){try{const s=JSON.parse(localStorage.getItem(STORE)||'{}');return{seen:s&&typeof s.seen==='object'&&s.seen?s.seen:{},best:s&&s.best&&typeof s.best.waves==='number'?s.best:{waves:0,books:0},taught:s&&Array.isArray(s.taught)?s.taught.filter(t=>R.RUN_TUTORIAL_STEPS.includes(t)):[]}}catch(e){return{seen:{},best:{waves:0,books:0},taught:[]}}}
function saveStore(){try{localStorage.setItem(STORE,JSON.stringify(ST))}catch(e){}}
const ST=loadStore();
const HUNT=!/[?&]classic=1/.test(location.search);
const EXPLORE=QS.get('explore')==='1';
const RN=window.RUN={on:true,hunt:HUNT,explore:EXPLORE,lastReg:null,burned:0,burnedLast:0,quiet:0,press:0,hitsNow:0,dousing:null,douse:0,ph:'title',wave:0,hearts:R.RUN_START_HEARTS,maxHearts:R.RUN_START_HEARTS,safe:0,winds:R.RUN_SECOND_WINDS,boons:[],pts:{mending:0,strength:0,speed:0,reach:0,warmth:0,rhythm:0,clarity:0,ward:0},pairs:[],weapon:'launcher',open:['start'],shelves:[],raiders:[],queue:[],spawnT:0,gap:2,wspeed:1,proj:[],piles:[],pools:[],fires:[],carry:{},ammo:R.RUN_HOPPER,hopper:R.RUN_HOPPER,reload:0,fireCd:0,firing:false,idle:0,spin:0,water:1,waterT:0,reads:0,extra:0,bt:0,clean:true,building:null,readRun:[],seed:(Date.now()%1000000007)>>>0,stats:{turned:0,books:0,words:0,wpm:[],right:0,asked:0,chain:0,returned:0,lost:0,planks:0},chain:0,lastTurn:null,tut:{spawned:0,firstAt:null,firesOut:0,boxRead:false,t:0},keeperN:0,ironGiven:false,clock:0,stop:0,shake:0,fireHurt:0};
const RG={};let launcher=null,secondTimer=null,boxO=null;
const css=document.createElement('style');css.textContent=`#rhud{position:fixed;left:50%;top:10px;transform:translateX(-50%);display:flex;gap:12px;align-items:center;padding:5px 14px;font:700 13px Inter,system-ui,sans-serif;white-space:nowrap;z-index:3;max-width:94vw;overflow:hidden}
#rhud .hp{display:flex;gap:3px}#rhud .hp i{width:9px;height:17px;border-radius:2px;background:#a63a2a;box-shadow:inset -2px 0 0 rgba(0,0,0,.25)}#rhud .hp i.off{background:transparent;border:1.5px solid #a63a2a}#rhud .wd i{background:#d9a441}
#rhud .lib b{color:#1f5a66}#rhud button{padding:5px 12px;border-radius:9px;font:700 13px Inter,system-ui,sans-serif;background:#d9a441;color:#0f2a33;pointer-events:auto}
#rx{position:fixed;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;pointer-events:none;z-index:3;display:none}#rx:before,#rx:after{content:"";position:absolute;background:#efe2c4;box-shadow:0 0 0 1px #0f2a33}#rx:before{left:10px;top:2px;width:2px;height:18px}#rx:after{top:10px;left:2px;height:2px;width:18px}
#rx.hit:before,#rx.hit:after{background:#d9a441;transform:rotate(45deg) scale(1.35)}#rx.on{display:block}
#ramm{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:20px;z-index:3;padding:6px 12px;font:700 15px Inter,system-ui,sans-serif;display:none;min-width:150px}#ramm .wn{font:600 12px Inter,system-ui,sans-serif;opacity:.75}#ramm .bar{height:5px;background:#e3d6b4;border-radius:3px;margin-top:4px;overflow:hidden}#ramm .bar i{display:block;height:100%;background:#1f5a66}
#rpop{position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:4;pointer-events:none;text-align:center}#rpop div{font:700 26px Georgia,serif;color:#efe2c4;text-shadow:0 2px 0 #0f2a33,0 0 14px rgba(0,0,0,.5);animation:rp 1.3s ease-out forwards}#rpop div.s{font-size:17px}
@keyframes rp{0%{opacity:0;transform:translateY(10px) scale(.8)}12%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0;transform:translateY(-16px)}}
#rvig{position:fixed;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at center,transparent 45%,rgba(94,17,80,.75));opacity:0;transition:opacity .5s}
#rpad{display:none;position:fixed;right:max(12px,env(safe-area-inset-right));bottom:max(168px,30vh);gap:10px;flex-direction:row;align-items:flex-end;z-index:3}#rpad button{border-radius:50%;font:700 13px Inter,system-ui,sans-serif;touch-action:none;padding:0}
#rpad #rF{width:84px;height:84px;background:#a63a2a;color:#efe2c4}#rpad #rB,#rpad #rE{width:56px;height:56px}#rpad #rE{display:none;background:#d9a441;color:#0f2a33}#rpad #rE.on{display:block}body.phone #rpad.on{display:flex}body.phone #ramm{right:max(12px,env(safe-area-inset-right));top:10px;bottom:auto;min-width:0;padding:4px 10px;font-size:13px}
#rbuild{position:fixed;left:50%;top:58%;bottom:auto;transform:translateX(-50%);z-index:3;padding:8px 14px;font:700 14px Inter,system-ui,sans-serif;display:none;white-space:nowrap;background:#d9a441;color:#0f2a33;border:2px solid #0f2a33;border-radius:12px;box-shadow:3px 3px 0 #0f2a33;min-width:150px;text-align:center}#rbuild .bar{height:6px;background:rgba(15,42,51,.25);border-radius:3px;margin-top:5px;overflow:hidden}#rbuild .bar i{display:block;height:100%;background:#0f2a33}body.phone #rbuild{top:60%}body.siege.phone #rE{display:none!important}
#rwind{position:fixed;inset:0;background:rgba(15,42,51,.94);z-index:6;display:none;flex-direction:column;align-items:center;justify-content:center;color:#efe2c4;text-align:center;padding:24px}#rwind .ch{font:700 clamp(30px,7vw,58px) Georgia,serif;min-height:1.4em}#rwind p{font:15px/1.5 Inter,system-ui,sans-serif;max-width:420px;opacity:.85}#rwind button{margin-top:18px;padding:12px 22px;border-radius:12px;background:#d9a441;color:#0f2a33;font:700 16px Inter,system-ui,sans-serif}
#qm .runtext{font:17px/1.62 Georgia,serif;max-height:min(52vh,520px);overflow:auto;padding:4px 6px 4px 0;margin:6px 0 10px;white-space:pre-wrap}#qm .tier{font:700 30px Georgia,serif;margin:2px 0}#qm .tier.gilded{color:#b8862f}#qm .tier.bound{color:#1f5a66}#qm .tier.worn{color:#5a4c3c}#qm .tier.dark{color:#5e1150}
body.siege #info,body.siege #emo,body.siege #bEmo,body.siege #bChat,body.siege #bDance,body.siege #chat,body.siege #keys,body.siege #qlan,body.siege #cross,body.siege #log{display:none!important}
#rkeys{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);font:600 12px Inter,system-ui,sans-serif;padding:4px 12px;z-index:2;white-space:nowrap}body.phone #rkeys{display:none}
#qm .stat{display:flex;gap:14px;flex-wrap:wrap;font:600 13px Inter,system-ui,sans-serif;opacity:.8;margin-bottom:8px}#qm .runk{font:13px/1.5 Inter,system-ui,sans-serif;opacity:.8}
body.siege.phone #bDash,body.siege.phone #rB{display:none!important}body.phone #rbuild{pointer-events:auto;cursor:pointer;touch-action:none}body.siege.phone #bUse:not(.hot){display:none!important}body.siege.phone #bUse.hot{background:#d9a441;color:#0f2a33}body.siege #toast{top:auto;bottom:22%}body.siege.compact #toast{top:auto;bottom:30%}
#rmk .m{position:fixed;left:0;top:0;pointer-events:none;z-index:3;display:none;flex-direction:column;align-items:center;will-change:transform}
#rmk .chip{display:flex;gap:6px;align-items:center;background:#0f2a33;color:#efe2c4;border:2px solid #d9a441;border-radius:10px;padding:4px 9px;font:700 14px Inter,system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 0 rgba(0,0,0,.3)}
#rmk .pt{width:0;height:0;border-left:9px solid transparent;border-right:9px solid transparent;border-top:12px solid #d9a441;margin-top:3px;animation:rbob .9s ease-in-out infinite}
#rmk .ar{display:none;position:absolute;left:50%;top:50%;width:0;height:0;margin:-11px 0 0 -9px;border-top:11px solid transparent;border-bottom:11px solid transparent;border-left:18px solid #d9a441}
#rmk .m.edge .ar{display:block}#rmk .m.edge .pt{display:none}#rmk .m.edge .chip{animation:rpulse 1s ease-in-out infinite}
#rmk .m.threat .chip{background:#a63a2a;border-color:#efe2c4;padding:3px 9px}#rmk .m.threat .pt{border-top-color:#a63a2a}#rmk .m.threat .ar{border-left-color:#a63a2a}
@keyframes rbob{50%{transform:translateY(6px)}}@keyframes rpulse{50%{transform:scale(1.08)}}
.kc{display:inline-block;min-width:20px;height:21px;padding:0 5px;border-radius:5px;background:#efe2c4;color:#0f2a33;font:800 12px/21px Inter,system-ui,sans-serif;text-align:center;box-shadow:0 2px 0 #a39577}
#rhud button.pulse{animation:rpulse .9s ease-in-out infinite;box-shadow:0 0 0 3px #efe2c4}
#qm .tut{display:flex;flex-direction:column;gap:9px;margin:8px 0 12px}#qm .tut div{display:flex;gap:10px;align-items:center;font:600 15px/1.35 Inter,system-ui,sans-serif}#qm .tut .ic{flex:none;min-width:34px;display:flex;justify-content:center}body.phone #qm .tut .ic{min-width:74px}@media (max-height:520px){#qm .tutpic{max-height:24vh;width:auto;max-width:100%}#qm .tut{gap:6px;margin:6px 0 8px}#qm .tut div{font-size:14px}}
#qm .bkq{width:100%;box-sizing:border-box;font:600 15px Inter,system-ui,sans-serif;padding:10px 12px;border-radius:10px;border:2px solid #0f2a33;background:#fff8e6;color:#0f2a33;margin:6px 0 8px}#qm .bkts{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}#qm .bkt{font:600 13px Inter,system-ui,sans-serif;padding:5px 11px;border-radius:999px;border:2px solid #0f2a33;background:transparent;color:#0f2a33;cursor:pointer}#qm .bkt.on{background:#0f2a33;color:#efe2c4}#qm .bkg{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;max-height:min(44vh,420px);overflow:auto;padding:2px 4px 2px 0;margin-bottom:10px}#qm .bkc{display:grid;grid-template-columns:12px 1fr;column-gap:10px;text-align:left;padding:9px 10px;border-radius:10px;border:2px solid #0f2a33;background:#fff8e6;color:#0f2a33;cursor:pointer}#qm .bkc:hover{background:#f4e2b0}#qm .bkc i{grid-row:1/4;border-radius:3px}#qm .bkc b{font:700 15px/1.25 Georgia,serif}#qm .bkc span{font:13px/1.3 Inter,system-ui,sans-serif;opacity:.8}#qm .bkc em{font:italic 12px/1.3 Inter,system-ui,sans-serif;opacity:.7}@media (max-height:520px){#qm .bkts{flex-wrap:nowrap;overflow-x:auto;padding-bottom:2px}#qm .bkt{flex:none}#qm .bkq{padding:7px 10px;margin:4px 0 6px}#qm .bkg{max-height:calc(100vh - 235px);min-height:70px;margin-bottom:6px}}
#qm .tutpic{display:block;width:100%;max-width:420px;height:auto;margin:4px auto 2px;border-radius:12px}`;document.head.appendChild(css);
const el=(id,tag,cls)=>{const e=document.createElement(tag||'div');e.id=id;if(cls)e.className=cls;document.body.appendChild(e);return e};
document.body.classList.add('siege');const KEYS=el('rkeys','div','card');KEYS.innerHTML='<span class="kc">WASD</span> move &nbsp; <span class="kc">Click</span> shoot &nbsp; <span class="kc">E</span> use, hold at a door &nbsp; <span class="kc">B</span> splash &nbsp; <span class="kc">Shift</span> run';const HUD=el('rhud','div','card');HUD.hidden=true;const RX=el('rx'),AMM=el('ramm','div','card'),POP=el('rpop'),VIG=el('rvig'),PAD=el('rpad'),WIND=el('rwind'),RB=el('rbuild','div','card'),MKBOX=el('rmk');
PAD.innerHTML='<button id="rB" class="g">Splash</button><button id="rE">Rebuild</button><button id="rF">Fire</button>';
function pop(t,small){const d=document.createElement('div');d.textContent=t;if(small)d.className='s';POP.appendChild(d);setTimeout(()=>d.remove(),1300);while(POP.children.length>3)POP.firstChild.remove()}
function snd(f){if(!L.ac())return;try{f()}catch(e){}}
function bookOf(id){return BK.find(b=>b.id===id)}
const WS=()=>R.RUN_WEAPON_STATS[RN.weapon]||R.RUN_WEAPON_STATS.launcher;
const hostile=r=>r.st!=='turn'&&r.st!=='leave';
const AR=()=>(L.AR&&L.AR.g||[]).filter(a=>!a.off);
function inA(a,x,z){if(a.r!=null&&a.x!=null)return Math.hypot(x-a.x,z-a.z)<a.r;if(a.r1!=null&&a.x!=null){const d=Math.hypot(x-a.x,z-a.z);return d>=(a.r0||0)&&d<=a.r1}return x>=a.x0&&x<=a.x1&&z>=a.z0&&z<=a.z1}
let AREAS=[];function roomAt(x,z){for(const a of AREAS)if(inA(a,x,z))return a.room;return null}
const ROOMREG={};for(const r of R.RUN_REGIONS)for(const m of r.rooms)ROOMREG[m]=r.id;
function regOpen(reg){return RN.open.includes(reg)}
function scanLine(s){const runs=[];let cur=null;for(let v=s.a;v<=s.b+1e-6;v+=.2){const x=s.ax==='x'?s.line:v,z=s.ax==='x'?v:s.line,free=!blocked(x,z,.05);if(free){if(!cur)cur={lo:v,hi:v};cur.hi=v}else if(cur){runs.push(cur);cur=null}}if(cur)runs.push(cur);
 runs.sort((p,q)=>(q.hi-q.lo)-(p.hi-p.lo));const d=runs[0]&&runs[0].hi-runs[0].lo>.6?runs[0]:{lo:(s.a+s.b)/2-1.4,hi:(s.a+s.b)/2+1.4};return{lo:d.lo-.15,hi:d.hi+.15,found:!!runs[0]}}
const GATES=[],BSH=[],BARS=[];
function buildGates(){for(const def of R.RUN_GATES){const s=GEO[def.id],d=scanLine(s),mid=(d.lo+d.hi)/2,w=d.hi-d.lo;
  const bx=s.ax==='x'?{x0:s.line-.75,x1:s.line+.75,z0:d.lo-.2,z1:d.hi+.2}:{x0:d.lo-.2,x1:d.hi+.2,z0:s.line-.75,z1:s.line+.75};
  const gx=s.ax==='x'?s.line:mid,gz=s.ax==='x'?mid:s.line,ax=s.ax==='x'?s.line+s.app*1.7:mid,az=s.ax==='x'?mid:s.line+s.app*1.7;
  const g=new T.Group(),bars=new Batch();into(bars,()=>{const n=Math.max(4,Math.round(w/.32));for(let i=0;i<=n;i++)box(.07,3.3,.07,-w/2+i*w/n,1.65,0,C.iron);for(const y of[.5,1.6,2.7])box(w+.1,.1,.09,0,y,0,C.iron);box(.34,.42,.16,0,1.3,.08,C.gold);box(.2,.16,.18,0,1.56,.08,C.gold)});
  g.add(new T.Mesh(geoOf(bars,true),toon({batch:1})));
  const cv=document.createElement('canvas');cv.width=512;cv.height=128;const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(2.8,.7,1);sp.position.y=3.75;g.add(sp);
  const glow=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffd27a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));glow.scale.set(w+2,4.2,1);glow.position.y=1.6;g.add(glow);
  g.position.set(gx,0,gz);g.rotation.y=s.ax==='x'?Math.PI/2:0;scene.add(g);
  const o={id:def.id,to:def.to,from:def.from,box:bx,g,sp,cv,glow,open:false,lift:0,x:gx,z:gz,ax,az,found:d.found};GATES.push(o);signGate(o)}}
function signGate(o){const c=o.cv.getContext('2d');c.clearRect(0,0,512,128);c.fillStyle=C.ink;c.beginPath();c.roundRect?c.roundRect(8,10,496,108,18):c.rect(8,10,496,108);c.fill();c.strokeStyle=C.gold;c.lineWidth=5;c.stroke();c.fillStyle=C.ivory;c.textAlign='center';c.textBaseline='middle';c.font='bold 34px Georgia,serif';c.fillText('Read here to open',256,46);c.font='26px Georgia,serif';c.fillText(REGN[o.to].replace(/^the /,'The '),256,88);o.sp.material.map.needsUpdate=true}
const BOOKCOL=['#a63a2a','#1f5a66','#2f6b55','#d9a441','#5e1150','#efe2c4','#55361f','#b8862f'];
function buildBars(){for(const def of BARDEF){const s={ax:'z',line:def.line,a:def.a,b:def.b},d=scanLine(s),mid=(d.lo+d.hi)/2,w=Math.max(1.6,d.hi-d.lo);
  const g=new T.Group(),layers=[];for(let k=0;k<R.RUN_PLANKS;k++){const b=new Batch();let x=-w/2+.06+(k%2)*.09,i=0;into(b,()=>{while(true){const bw=.1+((k*7+i*3)%4)*.022,h=.27+((k+i)%3)*.035,gap=.13+((k*5+i*7)%3)*.035;if(x+bw>w/2-.04)break;box(bw,h,.3,x+bw/2,.035+h/2,0,BOOKCOL[(k*3+i)%BOOKCOL.length],3,0,0,((k*3+i)%3-1)*.13);x+=bw+gap;i++}box(w,.035,.2,0,.018,0,C.woodD,3)});
   const m=new T.Mesh(geoOf(b,true),toon({batch:1}));m.position.y=k*.44;g.add(m);const gh=new T.Mesh(m.geometry,ghostMat());gh.position.copy(m.position);gh.visible=false;gh.renderOrder=4;g.add(gh);layers.push({m,s:1,gh})}
  g.position.set(mid,0,def.line);scene.add(g);
  const cv=document.createElement('canvas');cv.width=256;cv.height=56;const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(1.9,.42,1);sp.position.set(mid,2.75,def.line);scene.add(sp);
  const o={id:def.id,n:def.n,x0:d.lo,x1:d.hi,line:def.line,mid,w,g,layers,sp,cv,planks:R.RUN_PLANKS,tear:0,build:0,shown:-1,ox:mid,oz:def.line+1.7,ix:mid,iz:def.line-1.7,found:d.found,flash:0};
  const [ox,oz]=L.qFree(o.ox,o.oz,.45);o.ox=ox;o.oz=oz;const [ix,iz]=L.qFree(o.ix,o.iz,.45);o.ix=ix;o.iz=iz;BARS.push(o);drawBar(o)}}
let GHM=null;function ghostMat(){if(!GHM)GHM=new T.MeshBasicMaterial({color:'#ffd27a',transparent:true,opacity:.28,depthWrite:false});return GHM}
function ghostsOn(o){return(RN.ph==='wave'||RN.ph==='break'||RN.ph==='prep')&&(!o.hatch||regOpen(o.reg))}
function drawBar(o){const p=o.planks,gOn=ghostsOn(o);o.layers.forEach((l,k)=>{l.m.visible=k<p;if(l.gh)l.gh.visible=gOn&&k>=p});if(o.shown===p)return;o.shown=p;const c=o.cv.getContext('2d');c.clearRect(0,0,256,56);const gap=40,x0=128-(R.RUN_PLANKS-1)*gap/2;
 for(let k=0;k<R.RUN_PLANKS;k++){c.fillStyle=k<p?'#d9a441':'rgba(15,42,51,.35)';c.strokeStyle='#0f2a33';c.lineWidth=3;c.beginPath();c.roundRect?c.roundRect(x0+k*gap-15,12,30,30,6):c.rect(x0+k*gap-15,12,30,30);c.fill();c.stroke()}o.sp.material.map.needsUpdate=true}
let PLACING=false;
function runSolid(x,z,r){for(const g of GATES)if(!g.open&&!PLACING){const b=g.box;if(x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)return true}for(const s of BSH){if(s.rise>.5&&R.inTurnedRect(x,z,s.x,s.z,s.yaw||0,.8,.27,r))return true}return!!(boxO&&R.inTurnedRect(x,z,boxO.x,boxO.z,boxO.g.rotation.y,.68,.44,r))}
const e0=L.extra;L.extra=function(x,z,r){if(runSolid(x,z,r))return true;
 if(r>.4&&r<.44)for(const b of BARS)if(b.planks>0&&x>b.x0-r&&x<b.x1+r&&z>b.line-R.RUN_BAR_HALF-r&&z<b.line+R.RUN_BAR_HALF+r)return true;return e0(x,z,r)};
function barHit(x,z){for(const b of BARS)if(b.planks>0&&x>b.x0-.3&&x<b.x1+.3&&Math.abs(z-b.line)<.6)return true;return false}
function regrid(){try{NG.g=null;PF.cache.clear();PF.budget=99}catch(e){}}
function regridAt(x0,z0,x1,z1){try{const g=NG.g;if(!g){regrid();grid();return}const i0=Math.max(0,Math.floor((x0-NG.x0)/NG.cs)),i1=Math.min(NG.nx-1,Math.ceil((x1-NG.x0)/NG.cs)),j0=Math.max(0,Math.floor((z0-NG.z0)/NG.cs)),j1=Math.min(NG.nz-1,Math.ceil((z1-NG.z0)/NG.cs));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)g[j*NG.nx+i]=botBlocked(NG.x0+(i+.5)*NG.cs,NG.z0+(j+.5)*NG.cs,.45)?1:0;PF.cache.clear();PF.budget=99}catch(e){regrid()}}
const PLACED=[];
function findSpot(room,want,w,d){let best=null,bs=1e9;for(let dx=-7.5;dx<=7.5;dx+=.75)for(let dz=-7.5;dz<=7.5;dz+=.75){const x=want[0]+dx,z=want[1]+dz;if(roomAt(x,z)!==room)continue;
 for(let q=0;q<4;q++){const yaw=q*Math.PI/2,fx=Math.sin(yaw),fz=Math.cos(yaw),rx=fz,rz=-fx;let ok=true;
  for(let a=-1;a<=1&&ok;a+=.25)for(let b=-1;b<=1&&ok;b+=.5){const px=x+rx*a*(w/2+.55)+fx*b*(d/2+.55),pz=z+rz*a*(w/2+.55)+fz*b*(d/2+.55);if(blocked(px,pz,.2)||roomAt(px,pz)!==room)ok=false}
  for(let k=1;k<=4&&ok;k++){const px=x+fx*(d/2+k*.55),pz=z+fz*(d/2+k*.55);if(blocked(px,pz,.3)||roomAt(px,pz)!==room)ok=false}
  for(const u of PLACED)if(Math.hypot(u[0]-x,u[1]-z)<3.5)ok=false;
  if(!ok)continue;let back=0;for(const a of[-.6,0,.6])if(blocked(x-fx*(d/2+.6)+rx*a*w/2,z-fz*(d/2+.6)+rz*a*w/2,.1))back++;
  const sc=Math.hypot(dx,dz)-back*2.2;if(sc<bs){bs=sc;best={x,z,yaw}}}}
 if(best)PLACED.push([best.x,best.z]);return best}
function doorsOf(room){const ar=AREAS.filter(a=>a.room===room);if(!ar.length)return[];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const a of ar){const r=a.r1!=null?a.r1:a.r;if(r!=null&&a.x!=null){x0=Math.min(x0,a.x-r);x1=Math.max(x1,a.x+r);z0=Math.min(z0,a.z-r);z1=Math.max(z1,a.z+r)}else{x0=Math.min(x0,a.x0);x1=Math.max(x1,a.x1);z0=Math.min(z0,a.z0);z1=Math.max(z1,a.z1)}}
 const pts=[];for(let x=x0-1;x<=x1+1;x+=.5)for(let z=z0-1;z<=z1+1;z+=.5){if(roomAt(x,z)!==room||blocked(x,z,.42))continue;for(const [ox,oz] of [[.9,0],[-.9,0],[0,.9],[0,-.9]]){const nx=x+ox,nz=z+oz,nr=roomAt(nx,nz);if(nr&&nr!==room&&!blocked(nx,nz,.42)){pts.push([x+ox/2,z+oz/2]);break}}}
 const cl=[];for(const p of pts){let c=cl.find(q=>Math.hypot(q.x-p[0],q.z-p[1])<2.5);if(!c){c={x:p[0],z:p[1],n:0,sx:0,sz:0};cl.push(c)}c.sx+=p[0];c.sz+=p[1];c.n++;c.x=c.sx/c.n;c.z=c.sz/c.n}return cl.filter(c=>c.n>=2)}
function seesFront(x,z,fx,fz,door){const ax=x+fx*.9,az=z+fz*.9,dx=door.x-ax,dz=door.z-az,d=Math.hypot(dx,dz);if(d<2.5)return 0;const c=(fx*dx+fz*dz)/d;if(c<.3)return 0;for(let t=.05;t<.95;t+=Math.min(.1,.5/d))if(projBlocked(ax+dx*t,1.2,az+dz*t))return 0;return c}
function wallAt(x,z){if(!LIB.inArea(x,z,.05))return true;const sg=L.segAt?L.segAt(x,z,.05):null;if(sg&&topOf(sg)>2.4)return true;for(const b of boxes)if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&topOf(b)>2.4)return true;return false}
function findWallSpot(room,want,w,d){const doors=doorsOf(room);let best=null,bs=1e9;for(let dx=-12;dx<=12;dx+=.5)for(let dz=-12;dz<=12;dz+=.5){const x=want[0]+dx,z=want[1]+dz;if(roomAt(x,z)!==room)continue;
 for(let q=0;q<4;q++){const yaw=q*Math.PI/2,fx=Math.sin(yaw),fz=Math.cos(yaw),rx=fz,rz=-fx;let ok=true;
  for(const a of[-.55,0,.55]){const bx=x-fx*(d/2+.35)+rx*a*w,bz=z-fz*(d/2+.35)+rz*a*w;if(!wallAt(bx,bz)){ok=false;break}}if(!ok)continue;
  for(let a=-1;a<=1&&ok;a+=.25)for(const b of[-.6,0,1]){const px=x+rx*a*(w/2+.4)+fx*b*(d/2+(b>0?.45:0)),pz=z+rz*a*(w/2+.4)+fz*b*(d/2+(b>0?.45:0));if(blocked(px,pz,.12)||roomAt(px,pz)!==room){ok=false;break}}
  for(let k=1;k<=4&&ok;k++){const px=x+fx*(d/2+k*.55),pz=z+fz*(d/2+k*.55);if(blocked(px,pz,.3)||roomAt(px,pz)!==room)ok=false}
  for(const u of PLACED)if(Math.hypot(u[0]-x,u[1]-z)<3.5)ok=false;if(!ok)continue;
  let face=0;for(const dr of doors)face=Math.max(face,seesFront(x,z,fx,fz,dr));
  const sc=.1*Math.hypot(dx,dz)-face*6-(face>0?3:0);if(sc<bs){bs=sc;best={x,z,yaw,face,doors:doors.length}}}}
 if(best)PLACED.push([best.x,best.z]);return best}
function buildShelves(){PLACING=true;try{buildShelvesNow()}finally{PLACING=false}}
function buildShelvesNow(){for(const k of R.BOON_SHELVES){const sp=findWallSpot(SHELF_ROOM[k],SHELF_SPOT[k],1.6,.5)||findSpot(SHELF_ROOM[k],SHELF_SPOT[k],1.6,.5);if(sp)BSH.push(makeShelf(k,sp.x,sp.z,sp.yaw));else{const [x,z]=L.qFree(SHELF_SPOT[k][0],SHELF_SPOT[k][1],.95);BSH.push(makeShelf(k,x,z,0))}}}
function makeShelf(k,x,z,yaw){const g=new T.Group(),b=new Batch(),col=SHELF[k].col;into(b,()=>{box(1.5,2.1,.06,0,1.05,-.18,C.woodD,3);for(const sx of[-.71,.71])box(.08,2.1,.42,sx,1.05,0,C.woodD,3);box(1.58,.1,.5,0,2.12,0,C.wood,3);box(1.42,.1,.42,0,.05,0,C.woodD,3);for(let s=0;s<3;s++){box(1.34,.05,.36,0,.12+s*.66,.02,C.wood,3);for(let i=0;i<8;i++){const h=.48-(i%3)*.06;box(.13,h,.26,-.56+i*.16,.145+s*.66+h/2,.0,i%2?col:C.paper)}}});
 g.add(new T.Mesh(geoOf(b,true),toon({batch:1})));
 const cv=document.createElement('canvas');cv.width=512;cv.height=160;const c=cv.getContext('2d');c.fillStyle=col;c.beginPath();c.roundRect?c.roundRect(8,8,496,144,20):c.rect(8,8,496,144);c.fill();c.strokeStyle=C.gold;c.lineWidth=6;c.stroke();c.fillStyle=C.ivory;c.textAlign='center';c.textBaseline='middle';c.font='bold 52px Georgia,serif';c.fillText(SHELF[k].name,256,62);c.font='28px Georgia,serif';c.fillText(SHELF[k].does,256,116);
 const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(2.2,.69,1);sp.position.y=2.75;g.add(sp);
 const glow=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffd27a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));glow.scale.set(3,3,1);glow.position.set(0,1.1,-.35);g.add(glow);
 g.position.set(x,0,z);g.scale.set(1,.001,1);g.rotation.y=yaw;g.visible=false;scene.add(g);const o={k,x,z,yaw,g,glow,rise:0,reg:SHELF_REG[k]};
 o.pt=L.pt({prio:true,x:x+Math.sin(yaw)*1.25,z:z+Math.cos(yaw)*1.25,reach:2.6,label:()=>(RN.ph==='wave'?'between waves: ':'')+'read from the '+SHELF[k].name+' shelf',btn:'Read',on:()=>(RN.ph==='break'||RN.ph==='wave')&&o.rise>=1,use:()=>askRead({shelf:k})});return o}
function buildBox(){const bs=findSpot('stacks',BOX_SPOTS.stacks[0],1.5,1)||{x:BOX_SPOTS.stacks[0][0],z:BOX_SPOTS.stacks[0][1],yaw:0},x=bs.x,z=bs.z,g=new T.Group(),b=new Batch();into(b,()=>{box(1.3,.8,.8,0,.4,0,C.woodD,3);box(1.36,.12,.86,0,.84,0,C.gold,3);box(1.2,.34,.72,0,1.07,-.06,C.wood,3,-.5,0,0);box(.2,.24,.06,0,.58,.42,C.gold,3);for(const sx of[-.55,.55])box(.08,.82,.84,sx,.41,0,C.gold,3)});
 g.add(new T.Mesh(geoOf(b,true),toon({batch:1})));const cv=document.createElement('canvas');cv.width=512;cv.height=160;const c=cv.getContext('2d');c.fillStyle='#5e1150';c.beginPath();c.roundRect?c.roundRect(8,8,496,144,20):c.rect(8,8,496,144);c.fill();c.strokeStyle=C.gold;c.lineWidth=6;c.stroke();c.fillStyle=C.ivory;c.textAlign='center';c.textBaseline='middle';c.font='bold 52px Georgia,serif';c.fillText('The Box',256,62);c.font='28px Georgia,serif';c.fillText('read for a new weapon',256,116);
 const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(2.2,.69,1);sp.position.y=2.35;g.add(sp);
 const glow=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#d78cff',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.5}));glow.scale.set(4,4,1);glow.position.y=1;g.add(glow);
 g.position.set(x,0,z);g.rotation.y=bs.yaw;scene.add(g);boxO={x,z,g,glow,spin:0};boxO.pt=L.pt({x:x+Math.sin(bs.yaw)*1.3,z:z+Math.cos(bs.yaw)*1.3,reach:2.4,prio:true,label:()=>(RN.ph==='wave'?'between waves: ':'')+'read at the Box for a new weapon',btn:'Read',on:()=>(RN.ph==='break'||RN.ph==='wave')&&regOpen('stacks'),use:()=>askRead({box:true})})}
const BOX_ROOM={stacks:'stacks',west:'nooks',east:'maproom'};function moveBox(){const ox=boxO.x,oz=boxO.z,spots=[];for(const r of RN.open)for(const p of BOX_SPOTS[r]||[])if(Math.hypot(p[0]-boxO.x,p[1]-boxO.z)>3)spots.push([p,r]);const pk=spots[mixR()%Math.max(1,spots.length)];if(!pk)return;const i=PLACED.findIndex(u=>Math.hypot(u[0]-boxO.x,u[1]-boxO.z)<.01);if(i>=0)PLACED.splice(i,1);const sp=findSpot(BOX_ROOM[pk[1]],pk[0],1.5,1);if(!sp)return;const x=sp.x,z=sp.z;boxO.g.rotation.y=sp.yaw;
 L.dust(boxO.x,1,boxO.z,22,'#5e1150');boxO.x=x;boxO.z=z;boxO.g.position.set(x,0,z);boxO.pt.x=x+Math.sin(sp.yaw)*1.3;boxO.pt.z=z+Math.cos(sp.yaw)*1.3;L.dust(x,1,z,22,'#d78cff');regridAt(ox-1.8,oz-1.8,ox+1.8,oz+1.8);regridAt(x-1.8,z-1.8,x+1.8,z+1.8)}
function mixR(){RN.seed=R.mixSeed(RN.seed+1013);return RN.seed}
function defendSecs(reg){const W=L.WSEC||{};if(reg==='start')return[...(W.fire||[]),...(W.music||[])];if(reg==='west')return[...(W.nooks||[]),...(W.kitchen||[])];if(reg==='stacks'){const s=(W.stacks||[]).slice().sort((a,b)=>Math.hypot(a.x,a.z+41)-Math.hypot(b.x,b.z+41)),out=[];for(let i=0;i<10&&s.length;i++)out.push(s[Math.floor(i*(s.length-1)/9)]);return out.filter((v,i,a)=>v&&a.indexOf(v)===i)}return[]}
function addShelves(reg){for(const sec of defendSecs(reg)){if(RN.shelves.some(s=>s.id===sec.id))continue;const [x,z]=L.qFree(sec.x+sec.nx*1.05,sec.z+sec.nz*1.05,.42);RN.shelves.push({id:sec.id,reg,start:R.RUN_BOOKS_PER_SHELF,books:R.RUN_BOOKS_PER_SHELF,ax:x,az:z});L.qShow(sec,1)}}
function showShelf(s){const sec=L.SECT[s.id];if(sec)L.qShow(sec,s.start?s.books/s.start:1)}
function tally(){let kept=0,start=0;for(const s of RN.shelves){kept+=s.books;start+=s.start}return{kept,start}}
function shelfName(id){const sec=L.SECT[id];const g=sec&&sec.f&&sec.f.genre;return g?'the '+(L.SHORT&&L.SHORT[g]||g)+' shelf':'a shelf'}
function lumpy(r,seed){const g=new T.IcosahedronGeometry(r,1),p=g.attributes.position;let h=seed;for(let i=0;i<p.count;i++){h=R.mixSeed(h+i);const k=.78+(h%1000)/1000*.5;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k*.8,p.getZ(i)*k)}g.computeVertexNormals();return g}
const ZN=[['hips','root',0,.88,0],['pelvis','hips',0,0,0,'t','#2b3340',[.44,.22,.26],[0,.02,0]],
 ['thighL','hips',-.12,-.02,0,'t','#2b3340',[.17,.44,.19],[0,-.22,0]],['thighR','hips',.12,-.02,0,'t','#2b3340',[.17,.44,.19],[0,-.22,0]],
 ['shinL','thighL',0,-.43,0,'t','#2b3340',[.15,.42,.17],[0,-.21,0]],['shinR','thighR',0,-.43,0,'t','#2b3340',[.15,.42,.17],[0,-.21,0]],
 ['footL','shinL',0,-.42,0,'t','#1c2a2e',[.17,.1,.3],[0,-.02,.05]],['footR','shinR',0,-.42,0,'t','#1c2a2e',[.17,.1,.3],[0,-.02,.05]],
 ['torso','hips',0,.1,0,'t','#a63a2a',[.48,.62,.28],[0,.31,0]],['hood','torso',0,.6,-.13,'t','#a63a2a',[.38,.22,.15],[0,0,0]],
 ['head','torso',0,.63,.03,'t','#8fa489',[.3,.32,.3],[0,.17,.02]],
 ['face','head',0,.15,.176,'b','#9cc8de',[.27,.25,.012],[0,0,0]],['sockL','head',-.068,.19,.183,'b','#1b2226',[.085,.07,.012],[0,0,0]],['sockR','head',.068,.19,.183,'b','#1b2226',[.085,.07,.012],[0,0,0]],
 ['eyeL','head',-.068,.186,.19,'b','#eaf8ff',[.03,.03,.012],[0,0,0]],['eyeR','head',.068,.186,.19,'b','#eaf8ff',[.03,.03,.012],[0,0,0]],['mouth','head',.02,.07,.183,'b','#2a1216',[.08,.1,.012],[0,0,0]],['teeth','head',.02,.112,.19,'b','#d8d2b8',[.07,.022,.012],[0,0,0]],
 ['hair','head',0,.335,-.01,'t','#4a3324',[.32,.07,.33],[0,0,0]],['rot','head',0,.34,-.01,'r','#c7839a'],['rot2','head',.08,.4,.06,'r','#8fd14f'],
 ['armL','torso',-.31,.56,0,'t','#a63a2a',[.14,.32,.15],[0,-.15,0]],['armR','torso',.31,.56,0,'t','#a63a2a',[.14,.32,.15],[0,-.15,0]],
 ['foreL','armL',0,-.3,0,'t','#a63a2a',[.13,.3,.14],[0,-.14,0]],['foreR','armR',0,-.3,0,'t','#a63a2a',[.13,.3,.14],[0,-.14,0]],
 ['handL','foreL',0,-.3,0,'t','#8fa489',[.12,.12,.12],[0,-.04,0]],['handR','foreR',0,-.3,0,'t','#8fa489',[.12,.12,.12],[0,-.04,0]],
 ['hold','torso',0,.52,.38],['phone','hold',0,0,0,'n','#15191c',[.28,.48,.035],[0,0,0]],['screen','hold',0,0,-.004,'b','#7fd0ff',[.31,.51,.03],[0,0,0]],['lens','hold',-.08,.17,.026,'n','#0b0e10',[.08,.08,.02],[0,0,0]],
 ['feedA','hold',0,0,-.022,'b','#ffd1e8',[.23,.1,.006],[0,0,0]],['feedB','hold',0,0,-.022,'b','#fff1a8',[.23,.1,.006],[0,0,0]],['thumb','hold',.1,-.08,-.04,'t','#8fa489',[.05,.1,.05],[0,0,0]],
 ['book','hold',0,-.02,-.01,'n','#f4ecd8',[.42,.3,.04],[0,0,0]],['cover','hold',0,-.02,.015,'n','#1f5a66',[.44,.32,.02],[0,0,0]],
 ['carry','torso',0,.3,-.26,'t','#d9a441',[.4,.12,.3],[0,.06,0]]];
const NB={root:null},ZK=[];let PARTS=[];
function buildRaiders(){const N=SLOTS;
 const mk=(g,m,col)=>{const im=new T.InstancedMesh(g,m,N);im.frustumCulled=false;for(let i=0;i<N;i++){dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);im.setColorAt(i,tc.set(col))}scene.add(im);return im};
 NB.root=new T.Object3D();NB.root.rotation.order='YXZ';
 for(const z of ZN){const o=new T.Object3D();o.rotation.order='YXZ';o.position.set(z[2],z[3],z[4]);o.userData.base=[z[2],z[3],z[4]];NB[z[0]]=o;NB[z[1]].add(o);if(!z[5])continue;ZK.push(z[0]);
  let g;if(z[5]==='r')g=lumpy(z[0]==='rot'?.17:.09,z[0]==='rot'?7:31);else{g=new T.BoxGeometry(z[7][0],z[7][1],z[7][2]);g.translate(z[8][0],z[8][1],z[8][2])}
  RG[z[0]]=mk(g,z[5]==='t'||z[5]==='n'?toon({}):new T.MeshBasicMaterial({color:'#ffffff'}),z[6]);if(z[5]==='t'){RG[z[0]+'I']=mk(g,inkMat({}),'#000000');ZK.push(z[0]+'I')}}
 PARTS=ZK.slice();
 {const bg=new T.CylinderGeometry(.3,.12,1,4,1,true);bg.rotateY(Math.PI/4);bg.rotateX(Math.PI/2);bg.translate(0,0,.5);RG.beam=mk(bg,new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.38,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),'#2f8fff');PARTS.push('beam')}
 RG.pop=[];const ptx=[0,1].map(q=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');if(q){c.fillStyle='#e8433a';c.beginPath();c.arc(32,32,26,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=5;c.stroke();c.fillStyle='#fff';c.font='bold 30px Inter,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('99',32,34)}else{c.fillStyle='#ff4f7a';c.beginPath();c.moveTo(32,56);c.bezierCurveTo(-4,30,10,0,32,18);c.bezierCurveTo(54,0,68,30,32,56);c.fill();c.strokeStyle='#fff';c.lineWidth=4;c.stroke()}return new T.CanvasTexture(cv)});
 for(let i=0;i<N;i++)RG.pop.push([0,1].map(q=>{const sp=new T.Sprite(new T.SpriteMaterial({map:ptx[q],transparent:true,depthWrite:false}));sp.visible=false;sp.renderOrder=6;scene.add(sp);return sp}));
 RG.lab=[];RG.glow=[];for(let i=0;i<N;i++){const cv=document.createElement('canvas');cv.width=256;cv.height=72;const tx=new T.CanvasTexture(cv),sp=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false}));sp.scale.set(1.5,.42,1);sp.visible=false;sp.renderOrder=5;scene.add(sp);RG.lab.push({sp,cv,tx,txt:''});
  const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#4fb3ff',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.6}));gl.scale.setScalar(.9);gl.visible=false;scene.add(gl);RG.glow.push(gl)}
 const pb=new T.BoxGeometry(.5,.18,.36);pb.translate(0,.09,0);RG.pile=new T.InstancedMesh(pb,toon({}),20);RG.pile.frustumCulled=false;for(let i=0;i<20;i++){dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.updateMatrix();RG.pile.setMatrixAt(i,dummy.matrix);RG.pile.setColorAt(i,tc.set(['#a63a2a','#1f5a66','#2f6b55','#d9a441'][i%4]))}scene.add(RG.pile);
 RG.proj=new T.InstancedMesh(new T.BoxGeometry(.24,.09,.3),toon({}),64);RG.proj.frustumCulled=false;for(let i=0;i<64;i++){dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.updateMatrix();RG.proj.setMatrixAt(i,dummy.matrix);RG.proj.setColorAt(i,tc.set('#1f5a66'))}scene.add(RG.proj);
 const pg=new T.CylinderGeometry(1,1,.03,20);pg.translate(0,.02,0);RG.pool=new T.InstancedMesh(pg,new T.MeshBasicMaterial({color:'#1c2a5e',transparent:true,opacity:.75}),8);RG.pool.frustumCulled=false;for(let i=0;i<8;i++){dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.updateMatrix();RG.pool.setMatrixAt(i,dummy.matrix)}scene.add(RG.pool);
 const fg=new T.PlaneGeometry(1,1.5);fg.translate(0,.75,0);const f2=fg.clone();f2.rotateY(Math.PI/2);RG.fire=[];for(let i=0;i<4;i++){const g=new T.Group();g.add(new T.Mesh(fg,fireMat),new T.Mesh(f2,fireMat));const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffb060',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.8}));gl.scale.setScalar(2.4);gl.position.y=.8;g.add(gl);g.visible=false;scene.add(g);RG.fire.push(g)}}
function label(i,r){const l=RG.lab[i],c=l.cv.getContext('2d');
 if(r.st==='turn'||r.st==='leave'){const f=r.st==='leave'?1:Math.min(1,1-r.t/R.RUN_TURN_SECONDS),txt='t|'+Math.round(f*20);if(l.txt===txt)return;l.txt=txt;c.clearRect(0,0,256,72);c.font='bold 22px Georgia,serif';c.textAlign='center';c.textBaseline='middle';const name=f>=1?'A reader now':'Reading',w=c.measureText(name).width+22;
  c.fillStyle='#1f5a66';c.beginPath();c.roundRect?c.roundRect(128-w/2,4,w,30,9):c.rect(128-w/2,4,w,30);c.fill();c.fillStyle='#efe2c4';c.fillText(name,128,20);c.fillStyle='rgba(15,42,51,.45)';c.fillRect(48,46,160,12);c.fillStyle='#d9a441';c.fillRect(48,46,160*f,12);c.strokeStyle='#0f2a33';c.lineWidth=2;c.strokeRect(48,46,160,12);l.tx.needsUpdate=true;return}
 const max=R.pipsFor(r.kind,RN.wave),txt=r.kind+'|'+r.pips+'|'+max+'|'+r.st+'|'+(r.slowT>0?1:0)+'|'+(r.st==='claw'?1:0);if(l.txt===txt)return;l.txt=txt;c.clearRect(0,0,256,72);
 const wind=r.st==='wind'||r.st==='swing'||r.st==='claw';c.font='bold 22px Georgia,serif';c.textAlign='center';c.textBaseline='middle';const name=wind?'Look out':r.st==='tear'?'Tearing down':r.st==='torch'?'Torch Burner':KNAME[r.kind]+(r.carry?' + '+r.carry:''),w=Math.min(250,c.measureText(name).width+22);c.fillStyle=wind||r.st==='tear'?'#5e1150':r.slowT>0?'#1c2a5e':'#0f2a33';c.beginPath();c.roundRect?c.roundRect(128-w/2,4,w,30,9):c.rect(128-w/2,4,w,30);c.fill();c.fillStyle='#efe2c4';c.fillText(name,128,20);
 const gap=26,x0=128-(max-1)*gap/2;for(let k=0;k<max;k++){c.beginPath();c.arc(x0+k*gap,54,9,0,Math.PI*2);c.fillStyle=k<r.pips?'#8fd14f':'rgba(15,42,51,.35)';c.fill();c.lineWidth=2.5;c.strokeStyle='#0f2a33';c.stroke()}l.tx.needsUpdate=true}
function buildLauncher(){const g=new T.Group(),b=new Batch();into(b,()=>{box(.11,.13,.52,0,0,0,C.woodD,3);cyl(.045,.05,.36,0,.02,-.38,C.gold,0,10,Math.PI/2,0,0);box(.2,.13,.2,0,.12,-.02,C.wood,3);box(.06,.16,.07,0,-.12,.12,C.woodD,3)});
 g.add(new T.Mesh(geoOf(b,true),toon({batch:1})));const hb=[];for(let i=0;i<6;i++){const m=solo(new T.BoxGeometry(.15,.025,.12),BOOKCOL[i]);m.position.set(0,.2+i*.028,-.02);g.add(m);hb.push(m)}
 const acc={},add=(k,parts)=>{const a=new T.Group();for(const [geo,col,x,y,z,rx,ry,rz] of parts){const m=solo(geo,col);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);a.add(m)}a.visible=false;g.add(a);acc[k]=a};
 add('long',[[new T.CylinderGeometry(.025,.025,.7,8),'#efe2c4',0,.03,-.75,Math.PI/2],[new T.BoxGeometry(.05,.07,.12),C.gold,0,.11,-.18]]);
 add('dictionary',[[new T.BoxGeometry(.3,.2,.34),'#55361f',0,.24,-.05],[new T.BoxGeometry(.28,.17,.02),C.paper,0,.24,-.23]]);
 add('minigun',[[new T.CylinderGeometry(.02,.02,.5,6),'#1c2a2e',.04,.02,-.55,Math.PI/2],[new T.CylinderGeometry(.02,.02,.5,6),'#1c2a2e',-.04,.02,-.55,Math.PI/2],[new T.CylinderGeometry(.02,.02,.5,6),'#1c2a2e',0,.07,-.55,Math.PI/2],[new T.CylinderGeometry(.02,.02,.5,6),'#1c2a2e',0,-.03,-.55,Math.PI/2]]);
 add('rocket',[[new T.CylinderGeometry(.09,.09,.62,12),'#a63a2a',0,.08,-.3,Math.PI/2],[new T.ConeGeometry(.08,.14,12),C.gold,0,.08,-.66,-Math.PI/2]]);
 add('popup',[[new T.BoxGeometry(.32,.04,.24),'#d9a441',0,.22,-.08],[new T.BoxGeometry(.04,.16,.1),'#a63a2a',-.08,.3,-.08],[new T.BoxGeometry(.04,.12,.1),'#2f6b55',.08,.28,-.08]]);
 add('boomerang',[[new T.BoxGeometry(.06,.02,.4),'#5e1150',.08,.2,-.18,0,.6],[new T.BoxGeometry(.06,.02,.4),'#5e1150',-.08,.2,-.18,0,-.6]]);
 add('volley',[[new T.CylinderGeometry(.015,.015,.4,6),'#efe2c4',-.08,.06,-.5,Math.PI/2,0,-.3],[new T.CylinderGeometry(.015,.015,.4,6),'#efe2c4',0,.06,-.52,Math.PI/2],[new T.CylinderGeometry(.015,.015,.4,6),'#efe2c4',.08,.06,-.5,Math.PI/2,0,.3]]);
 add('inkwell',[[new T.CylinderGeometry(.09,.11,.2,12),'#1c2a5e',0,.26,-.05],[new T.CylinderGeometry(.05,.05,.06,10),C.gold,0,.39,-.05]]);
 g.scale.setScalar(.42);g.position.set(.32,-.27,-.62);cam.add(g);g.traverse(o=>{o.renderOrder=9;if(o.material){o.material.depthTest=false}});launcher={g,hb,acc,kick:0,swing:0,swap:0}}
function wearWeapon(){if(!launcher)return;for(const k in launcher.acc)launcher.acc[k].visible=k===RN.weapon;launcher.swap=.45}
function derive(){RN.pts=R.boonPoints(RN.boons);const before=RN.pairs;RN.pairs=R.pairsFor(RN.pts);for(const p of RN.pairs)if(!before.includes(p)){pop('Pair unlocked');pop(PAIRN[p],true);if(p==='ironwill'&&!RN.ironGiven){RN.ironGiven=true;RN.winds++}}
 RN.hopper=R.hopperSize(RN.pts.reach,WS().hopper);RN.ammo=Math.min(RN.ammo,RN.hopper)}
const lt0=L.ltoast;L.ltoast=function(m,ms){if(/soot|relight|dark wing|reading test to/i.test(String(m)))return;return lt0.apply(this,arguments)};const s0=L.speed;L.speed=function(){const s=s0();return RN.ph==='wave'||RN.ph==='break'||RN.ph==='prep'?s*R.speedMultiplier(RN.pts.speed):s};
function startExplore(){L.qClose();Object.assign(RN,{ph:'break',wave:0,clock:0,bt:0});addShelves('start');let more=true;while(more){more=false;for(const g of GATES){if(g.open||!R.gatesOpenable(RN.open).includes(g.id))continue;RN.open=R.openRegion(RN.open,g.id);for(const q of GATES)if(q.to===g.to){q.open=true;q.lift=1;q.g.position.y=3.6;q.g.visible=false;const b=q.box;regridAt(b.x0-1,b.z0-1,b.x1+1,b.z1+1)}addShelves(g.to);more=true}}for(const s of RN.shelves)showShelf(s);
 L.tp(0,0,25,Math.PI,'Every room is open. Read at a shelf for its power.');PAD.classList.add('on');HUD.hidden=false;RX.classList.add('on');AMM.style.display='block';hud();log('Siege','Exploring the open castle');setTimeout(()=>{const a=L.ac&&L.ac();if(!a||a.state!=='running')toast('Tap the screen once to turn the sound on.')},1500)}
function startRun(){L.qClose();Object.assign(RN,{ph:'prep',wave:0,clock:0,t:8,burned:0,burnedLast:0,quiet:0,press:0,hitsNow:0,dousing:null,douse:0});addShelves('start');for(const s of RN.shelves)showShelf(s);
 L.tp(0,0,25,Math.PI,RN.hunt?'They are coming for you.':'Hold the doors.');PAD.classList.add('on');HUD.hidden=false;RX.classList.add('on');AMM.style.display='block';hud();
 snd(()=>{for(let i=0;i<3;i++){L.note(587.3,i*.45,1.4,.4);L.note(880,i*.45+.02,1.1,.22)}});log('Siege','The endless siege began');setTimeout(()=>{const a=L.ac&&L.ac();if(!a||a.state!=='running')toast('Tap the screen once to turn the sound on.')},1500)}
function startWave(){RN.wave++;const plan=R.runWave(RN.wave,RN.extra);RN.extra=0;RN.queue=plan.raiders.map(r=>Object.assign({},r));RN.gap=plan.spawnGapSeconds;RN.wspeed=plan.speedMultiplier;RN.spawnT=.3;RN.ph='wave';RN.reads=0;RN.clean=true;
 if(L.qKind()==='runread'||L.qKind()==='runtitle')L.qClose();pop('Wave '+RN.wave);if(RN.wave===4||RN.wave===8)pop('They are harder to reach now',true);snd(()=>{L.note(392,0,.5,.4);L.note(311.1,.25,.8,.4)});hud()}
function hostileN(){let n=0;for(const r of RN.raiders)if(hostile(r))n++;return n}
function pickTarget(){const open=RN.shelves.filter(s=>s.books>0);if(!open.length)return null;open.sort((a,b)=>b.books-a.books);return open[mixR()%Math.min(open.length,5)]}
const HATCH_DEF=[{id:'h-corr',room:'corr',reg:'stacks',want:[0,-37],n:'the passage hatch'},{id:'h-stacks-e',room:'stacks',reg:'stacks',want:[17.7,-64.2],n:'the East Stacks hatch'},{id:'h-stacks-w',room:'stacks',reg:'stacks',want:[-18,-57.2],n:'the West Stacks hatch'},{id:'h-nooks',room:'nooks',reg:'west',want:[-36,-47],n:'the Reading nooks hatch'},{id:'h-kitchen',room:'kitchen',reg:'west',want:[-33,-66],n:'the Kitchen hatch'},{id:'h-maproom',room:'maproom',reg:'east',want:[30,-47],n:'the Map room hatch'},{id:'h-curators',room:'curators',reg:'east',want:[30,-70],n:"the Curators' hatch"}];
const HATCH=[];
function buildHatches(){if(!HUNT)return;for(const def of HATCH_DEF){let sp=findSpot(def.room,def.want,1.4,1.4);if(!sp){const [x,z]=L.qFree(def.want[0],def.want[1],.9);if(roomAt(x,z)!==def.room)continue;sp={x,z,yaw:0}}
  const g=new T.Group(),base=new Batch();into(base,()=>{box(1.4,.04,1.4,0,.02,0,C.woodD,3);box(1.16,.05,1.16,0,.035,0,C.wood,3);for(const k of[-.36,0,.36])box(.06,.055,1.1,k,.04,0,C.woodD,3);box(.18,.06,.06,0,.07,.42,C.iron,3)});g.add(new T.Mesh(geoOf(base,true),toon({batch:1})));
  const layers=[];for(let k=0;k<R.RUN_PLANKS;k++){const b=new Batch();into(b,()=>{for(let n=0;n<4;n++){const off=-.39+n*.26,len=.95+((k+n)%3)*.06;if(k%2)box(.22,.08,len,off,.045,((k*3+n)%3-1)*.03,BOOKCOL[(k*3+n)%BOOKCOL.length],3,0,((k+n)%2?.06:-.06),0);else box(len,.08,.22,((k*3+n)%3-1)*.03,.045,off,BOOKCOL[(k*3+n+2)%BOOKCOL.length],3,0,((k+n)%2?.06:-.06),0)}});const m=new T.Mesh(geoOf(b,true),toon({batch:1}));m.position.y=.06+k*.085;g.add(m);const gh=new T.Mesh(m.geometry,ghostMat());gh.position.copy(m.position);gh.visible=false;gh.renderOrder=4;g.add(gh);layers.push({m,s:1,gh})}
  g.position.set(sp.x,0,sp.z);g.rotation.y=sp.yaw;scene.add(g);
  const cv=document.createElement('canvas');cv.width=256;cv.height=56;const spr=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));spr.scale.set(1.3,.29,1);spr.position.set(sp.x,1.35,sp.z);scene.add(spr);
  const o={id:def.id,n:def.n,reg:def.reg,hatch:true,x:sp.x,z:sp.z,mid:sp.x,line:sp.z,ix:sp.x,iz:sp.z,ox:sp.x,oz:sp.z,g,layers,sp:spr,cv,planks:R.RUN_PLANKS,tear:0,build:0,shown:-1,flash:0,tearers:0};HATCH.push(o);drawBar(o)}}
function stacksAll(){return HATCH.length?BARS.concat(HATCH):BARS}
const FF={d:null,t:0,cell:-2};
function flowUpdate(dt){if(!RN.hunt)return;FF.t-=dt;let c=-1;if(catchable()){try{const fc=freeCell(P.x,P.z);if(fc)c=fc[1]*NG.nx+fc[0]}catch(e){}}if(c<0){FF.cell=-1;return}if(FF.d&&FF.t>0&&c===FF.cell)return;FF.t=.25;FF.cell=c;FF.d=R.distanceField(grid(),NG.nx,NG.nz,[c],FF.d||undefined)}
function huntMove(r,dt,sp){const dx0=P.x-r.x,dz0=P.z-r.z,d=Math.hypot(dx0,dz0);let tx=P.x,tz=P.z,viaField=false;
 if(FF.d&&FF.cell>=0&&d>1.4){const i=Math.floor((r.x-NG.x0)/NG.cs),j=Math.floor((r.z-NG.z0)/NG.cs);if(i>=0&&j>=0&&i<NG.nx&&j<NG.nz){const c=j*NG.nx+i,here=FF.d[c];if(!(here>=0&&here<=2)){const nb=R.fieldStep(FF.d,NG.nx,NG.nz,c,NG.g);if(nb>=0){const ni=nb%NG.nx,nj=(nb-ni)/NG.nx;tx=NG.x0+(ni+.5)*NG.cs;tz=NG.z0+(nj+.5)*NG.cs;viaField=true}}}}
 if(!viaField&&(FF.cell<0||d>6)){r.re-=dt;if(r.re<=0||!r.path){r.re=.6;goTo(r,P.x,P.z)}if(r.path&&r.pi<r.path.length){const p=r.path[r.pi];tx=p.x;tz=p.z;if(Math.hypot(p.x-r.x,p.z-r.z)<.3)r.pi++}}
 let vx=tx-r.x,vz=tz-r.z;const l=Math.hypot(vx,vz)||1;vx/=l;vz/=l;
 for(const o of RN.raiders){if(o===r||!hostile(o)||o.y<-.5)continue;const ox=r.x-o.x,oz=r.z-o.z,od=Math.hypot(ox,oz);if(od>.001&&od<.85){vx+=ox/od*(.85-od)*1.8;vz+=oz/od*(.85-od)*1.8}}
 const l2=Math.hypot(vx,vz)||1;vx/=l2;vz/=l2;const st=sp*dt,nx=r.x+vx*st,nz=r.z+vz*st;
 if(!botBlocked(nx,nz,.3)){r.x=nx;r.z=nz}else if(!botBlocked(nx,r.z,.3))r.x=nx;else if(!botBlocked(r.x,nz,.3))r.z=nz;r.yaw=Math.atan2(vx,vz)}
function inView(x,z){try{return Math.hypot(x-P.x,z-P.z)<26&&FRU.containsPoint(_pv.set(x,1,z))}catch(e){return false}}
function huntEntries(){const ents=[];for(const b of BARS){const g=GARDEN.slice().sort((p,q)=>Math.hypot(p[0]-b.mid,p[1]-b.line)-Math.hypot(q[0]-b.mid,q[1]-b.line))[0];ents.push({k:'door',b,sx:g[0],sz:g[1],x:b.mid,z:b.line,reg:'start'})}
 for(const h of HATCH)ents.push({k:'hatch',b:h,x:h.x,z:h.z,reg:h.reg});for(const e of ENTRIES)if(e.n==='Portal 2')ents.push({k:'portal',x:e.x,z:e.z,reg:e.reg});return ents}
function torchTarget(r){if(RN.fires.length||RN.raiders.some(q=>q!==r&&q.st==='torch'))return false;const c=RN.shelves.filter(s=>s.books>0&&regOpen(s.reg)&&Math.hypot(s.ax-P.x,s.az-P.z)>=R.RUN_TORCH_MIN_METRES);if(!c.length)return false;const s=c[mixR()%c.length];r.target=s.id;r.st='torch';r.torchDone=true;goTo(r,s.ax,s.az);return true}
function nearFire(){if(!P.on||RN.ph==='down')return null;for(const f of RN.fires)if(Math.hypot(P.x-f.x,P.z-f.z)<2.4&&Math.abs(P.y-f.y)<2.5)return f;return null}
function putOut(f){const i=RN.fires.indexOf(f);if(i<0)return;RN.fires.splice(i,1);const d=Math.hypot(f.x-P.x,f.z-P.z)||1;drops(P.x+(f.x-P.x)/d*.5,1.3,P.z+(f.z-P.z)/d*.5,(f.x-P.x)/d,(f.z-P.z)/d,30);L.dust(f.x,1.2,f.z,16,'#e3e8ea');RN.tut.firesOut++;RN.dousing=null;RN.douse=0;pop('Fire out',true);snd(()=>L.noise(0,.5,700,2400,.6));hud()}
function stepDouse(dt){if(!RN.dousing){RN.douse=0;return}if(nearFire()!==RN.dousing||L.modal()||!RN.fires.includes(RN.dousing)){RN.dousing=null;RN.douse=0;return}RN.douse+=dt;if(Math.random()<.5)drops(P.x-Math.sin(P.yaw)*.5,1.3,P.z-Math.cos(P.yaw)*.5,(RN.dousing.x-P.x)/(Math.hypot(RN.dousing.x-P.x,RN.dousing.z-P.z)||1),(RN.dousing.z-P.z)/(Math.hypot(RN.dousing.x-P.x,RN.dousing.z-P.z)||1),2);if(RN.douse>=R.RUN_DOUSE_SECONDS)putOut(RN.dousing)}
function readsNow(){if(RN.explore)return{free:Infinity,max:Infinity};const ra=R.readsAllowed(RN.wave,RN.clean);return RN.hunt?R.readsAfterBurns(ra,RN.burnedLast):ra}
function stepHunt(d){if(!RN.hunt)return;flowUpdate(d);stepDouse(d);
 if(RN.ph==='wave'){let close=0;for(const r of RN.raiders)if(hostile(r)&&r.y>-.5&&Math.hypot(r.x-P.x,r.z-P.z)<6)close++;RN.press=R.directorPressure(RN.press,d,RN.hitsNow,close);RN.hitsNow=0;
  if(catchable())RN.quiet+=d;const h=R.regenHeart(RN.hearts,RN.maxHearts,RN.quiet,R.regenSecondsFor(RN.pts.warmth));if(h>RN.hearts){RN.hearts=h;RN.quiet=0;pop('A heart back',true);snd(()=>{L.note(659.3,0,.25,.25);L.note(880,.08,.3,.22)});hud()}}}
function spawn(spec){const free=[];for(let i=0;i<SLOTS;i++)if(!RN.raiders.some(r=>r.slot===i))free.push(i);if(!free.length)return false;
 const inner=ENTRIES.filter(e=>regOpen(e.reg)),first=!ST.taught.includes('shoot')&&RN.tut.spawned===0,useIn=!first&&inner.length&&mixR()%10<3;let x,z,bar=null;RN.tut.spawned++;if(RN.tut.firstAt==null)RN.tut.firstAt=RN.clock;
 if(first){x=GARDEN[0][0];z=GARDEN[0][1];bar=BARS.find(b=>b.id==='garden')||null}else if(useIn){const e=inner[mixR()%inner.length];x=e.x;z=e.z}else{const g=GARDEN[mixR()%GARDEN.length];x=g[0];z=g[1];const near=BARS.slice().sort((a,b)=>Math.hypot(a.ox-x,a.oz-z)-Math.hypot(b.ox-x,b.oz-z));bar=near[mixR()%Math.min(2,near.length)]||null}
 let ent=null;if(RN.hunt&&!first){const ents=huntEntries(),rm0=roomAt(P.x,P.z),pr0=rm0&&ROOMREG[rm0];if(pr0)RN.lastReg=pr0;const pr=pr0||RN.lastReg||null,k=R.pickEntry(ents.map(e=>({open:regOpen(e.reg),dist:Math.hypot(e.x-P.x,e.z-P.z),rank:R.regionRank(pr,e.reg),seen:inView(e.x,e.z)})),mixR());ent=k>=0?ents[k]:null;
  if(ent&&ent.k==='door'){x=ent.sx;z=ent.sz;bar=ent.b}else if(ent){x=ent.x;z=ent.z;bar=ent.k==='hatch'?ent.b:null}}
 const r={slot:free[0],kind:spec.kind,fire:spec.fire,x,z,y:0,yaw:0,st:'approach',bar,target:null,carry:0,from:{},pips:R.pipsFor(spec.kind,RN.wave),lastHit:-99,t:0,path:null,pi:0,re:0,bob:Math.random()*6,sq:0,kbx:0,kbz:0,stag:0,slowT:0,cd:0,swCd:2,fx:0};
 RN.raiders.push(r);if(ent&&ent.k==='hatch'){r.y=-2.1;if(bar.planks>0){r.st='tear'}else{r.st='rise';r.t=.9;r.bar=null}L.dust(x,.2,z,12,'#5a4c3c');return true}
 if(bar)goTo(r,bar.ox,bar.oz);else inside(r);L.dust(x,.2,z,10,'#5a4c3c');return true}
function inside(r){r.bar=null;if(RN.hunt){if(r.fire&&!r.torchDone&&torchTarget(r))return;r.st=r.kind==='chaser'?'chase':'hunt';r.re=0;r.path=null;return}if(r.kind==='chaser'){r.st='chase';r.re=0}else aim(r)}
function goTo(r,x,z){const p=findPath(r.x,r.z,x,z);r.path=p&&p.length?p:[{x,z}];r.pi=0}
function aim(r){let s=RN.shelves.find(q=>q.id===r.target);if(!s||!s.books){const t=pickTarget();if(!t){flee(r);return}s=t;r.target=t.id}r.st='enter';goTo(r,s.ax,s.az)}
function exitPoint(r){let b=null,bd=1e9;for(const g of GARDEN){const d=Math.hypot(g[0]-r.x,g[1]-r.z);if(d<bd){bd=d;b=g}}for(const e of ENTRIES)if(regOpen(e.reg)){const d=Math.hypot(e.x-r.x,e.z-r.z);if(d<bd){bd=d;b=[e.x,e.z]}}return b||GARDEN[0]}
function flee(r){r.st='flee';const p=exitPoint(r);r.exit=p;goTo(r,p[0],p[1])}
function walk(r,dt,sp){if(!r.path||r.pi>=r.path.length)return true;const p=r.path[r.pi],dx=p.x-r.x,dz=p.z-r.z,d=Math.hypot(dx,dz),st=sp*dt;r.yaw=Math.atan2(dx,dz);if(d<=st){r.x=p.x;r.z=p.z;r.pi++;return r.pi>=r.path.length}r.x+=dx/d*st;r.z+=dz/d*st;return false}
function catchable(){return P.on&&L.lvAt(P.x,P.z,P.y)==='g'&&P.y<3&&!(L.flying&&L.flying())}
function spd(r){return KSPD[r.kind]*RN.wspeed*(RN.hunt?R.RUN_HUNTER_SPEED_SCALE:1)*(r.slowT>0?.45:1)}
function stepRaider(r,dt){r.bob+=dt*8;if(r.sq>0)r.sq-=dt;if(r.slowT>0)r.slowT-=dt;if(r.cd>0)r.cd-=dt;if(r.swCd>0)r.swCd-=dt;
 if(r.st==='turn'){r.t-=dt;r.fx-=dt;if(r.fx<=0){r.fx=.4;L.dust(r.x,.9,r.z,4,'#ffd27a')}if(r.t<=0){r.st='leave';r.t=30;const p=exitPoint(r);goTo(r,p[0],p[1]);snd(()=>L.qChord&&L.qChord([659.3,784,987.8],.3))}return true}
 if(r.st==='leave'){r.t-=dt;if(walk(r,dt,1.7)||r.t<=0){L.dust(r.x,1,r.z,14,'#ffd27a');return false}return true}
 if(r.pips<R.pipsFor(r.kind,RN.wave)&&RN.clock-r.lastHit>R.RUN_PIP_REGEN_SECONDS)r.pips=R.pipsFor(r.kind,RN.wave);
 if(Math.abs(r.kbx)+Math.abs(r.kbz)>.01){const nx=r.x+r.kbx*dt,nz=r.z+r.kbz*dt;if(!botBlocked(nx,nz,.3)&&!(r.bar&&barHit(nx,nz))){r.x=nx;r.z=nz}const f=Math.pow(.02,dt);r.kbx*=f;r.kbz*=f}
 if(r.stag>0){r.stag-=dt;if(r.stag<=0&&(r.st==='enter'||r.st==='steal'))aim(r);else if(r.stag<=0&&r.st==='flee')flee(r);return true}
 if(r.st==='approach'){if(walk(r,dt,spd(r))){const b=r.bar;if(b&&b.planks>0){r.st='tear';r.yaw=Math.atan2(b.ix-r.x,b.iz-r.z)}else inside(r)}return true}
 if(r.st==='tear'){const b=r.bar;if(!b||b.planks<=0){if(b&&b.hatch){r.st='rise';r.t=.9;r.bar=null;return true}inside(r);if(b)toast('The Burners broke through '+b.n+'.');return true}r.yaw=Math.atan2(b.ix-r.x,b.iz-r.z);return true}
 if(r.st==='rise'){r.t-=dt;r.y=-2.1*Math.max(0,r.t/.9);if(Math.random()<.4)L.dust(r.x,.2,r.z,2,'#5a4c3c');if(r.t<=0){r.y=0;inside(r)}return true}
 const d=Math.hypot(P.x-r.x,P.z-r.z);
 if(RN.pairs.includes('charge')&&RN.ph==='wave'&&d<1.1&&L.speed()>9.5&&r.cd<=0){r.cd=.8;hitR(r,{x:(r.x-P.x)/(d||1),z:(r.z-P.z)/(d||1)},{charge:true})}
 if(r.kind==='captain'&&r.st!=='swing'&&r.swCd<=0&&d<1.8&&catchable()){r.prev=r.st;r.st='swing';r.t=.7;return true}
 if(r.st==='swing'){r.t-=dt;r.yaw=Math.atan2(P.x-r.x,P.z-r.z);if(r.t<=0){if(d<2.3)hurt('captain');r.swCd=3;r.st=r.prev==='steal'?'enter':r.prev||'enter';if(r.st==='enter')aim(r);else if(r.st==='flee')flee(r)}return true}
 if(r.st==='hunt'){if(r.kind!=='captain'&&catchable()&&d<R.RUN_HUNT_REACH&&r.cd<=0&&Math.abs(P.y-r.y)<1.5){r.st='claw';r.t=R.RUN_HUNT_WINDUP_SECONDS;r.yaw=Math.atan2(P.x-r.x,P.z-r.z);return true}huntMove(r,dt,spd(r)*(catchable()?1:.5));return true}
 if(r.st==='claw'){r.t-=dt;r.yaw=Math.atan2(P.x-r.x,P.z-r.z);if(r.t<=0){if(d<R.RUN_HUNT_HIT_RANGE&&catchable()){if(R.clawHurts(ST.taught)){if(Math.random()<R.wardChance(RN.pts.ward)){pop('Warded',true);L.dust(P.x,1.2,P.z,10,'#d9a441')}else hurt('claw')}else{const ux=(P.x-r.x)/(d||1),uz=(P.z-r.z)/(d||1);for(let k=6;k>0;k--){const nx=P.x+ux*.25*k,nz=P.z+uz*.25*k;if(!blocked(nx,nz,.42)){P.x=nx;P.z=nz;break}}P.kick=1;RN.shake=Math.max(RN.shake,.25);pop('Shoot it before it reaches you',true)}}r.cd=R.RUN_HUNT_SWIPE_COOLDOWN;r.st='hunt'}return true}
 if(r.st==='torch'){if(walk(r,dt,spd(r))){if(!RN.fires.length){const sec=L.SECT[r.target];if(sec){RN.fires.push({id:r.target,x:sec.x+sec.nx*.35,y:Math.max(0,sec.y-1.4),z:sec.z+sec.nz*.35,t:3,burn:R.RUN_TORCH_BURN_SECONDS});r.lit=true;snd(()=>L.noise(0,.6,900,300,.6));toast('A Torch Burner lit '+shelfName(r.target)+'. Follow the flame and hold E to put it out.')}}r.st='hunt';r.re=0;r.path=null}return true}
 if(r.st==='enter'){if(walk(r,dt,spd(r))){const s=RN.shelves.find(q=>q.id===r.target);if(!s||!s.books){aim(r);return true}
   if(r.fire&&!r.lit&&RN.fires.length<4&&!RN.fires.some(f=>f.id===r.target)){r.lit=true;const sec=L.SECT[r.target];RN.fires.push({id:r.target,x:sec.x+sec.nx*.35,y:Math.max(0,sec.y-1.4),z:sec.z+sec.nz*.35,t:3});snd(()=>L.noise(0,.6,900,300,.6));toast('A Burner set fire to '+shelfName(r.target)+'. Splash it: B.');flee(r);return true}
   r.st='steal';r.t=1.2}return true}
 if(r.st==='steal'){r.t-=dt;if(r.t<=0){const s=RN.shelves.find(q=>q.id===r.target);const n=s?Math.min(s.books,KCARRY[r.kind]):0;if(n){s.books-=n;r.carry+=n;r.from[s.id]=(r.from[s.id]||0)+n;showShelf(s);snd(()=>L.noise(0,.2,1600,700,.4))}flee(r)}return true}
 if(r.st==='flee'){if(walk(r,dt,spd(r)*(r.carry>2?.85:1))){if(r.carry){RN.stats.lost+=r.carry;toast('A '+KNAME[r.kind]+' got away with '+r.carry+' book'+(r.carry>1?'s':'')+'.')}L.dust(r.x,.2,r.z,6,'#5a4c3c');return false}return true}
 if(r.st==='chase'||r.st==='scared'){r.re-=dt;const ok=catchable();
  if(ok){if(r.st==='scared'){r.st='chase';r.re=0}if(d<2.4&&r.cd<=0){r.st='wind';r.t=.5;r.ldx=(P.x-r.x)/(d||1);r.ldz=(P.z-r.z)/(d||1);return true}if(RN.hunt){huntMove(r,dt,spd(r));return true}if(r.re<=0){r.re=.5;goTo(r,P.x,P.z)}walk(r,dt,spd(r));return true}
  if(r.st!=='scared'){r.st='scared';goTo(r,r.x+(Math.random()-.5)*8,r.z+(Math.random()-.5)*8)}if(walk(r,dt,spd(r)*.5))goTo(r,r.x+(Math.random()-.5)*8,r.z+(Math.random()-.5)*8);return true}
 if(r.st==='wind'){r.t-=dt;r.yaw=Math.atan2(r.ldx,r.ldz);if(r.t<=0){r.st='lunge';r.t=.42}return true}
 if(r.st==='lunge'){r.t-=dt;const nx=r.x+r.ldx*9.5*dt,nz=r.z+r.ldz*9.5*dt;if(!botBlocked(nx,nz,.3)&&!barHit(nx,nz)){r.x=nx;r.z=nz}if(Math.hypot(P.x-r.x,P.z-r.z)<1.05&&catchable()){hurt('chaser');r.st='retreat';r.t=2.4;goTo(r,r.x-r.ldx*6,r.z-r.ldz*6);return true}if(r.t<=0){r.st='chase';r.cd=1.1;r.re=0}return true}
 if(r.st==='retreat'){r.t-=dt;walk(r,dt,spd(r)*.8);if(r.t<=0){r.st='chase';r.re=0;r.cd=.6}return true}
 return true}
function hurt(src){if(RN.ph!=='wave'||RN.safe>0)return;const res=R.takeHit(RN.hearts,src==='claw'?'chaser':src);RN.quiet=0;RN.hitsNow++;RN.hearts=res.hearts;RN.clean=false;RN.safe=R.RUN_SAFE_SECONDS;P.kick=1;RN.shake=Math.max(RN.shake,.35);VIG.style.transition='none';VIG.style.opacity='1';requestAnimationFrame(()=>{VIG.style.transition='opacity .9s';VIG.style.opacity='0'});
 snd(()=>{L.noise(0,.3,300,80,.7);L.note(146.8,0,.35,.3)});pop(src==='captain'?'The Captain hit you':src==='fire'?'Burned':src==='claw'?'A Burner got you':'A Chaser hit you',true);hud();if(res.down)goDown()}
function hitR(r,dir,o){o=o||{};if(!hostile(r)||r.y<-.5)return;const Wp=WS(),breaks=o.breaks!=null?o.breaks:o.bonk||o.charge?1:Wp.breaks;let res;
 if(r.st==='steal'){res={pips:0,broke:r.pips,turned:true};pop('Caught in the act',true)}else res=R.hitRaider(r.pips,RN.pts.strength,Math.random(),breaks);
 r.pips=res.pips;r.lastHit=RN.clock;r.sq=.22;r.stag=Math.max(r.stag,o.bonk?.6:.3);const kb=o.knock!=null?o.knock:o.bonk?7:o.charge?6:Wp.knock;r.kbx+=dir.x*kb;r.kbz+=dir.z*kb;
 if(o.ink){r.slowT=4;L.dust(r.x,1,r.z,10,'#1c2a5e')}
 RN.stop=Math.max(RN.stop,.06);L.dust(r.x,1.1,r.z,9,'#f4ecd8');L.dust(r.x,1.9,r.z,4,'#8fd14f');
 const pitch=1+Math.min(6,RN.chain)*.08;snd(()=>{L.noise(0,.09,2400,700,.45);L.note(330*pitch,0,.09,.22)});RX.classList.add('hit');clearTimeout(RX.h);RX.h=setTimeout(()=>RX.classList.remove('hit'),110);
 if(res.broke>=2&&!res.turned)pop(res.broke+' pips',true);
 if(res.turned)reform(r);else{if(r.st==='steal')r.st='enter'}}
function reform(r){const dropped=r.carry;r.st='turn';r.t=R.RUN_TURN_SECONDS;r.fx=0;r.path=null;r.kbx*=.3;r.kbz*=.3;RN.stats.turned++;if(dropped){RN.piles.push({x:r.x,z:r.z,from:Object.assign({},r.from),n:dropped});r.from={};r.carry=0}
 RN.stop=Math.max(RN.stop,.12);RN.shake=Math.max(RN.shake,.18);L.dust(r.x,1.9,r.z,18,'#8fd14f');L.dust(r.x,1,r.z,14,'#ffd27a');L.dust(r.x,1.3,r.z,10,'#f4ecd8');
 RN.chain=R.chainCount(RN.lastTurn,RN.clock,RN.chain);RN.lastTurn=RN.clock;RN.stats.chain=Math.max(RN.stats.chain,RN.chain);const p=1+Math.min(6,RN.chain-1)*.12;
 snd(()=>{L.note(523.3*p,0,.3,.32);L.note(659.3*p,.07,.35,.28);L.note(784*p,.14,.5,.3);L.noise(0,.08,3000,1800,.25)});
 if(RN.chain>=2)pop('Chain x'+RN.chain);else pop('Reading now',true);if(RN.chain>=3)for(const pl of RN.piles)if(Math.hypot(pl.x-P.x,pl.z-P.z)<7){pl.x=P.x;pl.z=P.z}
 if(r.kind==='captain')pop('The Captain is reading');hud()}
let _d=null,_v=null,_r=null;
function bonkTarget(){let best=null,bd=R.RUN_BONK_RANGE_M;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);for(const r of RN.raiders){if(!hostile(r))continue;const dx=r.x-P.x,dz=r.z-P.z,d=Math.hypot(dx,dz);if(d<bd&&(dx*fx+dz*fz)/(d||1)>.4){bd=d;best=r}}return best}
function shoot(){if(!_d){_d=new T.Vector3();_v=new T.Vector3();_r=new T.Vector3()}RN.idle=0;const Wp=WS();
 const b=bonkTarget();if(b){RN.fireCd=.45;const d=Math.hypot(b.x-P.x,b.z-P.z)||1;hitR(b,{x:(b.x-P.x)/d,z:(b.z-P.z)/d},{bonk:true});if(launcher)launcher.swing=.32;snd(()=>L.noise(0,.12,500,180,.6));pop('Bonk',true);return}
 const boom=Wp.returnAt>0;if(boom){if(RN.proj.some(q=>q.boom))return}else{if(RN.reload>0)return;if(RN.ammo<=0){startReload();return}}
 if(Wp.spinUp>0&&RN.spin<Wp.spinUp)return;
 if(!boom)RN.ammo--;RN.fireCd=Wp.gap*R.fireGapScale(RN.pts.rhythm);cam.getWorldDirection(_d);_r.set(-_d.z,0,_d.x).normalize();const o=cam.position.clone().addScaledVector(_d,.7).addScaledVector(_r,.18);o.y-=.14;
 let best=null,bd=.972,bdist=14;for(const r of RN.raiders){if(!hostile(r))continue;_v.set(r.x-o.x,1+r.y-o.y,r.z-o.z);const d=_v.length();if(d>(Wp.gravity>=10?20:30)||d<.4)continue;const k=_v.dot(_d)/d;if(k>bd){bd=k;best=r;bdist=d}}
 const base=best?new T.Vector3(best.x-o.x,1.05+best.y-o.y,best.z-o.z).normalize():_d.clone(),n=Wp.spread,up=new T.Vector3(0,1,0),lift=Wp.gravity>0?.5*Wp.gravity*bdist/Wp.speed:0;
 for(let i=0;i<n;i++){const a=n>1?(i-(n-1)/2)*.11:0,v=base.clone().applyAxisAngle(up,a).multiplyScalar(Wp.speed);v.y+=lift;if(RN.proj.length>=64)RN.proj.shift();RN.proj.push({p:o.clone().addScaledVector(_d,.35),o:o.clone(),v,t:0,spin:Math.random()*6,w:RN.weapon,hit:new Set(),boom,out:true,trail:0})}
 if(launcher)launcher.kick=Math.min(.2,.05+Wp.knock*.014);RN.shake=Math.max(RN.shake,Wp.blast?.1:Wp.knock>6?.09:.025);
 snd(()=>{if(RN.weapon==='rocket'){L.noise(0,.3,400,120,.6);L.note(110,0,.2,.2)}else if(RN.weapon==='minigun'){L.noise(0,.05,2600,1200,.45);L.note(140,0,.04,.35)}else{L.noise(0,.09,900,200,.9,1.1);L.note(98,0,.12,.7);L.noise(0,.03,3200,2200,.35)}});if(!boom&&!RN.ammo)startReload();hud()}
function startReload(){if(RN.reload>0||RN.hopper<=0||RN.ammo>=RN.hopper)return;RN.reload=R.reloadSeconds(RN.pts.reach,WS().reload);snd(()=>L.noise(0,.1,1200,500,.25))}
function explode(x,y,z,Wp,skip){L.dust(x,Math.max(.4,y),z,26,'#ffb060');L.dust(x,Math.max(.4,y)+.4,z,18,'#f4ecd8');L.dust(x,.6,z,12,'#d9a441');RN.shake=Math.max(RN.shake,.28);RN.stop=Math.max(RN.stop,.08);snd(()=>{L.noise(0,.5,500,90,.8);L.note(98,0,.4,.3)});
 for(const r of RN.raiders){if(!hostile(r)||r===skip)continue;const d=Math.hypot(r.x-x,r.z-z);if(d<Wp.blast)hitR(r,{x:(r.x-x)/(d||1),z:(r.z-z)/(d||1)},{breaks:Wp.breaks,knock:Wp.knock*(1-d/Wp.blast*.5)})}}
function impact(b,Wp,hitRaider){if(Wp.blast)explode(b.p.x,b.p.y,b.p.z,Wp,null);if(Wp.pool){if(RN.pools.length>=8)RN.pools.shift();RN.pools.push({x:b.p.x,z:b.p.z,r:Wp.pool,t:6});L.dust(b.p.x,.3,b.p.z,14,'#1c2a5e');snd(()=>L.noise(0,.25,600,200,.4))}}
let TOPM=null,_tr=null,_to=null,_tdn=null;
function topOf(c){if(c._ph!=null)return c._ph;if(!TOPM){TOPM=[];scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.material&&!o.material.transparent)TOPM.push(o)});_tr=new T.Raycaster();_to=new T.Vector3();_tdn=new T.Vector3(0,-1,0)}
 const cx=c.r!=null?c.x:c.ax!=null?(c.ax+c.bx)/2:(c.x0+c.x1)/2,cz=c.r!=null?c.z:c.ax!=null?(c.az+c.bz)/2:(c.z0+c.z1)/2;_tr.set(_to.set(cx,3.95,cz),_tdn);_tr.far=3.95;let top=99;for(const q of _tr.intersectObjects(TOPM,false))if(q.point.y>.05){top=q.point.y+.05;break}c._ph=top;return top}
function projBlocked(x,y,z){if(y>=4)return false;if(!LIB.inArea(x,z,.05))return true;
 for(let i=0;i<boxes.length;i++){const b=boxes[i];if(x>b.x0-.05&&x<b.x1+.05&&z>b.z0-.05&&z<b.z1+.05&&y<topOf(b))return true}
 for(let i=0;i<circles.length;i++){const c=circles[i],dx=x-c.x,dz=z-c.z,q=c.r+.05;if(dx*dx+dz*dz<q*q&&y<topOf(c))return true}const sg=L.segAt?L.segAt(x,z,.05):null;if(sg&&y<topOf(sg))return true;return runSolid(x,z,.05)||(L.gardenBlock?L.gardenBlock(x,z,.05):false)}
function stepProj(dt){for(let i=RN.proj.length-1;i>=0;i--){const b=RN.proj[i],Wp=R.RUN_WEAPON_STATS[b.w]||R.RUN_WEAPON_STATS.launcher;b.t+=dt;b.spin+=dt*(b.boom?22:14);
  if(b.boom){if(b.out&&b.p.distanceTo(b.o)>=Wp.returnAt){b.out=false;b.hit.clear()}if(!b.out){const to=cam.position.clone().sub(b.p);to.y-=.3;const dd=to.length();if(dd<1.1){RN.proj.splice(i,1);snd(()=>L.note(880,0,.08,.15));if(launcher)launcher.kick=.05;continue}b.v.copy(to.normalize().multiplyScalar(Wp.speed*1.15))}}
  else b.v.y-=Wp.gravity*dt;
  if(b.w==='rocket'){b.trail-=dt;if(b.trail<=0){b.trail=.05;L.dust(b.p.x,b.p.y,b.p.z,2,'#ffb060')}}
  const n=Math.max(1,Math.ceil(b.v.length()*dt/.25)),h=dt/n;let done=b.t>(b.boom?6:Wp.life*(Wp.gravity>=10?2.5:1));
  for(let k=0;k<n&&!done;k++){b.p.addScaledVector(b.v,h);if(b.p.y<0||projBlocked(b.p.x,b.p.y,b.p.z)){if(b.boom&&b.out){b.out=false;b.hit.clear();continue}if(b.boom)continue;impact(b,Wp);done=true;L.dust(b.p.x,Math.max(.2,b.p.y),b.p.z,4,'#f4ecd8');break}
   for(const r of RN.raiders){if(!hostile(r)||b.hit.has(r))continue;const dh=Math.hypot(b.p.x-r.x,b.p.z-r.z),dy=b.p.y-(r.y+.95),rad=.55+.08*Wp.size;if(dh<rad&&Math.abs(dy)<1.05){const hv=Math.hypot(b.v.x,b.v.z)||1;
     if(Wp.blast){explode(b.p.x,b.p.y,b.p.z,Wp,null);done=true;break}
     hitR(r,{x:b.v.x/hv,z:b.v.z/hv},{ink:Wp.pool>0});if(Wp.pool)impact(b,Wp);if(Wp.pierce){b.hit.add(r);continue}done=true;break}}}
  if(done)RN.proj.splice(i,1)}
 for(let i=RN.pools.length-1;i>=0;i--){const p=RN.pools[i];p.t-=dt;if(p.t<=0){RN.pools.splice(i,1);continue}for(const r of RN.raiders)if(hostile(r)&&Math.hypot(r.x-p.x,r.z-p.z)<p.r)r.slowT=Math.max(r.slowT,.4)}}
let DROPS=null;const DR=[];
function drops(x,y,z,fx,fz,n){if(!DROPS){DROPS=new T.InstancedMesh(new T.BoxGeometry(.05,.05,.05),new T.MeshBasicMaterial({color:'#ffffff'}),64);DROPS.frustumCulled=false;for(let i=0;i<64;i++){dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.updateMatrix();DROPS.setMatrixAt(i,dummy.matrix);DROPS.setColorAt(i,tc.set(i%3?'#7fc8f5':'#e6f6ff'))}scene.add(DROPS)}
 for(let k=0;k<n;k++){if(DR.length>=64)DR.shift();const sp=3.5+Math.random()*3,a=(Math.random()-.5)*.8,c=Math.cos(a),sn=Math.sin(a);DR.push({x:x+(Math.random()-.5)*.2,y,z:z+(Math.random()-.5)*.2,vx:(fx*c-fz*sn)*sp,vz:(fz*c+fx*sn)*sp,vy:1.2+Math.random()*2.6,t:0})}}
function stepDrops(dt){if(!DROPS)return;for(let i=DR.length-1;i>=0;i--){const d=DR[i];d.t+=dt;d.vy-=12*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;if(d.y<.02||d.t>1.2)DR.splice(i,1)}
 for(let i=0;i<64;i++){const d=DR[i];if(d){dummy.position.set(d.x,d.y,d.z);dummy.rotation.set(0,0,0);dummy.scale.set(1,1+Math.min(2,Math.abs(d.vy)*.35),1)}else{dummy.position.set(0,-99,0);dummy.scale.setScalar(0)}dummy.updateMatrix();DROPS.setMatrixAt(i,dummy.matrix)}DROPS.instanceMatrix.needsUpdate=true}
function splash(){if(!(RN.ph==='wave'||RN.ph==='break')||L.modal())return;
 if(!RN.water){toast('The bucket refills in '+Math.ceil(RN.waterT)+' s.');return}RN.water=0;RN.waterT=6;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);drops(P.x+fx*.7,1.25,P.z+fz*.7,fx,fz,30);L.dust(P.x+fx*1.6,.8,P.z+fz*1.6,10,'#9ad7ff');snd(()=>L.noise(0,.5,700,2400,.6));let n=0;
 for(let i=RN.fires.length-1;i>=0;i--){const f=RN.fires[i],dx=f.x-P.x,dz=f.z-P.z,d=Math.hypot(dx,dz);if(d<3.8&&(d<1.2||(dx*fx+dz*fz)/d>.35)){RN.fires.splice(i,1);n++;L.dust(f.x,1,f.z,16,'#e3e8ea')}}
 for(const r of RN.raiders){if(!hostile(r))continue;const dx=r.x-P.x,dz=r.z-P.z,d=Math.hypot(dx,dz);if(d<3.2&&(d<1||(dx*fx+dz*fz)/d>.5))hitR(r,{x:dx/(d||1),z:dz/(d||1)},{breaks:1,knock:4})}
 if(n){RN.tut.firesOut+=n;pop(n>1?n+' fires out':'Fire out',true)}hud()}
function stepFires(dt){for(let i=RN.fires.length-1;i>=0;i--){const f=RN.fires[i];if(RN.hunt&&f.burn!=null){f.burn-=dt;if(f.burn<=0){RN.fires.splice(i,1);const s=RN.shelves.find(q=>q.id===f.id);if(s){s.books=0;showShelf(s)}RN.burned++;L.dust(f.x,1.4,f.z,20,'#5a4c3c');if(RN.dousing===f){RN.dousing=null;RN.douse=0}toast(shelfName(f.id).replace(/^t/,'T')+' burned out. One fewer read next break.');pop('A shelf burned out',true);continue}}f.t-=dt;if(f.t<=0){f.t=3;const s=RN.shelves.find(q=>q.id===f.id);if(s&&s.books>0){s.books--;RN.stats.lost++;showShelf(s)}if(!s||!s.books){RN.fires.splice(i,1);toast('The fire burned out. '+shelfName(f.id).replace(/^the /,'The ')+' is empty.')}}}
 let near=false;for(const f of RN.fires)if(Math.hypot(P.x-f.x,P.z-f.z)<1.3&&Math.abs(P.y-f.y)<2)near=true;if(near&&RN.ph==='wave'){RN.fireHurt-=dt;if(RN.fireHurt<=0){RN.fireHurt=R.RUN_FIRE_HURT_SECONDS;hurt('fire')}}else RN.fireHurt=.4;
 RG.fire.forEach((g,i)=>{const f=RN.fires[i];g.visible=!!f;if(f){g.position.set(f.x,f.y,f.z);g.rotation.y=Math.atan2(cam.position.x-f.x,cam.position.z-f.z)}})}
function nearBar(){if(!P.on||Math.abs(P.y)>1.5)return null;for(const b of BARS)if(P.z<b.line&&Math.hypot(P.x-b.ix,P.z-b.iz)<2.8)return b;for(const h of HATCH)if(regOpen(h.reg)&&Math.hypot(P.x-h.x,P.z-h.z)<2.2)return h;return null}
function unstick(){if(!P.on)return;for(const b of BARS){if(b.planks<=0)continue;const z=R.barPushOut(P.x,P.z,.42,b);if(z==null)continue;const dir=z<b.line?-1:1;let nz=z;for(let k=0;k<14&&blocked(P.x,nz,.42);k++)nz+=dir*.1;P.z=nz;L.dust(P.x,.4,b.line,6,'#d9a441')}}
function stepBars(dt){const tearing={};for(const r of RN.raiders)if(r.st==='tear'&&r.bar&&r.stag<=0)tearing[r.bar.id]=(tearing[r.bar.id]||0)+1;
 if(RN.building&&(nearBar()!==RN.building||L.modal()))RN.building=null;
 for(const b of stacksAll()){b.tearers=tearing[b.id]||0;const before=b.planks,res=R.plankChange(b.planks,tearing[b.id]||0,RN.building===b,dt,b);b.planks=res.planks;b.tear=res.tear;b.build=res.build;
  if(b.planks<before){const y=b.planks*.44+.2;L.dust(b.mid,y,b.line,16,'#f4ecd8');L.dust(b.mid,y,b.line,8,BOOKCOL[b.planks%BOOKCOL.length]);snd(()=>{L.noise(0,.25,1800,500,.5);L.note(196,0,.12,.2)});b.flash=.3;if(!b.planks){pop(b.n.replace(/^the /,'The ')+(/doors$/.test(b.n)?' are open':' is open'),true);toast('The Burners broke through '+b.n+'. Hold E there to stack the books back.')}}
  if(b.planks>before){RN.stats.planks+=b.planks-before;const l=b.layers[b.planks-1];if(l)l.s=0;L.dust(b.mid,b.planks*.44,b.line-.4,8,'#d9a441');snd(()=>{L.noise(0,.08,900,300,.4);L.note(392+b.planks*60,0,.12,.25)})}
  for(const l of b.layers)if(l.s<1){l.s=Math.min(1,l.s+dt*5);l.m.scale.set(1,.3+.7*l.s,1)}if(b.flash>0){b.flash-=dt;b.g.position.x=b.mid+(Math.random()-.5)*.06*(b.flash/.3)}else b.g.position.x=b.mid;drawBar(b)}
 const nf=(RN.ph==='wave'||RN.ph==='break')&&!L.modal()?nearFire():null,nb=nearBar(),show=!nf&&nb&&nb.planks<R.RUN_PLANKS&&(RN.ph==='wave'||RN.ph==='break'||RN.ph==='prep')&&!L.modal();
 const eB=document.getElementById('rE');eB.classList.toggle('on',!!show||!!nf);if(eB.dataset.w!==(nf?'1':'0')){eB.dataset.w=nf?'1':'0';eB.textContent=nf?'Water':'Rebuild'}
 if(nf){RB.style.display='block';const f=RN.dousing===nf?Math.min(1,RN.douse/R.RUN_DOUSE_SECONDS):0;RB.innerHTML=`${RN.dousing===nf?'Pouring water':document.body.classList.contains('phone')?'Hold to put out the fire':'Hold E to put out the fire'}<div class="bar"><i style="width:${Math.round(f*100)}%"></i></div>`}else if(show){RB.style.display='block';const f=RN.building===nb?Math.min(1,nb.build/R.RUN_BUILD_SECONDS):0;RB.innerHTML=`${RN.building===nb?'Rebuilding':document.body.classList.contains('phone')?'Hold to rebuild':'Hold E to rebuild'}: ${nb.planks} of ${R.RUN_PLANKS}<div class="bar"><i style="width:${Math.round(f*100)}%"></i></div>`}else RB.style.display='none'}
function stepPlayer(dt){if(!RN.water){RN.waterT-=dt;if(RN.waterT<=0){RN.water=1;pop('Bucket full',true)}}const Wp=WS();
 if(RN.reload>0){RN.reload-=dt;if(RN.reload<=0){RN.reload=0;RN.ammo=RN.hopper;snd(()=>{L.noise(0,.12,400,150,.5);L.note(220,0,.1,.25)});if(launcher)launcher.kick=.06;hud()}}
 if(Wp.spinUp>0){if(RN.firing&&!L.modal())RN.spin=Math.min(Wp.spinUp,RN.spin+dt);else RN.spin=Math.max(0,RN.spin-dt*1.5)}
 if(RN.firing)RN.idle=0;else{RN.idle+=dt;if(RN.idle>=R.RUN_IDLE_RELOAD_SECONDS&&RN.reload<=0&&RN.ammo<RN.hopper)startReload()}
 if(RN.fireCd>0)RN.fireCd-=dt;if(RN.firing&&RN.fireCd<=0&&(RN.ph==='wave'||RN.ph==='break'||RN.ph==='prep')&&!L.modal()&&P.on)shoot();
 const reach=RN.pairs.includes('courier')?2.6:1.3;for(let i=RN.piles.length-1;i>=0;i--){const p=RN.piles[i];if(Math.abs(P.y)<1.5&&Math.hypot(P.x-p.x,P.z-p.z)<reach){for(const id in p.from)RN.carry[id]=(RN.carry[id]||0)+p.from[id];RN.piles.splice(i,1);pop('+'+p.n+' book'+(p.n>1?'s':''),true);snd(()=>L.noise(0,.15,1800,900,.3));hud()}}
 const n=Object.values(RN.carry).reduce((a,b)=>a+b,0);if(n){let near=false;for(const s of RN.shelves)if(Math.hypot(P.x-s.ax,P.z-s.az)<2.8){near=true;break}
  if(near&&Math.abs(P.y)<1.5){let back=0;for(const id in RN.carry){const s=RN.shelves.find(q=>q.id===id);if(s){const k=Math.min(RN.carry[id],s.start-s.books);s.books+=k;back+=k;showShelf(s)}}RN.carry={};RN.stats.returned+=back;
   if(back){L.qChord&&L.qChord([523.3,659.3,784],.35);pop(back+' back on the shelves',true)}
   if(RN.pairs.includes('keeper')){RN.keeperN+=back;while(RN.keeperN>=5){RN.keeperN-=5;if(RN.hearts<RN.maxHearts){RN.hearts++;pop('Keeper: +1 heart',true)}}}hud()}}}
let lastSafe=null,lockMsg=0;
function guard(dt){if(lockMsg>0)lockMsg-=dt;if(!P.on||L.lvAt(P.x,P.z,P.y)!=='g'){return}const room=roomAt(P.x,P.z),reg=room&&ROOMREG[room];
 if(reg&&!regOpen(reg)){if(lastSafe){P.x=lastSafe.x;P.z=lastSafe.z;P.vy=Math.min(P.vy,0)}if(lockMsg<=0){lockMsg=2.5;toast(REGN[reg].replace(/^the /,'The ')+(/ and /.test(REGN[reg])?' are':' is')+' locked. Read at its gate '+(RN.ph==='wave'?'between waves ':'')+'to open it.')}return}
 lastSafe={x:P.x,z:P.z}}
let cA=null,cB=null;const _vv={x:0,y:0,z:0};function _v3(x,y,z){_vv.x=x;_vv.y=y;_vv.z=z;return _vv}
function hide(k,i){dummy.position.set(0,-99,0);dummy.scale.setScalar(0);dummy.rotation.set(0,0,0);dummy.updateMatrix();RG[k].setMatrixAt(i,dummy.matrix)}
function place(k,i,x,y,z,rx,ry,rz,sx,sy,sz){dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz,'YXZ');dummy.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);dummy.updateMatrix();RG[k].setMatrixAt(i,dummy.matrix)}
function render(){for(let i=0;i<SLOTS;i++){const r=RN.raiders.find(q=>q.slot===i),l=RG.lab[i],gl=RG.glow[i];
  if(!r){for(const k of PARTS)hide(k,i);l.sp.visible=false;gl.visible=false;RG.pop[i][0].visible=RG.pop[i][1].visible=false;continue}
  const pose=r.st==='claw'?(r.t>.14?'wind':'swing'):r.st;
  const sc=r.kind==='captain'?1.3:r.kind==='warden'?1.12:r.kind==='runner'?.92:1,turn=r.st==='turn',leave=r.st==='leave',f=leave?1:turn?Math.min(1,1-r.t/R.RUN_TURN_SECONDS):0;
  const sit=turn?Math.min(1,f/.15)*(f>.85?Math.max(0,1-(f-.85)/.15):1):0,moving=!turn&&r.st!=='tear',sq=r.sq>0?r.sq/.22:0,crouch=pose==='wind'?.9:1;
  const up=leave?1:Math.min(1,f*1.4),zb=1-up,fast=r.kind==='runner'||r.st==='chase'||r.st==='flee',ph=r.bob*(fast?1.1:.75),sw=moving?Math.sin(ph):0,clk=RN.clock+i*.37,one=i%3===1||pose==='tear'||pose==='wind'||pose==='swing';
  const S=.92*sc,sy=S*(1-.28*sq)*crouch,sxz=S*(1+.18*sq),fw=Math.sin(r.yaw),fz=Math.cos(r.yaw),J=NB;
  J.root.position.set(r.x,r.y,r.z);J.root.rotation.set(0,r.yaw,moving?zb*Math.sin(ph*.5)*.09:0);J.root.scale.set(sxz,sy,sxz);
  J.hips.position.y=.88-sit*.62+(moving?Math.abs(Math.cos(ph))*.045:0);
  const st=fast?.62:.42,lt=fast?.55:.28;J.thighL.rotation.set(-sw*st*(1-sit)-1.9*sit,0,-.16*sit);J.thighR.rotation.set(sw*lt*(1-sit)-1.9*sit,0,(.07*zb+.16*sit)*(1-sit)+.16*sit);
  J.shinL.rotation.set(Math.max(0,sw)*.75*(1-sit)+.08+1.55*sit,0,0);J.shinR.rotation.set(Math.max(0,-sw)*.55*(1-sit)+.12*zb+1.55*sit,0,0);
  J.footL.rotation.set(0,0,0);J.footR.rotation.set(0,0,0);
  const hunch=zb*(fast?.62:.44)+up*.12+(r.st==='tear'?.25:0)+(r.stag>0&&!turn?-.35:0);J.torso.rotation.set(hunch,moving?Math.sin(ph)*.1*zb:0,0);J.torso.position.y=.1;
  J.head.rotation.set(zb*.58+up*.22-(hunch-.44)*.4,0,zb*Math.sin(clk*1.3)*.14);
  J.hold.position.set(one&&zb>.5?-.09:0,.5-up*.18,.46-up*.04);J.hold.rotation.set(.9+up*.1,0,0);
  const hl=[.9-up*.35,.26,1.3-up*.1,.26],arm=(s,a,b,c,d)=>{J['arm'+s].rotation.set(-a,0,s==='L'?b:-b);J['fore'+s].rotation.set(-c,0,s==='L'?d:-d)};
  arm('L',...hl);
  if(pose==='tear')arm('R',1.55+Math.sin(clk*9)*.55,-.05,.35+Math.sin(clk*9+1)*.3,0);
  else if(pose==='wind')arm('R',2.7,-.1,.6,0);else if(pose==='swing')arm('R',.9,-.1,.2,0);
  else if(one&&zb>.5)arm('R',-sw*.5-.05,-.1,.25,0);else arm('R',...hl);
  if(one&&zb>.5)arm('L',.92,.12,1.28,.14);
  J.root.updateMatrixWorld(true);
  for(const k of ZK){const kk=k.endsWith('I')?k.slice(0,-1):k;RG[k].setMatrixAt(i,J[kk].matrixWorld)}
  const hoodie=cA.set(r.slowT>0&&!turn&&!leave?'#2a3d6b':KCOL[r.kind]).lerp(cB.set(['#5b5f66','#3c4a3a','#6b3a2a','#2e3a4f'][i%4]),.25).lerpHSL(cB.set(C.teal),f);
  for(const k of['torso','hood','armL','armR','foreL','foreR'])RG[k].setColorAt(i,hoodie);
  const skin=cA.set('#8fa489').lerp(cB.set('#d9a77f'),Math.min(1,f*1.6));for(const k of['head','handL','handR','thumb'])RG[k].setColorAt(i,skin);
  const pants=cA.set(['#2b3340','#3b3a36','#24303a','#4a3b2f'][i%4]);for(const k of['pelvis','thighL','thighR','shinL','shinR'])RG[k].setColorAt(i,pants);
  const fl=Math.min(1,f*2.2);RG.teeth.setColorAt(i,cA.set('#d8d2b8').lerp(cB.set('#2a1216'),fl));RG.face.setColorAt(i,cA.set('#9cc8de').lerp(cB.set('#d9a77f'),fl));RG.sockL.setColorAt(i,cA.set('#1b2226').lerp(cB.set('#c08e68'),fl));RG.sockR.setColorAt(i,cA);
  RG.eyeL.setColorAt(i,cA.set('#f2fbff').lerp(cB.set('#1c2a2e'),fl));RG.eyeR.setColorAt(i,cA);RG.mouth.setColorAt(i,cA.set('#2a1216').lerp(cB.set('#8a4a3a'),fl));
  J.mouth.matrixWorld.multiply(dummy.matrix.makeScale(1,1-.65*fl,1));RG.mouth.setMatrixAt(i,J.mouth.matrixWorld);
  const rs=Math.max(0,1-f*1.4),hk=1-rs;if(hk<.02){hide('hair',i);hide('hairI',i)}else{J.hair.matrixWorld.multiply(dummy.matrix.makeScale(1,hk,1));RG.hair.setMatrixAt(i,J.hair.matrixWorld);RG.hairI.setMatrixAt(i,J.hair.matrixWorld)}RG.hair.setColorAt(i,cA.set(['#4a3324','#1c1714','#8a5a2b','#2e2a26'][i%4]));if(rs>0){const w=1+.1*Math.sin(clk*7);J.rot.matrixWorld.multiply(dummy.matrix.makeRotationY(clk*.6).scale(_v3(rs*w*1.05,rs*w*.85,rs*w*1.05)));RG.rot.setMatrixAt(i,J.rot.matrixWorld);J.rot2.matrixWorld.multiply(dummy.matrix.makeRotationY(-clk*.9).scale(_v3(rs/w,rs/w,rs/w)));RG.rot2.setMatrixAt(i,J.rot2.matrixWorld)}else{hide('rot',i);hide('rot2',i)}
  const swipe=(clk*1.5)%1,flick=swipe<.18?swipe/.18:1-(swipe-.18)/.82;
  if(f<.15){J.thumb.position.set(.1,-.15+flick*.26,-.04);J.thumb.updateMatrixWorld(true);RG.thumb.setMatrixAt(i,J.thumb.matrixWorld);RG.thumbI.setMatrixAt(i,J.thumb.matrixWorld);
   const sc2=(clk*.9)%1;for(const [k,o] of [['feedA',0],['feedB',.5]]){const y=-.2+((sc2+o)%1)*.4;J[k].position.y=y;J[k].updateMatrixWorld(true);RG[k].setMatrixAt(i,J[k].matrixWorld)}
   RG.screen.setColorAt(i,cA.set(swipe<.1?'#d6f1ff':'#7fd0ff'));hide('book',i);hide('cover',i)}
  else{for(const k of['thumb','thumbI','feedA','feedB','teeth'])hide(k,i);
   hide('lens',i);if(!leave){place('phone',i,r.x+fw*.55+fz*.3,.02,r.z+fz*.55-fw*.3,-Math.PI/2,r.yaw+.7,0,sc);place('screen',i,r.x+fw*.55+fz*.3,.04,r.z+fz*.55-fw*.3,-Math.PI/2,r.yaw+.7,0,sc);RG.screen.setColorAt(i,cA.set('#1c2a2e'))}else{hide('phone',i);hide('screen',i)}
   const k=Math.min(1,(f-.15)/.15);if(k<1){J.book.matrixWorld.multiply(dummy.matrix.makeScale(k,k,k));J.cover.matrixWorld.multiply(dummy.matrix.makeScale(k,k,k))}RG.book.setMatrixAt(i,J.book.matrixWorld);RG.cover.setMatrixAt(i,J.cover.matrixWorld)}
  if(f<.15){hide('book',i);hide('cover',i)}
  if(!(r.carry&&!turn&&!leave)){hide('carry',i);hide('carryI',i)}else{J.carry.matrixWorld.multiply(dummy.matrix.makeScale(1,Math.min(8,r.carry),1));RG.carry.setMatrixAt(i,J.carry.matrixWorld);RG.carryI.setMatrixAt(i,J.carry.matrixWorld)}
  const he=J.head.matrixWorld.elements,ho=J.hold.matrixWorld.elements,hy=he[13];
  if(f<.15){const fe=J.face.matrixWorld.elements,bx=ho[12],by=ho[13],bz=ho[14],len=Math.hypot(fe[12]-bx,fe[13]-by,fe[14]-bz);dummy.position.set(bx,by,bz);dummy.scale.set(sc,sc,len*.97);dummy.lookAt(fe[12],fe[13],fe[14]);dummy.updateMatrix();RG.beam.setMatrixAt(i,dummy.matrix);RG.beam.setColorAt(i,cA.set('#2f8fff').multiplyScalar(.75+.25*Math.sin(clk*11)))}else hide('beam',i);
  const pop=RG.pop[i];for(let q=0;q<2;q++){const sp=pop[q],u=(clk*.55+q*.5)%1;sp.visible=f<.15&&rs>.5&&r.y>-.5;if(sp.visible){sp.position.set(he[12]+(q?.3:-.28)*sc*fz+Math.sin(u*6+q)*.05,he[13]+.5*sc+u*.8*sc,he[14]-(q?.3:-.28)*sc*fw);const k=Math.min(1,u*6);sp.scale.setScalar(.26*sc*k);sp.material.opacity=u<.7?1:1-(u-.7)/.3}}
  gl.visible=r.y>-.5;const blue=f<.2;gl.material.color.set(cA.set(r.fire&&RN.hunt&&!r.lit?'#ff8a2a':'#2f8fff').lerp(cB.set('#ffd27a'),Math.min(1,f*3)));gl.material.opacity=blue?.8+.2*Math.sin(clk*13):.32;gl.scale.setScalar(blue?1.25*sc:.8*sc);gl.position.set(ho[12]*.55+he[12]*.45,ho[13]*.55+(hy+.15*sc)*.45,ho[14]*.55+he[14]*.45);
  const d=Math.hypot(r.x-P.x,r.z-P.z);l.sp.visible=d<18&&!(leave&&r.t<27)&&r.y>-.5;if(l.sp.visible){label(i,r);l.sp.position.set(r.x,hy+(rs>0?.95:.6)*sc,r.z)}}
 for(const k of PARTS)RG[k].instanceMatrix.needsUpdate=true;for(const k of ZK)if(RG[k].instanceColor)RG[k].instanceColor.needsUpdate=true;if(RG.beam.instanceColor)RG.beam.instanceColor.needsUpdate=true;
 for(let i=0;i<20;i++){const p=RN.piles[i];if(p){dummy.position.set(p.x,0,p.z);dummy.rotation.set(0,i*1.3+RN.clock*1.5,0);dummy.scale.set(1,Math.min(4,p.n)*.6,1)}else{dummy.position.set(0,-99,0);dummy.scale.setScalar(0)}dummy.updateMatrix();RG.pile.setMatrixAt(i,dummy.matrix)}RG.pile.instanceMatrix.needsUpdate=true;
 for(let i=0;i<8;i++){const p=RN.pools[i];if(p){const k=Math.min(1,p.t*2,(6-p.t)*6+.2);dummy.position.set(p.x,0,p.z);dummy.rotation.set(0,0,0);dummy.scale.set(p.r*k,1,p.r*k)}else{dummy.position.set(0,-99,0);dummy.scale.setScalar(0)}dummy.updateMatrix();RG.pool.setMatrixAt(i,dummy.matrix)}RG.pool.instanceMatrix.needsUpdate=true;
 for(let i=0;i<64;i++){const b=RN.proj[i];if(b){const Wp=R.RUN_WEAPON_STATS[b.w]||R.RUN_WEAPON_STATS.launcher,s=Wp.size*Math.min(1,.35+b.t*8);dummy.position.copy(b.p);_lk.copy(b.p).add(b.v);dummy.lookAt(_lk);
   if(b.w==='boomerang'){dummy.rotation.set(0,b.spin,0);dummy.scale.set(s*1.6,s*.4,s*.5)}else if(b.w==='long'){dummy.rotateZ(b.spin*.3);dummy.scale.set(s*.6,s*.6,s*2.6)}else if(b.w==='minigun'){dummy.rotateZ(b.spin);dummy.scale.set(s*1.3,s*.25,s*1.1)}else{dummy.rotateX(b.spin*.6);dummy.scale.setScalar(s)}
   RG.proj.setColorAt(i,tc.set(b.w==='launcher'?BOOKCOL[i%5]:WEAPON[b.w].col))}else{dummy.position.set(0,-99,0);dummy.rotation.set(0,0,0);dummy.scale.setScalar(0)}dummy.updateMatrix();RG.proj.setMatrixAt(i,dummy.matrix)}RG.proj.instanceMatrix.needsUpdate=true;if(RG.proj.instanceColor)RG.proj.instanceColor.needsUpdate=true}
let _lk=null;
function lookWorld(t){const brk=RN.ph==='break',can=R.gatesOpenable(RN.open),ra=readsNow(),more=RN.reads<ra.max;for(const g of GATES){if(g.open){if(g.lift<1){g.lift=Math.min(1,g.lift+t*.9);g.g.position.y=g.lift*3.6;if(g.lift>=1)g.g.visible=false}continue}g.glow.material.opacity=brk&&more&&can.includes(g.id)?.35+.25*Math.sin(RN.clock*4):0}
 for(const s of BSH){if(regOpen(s.reg)&&RN.ph!=='title'&&s.rise<1){if(!s.rise){s.g.visible=true;L.dust(s.x,.3,s.z,20,'#d9a441');snd(()=>L.noise(0,1,160,90,.4))}s.rise=Math.min(1,s.rise+t*.8);const e=1-Math.pow(1-s.rise,3),ov=s.rise<1?1+.08*Math.sin(s.rise*Math.PI):1;s.g.scale.set(ov,Math.max(.001,e*ov),ov);if(s.rise<1&&Math.random()<.3)L.dust(s.x,.2,s.z,2,'#d9a441');if(s.rise>=1){regridAt(s.x-1.8,s.z-1.8,s.x+1.8,s.z+1.8);L.dust(s.x,1.6,s.z,24,'#ffd27a')}}s.glow.material.opacity=brk&&more&&s.rise>=1?.14+.1*Math.sin(RN.clock*3+s.x):0}
 if(GHM){let dn=99;for(const b of stacksAll())if(b.planks<R.RUN_PLANKS)dn=Math.min(dn,Math.hypot(b.mid-P.x,b.line-P.z));GHM.opacity=(.22+.18*(.5+.5*Math.sin(RN.clock*4)))*Math.max(.25,Math.min(1,(dn-1.5)/4))}for(const b of stacksAll())if(b.layers){const gOn=ghostsOn(b);b.layers.forEach((l,k)=>{if(l.gh)l.gh.visible=gOn&&k>=b.planks})}
 if(boxO){boxO.spin+=t;boxO.glow.material.opacity=regOpen('stacks')?(brk&&more?.55+.25*Math.sin(RN.clock*3):.3):.15}}
function readsLeftText(){const ra=readsNow();return RN.reads<ra.free?(ra.free-RN.reads)+' free read'+(ra.free-RN.reads>1?'s':''):RN.reads<ra.max?'extra reads bring more Burners':'no reads left'}
let hudT=0;function hud(){if(RN.ph==='title'||RN.ph==='over'){HUD.hidden=true;return}HUD.hidden=false;const t=tally(),pct=t.start?Math.round(t.kept/t.start*100):100,brk=RN.ph==='break';
 const hp=Array.from({length:RN.maxHearts},(_,i)=>`<i class="${i<RN.hearts?'':'off'}"></i>`).join(''),wd=Array.from({length:RN.winds},()=>'<i></i>').join('');
 const p=RN.pts,chips=['strength','speed','reach','mending','warmth','rhythm','clarity','ward'].filter(k=>p[k]>0).map(k=>SHELF[k].name+' '+p[k]).join(', ');
 const left=RN.queue.length+hostileN(),ph=RN.explore?'Exploring: every room is open':RN.ph==='prep'?'First wave in '+Math.max(0,Math.ceil(RN.t))+' s':brk?'Break '+Math.ceil(RN.bt)+' s: '+readsLeftText():RN.ph==='down'?'Down':'Wave '+RN.wave+': '+left+' left';
 HUD.innerHTML=`<span>${esc(ph)}</span>${RN.explore?'':`<span class="hp" title="Hearts">${hp}</span>`}${wd&&!RN.explore?`<span class="hp wd" title="Second Winds">${wd}</span>`:''}${RN.explore?'':RN.hunt?`<span class="lib">Turned <b>${RN.stats.turned}</b></span>`:`<span class="lib">Library <b>${pct}%</b></span>`}${chips?`<span>${esc(chips)}</span>`:''}${brk&&!RN.explore?'<button id="rNext">Ring the bell</button>':''}`;
 const nb=document.getElementById('rNext');if(nb)nb.onclick=()=>nextWave();
 const Wp=WS(),carry=Object.values(RN.carry).reduce((a,b)=>a+b,0),boom=Wp.returnAt>0,out=boom&&RN.proj.some(q=>q.boom);
 const line=boom?(out?'Out':'Ready'):RN.reload>0?'Reloading':Wp.spinUp>0&&RN.firing&&RN.spin<Wp.spinUp?'Spinning up':RN.ammo+' / '+RN.hopper,fill=boom?(out?0:100):RN.reload>0?Math.round((1-RN.reload/R.reloadSeconds(RN.pts.reach,Wp.reload))*100):Math.round(RN.ammo/Math.max(1,RN.hopper)*100);
 AMM.innerHTML=`<div class="wn">${esc(WEAPON[RN.weapon].name)}</div>${line}${carry?` <span style="font-size:12px;opacity:.75">carrying ${carry}</span>`:''}<div class="bar"><i style="width:${fill}%"></i></div>`}

const IC={flame:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3-1-5 1-8z" fill="#ff8a2a" stroke="#efe2c4" stroke-width="1.5"/></svg>',mouse:'<svg width="16" height="21" viewBox="0 0 16 21"><rect x="1" y="1" width="14" height="19" rx="7" fill="#efe2c4" stroke="#0f2a33" stroke-width="1.5"/><path d="M8 1.2V8.5H1.1A7 7 0 0 1 8 1.2z" fill="#d9a441"/></svg>',
 book:'<svg width="24" height="18" viewBox="0 0 24 18"><path d="M12 4C9 1.5 5 1.5 1.5 2.5v13C5 14.5 9 14.5 12 17c3-2.5 7-2.5 10.5-1.5v-13C19 1.5 15 1.5 12 4z" fill="#efe2c4" stroke="#0f2a33" stroke-width="1.4"/><line x1="12" y1="4" x2="12" y2="17" stroke="#0f2a33" stroke-width="1.4"/></svg>',
 bell:'<svg width="20" height="20" viewBox="0 0 20 20"><path d="M10 2c3.6 0 5.5 2.8 5.5 6.5v3.5l2 3H2.5l2-3V8.5C4.5 4.8 6.4 2 10 2z" fill="#d9a441" stroke="#0f2a33" stroke-width="1.4"/><circle cx="10" cy="17" r="2" fill="#0f2a33"/></svg>',
 door:'<svg width="18" height="20" viewBox="0 0 18 20"><rect x="2" y="1" width="14" height="18" rx="2" fill="none" stroke="#efe2c4" stroke-width="2"/><rect x="4" y="12" width="10" height="3" fill="#efe2c4"/><rect x="4" y="7" width="10" height="3" fill="#efe2c4"/></svg>'};
const kc=t=>'<span class="kc">'+t+'</span>';
const phone=()=>document.body.classList.contains('phone');
const MK={},mkSeen=new Set();let _pv=null,_dv=null;
function mark(key,x,y,z,html,cls){let m=MK[key];if(!m){const e=document.createElement('div');e.className='m';e.innerHTML='<i class="ar"></i><div class="chip"></div><i class="pt"></i>';MKBOX.appendChild(e);m=MK[key]={e,chip:e.querySelector('.chip'),ar:e.querySelector('.ar'),html:'',cls:''}}
 mkSeen.add(key);if(m.html!==html){m.html=html;m.chip.innerHTML=html}
 _pv.set(x,y,z).project(cam);const behind=_pv.z>1,W=innerWidth,H=innerHeight,on=!behind&&Math.abs(_pv.x)<.9;
 const c='m '+(cls||'')+(on?'':' edge');if(m.cls!==c){m.cls=c;m.e.className=c}
 if(on){m.e.style.transform='translate('+((_pv.x+1)/2*W)+'px,'+Math.min(H-70,Math.max(110,(1-_pv.y)/2*H))+'px) translate(-50%,-100%)';return}
 cam.getWorldDirection(_dv);const ox=x-cam.position.x,oz=z-cam.position.z,side=ox*-_dv.z+oz*_dv.x,right=side>0;
 m.e.style.transform='translate('+(right?W-96:96)+'px,'+(H/2)+'px) translate(-50%,-50%)';m.ar.style.transform='rotate('+(right?0:Math.PI)+'rad) translateX(58px)'}
function markEnd(){for(const k in MK)MK[k].e.style.display=mkSeen.has(k)?'flex':'none';mkSeen.clear()}
function tutCtx(){return{phase:RN.ph,wave:RN.wave,turned:RN.stats.turned,built:RN.stats.planks,doorHurt:BARS.some(b=>b.planks<R.RUN_PLANKS),fireBurning:RN.fires.length>0,firesOut:RN.tut.firesOut,reads:RN.reads,stacksOpen:regOpen('stacks'),boxRead:RN.tut.boxRead}}
const BELL={x:3.8,z:-23.2};
const CLR={t:0,hid:new Set()};
function guide(dt){if(L.modal()||!P.on||RN.ph==='down'){markEnd();return}
 const ctx=tutCtx();let changed=false;for(const st of R.RUN_TUTORIAL_STEPS)if(!ST.taught.includes(st)&&R.tutorialLearned(st,ctx)){ST.taught.push(st);changed=true}if(changed)saveStore();
 const hint=RN.explore?null:R.tutorialHint(ST.taught,ctx),ph=phone();let hurtDoor=null;
 if(hint==='shoot'){let best=null,bd=1e9;for(const r of RN.raiders)if(hostile(r)&&r.y>-.5){const d=Math.hypot(r.x-P.x,r.z-P.z);if(d<bd){bd=d;best=r}}
  if(best)mark('tut',best.x,best.y+3.1,best.z,(ph?'':IC.mouse)+(ph?'Hold Fire':'Shoot'));else{const g=BARS.find(b=>b.id==='garden');if(g)mark('tut',g.mid,3.2,g.line,IC.door+'They come here')}}
 else if(hint==='rebuild'){hurtDoor=stacksAll().filter(b=>!b.hatch||regOpen(b.reg)).sort((a,b)=>a.planks-b.planks)[0];const near=nearBar()===hurtDoor;mark('tut',hurtDoor.mid,hurtDoor.hatch?.9+hurtDoor.planks*.085:hurtDoor.planks*.44+.9,hurtDoor.hatch?hurtDoor.z:hurtDoor.line-.5,ph?'Hold Rebuild':(near?'Hold '+kc('E'):kc('E')+'Fix the door'))}
 else if(hint==='fire'&&!RN.hunt){const f=RN.fires[0];mark('tut',f.x,f.y+2.2,f.z,ph?'Splash':kc('B')+'Splash')}
 else if(hint==='read'){const sh=BSH.find(q=>q.k==='mending');if(sh)mark('tut',sh.x,3.55,sh.z,IC.book+(ph?'Read':kc('E')+'Read'))}
 else if(hint==='box'&&boxO)mark('tut',boxO.x,3.1,boxO.z,IC.book+'New weapon');
 else if(hint==='bell')mark('tut',BELL.x,2.8,BELL.z,IC.bell+'Next wave');
 const nb=document.getElementById('rNext');if(nb)nb.classList.toggle('pulse',hint==='bell');
 if(RN.ph==='wave')for(const b of stacksAll())if(b.tearers>0&&b!==hurtDoor)mark('th-'+b.id,b.mid,b.hatch?1.4:2.9,b.line,IC.door+'<b>'+b.planks+'</b>','threat');
 if(RN.hunt&&RN.ph==='wave'&&RN.pts.clarity>0){const rg=R.clarityRange(RN.pts.clarity);CLR.t-=dt;if(CLR.t<=0){CLR.t=.2;CLR.hid=new Set();for(const r of RN.raiders){if(!hostile(r)||r.y<-.5)continue;const dx=r.x-P.x,dz=r.z-P.z,dd=Math.hypot(dx,dz);if(dd>rg||dd<3)continue;let hid=false;for(let t=.08;t<.95&&!hid;t+=Math.min(.12,.6/dd))if(projBlocked(P.x+dx*t,1.5,P.z+dz*t))hid=true;if(hid)CLR.hid.add(r)}}for(const r of CLR.hid){if(!RN.raiders.includes(r)||!hostile(r))continue;if(!FRU.containsPoint(_pv.set(r.x,1.2,r.z)))continue;mark('cl-'+r.slot,r.x,r.y+1.9,r.z,'<b>!</b>','threat')}}
 if(RN.ph==='wave'||RN.ph==='break'){const nb=nearBar(),cand=[];for(const b of stacksAll()){if(b.planks>=R.RUN_PLANKS||b===hurtDoor||b===nb||(b.tearers>0&&RN.ph==='wave')||(b.hatch&&!regOpen(b.reg)))continue;const d=Math.hypot(b.mid-P.x,b.line-P.z);if(d>26)continue;const y=b.hatch?1.3:b.planks*.44+1.1;if(!FRU.containsPoint(_pv.set(b.mid,y,b.line)))continue;cand.push([d,b,y])}cand.sort((a,c)=>a[0]-c[0]);for(const [,b,y] of cand.slice(0,2))mark('rb-'+b.id,b.mid,y,b.line,IC.door+(ph?'Rebuild':kc('E')+'Rebuild'))}
 if(RN.hunt)RN.fires.forEach((f,i)=>{if(f.burn==null)return;const m=Math.round(Math.hypot(f.x-P.x,f.z-P.z)),near=m<3;mark('fire-'+i,f.x,f.y+2.4,f.z,IC.flame+(near?(ph?'Hold Water':kc('E')+'Hold'):m+' m')+' <b>'+Math.max(0,Math.ceil(f.burn))+' s</b>','threat')});
 markEnd()}
function nextWave(){if(RN.explore||RN.ph!=='break'||L.modal())return;snd(()=>{for(let i=0;i<3;i++){L.note(587.3,i*.45,1.4,.4);L.note(880,i*.45+.02,1.1,.22)}});startWave()}
function endWave(){RN.burnedLast=RN.burned;RN.burned=0;RN.press=0;RN.dousing=null;RN.ph='break';RN.bt=R.RUN_BREAK_SECONDS;RN.fires=[];RN.hearts=R.breakHeal(RN.hearts,RN.maxHearts);RN.reads=0;RN.extra=0;RN.building=null;const t=tally();
 pop('Wave '+RN.wave+' held');const ra=readsNow();setTimeout(()=>{if(RN.ph==='break')pop((RN.clean?'Clean wave: ':'')+ra.free+' free read'+(ra.free>1?'s':'')+'. Read at a shelf, a gate or the Box',true)},1300);snd(()=>L.qChord&&L.qChord([392,493.9,587.3],.4));
 if(!RN.hunt&&R.runOver(RN.hearts,RN.winds,t.kept,t.start)==='library'){endRun('library');return}hud()}
let RD=null;
let PK=null;
function pickerCards(){const allow=new Set(PK.ids),ids=R.searchBooks(BK.filter(b=>allow.has(b.id)),PK.q,PK.t);if(!ids.length)return `<p class="runk">No book matches "${esc(PK.q)}". Try a title, an author or a topic.</p>`;
 return ids.map(id=>{const b=bookOf(id),n=Math.max(0,Math.floor(+(ST.seen&&ST.seen[id])||0)),i=BK.findIndex(q=>q.id===id),run=RN.readRun.includes(id);
  return `<button class="bkc" data-q="b:${esc(id)}"><i style="background:${BOOKCOL[(i*3+1)%BOOKCOL.length]}"></i><b>${esc(b.title)}</b><span>${esc(b.author)}</span><em>${esc(R.topicOf(id)||'')}${run?' · read this run':n?' · read '+n+(n>1?' times':' time'):''}</em></button>`}).join('')}
function pickerTopics(){return ['',...Object.keys(R.RUN_BOOK_TOPICS)].map(t=>`<button class="bkt${PK.t===(t||null)?' on':''}" data-q="t:${esc(t)}">${t?esc(t):'All'}</button>`).join('')}
function openPicker(o){const kind=o.gate?'gate':o.box?'box':'shelf';PK={o,q:'',t:null,ids:R.booksFor(kind,o.shelf||null)};const few=PK.ids.length<=8,head=o.gate?'Read to open '+esc(REGN[o.gate.to]):o.box?'The Box: read for a new weapon':esc(SHELF[o.shelf].name)+' shelf: '+esc(SHELF[o.shelf].does);
 L.qOpen('runpick',`<div class="lv">${head}</div><h3>Pick a book</h3><input id="bkq" class="bkq" type="search" placeholder="Search a title, an author or a topic" autocomplete="off" spellcheck="false"><div class="bkts" id="bkts"${few?' hidden':''}>${pickerTopics()}</div><div class="bkg" id="bkg">${pickerCards()}</div><div class="btns"><button data-q="any">Surprise me</button><button class="g" data-q="close">Not now</button></div>`,pickAct);
 const q=document.getElementById('bkq');if(q){q.addEventListener('keydown',e=>{if(e.key==='Escape'){q.blur();return}e.stopPropagation();if(e.key==='Enter'){const f=document.querySelector('#bkg [data-q^="b:"]');if(f)f.click()}});q.addEventListener('input',()=>{PK.q=q.value;document.getElementById('bkg').innerHTML=pickerCards()});setTimeout(()=>q.focus(),30)}}
function pickAct(a){if(!PK)return;if(a.startsWith('t:')){PK.t=a.slice(2)||null;document.getElementById('bkts').innerHTML=pickerTopics();document.getElementById('bkg').innerHTML=pickerCards();return}
 const o=PK.o;PK=null;L.qClose();if(a==='any')askRead(Object.assign({},o,{bookId:'*'}));else if(a.startsWith('b:'))askRead(Object.assign({},o,{bookId:a.slice(2)}))}
function askRead(o){if(L.modal())return;if(RN.ph==='wave'||RN.ph==='prep'){toast('Reading opens between waves. Turn the last Burners, then come back here.');return}if(RN.ph!=='break')return;const ra=readsNow();if(RN.reads>=ra.max){toast('No more reads this break. Ring the bell for the next wave.');return}
 if(o.gate&&o.gate.open)return;
 if(!o.bookId){openPicker(o);return}
 const shelf=o.gate||o.box?'any':o.shelf,pk=o.bookId&&o.bookId!=='*'?R.chooseBook(o.bookId,ST.seen,mixR()):R.pickBook(shelf,ST.seen,RN.readRun,mixR()),b=pk&&bookOf(pk.bookId);if(!b){toast('No book found on that shelf.');return}
 const p=pk.length==='full'?b.full:b.quick,cost=RN.reads>=ra.free?`<p class="runk"><b>This is an extra read.</b> It brings ${R.RUN_EXTRA_READ_BURNERS} more Burners next wave.</p>`:'';
 RD={o,pk,b,p,i:0,right:0,t0:0,wpm:0};const what=o.gate?'Read to open '+esc(REGN[o.gate.to]):o.box?'The Box: read for a new weapon':esc(SHELF[o.shelf].name)+' shelf: '+esc(SHELF[o.shelf].does);
 L.qOpen('runread',`<div class="lv">${what}</div><h3>${esc(b.title)}</h3><p class="runk">${esc(b.author)}. ${p.wordCount} words, then ${p.questions.length} questions. Every answer right: Gilded. One wrong: Bound. Half right: Worn. ${RN.explore?'':'The break clock stops while you read.'}${pk.cap?' You have read this one before, so the best it can give is Bound.':''}</p>${cost}<div class="btns"><button data-q="go">Start reading (1)</button><button class="g" data-q="close">Not now</button></div>`,readAct)}
function readAct(a){if(!RD)return;if(a==='go'){RD.t0=performance.now();L.qSet(`<div class="lv">${esc(RD.b.title)}</div><div class="runtext">${esc(RD.p.text)}</div><div class="btns"><button data-q="done">Done reading (1)</button></div>`);return}
 if(a==='done'){const min=Math.max(.05,(performance.now()-RD.t0)/60000);RD.wpm=Math.round(RD.p.wordCount/min);askQ();return}
 if(a.startsWith('a:')){const q=RD.p.questions[RD.i];if(+a.slice(2)===q.correctIndex)RD.right++;RD.i++;if(RD.i<RD.p.questions.length)askQ();else finishRead();return}
 if(a.startsWith('w:')){const pick=RD.offers[+a.slice(2)];if(pick)takeWeapon(pick.id);L.qClose();RD=null;hud();return}
 if(a==='ok'){L.qClose();RD=null;hud()}}
function askQ(){const q=RD.p.questions[RD.i];L.qSet(`<div class="lv">Question ${RD.i+1} of ${RD.p.questions.length}</div><p style="font-weight:700">${esc(q.question)}</p>${q.options.map((op,i)=>`<button class="opt" data-q="a:${i}">${i+1}. ${esc(op)}</button>`).join('')}`)}
function takeWeapon(id){RN.weapon=id;RN.reload=0;RN.spin=0;derive();RN.ammo=RN.hopper;wearWeapon();pop(WEAPON[id].name);snd(()=>L.qChord&&L.qChord([392,523.3,659.3,784],.45));if(boxO)L.dust(boxO.x,1.4,boxO.z,26,'#d78cff')}
function finishRead(){const total=RD.p.questions.length;let tier=R.capTier(R.tierFor(RD.right,total,RD.wpm),RD.pk.cap);RD.tier=tier;const o=RD.o,b=RD.b;
 ST.seen[b.id]=(ST.seen[b.id]||0)+1;RN.readRun.push(b.id);RN.reads++;RN.stats.books++;RN.stats.words+=RD.p.wordCount;RN.stats.wpm.push(RD.wpm);RN.stats.right+=RD.right;RN.stats.asked+=total;saveStore();
 const skim=RD.wpm>R.RUN_SKIM_WPM,stats=`<div class="stat"><span>${RD.wpm} words a minute</span><span>${RD.right} of ${total} right</span></div>`,tname={gilded:'Gilded',bound:'Bound',worn:'Worn',dark:'The pages stay dark'}[tier];
 let body='',btns='<div class="btns"><button data-q="ok">'+(RN.explore?'Back to exploring':'Back to the fight')+' (1)</button></div>';
 if(o.gate){if(tier!=='dark'){openGate(o.gate);body=`<p>The gate lifts. ${esc(REGN[o.gate.to].replace(/^the /,'The '))} is open. ${esc(HOLDN[o.gate.to]||'')} Burners can come from there now too.</p>`}else body='<p>The gate stays shut. Read it again, or try another book.</p>'}
 else if(o.box){RN.tut.boxRead=true;const offers=R.boxOffers(mixR(),tier,RN.weapon);RD.offers=offers;
  if(!offers.length)body='<p>The Box stays shut. It opens for half the answers right or better.</p>';
  else if(offers[0].kind==='burned'){body='<p><b>A burned page.</b> No weapon this time, and the Box has moved somewhere else in the open castle.</p>';moveBox()}
  else{body=`<p>${offers.length>1?'Gilded: pick one.':'The Box opens.'} You trade the ${esc(WEAPON[RN.weapon].name)} for it.</p>`;btns=offers.map((f,i)=>`<button class="opt" data-q="w:${i}">${i+1}. ${esc(WEAPON[f.id].name)}: ${esc(WEAPON[f.id].does)}</button>`).join('')+'<div class="btns"><button class="g" data-q="ok">Keep my weapon</button></div>'}}
 else if(tier==='dark')body='<p>No boon this time. A read needs at least half the answers right.</p>';
 else{RN.boons.push({shelf:o.shelf,tier});if(o.shelf==='mending'){RN.maxHearts=R.maxHeartsAfter(RN.maxHearts,tier,'mending');RN.hearts=Math.min(RN.maxHearts,RN.hearts+R.healFor(tier))}derive();RN.ammo=RN.hopper;
  const p=RN.pts,line={mending:`Hearts ${RN.hearts} of ${RN.maxHearts}.`,strength:`A hit now breaks one more pip ${Math.round(R.strengthChance(p.strength)*100)}% of the time.`,speed:`You move ${Math.round((R.speedMultiplier(p.speed)-1)*100)}% faster.`,reach:`Hopper ${RN.hopper} books, reload ${R.reloadSeconds(p.reach,WS().reload)} s.`,warmth:`A heart comes back after ${R.regenSecondsFor(p.warmth)} s untouched.`,rhythm:`You fire ${Math.round((1/R.fireGapScale(p.rhythm)-1)*100)}% faster.`,clarity:`You see Burners through walls within ${R.clarityRange(p.clarity)} m.`,ward:`A claw misses you ${Math.round(R.wardChance(p.ward)*100)}% of the time.`}[o.shelf];body=`<p>${esc(SHELF[o.shelf].name)} +${R.TIER_POINTS[tier]}. ${esc(line)}</p>`}
 RN.extra=R.extraBurners(RN.reads,readsNow().free);
 snd(()=>{if(tier==='gilded')L.qChord&&L.qChord([523.3,659.3,784,1046.5],.5);else if(tier!=='dark')L.qChord&&L.qChord([440,554.4,659.3],.4);else L.note(220,0,.5,.25)});
 if(tier==='gilded'){const sh=o.shelf&&BSH.find(s=>s.k===o.shelf);if(sh)L.dust(sh.x,1.6,sh.z,30,'#ffd27a')}
 L.qSet(`<div class="lv">${esc(b.title)}</div><div class="tier ${tier}">${tname}</div>${skim?'<p class="runk">Faster than '+R.RUN_SKIM_WPM+' words a minute counts as skimming: one tier down.</p>':''}${stats}${body}${btns}`);hud()}
function openGate(g){RN.open=R.openRegion(RN.open,g.id);for(const q of GATES)if(q.to===g.to){q.open=true;L.dust(q.x,1.5,q.z,24,'#ffd27a');const b=q.box;regridAt(b.x0-1,b.z0-1,b.x1+1,b.z1+1)}addShelves(g.to);for(const s of RN.shelves)showShelf(s);
 snd(()=>{L.qChord&&L.qChord([392,523.3,659.3,784],.55);L.noise(0,.8,200,90,.5)});RN.shake=.3;pop(REGN[g.to].replace(/^the /,'The ')+(/ and /.test(REGN[g.to])?' are open':' is open'));log('Siege',REGN[g.to]+' opened')}
function goDown(){RN.ph='down';RN.firing=false;RN.building=null;const lb=R.loseNewestBoon(RN.boons);RN.boons=lb.boons;derive();
 if(RN.winds<=0){endRun('down');return}
 const last=RN.readRun.length?bookOf(RN.readRun[RN.readRun.length-1]):BK[mixR()%Math.max(1,BK.length)],words=(last?last.quick.text:'Reading is how you get back up.').split(/\s+/).slice(0,36),chunks=[];for(let i=0;i<words.length;){const n=words[i].length>8?2:3;chunks.push(words.slice(i,i+n).join(' '));i+=n}
 WIND.style.display='flex';WIND.innerHTML=`<p style="font:700 22px Georgia,serif;opacity:1">You are down.${lb.lost?' You lost '+esc(SHELF[lb.lost.shelf].name+' '+R.TIER_POINTS[lb.lost.tier])+'.':''}</p><p>Read your way back up. Second Winds left: ${RN.winds}.${last?' From '+esc(last.title)+'.':''}</p><div class="ch"></div><button id="rRise">Read to rise</button>`;
 document.getElementById('rRise').onclick=()=>{const btn=document.getElementById('rRise');btn.remove();const ch=WIND.querySelector('.ch');let i=0;const step=()=>{if(i<chunks.length){ch.textContent=chunks[i++];secondTimer=setTimeout(step,Math.round(chunks[i-1].split(' ').length*60000/250))}else rise()};step()}}
function rise(){WIND.style.display='none';RN.winds--;RN.hearts=1;RN.safe=RN.hunt?R.RUN_RISE_SAFE_SECONDS:3;RN.quiet=0;RN.ph='wave';for(const r of RN.raiders){const d=Math.hypot(r.x-P.x,r.z-P.z);if(d<6&&hostile(r)){r.kbx+=(r.x-P.x)/(d||1)*8;r.kbz+=(r.z-P.z)/(d||1)*8;r.stag=RN.hunt?R.RUN_RISE_STAGGER_SECONDS:.8;r.cd=Math.max(r.cd||0,RN.hunt?R.RUN_RISE_SAFE_SECONDS:0)}}pop('Back on your feet');snd(()=>L.qChord&&L.qChord([392,523.3,659.3],.45));hud()}
function endRun(why){clearTimeout(secondTimer);WIND.style.display='none';RN.ph='over';RN.firing=false;RN.building=null;PAD.classList.remove('on');RX.classList.remove('on');AMM.style.display='none';RB.style.display='none';HUD.hidden=true;markEnd();const s=RN.stats,t=tally();
 const wpm=s.wpm.length?Math.round(s.wpm.reduce((a,b)=>a+b,0)/s.wpm.length):0,comp=s.asked?Math.round(s.right/s.asked*100):0,best=ST.best,newBest=RN.wave>best.waves||(RN.wave===best.waves&&s.books>best.books);if(newBest)ST.best={waves:RN.wave,books:s.books};saveStore();
 L.qOpen('runover',`<div class="lv">The Siege, beta</div><h3>${why==='library'?'The library fell below half':'You are out of Second Winds'}</h3><div class="tier gilded">Wave ${RN.wave}</div>
 <div class="stat"><span>${s.books} book${s.books===1?'':'s'} read</span><span>${s.words.toLocaleString()} words</span>${wpm?`<span>${wpm} words a minute on average</span><span>${comp}% of answers right</span>`:''}</div>
 <div class="stat"><span>${s.turned} Burners turned into readers</span><span>best chain ${s.chain}</span><span>${s.planks} book stacks rebuilt</span>${RN.hunt?'':`<span>${s.returned} books carried back</span><span>${t.kept} of ${t.start} books still on the shelves</span>`}</div>
 <p class="runk">${newBest?'A new best.':'Your best: wave '+best.waves+'.'} The library is safe again next time: every run starts fresh.</p><div class="btns"><button data-q="again">Play again (1)</button><button class="g" data-q="castle">Back to the castle (2)</button></div>`,a=>{if(a==='again')location.reload();if(a==='castle')location.href='hangout3d.html?mode=siege&explore=1&bots=0'+(document.body.classList.contains('phone')?'&phone=1':'')},true);
 snd(()=>{L.note(392,0,.8,.3);L.note(329.6,.3,1.1,.3)});log('Siege','The run ended at wave '+RN.wave)}
const TUTPIC='<svg class="tutpic" viewBox="0 0 400 170" role="img" aria-label="A doom scroller hit by a book becomes a reader"><defs><radialGradient id="tpb"><stop offset="0" stop-color="#6cc6ff" stop-opacity=".95"/><stop offset="1" stop-color="#6cc6ff" stop-opacity="0"/></radialGradient><radialGradient id="tpg"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>'
 +'<rect width="400" height="170" rx="14" fill="#e3d6b4"/><rect y="138" width="400" height="32" fill="#cbbb97"/>'
 +'<g transform="translate(70 0)" stroke="#0f2a33" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="4" cy="140" rx="32" ry="6" fill="#0f2a33" opacity=".18" stroke="none"/>'
 +'<rect x="-14" y="100" width="11" height="36" fill="#2b3340"/><rect x="3" y="100" width="11" height="36" fill="#2b3340"/><rect x="-17" y="133" width="16" height="7" fill="#1c2a2e"/><rect x="1" y="133" width="16" height="7" fill="#1c2a2e"/>'
 +'<path d="M-17 102 L15 102 L24 64 L-4 56 Z" fill="#a63a2a"/><path d="M-6 58 L8 56 L6 66 Z" fill="#7e2b20"/>'
 +'<path d="M36 86 L52 78" stroke="none"/><polygon points="38,82 30,52 48,48" fill="#6cc6ff" opacity=".38" stroke="none"/><circle cx="40" cy="80" r="20" fill="url(#tpb)" stroke="none"/>'
 +'<rect x="14" y="62" width="9" height="24" rx="2" fill="#a63a2a" transform="rotate(-38 18 64)"/><rect x="33" y="76" width="9" height="9" fill="#8fa489"/>'
 +'<g transform="rotate(30 24 52)"><rect x="10" y="30" width="28" height="27" rx="3" fill="#8fa489"/><rect x="24" y="36" width="14" height="19" fill="#9cc8de"/><rect x="27" y="40" width="4" height="4" fill="#1b2226" stroke="none"/><rect x="33" y="40" width="4" height="4" fill="#1b2226" stroke="none"/><rect x="30" y="48" width="5" height="6" fill="#2a1216" stroke="none"/>'
 +'<circle cx="18" cy="27" r="8" fill="#c7839a"/><circle cx="28" cy="24" r="9" fill="#c7839a"/><circle cx="33" cy="30" r="5" fill="#8fd14f"/></g>'
 +'<rect x="34" y="70" width="11" height="18" rx="2" fill="#15191c" transform="rotate(-25 40 79)"/><rect x="36" y="72" width="7" height="13" fill="#7fd0ff" stroke="none" transform="rotate(-25 40 79)"/>'
 +'<path d="M-8 14 c-6-8 -16 0 -8 7 l8 7 l8-7 c8-7 -2-15 -8-7z" fill="#ff4f7a" stroke="#efe2c4" stroke-width="2"/><circle cx="52" cy="22" r="10" fill="#e8433a" stroke="#efe2c4" stroke-width="2"/><text x="52" y="26" font-size="10" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="#fff" stroke="none" text-anchor="middle">99</text></g>'
 +'<g transform="translate(200 70) rotate(-12)"><path d="M-40 6h-22M-36 -4h-16M-38 16h-14" stroke="#0f2a33" stroke-width="3" stroke-linecap="round" opacity=".5"/><rect x="-22" y="-10" width="44" height="24" rx="3" fill="#1f5a66" stroke="#0f2a33" stroke-width="3"/><rect x="-18" y="-6" width="36" height="5" fill="#efe2c4"/><path d="M18 -10v24" stroke="#d9a441" stroke-width="3"/></g>'
 +'<path d="M232 112h38" stroke="#0f2a33" stroke-width="4" stroke-linecap="round"/><path d="M262 102l14 10-14 10z" fill="#0f2a33"/>'
 +'<g transform="translate(322 0)" stroke="#0f2a33" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="140" rx="34" ry="6" fill="#0f2a33" opacity=".18" stroke="none"/><circle cx="0" cy="76" r="44" fill="url(#tpg)" stroke="none"/>'
 +'<rect x="-13" y="100" width="11" height="36" fill="#2b3340"/><rect x="2" y="100" width="11" height="36" fill="#2b3340"/><rect x="-16" y="133" width="16" height="7" fill="#1c2a2e"/><rect x="0" y="133" width="16" height="7" fill="#1c2a2e"/>'
 +'<rect x="-17" y="60" width="34" height="42" rx="2" fill="#1f5a66"/><rect x="-14" y="30" width="28" height="28" rx="3" fill="#d9a77f"/><rect x="-15" y="27" width="30" height="8" rx="2" fill="#4a3324"/><rect x="-7" y="42" width="4" height="4" fill="#1c2a2e" stroke="none"/><rect x="4" y="42" width="4" height="4" fill="#1c2a2e" stroke="none"/><path d="M-4 51 q4 3 8 0" fill="none"/>'
 +'<path d="M-24 78q12-7 24 0q12-7 24 0v15q-12-7-24 0q-12-7-24 0z" fill="#f4ecd8"/><path d="M0 78v15" stroke-width="2"/><g fill="#d9a441" stroke="none"><circle cx="-30" cy="34" r="2.5"/><circle cx="28" cy="28" r="3"/><circle cx="34" cy="52" r="2"/></g></g></svg>';
function title(){if(RN.explore){exploreTitle();return}const b=ST.best,ph=phone();L.qOpen('runtitle',`<div class="lv">Beta</div><h3>The Siege</h3>${TUTPIC}
 <div class="tut"><div><span class="ic">${ph?'<span class="kc">Fire</span>':IC.mouse}</span><span>Hit doom scrollers with books. They turn into readers.</span></div>
 <div><span class="ic"><span class="kc">${ph?'Rebuild':'E'}</span></span><span>Hold at a door or hatch to stack the books back.</span></div>
 <div><span class="ic">${IC.book}</span><span>Read between waves to get stronger.</span></div></div>
 ${b.waves?`<p class="runk">Your best: wave ${b.waves}.</p>`:''}<div class="btns"><button data-q="play">Start (1)</button></div>`,a=>{if(a==='play')startRun()},true)}
function exploreTitle(){const ph=phone();L.qOpen('runtitle',`<div class="lv">Beta</div><h3>Explore the castle</h3>${TUTPIC}
 <div class="tut"><div><span class="ic">${IC.book}</span><span>Every room is open, and no Burners come.</span></div>
 <div><span class="ic">${IC.book}</span><span>Read at a shelf for its power, or at the Box for a new weapon.</span></div>
 <div><span class="ic">${ph?'<span class="kc">Fire</span>':IC.mouse}</span><span>Try every weapon you find.</span></div></div>
 <div class="btns"><button data-q="play">Explore (1)</button></div>`,a=>{if(a==='play')startExplore()},true)}
function init(){_pv=new T.Vector3();_dv=new T.Vector3();cA=new T.Color();cB=new T.Color();_lk=new T.Vector3();AREAS=AR();buildRaiders();buildGates();buildBars();buildShelves();buildBox();buildHatches();buildLauncher();regrid();try{grid()}catch(e){}
 for(const p of L.PTS||[]){try{const s=String(p.label&&p.label());if(/alarm bell|siege is on/.test(s))p.on=()=>false}catch(e){}}
 L.pt({x:3.8,z:-23.2,reach:2.4,prio:true,label:()=>'ring the bell for the next wave',btn:'Ring',on:()=>RN.ph==='break'&&!RN.explore,use:()=>nextWave()});
 for(const g of GATES)L.pt({prio:true,x:g.ax,z:g.az,reach:2.6,label:()=>(RN.ph==='wave'?'between waves: ':'')+'read to open '+REGN[g.to],btn:'Read',on:()=>(RN.ph==='break'||RN.ph==='wave')&&!g.open&&R.gatesOpenable(RN.open).includes(g.id),use:()=>askRead({gate:g})});
 for(const e of ENTRIES){const [x,z]=L.qFree(e.x,e.z,.45);e.x=x;e.z=z}for(const g of GARDEN){const [x,z]=L.qFree(g[0],g[1],.45);g[0]=x;g[1]=z}
 const fb=document.getElementById('rF'),FD={id:null,x:0,y:0,t:0},hold=v=>e=>{e.preventDefault();e.stopPropagation();RN.firing=v;if(v){FD.id=e.pointerId;FD.x=e.clientX;FD.y=e.clientY;FD.t=performance.now();try{fb.setPointerCapture(e.pointerId)}catch(_){}}else FD.id=null};fb.addEventListener('pointerdown',hold(true));for(const ev of['pointerup','pointercancel'])fb.addEventListener(ev,hold(false));fb.addEventListener('pointermove',e=>{if(FD.id!==e.pointerId||!L.lookBy)return;e.preventDefault();const n=performance.now();L.lookBy(e.clientX-FD.x,e.clientY-FD.y,n-FD.t);FD.x=e.clientX;FD.y=e.clientY;FD.t=n});
 const eb=document.getElementById('rE'),build=v=>e=>{e.preventDefault();e.stopPropagation();const nf=v?nearFire():null;RN.dousing=nf;RN.building=v&&!nf?nearBar():null};eb.addEventListener('pointerdown',build(true));for(const ev of['pointerup','pointercancel','pointerleave'])eb.addEventListener(ev,build(false));RB.addEventListener('pointerdown',e=>{if(!document.body.classList.contains('phone'))return;try{RB.setPointerCapture(e.pointerId)}catch(_){}build(true)(e)});for(const ev of['pointerup','pointercancel'])RB.addEventListener(ev,e=>{if(!document.body.classList.contains('phone'))return;build(false)(e)});
 document.getElementById('rB').addEventListener('pointerdown',e=>{e.preventDefault();splash()});
 addEventListener('mousedown',e=>{if(e.button!==0||document.pointerLockElement!==renderer.domElement||L.modal())return;if(RN.ph==='wave'||RN.ph==='break'||RN.ph==='prep'){RN.firing=true;e.stopImmediatePropagation()}},true);
 addEventListener('mouseup',e=>{if(e.button===0)RN.firing=false},true);
 addEventListener('click',e=>{if(document.pointerLockElement===renderer.domElement&&(RN.ph==='wave'||RN.ph==='break'||RN.ph==='prep'))e.stopImmediatePropagation()},true);
 addEventListener('keydown',e=>{if(L.modal()||!P.on)return;const live=RN.ph==='wave'||RN.ph==='break'||RN.ph==='prep';if(e.code==='KeyG'&&live){RN.firing=true;e.stopImmediatePropagation()}
  if(e.code==='KeyE'&&live){const nf=nearFire();if(nf){RN.dousing=nf;e.stopImmediatePropagation();e.preventDefault();return}const b=nearBar();if(b&&b.planks<R.RUN_PLANKS){RN.building=b;e.stopImmediatePropagation();e.preventDefault()}}},true);
 addEventListener('keyup',e=>{if(e.code==='KeyG')RN.firing=false;if(e.code==='KeyE'){RN.building=null;RN.dousing=null}},true);
 window.RUN.api={start:startRun,nextWave,openGate:id=>{const g=GATES.find(q=>q.id===id);if(g)openGate(g)},read:askRead,rd:()=>RD&&{correct:RD.p.questions.map(q=>q.correctIndex),i:RD.i},readGate:id=>askRead({gate:GATES.find(g=>g.id===id)}),readBox:()=>askRead({box:true}),shoot,hurt,turn:i=>{const r=RN.raiders[i||0];if(r)reform(r)},end:endRun,
  gates:()=>GATES.map(g=>({id:g.id,x:g.x,z:g.z,found:g.found,open:g.open})),shelves:()=>BSH.map(s=>({k:s.k,x:s.x,z:s.z,yaw:s.yaw,rise:s.rise,room:roomAt(s.x,s.z)})),bars:()=>BARS.map(b=>({id:b.id,x0:b.x0,x1:b.x1,line:b.line,planks:b.planks,found:b.found,ox:b.ox,oz:b.oz,ix:b.ix,iz:b.iz})),box:()=>boxO&&{x:boxO.x,z:boxO.z,yaw:boxO.g.rotation.y,room:roomAt(boxO.x,boxO.z)},
  boon:(shelf,tier)=>{RN.boons.push({shelf,tier:tier||'gilded'});derive();hud()},weapon:id=>{takeWeapon(id);hud()},tally,path:(a,b,c,d)=>findPath(a,b,c,d),raiders:()=>RN.raiders.map(r=>({kind:r.kind,st:r.st,x:r.x,z:r.z,pips:r.pips})),build:on=>{RN.building=on?nearBar():null},planks:(id,n)=>{const b=BARS.find(q=>q.id===id);if(b){b.planks=n;drawBar(b)}},stuck:()=>blocked(P.x,P.z,.42),projBlocked:(x,y,z)=>projBlocked(x,y,z),tops:()=>{const o=[];for(const b of boxes.slice(0,400))o.push([+((b.x0+b.x1)/2).toFixed(1),+((b.z0+b.z1)/2).toFixed(1),+topOf(b).toFixed(2)]);return o},me:()=>({x:P.x,z:P.z}),gridSame:()=>{const a=NG.g&&NG.g.slice();regrid();const b=grid();if(!a)return 'no grid';let d=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])d++;return d},fieldAt:(x,z)=>{const i=Math.floor((x-NG.x0)/NG.cs),j=Math.floor((z-NG.z0)/NG.cs),c=j*NG.nx+i;return{f:FF.d?FF.d[c]:null,blk:NG.g?NG.g[c]:null,catch:catchable(),cell:FF.cell}},hunt:()=>RN.hunt,hatches:()=>HATCH.map(h=>({id:h.id,x:h.x,z:h.z,reg:h.reg,planks:h.planks})),ff:()=>({cell:FF.cell,has:!!FF.d}),entries:()=>huntEntries().map(e=>({k:e.k,x:e.x,z:e.z,reg:e.reg})),doors:room=>doorsOf(room).map(d=>({x:+d.x.toFixed(1),z:+d.z.toFixed(1),n:d.n})),moveBox:()=>{moveBox();return boxO&&{x:boxO.x,z:boxO.z,yaw:boxO.g.rotation.y,room:roomAt(boxO.x,boxO.z)}}}}
const i0=L.init;L.init=function(){i0();try{init()}catch(e){console.warn('The Siege beta failed to start',e)}};
L.weaponOut=()=>!!(launcher&&launcher.g.visible&&RN.ph!=='title'&&RN.ph!=='over');
const k0=L.key;L.key=function(e){if(RN.ph==='wave'||RN.ph==='break'||RN.ph==='prep'){if(!L.modal()&&P.on){if(e.code==='KeyB'){splash();return true}if(e.code==='KeyN'&&RN.ph==='break'){nextWave();return true}if(e.code==='KeyG')return true}}return k0(e)};
let titled=false;
const u0=L.update;L.update=function(dt){u0(dt);if(!titled&&P.on&&!L.modal()){titled=true;title()}if(RN.ph==='title'||RN.ph==='over')return;
 let d=Math.min(dt,.05);if(RN.stop>0){RN.stop-=d;d*=.06}RN.clock+=d;if(RN.safe>0)RN.safe-=d;
 guard(d);
 if(RN.ph==='prep'){RN.t-=d;if(RN.t<=0)startWave()}
 else if(RN.ph==='break'&&!RN.explore){RN.bt=R.breakClock(RN.bt,d,L.qKind()==='runread');if(RN.bt<=0&&!L.modal())startWave()}
 else if(RN.ph==='wave'&&!L.modal()){RN.spawnT-=d;if(RN.queue.length&&RN.spawnT<=0&&hostileN()<(RN.hunt?R.RUN_HUNT_MAX_ON_SCREEN:R.RUN_MAX_ON_SCREEN)&&!R.tutorialHoldSpawns(ST.taught,RN.tut.spawned,RN.stats.turned,RN.clock-(RN.tut.firstAt==null?RN.clock:RN.tut.firstAt))){if(spawn(RN.queue[0]))RN.queue.shift();RN.spawnT=RN.hunt?R.directorGap(RN.gap,RN.press):RN.gap}
  if(!RN.hunt&&!RN.queue.length&&RN.raiders.some(hostile)&&RN.raiders.filter(hostile).every(r=>r.kind==='chaser'))for(const r of RN.raiders)if(r.kind==='chaser'&&hostile(r)&&r.st!=='flee')flee(r);
  if(!RN.queue.length&&!RN.raiders.some(hostile)){endWave();return}
  if(!RN.hunt){const t=tally();if(R.runOver(RN.hearts,RN.winds,t.kept,t.start)==='library'){endRun('library');return}}}
 if(RN.ph!=='down'&&!(RN.ph==='wave'&&L.modal())){stepHunt(d);RN.raiders=RN.raiders.filter(r=>stepRaider(r,d));stepProj(d);stepFires(d);stepPlayer(d);stepBars(d);unstick()}stepDrops(d);
 render();lookWorld(d);guide(d);
 if(launcher){const Wp=WS();launcher.kick=Math.max(0,launcher.kick-d*.9);launcher.swing=Math.max(0,launcher.swing-d);launcher.swap=Math.max(0,launcher.swap-d);const rl=RN.reload>0?Math.sin(Math.min(1,1-RN.reload/Math.max(.01,R.reloadSeconds(RN.pts.reach,Wp.reload)))*Math.PI):0,sw=launcher.swing>0?Math.sin((1-launcher.swing/.32)*Math.PI):0;
  launcher.g.position.set(.32-sw*.18,-.27-launcher.swap*.5,-.62+launcher.kick-sw*.15);launcher.g.rotation.set(launcher.kick*1.4+rl*.5-sw*.9,sw*.6,rl*.3+sw*.8);
  if(Wp.spinUp>0){const a=launcher.acc.minigun;if(a)a.rotation.z+=d*RN.spin*40}
  const f=RN.reload>0||Wp.hopper<=0?0:RN.ammo/Math.max(1,RN.hopper);launcher.hb.forEach((m,i)=>m.visible=Wp.hopper<=0?false:i<Math.ceil(f*6));launcher.g.visible=RN.ph!=='down'}
 if(RN.shake>0){RN.shake=Math.max(0,RN.shake-dt*1.6);const a=RN.shake*.12;cam.position.x+=(Math.random()-.5)*a;cam.position.y+=(Math.random()-.5)*a;cam.position.z+=(Math.random()-.5)*a}
 hudT-=dt;if(hudT<=0){hudT=.2;hud()}};
})();
