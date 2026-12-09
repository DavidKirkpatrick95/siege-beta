(function(){
const L=window.LIB,T=THREE;if(!L||new URLSearchParams(location.search).get('explore')!=='1')return;
const KEY='rm-chests',GOLD='#d9a441',WOOD='#7a5233',DARK='#4a3320';
const LOOT=["The Cartographer's Compass",'A Jar of Fireflies',"The Miller's Silver Spoon","The Lighthouse Keeper's Lens",'A Dragon Scale','The Lost Bookmark',"The Queen's Thimble",'A Pocket Sundial',"The Shepherd's Bell",'A Map of the Tides','The Ink That Never Dries','The First Page'];
const IN=[['kitchen',-36,-64,'the Kitchen'],['maproom',30,-46,'the Map room'],['nooks',-37,-46,'the Reading nooks']];
const CH={list:[],found:new Set(),built:{in:false,out:false},el:null,seen:new Set()};L.chests=CH;
const FREE=new URLSearchParams(location.search).get('fly')==='1'||(()=>{if(new URLSearchParams(location.search).get('open')==='1')return true;try{return localStorage.getItem('rm-open-all')==='1'}catch(e){return false}})(),PKEY='rm-places';
const LOCKS={cabin:[1,"The captain's cabin on the great ship"],voyage:[2,'The sea voyage from the pier'],dragon:[3,'The dragon on the tower']};
const PLACES=[['castle','The castle'],['city','The lower city'],['port','The port town'],['pine','The forest village'],['hill','The hill village'],['light','The lighthouse'],['garden',"The Queen's garden"],['valley','The valley']];
try{const a=JSON.parse(localStorage.getItem(PKEY)||'[]');if(Array.isArray(a))for(const i of a)if(typeof i==='string')CH.seen.add(i)}catch(e){}
CH.opened=()=>CH.found.size;CH.total=()=>CH.built.out?CH.list.length:IN.length+9;CH.keys=()=>Math.floor(CH.opened()/4);
CH.locked=id=>!FREE&&!!LOCKS[id]&&CH.keys()<LOCKS[id][0];CH.need=id=>LOCKS[id][0]*4;CH.lockedRoom=r=>!!r&&/^cabin/.test(r.id)&&CH.locked('cabin');
CH.why=id=>LOCKS[id][1]+' is locked. Open '+CH.need(id)+' treasure chests to find its key. You have opened '+CH.opened()+'.';
try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(a))for(const i of a)if(typeof i==='string')CH.found.add(i)}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify([...CH.found]))}catch(e){}};
function baseGeo(){const b=new Batch();into(b,()=>{box(.9,.46,.6,0,.23,0,WOOD,0);for(const sx of[-.34,.34])box(.08,.48,.62,sx,.24,0,GOLD,0);box(.92,.06,.62,0,.03,0,DARK,0);box(.14,.16,.04,0,.34,.31,GOLD,0);box(.7,.04,.42,0,.44,0,'#f6d77a',0)});return geoOf(b,true)}
function lidGeo(){const b=new Batch();into(b,()=>{box(.9,.12,.6,0,.06,.3,WOOD,0);box(.8,.1,.5,0,.16,.3,WOOD,0);for(const sx of[-.34,.34])box(.08,.24,.62,sx,.12,.3,GOLD,0)});return geoOf(b,true)}
function make(id,x,y,z,yaw,sc,where,tall){const g=new T.Group(),lid=new T.Mesh(lidGeo(),toon({batch:1,out:1})),bs=new T.Mesh(baseGeo(),toon({batch:1,out:1}));lid.position.set(0,.46,-.3);g.add(bs);g.add(lid);
 const bm=new T.Mesh(new T.CylinderGeometry(.35,.5,tall,10,1,true),new T.MeshBasicMaterial({color:'#ffd27a',transparent:true,opacity:.26,depthWrite:false,side:T.DoubleSide}));bm.position.y=tall/2/sc;bm.scale.setScalar(1/sc);bm.renderOrder=5;g.add(bm);
 for(const m of[bs,lid,bm])m.frustumCulled=false;g.position.set(x,y,z);g.rotation.y=yaw;g.scale.setScalar(sc);
 const c={id,x,y,z,g,lid,bm,where,open:CH.found.has(id),a:0,loot:LOOT[CH.list.length%LOOT.length]};if(c.open){c.a=1;lid.rotation.x=-1.9;bm.visible=false}CH.list.push(c);return c}
