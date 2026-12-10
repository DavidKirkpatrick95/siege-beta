(function(){
const L=window.LIB,T=window.THREE;if(!L||!T)return;
const touch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
const N={cap:touch?4:6,hearts:3,speed:5.6,reach:1.3,grace:6,stun:2.5,first:7,every:3.5,near:40,far:60,gone:115,range:45,cone:.95,cool:.45,shot:40,sit:40,shots:10,arrive:12,shove:12,lesson:10,easy:60,easyCap:2,easyEvery:8};
const LKEY='rm-outland',WAKE={in:[0,25],iy:0};
const O={N,ready:false,open:false,zone:'',hearts:N.hearts,turned:0,list:[],readers:[],shots:[],outT:0,spawnT:0,grace:0,cool:0,noteT:0,told:false,down:0,lesson:false,warned:false,seenT:0,caught:0,last:null};L.outland=O;
try{O.lesson=localStorage.getItem(LKEY)==='1'}catch(e){}
const dummy=new T.Object3D(),HID=new T.Matrix4().makeScale(0,0,0);
const BOOKS=['#a63a2a','#2f5a62','#d9a441','#efe2c4'];
function bodyGeo(){const b=new Batch();into(b,()=>{const H='#a63a2a',S='#8fa489';
  box(.44,.22,.26,0,.9,0,'#2b3340',0);box(.5,.64,.3,0,1.27,.07,H,0,.28);box(.4,.24,.2,0,1.6,.02,H,0);
  box(.3,.32,.3,0,1.7,.2,S,0,.5);box(.32,.08,.33,0,1.86,.13,'#4a3324',0,.5);box(.2,.16,.2,.05,1.99,.1,'#c7839a',0);box(.13,.12,.13,-.1,2.06,.2,'#8fd14f',0);
  for(const k of[-1,1]){box(.14,.36,.15,k*.32,1.36,.12,H,0,.3);box(.13,.14,.36,k*.25,1.14,.3,H,0);box(.12,.12,.12,k*.17,1.1,.48,S,0)}
  box(.3,.5,.04,0,1.1,.56,'#15191c',0,-.75);box(.4,.12,.3,0,1.3,-.2,'#3a2c2a',0)});return geoOf(b,true)}
function legGeo(){const b=new Batch();into(b,()=>{box(.17,.86,.19,0,-.43,0,'#2b3340',0);box(.17,.1,.3,0,-.83,.05,'#1c2a2e',0)});return geoOf(b,true)}
function glowGeo(){const b=new Batch();into(b,()=>{box(.38,.58,.02,0,1.115,.538,'#7fd0ff',0,-.75);box(.27,.25,.012,0,1.66,.345,'#7fd0ff',0,.5)});return geoOf(b,false)}
function readerGeo(){const b=new Batch();into(b,()=>{const C='#1f8a8a',S='#e0b890';
  box(.46,.2,.3,0,.12,0,'#2f5a62',0);for(const k of[-1,1]){box(.18,.18,.54,k*.15,.1,.32,'#2f5a62',0);box(.14,.34,.15,k*.31,.62,.06,C,0,.5);box(.13,.13,.3,k*.24,.48,.26,C,0);box(.11,.11,.11,k*.2,.5,.42,S,0)}
  box(.48,.6,.28,0,.52,0,C,0,.08);box(.5,.1,.3,0,.84,0,'#d9a441',0);box(.3,.32,.3,0,1.03,.06,S,0,.22);box(.32,.09,.33,0,1.21,.02,'#4a3324',0,.22);
  box(.56,.03,.36,0,.5,.44,'#d9a441',0,-.55);box(.25,.02,.33,-.135,.52,.45,'#f4ecd8',0,-.55);box(.25,.02,.33,.135,.52,.45,'#f4ecd8',0,-.55)});return geoOf(b,true)}
function bookGeo(){const b=new Batch();into(b,()=>{box(.3,.42,.1,0,0,0,'#efe2c4',0);box(.32,.44,.04,0,0,-.05,'#a63a2a',0);box(.32,.44,.04,0,0,.05,'#a63a2a',0)});return geoOf(b,true)}
function im(g,m,n){const q=new T.InstancedMesh(g,m,n);q.count=0;q.frustumCulled=false;q.userData.nocull=true;q.visible=!!L.pd;scene.add(q);if(L.PANO)L.PANO.push(q);return q}
function build(){if(!L.land||!L.landH||!L.port||!L.port.info)return false;const tm=()=>toon({batch:1,out:1});
 O.body=im(bodyGeo(),tm(),N.cap);O.legs=im(legGeo(),tm(),N.cap*2);O.glow=im(glowGeo(),new T.MeshBasicMaterial({color:'#7fd0ff'}),N.cap);O.sit=im(readerGeo(),tm(),N.cap+4);O.book=im(bookGeo(),tm(),N.shots);
 (L.flyCtx=L.flyCtx||[]).push(ctx);O.ready=true;return true}
function zoneAt(x,z){const P=L.land.port,K=L.port||{},R=L.tierRoute;
 if(P&&x>P.x0-14&&x<P.qx+95&&z>P.z0-14&&z<P.z1+20)return'port';
 if(K.pine&&Math.hypot(x-K.pine.x,z-K.pine.z)<K.pine.r+14)return'village';
 if(K.hill&&Math.hypot(x-K.hill.x,z-K.hill.z)<K.hill.r+4)return'village';
 if(K.light&&Math.hypot(x-K.light.x,z-K.light.z)<80)return'light';
 if(L.land.forests)for(const f of L.land.forests)if(Math.hypot(x-f.x,z-f.z)<f.r+5)return'wood';
 if(R&&R.band(x,z,0)>=0)return'city';
 if(x>-95&&x<95&&z>-115&&z<150)return'castle';
 if(L.landH(x,z)<L.land.sea+.4)return'sea';
 return''}
O.zoneAt=zoneAt;O.geo={body:bodyGeo,legs:legGeo,glow:glowGeo,book:bookGeo};
function safeAt(x,z){const q=zoneAt(x,z);return q&&q!=='wood'?q:''}
function readerZone(F){if(!F||!F.on||!F.foot||F.cage||F.glide||F.lock||(F.small||1)<1)return'off';
 if(L.voyage&&L.voyage.st!=='port')return'sea';if(L.wonder&&L.wonder.area&&L.wonder.area(F.x,F.y,F.z))return'garden';
 if(L.port.roomAt&&L.port.roomAt(F.x,F.y,F.z))return'room';const z=zoneAt(F.x,F.z);if(z)return z;
 if(F.y-L.landH(F.x,F.z)>12)return'high';return''}
function ground(x,z,y){const g=L.landH(x,z),f=L.foot?L.foot.floor(x,z,y+.8):-1e9;return f>g?f:g}
function clearAt(x,z){const g=L.landH(x,z);if(L.foot&&L.foot.floor(x,z,g+40)>g+1.2)return false;
 const e=3,a=L.landH(x+e,z),b=L.landH(x-e,z),c=L.landH(x,z+e),d=L.landH(x,z-e);return Math.max(Math.abs(a-b),Math.abs(c-d))<4}
function note(t,s){const F=L.fly;if(!F||!F.ui||!O.el)return;if(L.oneBan)L.oneBan(O.el);O.el.textContent=t;O.el.classList.add('on');O.noteT=s||5}
function heartSvg(on){return'<svg viewBox="0 0 24 22" width="26" height="24"><path d="M12 21 2.6 11.6a5.6 5.6 0 0 1 7.9-7.9L12 5.2l1.5-1.5a5.6 5.6 0 0 1 7.9 7.9Z" fill="'+(on?'#d9a441':'rgba(15,42,51,.6)')+'" stroke="#efe2c4" stroke-width="1.6"/></svg>'}
function hud(){if(!O.hud)return;const k=O.hearts+'|'+O.turned+'|'+(O.open?1:0);if(k===O.hk)return;O.hk=k;let h='';for(let i=0;i<N.hearts;i++)h+=heartSvg(i<O.hearts);
 O.hud.innerHTML=h+(O.turned?'<span>'+O.turned+' turned</span>':'');O.hud.classList.toggle('on',O.open||O.list.length>0)}
function ui(){const F=L.fly;if(!F||!F.ui||O.el)return;const css=document.createElement('style');
 css.textContent='#flyui .olnote{position:absolute;z-index:3;left:50%;top:calc(110px + env(safe-area-inset-top));transform:translateX(-50%);width:max-content;max-width:min(520px,calc(100vw - 32px));box-sizing:border-box;background:rgba(15,42,51,.9);border:2px solid #d9a441;border-radius:12px;padding:9px 14px;font:600 15px/1.35 Georgia,serif;color:#f6efdc;white-space:normal;text-align:center;opacity:0;transition:opacity .3s}#flyui .olnote.on{opacity:1}'+
 '#flyui .olhud{position:absolute;left:calc(12px + env(safe-area-inset-left));top:calc(64px + env(safe-area-inset-top));display:none;align-items:center;gap:4px;background:rgba(15,42,51,.75);border-radius:10px;padding:6px 10px}#flyui .olhud.on{display:flex}#flyui .olhud span{margin-left:6px;font:700 13px Inter,system-ui,sans-serif;color:#efe2c4}'+
 '@media (max-width:520px){#flyui .olhud{top:calc(142px + env(safe-area-inset-top))}#flyui .olnote{top:calc(190px + env(safe-area-inset-top))}}'+
 '#flyui .olhit{position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 50%,rgba(127,208,255,0) 35%,rgba(127,208,255,.75) 100%);transition:opacity .5s}#flyui .olhit.on{opacity:1;transition:opacity .05s}'+
 '#flyui .olarr{position:absolute;z-index:2;display:none;flex-direction:column;align-items:center;gap:3px;pointer-events:none;font:700 13px Inter,system-ui,sans-serif;color:#fff}#flyui .olarr.show{display:flex}#flyui .olarr i{width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-top:17px solid #a63a2a;filter:drop-shadow(0 0 2px #efe2c4)}#flyui .olarr span{background:rgba(166,58,42,.94);border:1.5px solid #efe2c4;border-radius:8px;padding:2px 8px;white-space:nowrap}'+
 '#flyui .olarr.see{left:0;top:0;flex-direction:column-reverse}#flyui .olarr.l{left:calc(10px + env(safe-area-inset-left));top:58%;flex-direction:row}#flyui .olarr.l i{transform:rotate(90deg)}#flyui .olarr.r{right:calc(10px + env(safe-area-inset-right));top:58%;flex-direction:row-reverse}#flyui .olarr.r i{transform:rotate(-90deg)}#flyui .olarr.b{left:50%;bottom:calc(132px + env(safe-area-inset-bottom));transform:translateX(-50%);flex-direction:column-reverse}'+
 '.olfade{position:fixed;inset:0;z-index:99;background:#0b1418;opacity:0;pointer-events:none;transition:opacity .35s}.olfade.on{opacity:1}';document.head.appendChild(css);
 O.hit=document.createElement('div');O.hit.className='olhit';F.ui.insertBefore(O.hit,F.ui.firstChild);O.el=document.createElement('div');O.el.className='olnote';F.ui.appendChild(O.el);
 O.hud=document.createElement('div');O.hud.className='olhud';F.ui.appendChild(O.hud);O.arr=document.createElement('div');O.arr.className='olarr';O.arr.innerHTML='<i></i><span></span>';F.ui.appendChild(O.arr);O.fd=document.createElement('div');O.fd.className='olfade';document.body.appendChild(O.fd)}
const relOf=(F,dx,dz)=>{const fx=-Math.sin(F.yaw),fz=-Math.cos(F.yaw);return Math.atan2(dz*fx-dx*fz,dx*fx+dz*fz)};
const sideWord=r=>Math.abs(r)<.6?'ahead of you':Math.abs(r)>2.4?'behind you':r>0?'on your right':'on your left';
function sees(F,x,z,y){for(let i=1;i<5;i++){const t=i/5;if(L.landH(F.x+(x-F.x)*t,F.z+(z-F.z)*t)>F.y+(y+1.6-F.y)*t)return false}return true}
function warn(u,F){const w=sideWord(relOf(F,u.x-F.x,u.z-F.z));if(L.note&&L.ac&&L.ac()){L.note(196,0,.16,.3);L.note(147,.16,.34,.3)}
 if(!O.warned){O.warned=true;note('A doom scroller has seen you, '+w+'. Look straight at it and throw a book.',6)}else if(O.noteT<=0)note('Another doom scroller, '+w+'.',3)}
function spawn(F){const half=Math.min(1,Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect)*.8);
 for(let k=0;k<20;k++){const front=k<12,a=F.yaw+(front?(Math.random()*2-1)*half:Math.random()*6.283),r=N.near+Math.random()*(N.far-N.near),dx=-Math.sin(a),dz=-Math.cos(a);
  const x=F.x+dx*r,z=F.z+dz*r;if(safeAt(x,z)||!clearAt(x,z))continue;const y=L.landH(x,z);if(front&&!sees(F,x,z,y))continue;if(O.list.some(u=>Math.hypot(u.x-x,u.z-z)<5))continue;
  const u={x,z,y,yaw:Math.atan2(-dx,-dz),ph:Math.random()*6,stun:0,side:Math.random()<.5?1:-1,stuck:0,front};O.list.push(u);O.last={d:r,front,rel:relOf(F,x-F.x,z-F.z)};warn(u,F);return true}return false}
O.spawn=()=>!!(L.fly&&spawn(L.fly));
function arrow(F){const el=O.arr;if(!el)return;let b=null,bd=1e9;if(F&&!O.down)for(const u of O.list){const d=Math.hypot(u.x-F.x,u.z-F.z);if(d<bd){bd=d;b=u}}
 if(!b){if(O.arrK){O.arrK='';el.className='olarr'}return}
 const dx=b.x-F.x,dy=b.y+2.7-F.y,dz=b.z-F.z,sy=Math.sin(F.yaw),cy=Math.cos(F.yaw),sp=Math.sin(F.pitch),cp=Math.cos(F.pitch),zc=-dx*sy*cp+dy*sp-dz*cy*cp,th=Math.tan(cam.fov*Math.PI/360),nx=(dx*cy-dz*sy)/(zc*th*cam.aspect),ny=(dx*sy*sp+dy*cp+dz*cy*sp)/(zc*th),see=zc>1&&Math.abs(nx)<.84&&Math.abs(ny)<.72,r=relOf(F,dx,dz),k=see?'see':Math.abs(r)>2.4?'b':r>0?'r':'l',m=Math.round(bd);
 if(k!==O.arrK){O.arrK=k;el.className='olarr show '+k;if(!see)el.style.transform=''}if(m!==O.arrM){O.arrM=m;el.lastChild.textContent='Doom scroller '+m+' m'}
 if(see){const W=innerWidth,H=innerHeight,top=(H>W?250:150)+(O.noteT>0?80:0);el.style.transform='translate('+Math.max(84,Math.min(W-84,(nx+1)/2*W)).toFixed(0)+'px,'+Math.max(top,Math.min(H-130,(1-ny)/2*H)).toFixed(0)+'px) translate(-50%,-100%)'}}
function clear(why){if(!O.list.length&&!O.shots.length)return;const n=O.list.length;O.list.length=0;O.shots.length=0;
 if(n&&why)note(L.story&&L.story.takenAt&&L.story.takenAt(why)?'The feed already holds this place. The valley scrollers leave you to it.':why==='port'?'The gate knights hold the wall. The scrollers lose you and drift back to the valley.':why==='village'?'Lantern light and open books. The scrollers will not follow you in here.':why==='castle'||why==='city'?'Castle stone under your feet. The scrollers stay down in the valley.':'The scrollers lose sight of you and drift off.',5)}
function fire(u){if(O.cool>0||O.shots.length>=N.shots)return;O.cool=N.cool;if(L.story&&L.story.spend)L.story.spend();const F=L.fly;O.shots.push({u,t:0,x:F.x,y:F.y-.3,z:F.z,d:Math.max(.12,Math.hypot(u.x-F.x,u.z-F.z)/N.shot),sp:Math.random()*6});if(L.note&&L.ac&&L.ac())L.note(392,0,.12,.25)}
function ctx(x,y,z){if(!O.ready||!O.list.length)return null;const F=L.fly;if(!F||!F.foot)return null;
 let best=null,bd=N.cone;const cp=Math.cos(F.pitch),fx=-Math.sin(F.yaw)*cp,fy=Math.sin(F.pitch),fz=-Math.cos(F.yaw)*cp;
 for(const u of O.list){const dx=u.x-x,dy=u.y+1.3-y,dz=u.z-z,d=Math.hypot(dx,dy,dz);if(d>N.range||d<.4)continue;const dot=(fx*dx+fy*dy+fz*dz)/d;if(dot>bd){bd=dot;best=u}}
 return best?{label:L.story&&L.story.loaded&&L.story.loaded()?'Fire the book gun at the doom scroller':'Throw a book at the doom scroller',go:()=>fire(best)}:null}
function turn(u){const i=O.list.indexOf(u);if(i<0)return;O.list.splice(i,1);O.turned++;const to=L.story&&L.story.wander?L.story.wander(u.x,u.y,u.z):null;if(!to){if(O.readers.length>=N.cap+4)O.readers.shift();O.readers.push({x:u.x,y:u.y,z:u.z,yaw:u.yaw,t:0})}
 if(L.dust)L.dust(u.x,u.y+1.3,u.z,12,'#d9a441');if(L.note&&L.ac&&L.ac()){L.note(523.3,0,.3,.25);L.note(784,.1,.5,.25)}
 note(to?'The glass goes dark. The scroller looks up, opens the book and sets off for '+to.replace(/^The/,'the')+'.':O.turned===1?'The glass goes dark. The scroller looks up, sits down and opens the book.':'Another one reading. '+O.turned+' turned.',4)}
function shove(u,F){let dx=u.x-F.x,dz=u.z-F.z,d=Math.hypot(dx,dz);if(d<.05){dx=-Math.sin(F.yaw);dz=-Math.cos(F.yaw);d=1}dx/=d;dz/=d;
 for(let k=0;k<N.shove+2&&Math.hypot(u.x-F.x,u.z-F.z)<N.shove;k++){const nx=u.x+dx,nz=u.z+dz;if(safeAt(nx,nz))break;const g=ground(nx,nz,u.y);if(Math.abs(g-u.y)>1.2)break;if(L.foot&&L.foot.hit(u.x,u.z,nx,nz,u.y))break;u.x=nx;u.z=nz;u.y=g}}
function openYaw(x,z,y,yaw){if(!L.foot)return yaw;let by=yaw,bl=-1;for(let k=0;k<12;k++){const a=k*.5236,dx=-Math.sin(a),dz=-Math.cos(a);let l=0;while(l<24&&!L.foot.hit(x+dx*l,z+dz*l,x+dx*(l+3),z+dz*(l+3),y))l+=3;if(l>bl){bl=l;by=a}}return by}
function hurt(u,F){const first=!O.lesson;O.grace=first?N.lesson:N.grace;O.caught++;for(const q of O.list)if(q===u||Math.hypot(q.x-F.x,q.z-F.z)<N.shove){shove(q,F);q.stun=first?N.lesson*.6:N.stun}
 if(first){O.lesson=true;try{localStorage.setItem(LKEY,'1')}catch(e){}O.hearts=Math.max(1,O.hearts-1)}else O.hearts--;if(O.hit){O.hit.classList.add('on');setTimeout(()=>O.hit.classList.remove('on'),120)}if(L.note&&L.ac&&L.ac())L.note(110,0,.4,.35);
 if(first){note('A doom scroller caught you and took a heart. Look straight at one and the Throw button appears. One book turns it into a reader.',9);return}
 if(O.hearts>0){note(O.hearts===1?'The glass flashes in your eyes. One heart left. Run for a wall, or throw.':'A scroller shoves the glass in your face. '+O.hearts+' hearts left.',4);return}
 O.down=1;F.lock=true;if(O.fd)O.fd.classList.add('on');const hv=L.story&&L.story.haven?L.story.haven(F.x,F.z):null;setTimeout(()=>{O.list.length=0;O.shots.length=0;O.readers.length=0;O.hearts=N.hearts;O.outT=0;F.lock=false;F.glide=null;
  if(hv){F.x=hv.x;F.y=hv.y+1.45;F.z=hv.z;F.pitch=0;F.vy=0;F.yaw=openYaw(hv.x,hv.z,hv.y,F.yaw)}else{if(L.walkIn)L.walkIn(WAKE);if(typeof P!=='undefined')P.pitch=.03;if(L.fly&&L.fly.on){const g=[-36.5,1.45,36.4];F.x=g[0];F.y=g[1];F.z=g[2];F.yaw=2.2;F.pitch=0;F.vy=0}}
  setTimeout(()=>{O.down=0;if(O.fd)O.fd.classList.remove('on');const m=hv?'The scrollers got you. You wake in '+hv.name.replace(/^The/,'the')+', among readers, with three hearts.':'The scrollers got you. You wake in the castle with three hearts.';if(L.fly&&L.fly.on)note(m,6);else if(typeof toast==='function')toast(m)},500)},420)}
function draw(F,dt){let n=0;const cx=F?F.x:0,cz=F?F.z:0;
 for(const u of O.list){const lean=u.stun>0?Math.sin(u.stun/N.stun*Math.PI)*.35:0,bob=Math.abs(Math.sin(u.ph))*.05;
  dummy.position.set(u.x,u.y+bob,u.z);dummy.rotation.set(lean,u.yaw,0,'YXZ');dummy.scale.setScalar(1.12);dummy.updateMatrix();O.body.setMatrixAt(n,dummy.matrix);O.glow.setMatrixAt(n,dummy.matrix);
  const c=Math.cos(u.yaw),s=Math.sin(u.yaw);for(const k of[-1,1]){dummy.position.set(u.x+c*k*.135,u.y+.99+bob,u.z-s*k*.135);dummy.rotation.set(Math.sin(u.ph)*k*.55,u.yaw,0,'YXZ');dummy.updateMatrix();O.legs.setMatrixAt(n*2+(k>0?1:0),dummy.matrix)}n++}
 O.body.count=n;O.glow.count=n;O.legs.count=n*2;if(n){O.body.instanceMatrix.needsUpdate=true;O.glow.instanceMatrix.needsUpdate=true;O.legs.instanceMatrix.needsUpdate=true}
 let r=0;for(let i=O.readers.length-1;i>=0;i--){const q=O.readers[i];q.t+=dt;const far=Math.hypot(q.x-cx,q.z-cz);if(q.t>N.sit+.5||(q.t>8&&far>N.gone))O.readers.splice(i,1)}
 for(const q of O.readers){const s=q.t<.35?.5+q.t/.35*.62:q.t>N.sit?Math.max(.001,1.12*(1-(q.t-N.sit)/.5)):1.12;dummy.position.set(q.x,q.y,q.z);dummy.rotation.set(0,q.yaw,0);dummy.scale.setScalar(s);dummy.updateMatrix();O.sit.setMatrixAt(r++,dummy.matrix)}
 O.sit.count=r;if(r)O.sit.instanceMatrix.needsUpdate=true;
 let b=0;for(let i=O.shots.length-1;i>=0;i--){const s=O.shots[i];s.t+=dt/s.d;if(s.t>=1){O.shots.splice(i,1);if(O.list.includes(s.u))turn(s.u)}}
 for(const s of O.shots){const t=s.t,ty=s.u.y+1.4;dummy.position.set(s.x+(s.u.x-s.x)*t,s.y+(ty-s.y)*t+Math.sin(t*Math.PI)*.8,s.z+(s.u.z-s.z)*t);dummy.rotation.set(s.sp+t*14,0,t*9);dummy.scale.setScalar(1);dummy.updateMatrix();O.book.setMatrixAt(b++,dummy.matrix)}
 O.book.count=b;if(b)O.book.instanceMatrix.needsUpdate=true}
function move(u,F,dt){if(u.stun>0){u.stun-=dt;return}const dx=F.x-u.x,dz=F.z-u.z,d=Math.hypot(dx,dz)||1,ux=dx/d,uz=dz/d,st=Math.min(d,N.speed*dt);
 const tryGo=(ax,az)=>{const nx=u.x+ax*st,nz=u.z+az*st;if(safeAt(nx,nz))return false;const g=ground(nx,nz,u.y);if(g-u.y>.7)return false;if(L.foot&&L.foot.hit(u.x,u.z,nx,nz,u.y))return false;u.x=nx;u.z=nz;u.y=g;u.yaw=Math.atan2(ax,az);return true};
 if(d>N.reach*.7){const c=.5,s=.866*u.side;if(tryGo(ux,uz))u.stuck=0;else if(!tryGo(ux*c-uz*s,uz*c+ux*s)&&!tryGo(ux*c+uz*s,uz*c-ux*s)&&!tryGo(-uz*u.side,ux*u.side)){u.stuck+=dt;if(u.stuck>1.5){u.side=-u.side;u.stuck=0}}u.ph+=dt*N.speed*1.9}else u.yaw=Math.atan2(ux,uz)}
O.step=function(dt){if(!O.ready){if(L.pd)build();return}dt=Math.min(dt,.1);const F=L.fly;ui();if(O.noteT>0){O.noteT-=dt;if(O.noteT<=0&&O.el)O.el.classList.remove('on')}
 if(O.down){draw(F,dt);arrow(null);return}
 const z=readerZone(F),open=z===''||z==='wood';O.zone=z;O.cool-=dt;O.grace-=dt;
 if(open!==O.open){O.open=open;if(open){O.outT=0;O.spawnT=N.first;O.grace=Math.max(O.grace,N.arrive);O.warned=false;if(!O.told){O.told=true;note('Out here and in the forests the doom scrollers hunt you. Look at one and throw a book to turn it. Three hearts, then you wake in the castle.',6)}}
  else{clear(z==='off'||z==='high'||z==='sea'?'':z);if(z==='port'||z==='village'||z==='castle'||z==='city'||z==='room')O.hearts=N.hearts}}
 if(open){O.outT+=dt;O.seenT+=dt;O.spawnT-=dt;const easy=O.seenT<N.easy;if(O.spawnT<=0&&O.list.length<(easy?N.easyCap:N.cap)){O.spawnT=spawn(F)?(easy?N.easyEvery:N.every):.5}
  for(let i=O.list.length-1;i>=0;i--){const u=O.list[i];move(u,F,dt);const d=Math.hypot(F.x-u.x,F.z-u.z);if(d>N.gone){O.list.splice(i,1);continue}
   if(d<N.reach&&Math.abs(F.y-1.5-u.y)<2.2&&O.grace<=0&&u.stun<=0){hurt(u,F);if(O.down)break}}}
 draw(F,dt);hud();arrow(F)};
const W=L.woods;if(W&&W.step){const s0=W.step;W.step=function(dt){s0(dt);O.step(dt)}}else if(L.guard&&L.guard.step){const s0=L.guard.step;L.guard.step=function(dt){s0(dt);O.step(dt)}}
})();
