(function(){
const L=window.LIB,R=L.R;
L.vis=new Set(['hall']);L.cur='hall';L.ext=false;L.under=false;
L.build=function(){L.buildStacks();if(L.buildRooms)L.buildRooms();if(L.buildOut)L.buildOut();if(L.buildViews)L.buildViews();if(L.buildMove)L.buildMove();if(L.buildSecrets)L.buildSecrets();
 for(const id in R){const r=R[id];L.mount(r.shell,r.sm);L.mount(r.inner,r.im);L.mountBooks(r)}L.mountLabels()};
L.acts=function(act){if(L.actsPlay)L.actsPlay(act)};
L.init=function(){const kids=scene.children.slice(L.hallStart,L.hallEnd),out=new Set(OUTSIDE);L.hallShell=[];L.hallInner=[];
 kids.forEach((o,i)=>{if(out.has(o))return;if(i===0){L.hallShell.push(o);return}if(o.frustumCulled===false&&!(o.isMesh&&o.material&&o.material.uniforms&&o.material.uniforms.uSway))return;L.hallInner.push(o)});
 (L.late||[]).forEach(f=>f());L.LP0=U.uLP.value.map(v=>v.clone());L.LC0=U.uLC.value.map(v=>v.clone());if(L.initPlay)L.initPlay();if(L.initReveal)L.initReveal();L.applyVis(true)};
const VIEWR=['PAN','hall','nooks','terrace','garden','overlook','towerT','fire','music','corr'];
L.outsideOn=()=>false;L.viewOn=()=>L.ext||VIEWR.some(k=>L.vis.has(k));
const B3=(a,b,c,d,e,f)=>new THREE.Box3(new THREE.Vector3(a,b,c),new THREE.Vector3(d,e,f)),DOME=B3(-7.4,12,-66.4,7.4,20,-51.6);
L.WINB={corr:[],nooks:[B3(-45.5,.7,-49.3,-44.3,3.8,-40.7)],fire:[B3(-31.9,-.1,32.8,-27.1,4.4,34.1)],music:[B3(22.6,-.1,32.8,27.4,4.4,34.1)],terrace:[B3(-35,-1,32.5,31,30,39)],garden:[B3(-31,-1,35,31,40,98)],overlook:[B3(4,-6,-94,20,40,-76)],towerT:[B3(32,-2,-90,46,90,-76)]};
const inView=b=>(typeof FRU!=='undefined'&&FRU.intersectsBox(b))||(L.mfru&&L.mirOn&&L.mfru.intersectsBox(b));
L.drawOut=function(){if(L.ext||L.vis.has('PAN')||typeof FRU==='undefined')return true;for(const k of L.vis){if(!VIEWR.includes(k))continue;const b=L.WINB[k];if(!b)return true;for(const x of b)if(inView(x))return true}return false};
L.skyOpen=()=>L.vis.has('stacks')&&inView(DOME);L.extMode=()=>L.ext;
L.seen=function(x,z){const r=L.roomAt(x,z,'g');if(!r)return false;if(Array.isArray(r))return r.some(q=>L.vis.has(q));return L.vis.has(r)};
L.where=function(){const lv=L.lvAt(P.x,P.z,P.y);let r=L.roomAt(P.x,P.z,lv);if(lv==='w')r='stacks';return r};
L.applyVis=function(force){const r=L.where();if(!r)return;const half=P.z>6?'S':P.z<-6?'N':'M',key=(Array.isArray(r)?r.join('|'):r);if(key===L.cur&&half===L.half&&!force)return;L.cur=key;L.half=half;
 const ids=Array.isArray(r)?r:[r],vis=new Set();ids.forEach(id=>{const q=R[id];(q?q.see:[id]).forEach(s=>vis.add(s))});if(ids.length===1&&ids[0]==='hall'){if(half!=='N'){vis.delete('stacks');vis.delete('corr')}if(half!=='S'){vis.delete('garden');vis.delete('terrace')}if(half==='N'){vis.delete('fire');vis.delete('music')}}L.vis=vis;L.ext=vis.has('EXT');L.under=!!(R[ids[0]]&&R[ids[0]].lv==='u');
 for(const id in R){const q=R[id];if(id==='world'){q.sm.forEach(m=>m.visible=!L.under);continue}const iv=vis.has(id),sv=iv||(L.ext&&q.lv==='g');q.sm.forEach(m=>m.visible=sv);q.im.forEach(m=>m.visible=iv)}
 const hs=vis.has('hall')||L.ext,hi=vis.has('hall');(L.hallShell||[]).forEach(m=>m.visible=hs);(L.hallInner||[]).forEach(m=>m.visible=hi);if(L.labelMesh)L.labelMesh.visible=!L.under;
 const lr=R[ids[0]];L.lit=lr&&lr.lights?lr:null;for(let i=0;i<6;i++){if(!L.LP0)break;const q=L.lit&&L.lit.lights[i];if(q){U.uLP.value[i].set(q[0],q[1],q[2],q[3]);U.uLC.value[i].set(q[4]||1,q[5]||.72,q[6]||.42)}else{U.uLP.value[i].copy(L.LP0[i]);U.uLC.value[i].copy(L.LC0[i])}}
 if(L.onRoom)L.onRoom(ids[0])};
L.update=function(dt){L.applyVis(false);if(L.lit){const ls=L.lit.lights;for(let i=0;i<6;i++){const q=ls[i];if(q)U.uLP.value[i].w=q[3]*(NIGHT?2.6:1)*(.92+.06*Math.sin(tt*8+i*2)+.03*Math.sin(tt*19+i))}}
 if(L.under)AMB.copy(AMB0).multiplyScalar(.5);else if(L.wasUnder&&G.kind!=='read')AMB.copy(AMB0);L.wasUnder=L.under;if(L.updateOut)L.updateOut(dt);if(L.updatePlay)L.updatePlay(dt);if(L.updateReveal)L.updateReveal(dt);if(L.updateSocial)L.updateSocial(dt)};
})();
