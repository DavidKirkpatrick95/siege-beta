(function(){
const EMBER_SOURCE="Found in the Burners' furnace";
const EMBER_ITEMS=[{id:'ember-lantern',slot:'belt',name:'Ember lantern',tier:'rare'},{id:'soot-gold-cloak',slot:'back',name:'Soot-gold cloak',tier:'epic'},{id:'burner-mask',slot:'mask',name:"Burner's mask",tier:'epic'},{id:'book-familiar',slot:'familiar',name:'Book familiar',tier:'legendary'}];
function isDateKey(key){if(typeof key!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(key))return false;const [y,m,d]=key.split('-').map(Number);const t=new Date(Date.UTC(y,m-1,d));return t.getUTCFullYear()===y&&t.getUTCMonth()===m-1&&t.getUTCDate()===d}
function readEmberState(raw){const v=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};const list=Array.isArray(v.owned)?v.owned:[];const owned=EMBER_ITEMS.map(i=>i.id).filter(id=>list.includes(id));return{owned,last:isDateKey(v.last)?v.last:null}}
function nextEmberItem(owned){return EMBER_ITEMS.find(i=>!owned.includes(i.id))||null}
function emberAward(raw,today){const state=readEmberState(raw);if(!isDateKey(today))return{kind:'no-date',state};if(state.last!==null&&today<=state.last)return{kind:'wait',state};const item=nextEmberItem(state.owned);if(!item)return{kind:'treasure',state:{owned:state.owned,last:today}};return{kind:'item',item,state:readEmberState({owned:[...state.owned,item.id],last:today})}}
window.LIB_EMBER={EMBER_SOURCE,EMBER_ITEMS,readEmberState,nextEmberItem,emberAward};
})();
(function(){
const L=window.LIB,R=window.LIB_EMBER,K=window.AVATAR_KIT;if(!L||!window.THREE||!R)return;
const KEY='rm-ember',TEST=new URLSearchParams(location.search).get('ember')==='all';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}};
let S=R.readEmberState(TEST?{owned:R.EMBER_ITEMS.map(i=>i.id),last:null}:load());
const save=()=>{if(TEST)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const kitOwn=()=>{if(K&&K.ember)K.ember.setOwned(S.owned)};kitOwn();
const owns=id=>S.owned.includes(id);
const todayKey=()=>{const Q=window.LIBRARY_PLAY,tz=new Date().getTimezoneOffset();return Q&&Q.localDateKey?Q.localDateKey(Date.now(),tz):new Date(Date.now()-tz*60000).toISOString().slice(0,10)};
const copy=i=>i?{id:i.id,slot:i.slot,name:i.name,tier:i.tier}:null;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
let cfg=null;
function storedCfg(){let c=null;try{c=JSON.parse(localStorage.getItem('rm-avatar'))}catch(e){}return Object.assign({},K&&K.defaults?K.defaults():{equipped:{}},c&&typeof c==='object'?c:{})}
function current(){if(!cfg)cfg=storedCfg();return cfg}
function rewear(av,c,self){if(!av||av.simple||!av.setConfig||typeof bake!=='function')return;try{
 for(const k of['fillM','lineM','transM'])if(av[k]){av.group.remove(av[k]);if(av[k].geometry)av[k].geometry.dispose();av[k]=null}
 av.setConfig(c);
 if(self){const root=av.group.children[0];if(root){const ps=root.children.filter(o=>!o.isMesh&&o.position.y<.3&&o.children.length);for(const o of ps)root.remove(o)}if(typeof nightTint==='function')nightTint(av.group)}
 bake(av);
 if(self&&typeof selfHide!=='undefined'){for(const m of[av.fillM,av.lineM])if(m&&m.material.uniforms.uHide)m.material.uniforms.uHide=selfHide;av.uHide=selfHide;if(av.transM)av.transM.visible=false;av.p0=null;av.acc=0}
 else if(av.setPose)av.pose0=null}catch(e){console.warn('Could not dress the reader again')}}
function wear(ids){const c=current(),eq=Object.assign({},c.equipped||{});for(const id of ids){const it=R.EMBER_ITEMS.find(i=>i.id===id);if(it&&owns(id))eq[it.slot]=id}cfg=Object.assign({},c,{equipped:eq});
 if(!TEST){try{localStorage.setItem('rm-avatar',JSON.stringify(cfg))}catch(e){}}
 if(typeof selfAv!=='undefined')rewear(selfAv,cfg,true);if(typeof me!=='undefined')rewear(me,cfg,false)}
const famOn=()=>owns('book-familiar')&&current().equipped&&current().equipped.familiar==='book-familiar';
let fam=null,pipFam=null;const F={x:0,y:-50,z:0,yaw:0,a:0,idle:0,on:false,placed:false,seen:false};
function makeFam(){if(!K||!K.familiar)return null;const f=K.familiar();try{bake(f)}catch(e){}f.group.visible=false;return f}
function famStep(dt){const on=famOn();if(!fam&&on){fam=makeFam();if(fam){if(typeof nightTint==='function')nightTint(fam.group);scene.add(fam.group)}}
 if(fam&&on!==F.on){F.on=on;fam.group.visible=on;F.placed=false}if(!fam||!on||!P)return;
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),eye=typeof EYE==='number'?EYE:1.66,sh=P.ey+eye*.86;
 F.idle=P.moving||P.sit?0:F.idle+dt;let tx,tz,ty=sh,circ=false;
 if(F.idle>1.2){circ=true;F.a+=dt*.85;tx=P.x+Math.cos(F.a)*.95;tz=P.z+Math.sin(F.a)*.95}else{tx=P.x+rx*.55-fx*.4;tz=P.z+rz*.55-fz*.4;F.a=Math.atan2(F.z-P.z,F.x-P.x)}
 const lv=L.lvAt?L.lvAt(P.x,P.z,P.y):'g';if(typeof blocked==='function'){let k=1;while(k>.2&&blocked(P.x+(tx-P.x)*k,P.z+(tz-P.z)*k,.14,lv))k-=.3;if(k<=.2){tx=P.x;tz=P.z;ty=sh+.45}else{tx=P.x+(tx-P.x)*k;tz=P.z+(tz-P.z)*k}}
 if(!F.placed||Math.hypot(F.x-tx,F.z-tz)>4||Math.abs(F.y-ty)>2.5){F.x=tx;F.y=ty;F.z=tz;F.placed=true}
 const k=1-Math.exp(-dt*3.2),vx=(tx-F.x)*k,vz=(tz-F.z)*k;F.x+=vx;F.z+=vz;F.y+=(ty-F.y)*Math.min(1,k*1.6);
 const sp=Math.hypot(vx,vz)/Math.max(dt,1e-3);let want=sp>.15?Math.atan2(vx,vz):circ?F.a+Math.PI:P.yaw+Math.PI,d=want-F.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));F.yaw+=d*Math.min(1,dt*6);
 const t=typeof tt==='number'?tt:0;fam.group.position.set(F.x,F.y+Math.sin(t*2.4)*.06,F.z);fam.group.rotation.y=F.yaw;fam.group.rotation.z=-d*.25;fam.setBeat(.6+Math.min(1.4,sp*.5));fam.update(dt);
 if(typeof pipS!=='undefined'&&typeof pipE!=='undefined'&&!pipE.hidden){if(!pipFam){pipFam=makeFam();if(pipFam){pipFam.group.visible=true;pipS.add(pipFam.group)}}if(pipFam){const a=t*.8,h=(+current().height||1);pipFam.group.position.set(Math.cos(a)*.55,1.5*h+Math.sin(t*2.2)*.05,Math.sin(a)*.4+.15);pipFam.group.rotation.y=-a;pipFam.update(dt)}}
 if(pipFam)pipFam.group.visible=on}