function ask(c){const done=()=>{c.open=true;CH.found.add(c.id);keep();if(L.ac&&L.ac()){[660,880,1320].forEach((f,i)=>L.note(f,i*.12,.6,.45))}const n=CH.opened(),all=CH.total(),key=n%4===0?Object.values(LOCKS).find(l=>l[0]===n/4):null;return 'The lid lifts. Inside: '+c.loot+'. '+(key?'Under it lies a key. '+key[1]+' is open now.':n>=all?'That is every chest on the map.':n+' of '+all+' chests found. '+(4-n%4)+' more to the next key.')};
 const api=window.RUN&&window.RUN.api;if(!api||!api.read){CH.say(done());return}api.read({what:'Read to open the treasure chest in '+c.where,then:ok=>ok?done():'The lock holds. Read it again, or try another book.'})}
function ui(){if(CH.el)return;const css=document.createElement('style');css.textContent='#chestchip{position:fixed;left:max(12px,env(safe-area-inset-left));top:44%;z-index:95;background:rgba(15,42,51,.93);border:2px solid #d9a441;border-radius:12px;padding:7px 10px;font:600 13px/1.5 Georgia,serif;color:#efe2c4;cursor:pointer;max-width:210px}#chestchip b{color:#d9a441}#chestchip .z{display:inline-block;font:700 11px/1.3 system-ui,sans-serif;border-radius:7px;padding:2px 7px;margin-bottom:3px}#chestchip .z.safe{background:#cfe3c2;color:#1f4a2a}#chestchip .z.hunt{background:#a63a2a;color:#fff}#chestchip small{display:block;font:600 10px system-ui,sans-serif;color:#d9a441}body.phone #chestchip{top:30%;font-size:12px}#chestban{position:fixed;left:50%;top:36%;transform:translateX(-50%);z-index:96;background:rgba(15,42,51,.94);border:3px solid #a63a2a;border-radius:14px;padding:10px 22px;color:#efe2c4;font:700 20px Georgia,serif;text-align:center;max-width:min(560px,92vw);pointer-events:none;display:none}#chestban.on{display:block}#chestban.info{border-color:#d9a441;font-size:16px}#chestban small{display:block;font:600 13px system-ui,sans-serif;color:#d9a441;margin-top:3px}#chestmk{position:fixed;left:0;top:0;z-index:94;pointer-events:none;display:none;flex-direction:column;align-items:center;font:700 13px system-ui,sans-serif;color:#efe2c4}#chestmk i{width:18px;height:18px;background:#d9a441;border:2px solid #0f2a33;transform:rotate(45deg);border-radius:2px;margin-bottom:5px}#chestmk span{background:rgba(15,42,51,.9);border-radius:8px;padding:2px 8px;white-space:nowrap}#chestmap{position:fixed;right:max(12px,env(safe-area-inset-right));top:84px;z-index:97;box-sizing:border-box;width:min(330px,86vw);max-height:calc(100vh - 110px);overflow:auto;background:rgba(239,226,196,.97);border:3px solid #0f2a33;border-radius:13px;padding:11px 13px;font:13px/1.6 system-ui,sans-serif;color:#0f2a33;display:none}#chestmap.on{display:block}#chestmap h4{font:700 17px Georgia,serif;margin:0 0 5px}#chestmap .r{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid rgba(15,42,51,.2)}#chestmap .r.got{font-weight:700}#chestmap .r.lock{color:#8a8474}#chestmap p{margin:7px 0 0;font-size:12px}';document.head.appendChild(css);
 const box=document.createElement('div');box.id='chestui';document.body.appendChild(box);const mk=(id,tag)=>{const d=document.createElement(tag||'div');d.id=id;box.appendChild(d);return d};CH.el=mk('chestchip');CH.ban=mk('chestban');CH.mk=mk('chestmk');CH.mk.innerHTML='<i></i><span></span>';CH.map=mk('chestmap');
}
CH.toggle=()=>toggleMap();
addEventListener('keydown',e=>{if(e.code==='KeyK'&&!e.repeat&&!(L.fly&&L.fly.on)&&!/INPUT|TEXTAREA/.test((e.target&&e.target.tagName)||''))toggleMap()});
addEventListener('click',e=>{const t=e.target;if(t&&t.closest&&t.closest('#chestchip,#chestmap'))toggleMap()});
function say(t,sub,info){ui();CH.ban.className=info?'on info':'on';CH.ban.textContent=t;if(sub){const s=document.createElement('small');s.textContent=sub;CH.ban.appendChild(s)}CH.banT=info?6:4.5}
CH.say=t=>say(t,'',true);
function zone(){const F=L.fly;if(!F||!F.on)return typeof P!=='undefined'&&P.on?{safe:true,name:'The castle',id:'castle'}:null;if(!F.foot)return null;const O=L.outland;if(!O||!O.ready)return null;const z=O.zone;
 if(z==='off'||z==='high'||z==='sea')return null;if(z==='')return{safe:false,name:'The valley',id:'valley'};
 if(z==='wood'){const f=L.land.forests.find(f=>Math.hypot(F.x-f.x,F.z-f.z)<f.r+5);return{safe:false,name:f?f.name:'The forest',id:f?'wood-'+f.id:'wood'}}
 if(z==='village'){const K=L.port,pine=K.pine&&K.hill?Math.hypot(F.x-K.pine.x,F.z-K.pine.z)<Math.hypot(F.x-K.hill.x,F.z-K.hill.z):!!K.pine;return{safe:true,name:pine?'The forest village':'The hill village',id:pine?'pine':'hill'}}
 return{safe:true,name:{port:'The port town',light:'The lighthouse',city:'The lower city',castle:'The castle grounds',garden:"The Queen's garden",room:'Indoors'}[z]||'Safe ground',id:{port:'port',light:'light',city:'city',castle:'castle',garden:'garden'}[z]||''}}
