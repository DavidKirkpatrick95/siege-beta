(function(){
const L=window.LIB,qs=new URLSearchParams(location.search);if(qs.get('fly')!=='1')return;
const touch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
const look=(x,y,z,tx,ty,tz)=>{const dx=tx-x,dy=ty-y,dz=tz-z,l=Math.hypot(dx,dy,dz)||1;return{x,y,z,yaw:Math.atan2(-dx,-dz),pitch:Math.asin(dy/l)}};
const FC=Object.assign(look(-200,45,330,-10,-25,30),{on:false,fast:false,keys:{},stick:[0,0],up:0,last:0,frame:0});
const SPEED=45,KEYS=['KeyW','KeyA','KeyS','KeyD','Space','KeyC','KeyQ','KeyE','ShiftLeft','ShiftRight','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
L.fly=FC;
const css=document.createElement('style');css.textContent=`body.flying>:not(#flyui):not(.flykeep){display:none!important}body.flying .flykeep>:not(canvas){display:none!important}
#flyui{position:fixed;inset:0;z-index:90;pointer-events:none;font:600 14px Inter,system-ui,sans-serif;color:#efe2c4}
#flyui .bar{position:absolute;top:calc(10px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;gap:8px;align-items:center;background:rgba(15,42,51,.82);border:2px solid #d9a441;border-radius:14px;padding:6px 8px 6px 14px;pointer-events:auto;white-space:nowrap}
#flyui button{font:700 15px Inter,system-ui,sans-serif;min-height:44px;min-width:44px;padding:0 14px;border-radius:10px;border:0;background:#d9a441;color:#0f2a33}
#flyui .help{position:absolute;left:calc(12px + env(safe-area-inset-left));bottom:calc(12px + env(safe-area-inset-bottom));background:rgba(15,42,51,.75);border-radius:10px;padding:6px 10px;font-size:13px}
#flyui .ud{position:absolute;right:calc(14px + env(safe-area-inset-right));bottom:calc(24px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px;pointer-events:auto}
#flyui .ud button{width:58px;height:58px;border-radius:50%;font-size:14px;padding:0}
#flyui .nub{position:absolute;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;border:2px solid rgba(239,226,196,.6);display:none}`;document.head.appendChild(css);
function ui(){const d=document.createElement('div');d.id='flyui';d.innerHTML=`<div class="bar"><span>Flying</span><button data-f="speed">Fast</button><button data-f="home">Reset view</button><button data-f="back">Back</button></div>
<div class="help">${touch?'Left thumb moves, right thumb looks. Up and Down on the right.':'W A S D to fly, mouse to look (click first), Space up, C down, Shift fast'}</div>${touch?'<div class="ud"><button data-f="up">Up</button><button data-f="down">Down</button></div>':''}<div class="nub"></div>`;document.body.appendChild(d);return d}
function begin(){if(FC.on)return;hook();FC.on=true;L.busy=true;L.riding=true;document.body.classList.add('flying');for(const c of document.body.children)if(c.contains(renderer.domElement))c.classList.add('flykeep');
 FC.ui=ui();FC.nub=FC.ui.querySelector('.nub');cam.far=Math.max(cam.far,4200);cam.updateProjectionMatrix();if(L.showWorld)L.showWorld(true);FC.last=performance.now()}
const t0=Date.now();const poll=setInterval(()=>{const go=document.querySelector('#go:not([disabled])');if(go&&!go.dataset.flyDone){go.dataset.flyDone=1;go.click()}const pl=document.querySelector('#qm [data-q=play]');if(pl){pl.click();setTimeout(begin,300);clearInterval(poll)}if(Date.now()-t0>60000){clearInterval(poll);begin()}},250);
function act(f,down){if(f==='up')FC.up=down?1:FC.up===1?0:FC.up;else if(f==='down')FC.up=down?-1:FC.up===-1?0:FC.up;else if(!down)return;else if(f==='speed'){FC.fast=!FC.fast;FC.ui.querySelector('[data-f=speed]').textContent=FC.fast?'Slow':'Fast'}else if(f==='home')Object.assign(FC,look(-200,45,330,-10,-25,30));else if(f==='back')location.href='play.html'}
const btnOf=e=>e.target&&e.target.closest&&e.target.closest('#flyui [data-f]');
addEventListener('keydown',e=>{if(!FC.on)return;if(KEYS.includes(e.code)){FC.keys[e.code]=true;e.preventDefault()}e.stopImmediatePropagation()},true);
addEventListener('keyup',e=>{if(!FC.on)return;FC.keys[e.code]=false;e.stopImmediatePropagation()},true);
let drag=null;
addEventListener('mousedown',e=>{if(!FC.on)return;const b=btnOf(e);if(b){act(b.dataset.f,true);e.stopImmediatePropagation();return}drag={x:e.clientX,y:e.clientY};if(!document.pointerLockElement&&renderer.domElement.requestPointerLock)try{renderer.domElement.requestPointerLock()}catch(er){}e.stopImmediatePropagation();e.preventDefault()},true);
addEventListener('mouseup',e=>{if(!FC.on)return;const b=btnOf(e);if(b)act(b.dataset.f,false);drag=null;e.stopImmediatePropagation()},true);
addEventListener('mousemove',e=>{if(!FC.on)return;let mx=0,my=0;if(document.pointerLockElement){mx=e.movementX;my=e.movementY}else if(drag){mx=e.clientX-drag.x;my=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY}}FC.yaw-=mx*.0025;FC.pitch=Math.max(-1.5,Math.min(1.5,FC.pitch-my*.0025));e.stopImmediatePropagation()},true);
addEventListener('wheel',e=>{if(!FC.on)return;FC.fast=e.deltaY<0;e.preventDefault();e.stopImmediatePropagation()},{capture:true,passive:false});
for(const ev of['click','dblclick','contextmenu','pointerdown','pointerup','pointermove'])addEventListener(ev,e=>{if(FC.on&&!btnOf(e)){e.stopImmediatePropagation();if(ev==='contextmenu')e.preventDefault()}},true);
const TT={};
addEventListener('touchstart',e=>{if(!FC.on)return;const b=btnOf(e);if(b){act(b.dataset.f,true);e.preventDefault();e.stopImmediatePropagation();return}for(const t of e.changedTouches){const left=t.clientX<innerWidth/2;TT[t.identifier]={left,x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY};if(left&&FC.nub){FC.nub.style.display='block';FC.nub.style.left=t.clientX+'px';FC.nub.style.top=t.clientY+'px'}}e.preventDefault();e.stopImmediatePropagation()},{capture:true,passive:false});
addEventListener('touchmove',e=>{if(!FC.on)return;for(const t of e.changedTouches){const s=TT[t.identifier];if(!s)continue;if(s.left){FC.stick=[Math.max(-1,Math.min(1,(t.clientX-s.x0)/50)),Math.max(-1,Math.min(1,(t.clientY-s.y0)/50))]}else{FC.yaw-=(t.clientX-s.x)*.005;FC.pitch=Math.max(-1.5,Math.min(1.5,FC.pitch-(t.clientY-s.y)*.005))}s.x=t.clientX;s.y=t.clientY}e.preventDefault();e.stopImmediatePropagation()},{capture:true,passive:false});
const tEnd=e=>{if(!FC.on)return;const b=btnOf(e);if(b)act(b.dataset.f,false);for(const t of e.changedTouches){const s=TT[t.identifier];if(s&&s.left){FC.stick=[0,0];if(FC.nub)FC.nub.style.display='none'}delete TT[t.identifier]}e.stopImmediatePropagation()};
addEventListener('touchend',tEnd,{capture:true,passive:false});addEventListener('touchcancel',tEnd,{capture:true,passive:false});
function step(){const n=performance.now(),dt=Math.min(.1,(n-FC.last)/1000);FC.last=n;const k=FC.keys;
 if(k.ArrowLeft)FC.yaw+=dt*1.6;if(k.ArrowRight)FC.yaw-=dt*1.6;if(k.ArrowUp)FC.pitch=Math.min(1.5,FC.pitch+dt*1.2);if(k.ArrowDown)FC.pitch=Math.max(-1.5,FC.pitch-dt*1.2);
 const fwd=(k.KeyW?1:0)-(k.KeyS?1:0)-FC.stick[1],side=(k.KeyD?1:0)-(k.KeyA?1:0)+FC.stick[0],up=(k.Space||k.KeyE?1:0)-(k.KeyC||k.KeyQ?1:0)+FC.up,sp=SPEED*(FC.fast||k.ShiftLeft||k.ShiftRight?4:1)*dt;
 const cy=Math.cos(FC.yaw),sy=Math.sin(FC.yaw),cp=Math.cos(FC.pitch),spp=Math.sin(FC.pitch);
 FC.x+=(-sy*cp*fwd+cy*side)*sp;FC.y+=(spp*fwd+up)*sp;FC.z+=(-cy*cp*fwd-sy*side)*sp;
 const g=L.landH?L.landH(FC.x,FC.z):-200;if(FC.y<g+1.5)FC.y=g+1.5;FC.y=Math.min(FC.y,900);
 L.busy=true;L.riding=true;if(++FC.frame%45===0&&L.showWorld)L.showWorld(true);for(const m of L.PANO)m.visible=true;L.pd=true}
function hook(){const r0=renderer.render.bind(renderer);renderer.render=function(s,c){if(FC.on&&c===cam){step();c.position.set(FC.x,FC.y,FC.z);c.rotation.order='YXZ';c.rotation.set(FC.pitch,FC.yaw,0);c.updateMatrixWorld();for(const ch of c.children)ch.visible=false}return r0(s,c)}}
})();