const N=48,spk={pts:null,v:new Float32Array(N*3),life:0};
function sparks(){if(!spk.pts){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));spk.pts=new T.Points(g,new T.PointsMaterial({color:'#ff9a3c',size:.07,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));spk.pts.frustumCulled=false;scene.add(spk.pts)}
 const p=spk.pts.geometry.attributes.position.array,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),cx=P.x+fx*1.3,cz=P.z+fz*1.3,cy=P.ey+(typeof EYE==='number'?EYE:1.66)-.35;
 for(let i=0;i<N;i++){p[i*3]=cx;p[i*3+1]=cy;p[i*3+2]=cz;const a=i*2.399,u=(i%7)/7;spk.v[i*3]=Math.cos(a)*(.6+u*1.4);spk.v[i*3+1]=1.2+((i*37)%11)/11*2.2;spk.v[i*3+2]=Math.sin(a)*(.6+u*1.4)}
 spk.pts.geometry.attributes.position.needsUpdate=true;spk.pts.visible=true;spk.life=1.8}
function sparkStep(dt){if(spk.life<=0||!spk.pts)return;spk.life-=dt;const p=spk.pts.geometry.attributes.position.array;for(let i=0;i<N;i++){spk.v[i*3+1]-=2.4*dt;p[i*3]+=spk.v[i*3]*dt;p[i*3+1]+=spk.v[i*3+1]*dt;p[i*3+2]+=spk.v[i*3+2]*dt}spk.pts.geometry.attributes.position.needsUpdate=true;spk.pts.material.opacity=Math.max(0,Math.min(1,spk.life/.8));if(spk.life<=0)spk.pts.visible=false}
const css=document.createElement('style');css.textContent=`#emb{position:fixed;left:50%;top:16%;transform:translate(-50%,0) scale(.9);opacity:0;z-index:7;pointer-events:none;width:min(360px,86vw);padding:12px 16px 13px;text-align:center;background:#efe2c4;border:2px solid #0f2a33;border-radius:12px;box-shadow:3px 3px 0 #0f2a33,0 0 0 0 rgba(255,138,58,.6);transition:opacity .25s,transform .25s;font:14px/1.35 Inter,system-ui,sans-serif;color:#0f2a33}
#emb.on{opacity:1;transform:translate(-50%,0) scale(1);animation:embGlow 1.6s ease-out 2}#emb .k{font:700 11px Inter,system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#a63a2a}#emb b{display:block;font:700 21px/1.2 Georgia,serif;margin:3px 0 2px}#emb small{display:block;font-size:12.5px;color:#3d4d54}
#emb.test{border-style:dashed}@keyframes embGlow{0%{box-shadow:3px 3px 0 #0f2a33,0 0 0 0 rgba(255,138,58,.7)}100%{box-shadow:3px 3px 0 #0f2a33,0 0 0 22px rgba(255,138,58,0)}}`;document.head.appendChild(css);
const card=document.createElement('div');card.id='emb';card.setAttribute('role','status');card.setAttribute('aria-live','polite');document.body.appendChild(card);
function showCard(kicker,name,line){card.className=TEST?'test':'';card.innerHTML='<div class="k"></div><b></b><small></small>';card.querySelector('.k').textContent=kicker;card.querySelector('b').textContent=name;card.querySelector('small').textContent=line;void card.offsetWidth;card.classList.add('on');clearTimeout(showCard.h);showCard.h=setTimeout(()=>card.classList.remove('on'),4200)}
function say(t){if(typeof toast==='function')toast(t);else if(L.ltoast)L.ltoast(t,3200)}
function chime(){if(L.ac&&L.ac()&&L.note)[392,523.25,659.25,783.99].forEach((f,i)=>L.note(f,i*.1,1.3,.3))}
const LINES={'ember-lantern':'It hangs on your belt and glows.','soot-gold-cloak':'It is on your back now.','burner-mask':'A Burner\'s mask, worn as a trophy.','book-familiar':'It follows you around the library.'};
function celebrate(it){showCard((TEST?'Test only. ':'')+'Ember item kept',it.name,R.EMBER_SOURCE+'. '+LINES[it.id]+' Also on your profile and your reading desk.');sparks();chime();if(typeof pipT!=='undefined')pipT=Math.max(pipT,5);if(typeof log==='function')log('Furnace','You kept the '+it.name)}
let waitSaid=0;
L.awardEmber=function(opts){const quiet=!!(opts&&opts.quiet),r=R.emberAward(S,todayKey());
 if(r.kind==='item'){S=r.state;save();kitOwn();wear([r.item.id]);if(L.qBuildDesk)L.qBuildDesk();if(!quiet)celebrate(r.item);return{kind:'item',item:copy(r.item),owned:S.owned.slice(),test:TEST,message:'Ember item kept: '+r.item.name+'. '+R.EMBER_SOURCE+'.'}}
 if(r.kind==='treasure'){S=r.state;save();let t=null;if(!TEST&&L.qTreasure){try{t=L.qTreasure('ember')}catch(e){t=null}}const message=t?'You own every Ember item. Today the furnace gave you '+t.n+'. It is on your reading desk.':TEST?'Test only: every Ember item is owned, so no treasure is given or saved.':'You own every Ember item. There is no other treasure to give today.';if(!quiet){if(t)showCard('Furnace treasure',t.n,'You own every Ember item, so the furnace gave you this. It is on your reading desk.');else say(message)}return{kind:'treasure',treasure:t?{name:t.n}:null,owned:S.owned.slice(),test:TEST,message}}
 if(r.kind==='wait'){const nx=R.nextEmberItem(S.owned),message=nx?'One Ember item a day. Come back tomorrow for the '+nx.name+'.':'The furnace has given you something today. Come back tomorrow.';const now=performance.now();if(!quiet&&now-waitSaid>3000){waitSaid=now;say(message)}return{kind:'wait',next:copy(nx),owned:S.owned.slice(),test:TEST,message}}
 return{kind:'no-date',owned:S.owned.slice(),test:TEST,message:'The date could not be read, so nothing was given.'}};
