(function(){
const L=window.LIB,T=window.THREE;if(!L||!T)return;
const W={ready:false,k:0,lurk:[],caught:0,noteT:0,told:null,far:9000};L.woods=W;
const TINT={0:'#0c1512',1:'#2a3324',2:'#141a10',3:'#101a1c',4:'#0e1410'};
const dummy=new T.Object3D();
function lurkGeo(){const b=new Batch();into(b,()=>{box(.8,1.5,.5,0,.75,0,'#1c1618',0);box(.9,.5,.6,0,1.6,0,'#2a2224',0);box(.6,.6,.6,0,2.06,0,'#141012',0);box(.12,.1,.06,-.14,2.08,.31,'#ff9a2c',0);box(.12,.1,.06,.14,2.08,.31,'#ff9a2c',0);box(.09,1.5,.09,.56,1.7,.2,'#55361f',0);box(.26,.34,.26,.56,2.56,.2,'#f08a2c',0);box(.16,.26,.16,.56,2.84,.2,'#ffd35a',0)});return geoOf(b,true)}
function note(t,s){const F=L.fly;if(!F||!F.ui)return;W.el.textContent=t;W.el.classList.add('on');W.noteT=s||5}
function ui(){const F=L.fly;if(!F||!F.ui||W.el)return;const css=document.createElement('style');css.textContent='#flyui .gloom{position:absolute;inset:0;pointer-events:none;opacity:0}#flyui .wdnote{position:absolute;left:50%;top:calc(110px + env(safe-area-inset-top));transform:translateX(-50%);width:max-content;max-width:min(520px,calc(100vw - 32px));background:rgba(15,42,51,.9);border:2px solid #d9a441;border-radius:12px;padding:10px 14px;font:600 15px Georgia,serif;color:#efe2c4;text-align:center;display:none}#flyui .wdnote.on{display:block}@media (max-width:520px){#flyui .wdnote{top:calc(128px + env(safe-area-inset-top))}}#flyui .wdfade{position:absolute;inset:0;background:#050806;opacity:0;transition:opacity .4s;pointer-events:none}#flyui .wdfade.on{opacity:1}';document.head.appendChild(css);
 W.gl=document.createElement('div');W.gl.className='gloom';F.ui.insertBefore(W.gl,F.ui.firstChild);W.fd=document.createElement('div');W.fd.className='wdfade';F.ui.insertBefore(W.fd,F.ui.firstChild);W.el=document.createElement('div');W.el.className='wdnote';F.ui.appendChild(W.el)}
function build(){const fs=L.land&&L.land.forests;if(!fs||!L.landH)return false;
 const b=new Batch();into(b,()=>{for(const f of fs){const sx=f.x+(f.sx||0),sz=f.z+(f.sz||0),a=Math.atan2(15-f.z,0-f.x),ex=f.x+Math.cos(a)*(f.r-4),ez=f.z+Math.sin(a)*(f.r-4),d=Math.hypot(sx-ex,sz-ez),n=Math.max(2,Math.round(d/15));f.edge=[f.x+Math.cos(a)*(f.r+8),f.z+Math.sin(a)*(f.r+8)];
   for(let i=0;i<=n;i++){const t=i/n,x=ex+(sx-ex)*t+Math.sin(i*2.3)*2.5,z=ez+(sz-ez)*t+Math.cos(i*1.7)*2.5;if(Math.hypot(x-sx,z-sz)<7)continue;at(x,L.landH(x,z),z,i,()=>{box(.14,2.2,.14,0,1.1,0,'#3a2a1a',0);box(.5,.1,.14,.2,2.2,0,'#3a2a1a',0);box(.26,.34,.26,.42,1.94,0,'#ffd35a',0);box(.3,.06,.3,.42,2.14,0,'#27201c',0)})}}});
 const lm=new T.Mesh(geoOf(b,true),toon({batch:1,out:1}));lm.visible=!!L.pd;scene.add(lm);if(L.PANO)L.PANO.push(lm);
 let n=0;fs.forEach((f,fi)=>{for(let i=0;i<4;i++){const a=i*1.57+fi,r=f.r*(.35+.12*i);W.lurk.push({f,fi,i:n++,x:f.x+Math.cos(a)*r,z:f.z+Math.sin(a)*r,tx:f.x,tz:f.z,yaw:0,ph:i,t:0})}});
 W.im=new T.InstancedMesh(lurkGeo(),toon({batch:1,out:1}),n);W.im.frustumCulled=false;W.im.visible=!!L.pd;scene.add(W.im);if(L.PANO)L.PANO.push(W.im);W.ready=true;return true}
W.name=()=>W.k>.55&&W.f?'Lost in '+W.f.name.replace(/^The /,'the '):null;
W.step=function(dt){if(!W.ready){if(L.pd)build();return}const F=L.fly;ui();if(W.noteT>0){W.noteT-=dt;if(W.noteT<=0&&W.el)W.el.classList.remove('on')}
 let f=null,k=0,g=0;if(F&&F.on&&!F.cage){for(const q of L.land.forests){const d=Math.hypot(F.x-q.x,F.z-q.z);if(d<q.r){f=q;g=L.landH(F.x,F.z);k=Math.max(0,Math.min(1,(q.r-d)/35))*Math.max(0,Math.min(1,(g+18-F.y)/8));break}}}
 W.k+=(k-W.k)*Math.min(1,dt*1.5);W.f=f||W.f;
 if(F&&F.on&&W.gl){const fi=f?L.land.forests.indexOf(f):0,c=TINT[fi]||'#0c1512';W.gl.style.opacity=(W.k*.82).toFixed(3);if(W.gc!==c){W.gc=c;W.gl.style.background='radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 30%,'+c+' 88%)'}
  const far=W.k>.02?9000*Math.pow(1-W.k,3)+75:9000;if(Math.abs(far-W.far)>W.far*.04){W.far=far;cam.far=far;cam.updateProjectionMatrix()}
  if(f&&k>.5&&W.told!==f){W.told=f;note('The trees close in and every way looks the same. Follow the lanterns, and keep clear of the torches.',7)}if(!f&&W.k<.05)W.told=null}
 if(W.caught>0)W.caught-=dt;
 for(const u of W.lurk){const q=u.f;let sp=1.1,tx=u.tx,tz=u.tz;const inme=F&&F.on&&f===q&&F.y<g+7,dp=inme?Math.hypot(F.x-u.x,F.z-u.z):1e9;
  if(dp<26){tx=F.x;tz=F.z;sp=3.4;if(dp<2.6&&W.caught<=0&&W.k>.2){W.caught=6;const e=q.edge;if(W.fd){W.fd.classList.add('on');setTimeout(()=>{F.glide=null;F.x=e[0];F.z=e[1];F.y=L.landH(e[0],e[1])+2;F.yaw=Math.atan2(-(q.x-e[0]),-(q.z-e[1]))+Math.PI;F.pitch=0;setTimeout(()=>W.fd.classList.remove('on'),350);note('A torch flares in your face. You run blind and stumble out at the edge of the wood.',6)},420)}}}
  else{u.t-=dt;if(u.t<=0||Math.hypot(tx-u.x,tz-u.z)<2){u.t=8+Math.random()*10;const a=Math.random()*6.28,r=q.r*(.15+Math.random()*.7);u.tx=q.x+Math.cos(a)*r;u.tz=q.z+Math.sin(a)*r;tx=u.tx;tz=u.tz}}
  const dx=tx-u.x,dz=tz-u.z,d=Math.hypot(dx,dz)||1;if(d>.3){u.x+=dx/d*sp*dt;u.z+=dz/d*sp*dt;u.yaw=Math.atan2(dx,dz);u.ph+=dt*sp*4}
  dummy.position.set(u.x,L.landH(u.x,u.z)+Math.abs(Math.sin(u.ph))*.07,u.z);dummy.rotation.set(0,u.yaw,0);dummy.updateMatrix();W.im.setMatrixAt(u.i,dummy.matrix)}
 W.im.instanceMatrix.needsUpdate=true};
})();