function nearest(z){const F=L.fly,out=!!(F&&F.on),left=CH.list.filter(c=>!c.open);if(!left.length)return{t:'Every chest is open'};
 if(!out){const ins=left.filter(c=>!c.out);if(!ins.length)return{t:'Nearest: outside the walls'};let b=ins[0],bd=1e9;for(const c of ins){const d=Math.hypot(c.x-P.x,c.z-P.z);if(d<bd){bd=d;b=c}}return{t:'Nearest: '+b.where}}
 const outs=left.filter(c=>c.out);if(!outs.length)return{t:'Nearest: inside the castle'};let b=outs[0],bd=1e9;for(const c of outs){const d=Math.hypot(c.x-F.x,c.z-F.z);if(d<bd){bd=d;b=c}}return{t:'Nearest: '+Math.round(bd)+' m',c:b,d:bd}}
const _v=new T.Vector3();
function pointer(n){const m=CH.mk,F=L.fly;if(!n.c||!F||!F.foot||n.d<6){m.style.display='none';return}_v.set(n.c.x,n.c.y+3.5,n.c.z).project(cam);const W=innerWidth,H=innerHeight,on=_v.z<1&&Math.abs(_v.x)<.9&&Math.abs(_v.y)<.85;m.style.display='flex';m.lastChild.textContent='Chest '+Math.round(n.d)+' m';
 if(on){m.style.transform='translate('+((_v.x+1)/2*W)+'px,'+((1-_v.y)/2*H)+'px) translate(-50%,-100%)';return}const dx=n.c.x-F.x,dz=n.c.z-F.z,side=dx*Math.cos(F.yaw)-dz*Math.sin(F.yaw);m.style.transform='translate('+(side>0?W-80:80)+'px,'+(H*.36)+'px) translate(-50%,-50%)'}
function drawMap(){const rows=[];const cs=id=>CH.list.filter(c=>id==='castle'?!c.out:c.id===id||(id==='valley'&&c.id==='road'));
 const row=(id,name)=>{const c=cs(id),got=c.filter(q=>q.open).length,seen=CH.seen.has(id);rows.push('<div class="r'+(c.length&&got===c.length?' got':'')+'"><span>'+name+'</span><span>'+(c.length?got+' of '+c.length+(c.length>1?' chests':' chest'):seen?'visited':'not visited')+'</span></div>')};
 for(const[id,name]of PLACES)row(id,name);if(L.land&&L.land.forests)for(const f of L.land.forests)row('wood-'+f.id,f.name);
 for(const id in LOCKS){const lk=CH.locked(id);rows.push('<div class="r'+(lk?' lock':' got')+'"><span>'+LOCKS[id][1]+'</span><span>'+(lk?'key at '+CH.need(id)+' chests':'open')+'</span></div>')}
 const all=PLACES.length+(L.land&&L.land.forests?L.land.forests.length:5);CH.map.innerHTML='<h4>Your map: '+CH.seen.size+' of '+all+' places</h4>'+rows.join('')+'<p>Chests '+CH.opened()+' of '+CH.total()+'. Every fourth chest holds a key. Press K or tap the chest counter to close.</p>'}