L.emberState=()=>({owned:S.owned.slice(),last:S.last,test:TEST,next:copy(R.nextEmberItem(S.owned)),familiar:{on:F.on,x:+F.x.toFixed(2),y:+F.y.toFixed(2),z:+F.z.toFixed(2),fromReader:P?+Math.hypot(F.x-P.x,F.z-P.z).toFixed(2):null}});
L.emberLine=function(){const have=R.EMBER_ITEMS.filter(i=>owns(i.id));return'<h4>Ember items</h4><p>'+(have.length?esc(have.map(i=>i.name).join(', '))+'. '+esc(R.EMBER_SOURCE)+(TEST?' (test only, not saved)':'')+'.':'None yet. '+esc(R.EMBER_SOURCE)+', under the catacombs, and nowhere else.')+'</p>'};
L.emberDesk=function(d,add){if(typeof solo!=='function')return;
 if(owns('ember-lantern')){const g=new T.Group();g.position.set(d.x-.55,1.73,d.z-.2);const b=solo(new T.CylinderGeometry(.07,.08,.04,8),'#2a2522',1),gl=new T.Mesh(new T.CylinderGeometry(.055,.055,.13,8),new T.MeshBasicMaterial({color:'#ff8a3a'})),c=solo(new T.CylinderGeometry(.03,.075,.05,8),'#2a2522',1),r=solo(new T.TorusGeometry(.04,.008,5,14),'#b8873a',1);b.position.y=.02;gl.position.y=.105;c.position.y=.195;r.position.y=.25;g.add(b,gl,c,r);add(g);
  if(typeof glowTex!=='undefined'){const s=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ff9a4a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.8}));s.position.set(d.x-.55,1.84,d.z-.2);s.scale.setScalar(.7);add(s)}}
 if(owns('burner-mask')){const g=new T.Group();g.position.set(d.x+.3,1.86,d.z-.22);g.rotation.x=-.25;const dome=new T.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/2);dome.rotateX(Math.PI/2);const f=solo(dome,'#b8873a',1);f.scale.set(.13,.15,.07);g.add(f);
  for(const s of[1,-1]){const e=new T.Mesh(new T.CircleGeometry(1,12),new T.MeshBasicMaterial({color:'#ff8a3a'}));e.scale.set(.034,.014,1);e.position.set(s*.05,.03,.074);e.rotation.y=s*.45;g.add(e);const sl=new T.Mesh(new T.CircleGeometry(1,12),new T.MeshBasicMaterial({color:'#0b1d24'}));sl.scale.set(.026,.008,1);sl.position.set(s*.05,.03,.076);sl.rotation.y=s*.45;g.add(sl)}
  const st=solo(new T.BoxGeometry(.03,.14,.03),'#2a2522',1);st.position.set(0,-.1,-.03);g.add(st);add(g)}
 if(owns('soot-gold-cloak')){const g=new T.Group();g.position.set(d.x,.5,d.z+.85);g.rotation.y=.12;const a=solo(new T.BoxGeometry(.5,.06,.4),'#2a2522',1),t=solo(new T.BoxGeometry(.5,.065,.05),'#d9a441',1),k=solo(new T.SphereGeometry(.025,8,6),'#ff8a3a',0);a.position.y=0;t.position.set(0,.002,.2);k.position.set(.18,.04,.2);g.add(a,t,k);add(g)}};
const up=L.update;L.update=function(dt){up.call(this,dt);try{famStep(dt);sparkStep(dt)}catch(e){}};
(L.late||(L.late=[])).push(()=>{if(TEST){wear(R.EMBER_ITEMS.map(i=>i.id));showCard('Test only','All four Ember items','Shown as owned for testing. Nothing is saved or earned.')}});
})();