function toggleMap(){ui();const on=!CH.map.classList.contains('on');CH.map.classList.toggle('on',on);if(on)drawMap()}
function chip(dt){ui();const z=zone(),n=nearest(z);if(CH.banT>0){CH.banT-=dt;if(CH.banT<=0)CH.ban.className=''}
 if(z&&z.id&&!CH.seen.has(z.id)){CH.seen.add(z.id);try{localStorage.setItem(PKEY,JSON.stringify([...CH.seen]))}catch(e){}if(CH.map.classList.contains('on'))drawMap()}
 if(z){if(CH.wasSafe===true&&!z.safe&&!(CH.banCool>0)){say('You are leaving safe ground','Doom scrollers hunt here. Throw a book to turn one.');CH.banCool=20}CH.wasSafe=z.safe}if(CH.banCool>0)CH.banCool-=dt;
 const h=(z?'<span class="z '+(z.safe?'safe':'hunt')+'">'+(z.safe?'Safe ground':'Hunted ground')+': '+z.name+'</span><br>':'')+'Chests <b>'+CH.opened()+' of '+CH.total()+'</b><br>'+n.t+'<small>K: your map</small>';if(CH.html!==h){CH.html=h;CH.el.innerHTML=h}CH.el.style.display=z||(L.fly&&L.fly.on)?'block':'none';pointer(n)}
function inside(){if(CH.built.in||!L.R||!L.pt||!L.qFree||typeof scene==='undefined')return;if(!IN.every(d=>L.R[d[0]]))return;CH.built.in=true;
 for(const[room,wx,wz,name]of IN){const[x,z]=L.qFree(wx,wz,1.15),c=make('in-'+room,x,0,z,Math.PI,1,name,3.2);scene.add(c.g);if(L.R[room].im)L.R[room].im.push(c.g);
  L.pt({x,z,reach:2.2,prio:true,label:()=>'open the treasure chest',btn:'Open',on:()=>!c.open,use:()=>ask(c)})}}
function high(x,z){let bx=x,bz=z,bh=L.landH(x,z);for(let k=0;k<8;k++){const a=k*.785,px=x+Math.cos(a)*10,pz=z+Math.sin(a)*10,h=L.landH(px,pz);if(h>bh){bh=h;bx=px;bz=pz}}return[bx,bh,bz]}
function outside(){if(CH.built.out||!L.pd||!L.land||!L.land.forests||!L.landH||!L.port)return;CH.built.out=true;const K=L.port,sites=[];
 for(const f of L.land.forests)sites.push(['wood-'+f.id,f.x+8,f.z+8,f.name]);
 if(K.pine)sites.push(['pine',K.pine.x+K.pine.r+6,K.pine.z,'the forest village']);if(K.hill)sites.push(['hill',K.hill.x,K.hill.z+K.hill.r+4,'the hill village']);
 if(K.light)sites.push(['light',K.light.x-14,K.light.z+8,'the lighthouse']);const r=L.land.roads[5];if(r){const m=r.pts[r.pts.length>>1];sites.push(['road',m[0]+7,m[1]+7,'the valley'])}
 for(const[id,sx,sz,name]of sites){const[x,y,z]=high(sx,sz),c=make(id,x,y-.05,z,(x*7+z*3)%6.28,1.5,name,30);c.out=true;c.g.visible=true;scene.add(c.g);if(L.PANO)L.PANO.push(c.g)}
 (L.flyCtx=L.flyCtx||[]).push((x,y,z)=>{for(const c of CH.list)if(c.out&&!c.open&&Math.hypot(x-c.x,z-c.z)<3.4&&Math.abs(y-c.y)<6)return{label:'Open the treasure chest',go:()=>ask(c)};return null})}
let last=0;function tick(t){requestAnimationFrame(tick);const dt=Math.min(.1,(t-last)/1000||0);last=t;inside();outside();if(!CH.list.length)return;chip(dt);
 for(const c of CH.list){const to=c.open?1:0;if(c.a!==to){c.a+=(to-c.a)*Math.min(1,dt*4);if(Math.abs(c.a-to)<.01)c.a=to;c.lid.rotation.x=-1.9*c.a}c.bm.visible=!c.open;if(!c.open)c.bm.material.opacity=.2+.08*Math.sin(t/500+c.x)}}
requestAnimationFrame(tick);
})();
