(function(){
const L=window.LIB;
L.ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const OPS=[];
L.opener=function(apply,dur,snd){const o={p:0,want:0,dur:dur||1.3,apply,hold:0,snd,x:0,z:0};OPS.push(o);apply(0);return o};
L.open=function(o,hold){if(o.want!==1&&o.snd)o.snd(o);o.want=1;o.hold=hold==null?0:hold};
const DUST=[];
const DUST_MAX=160;
L.dust=function(x,y,z,n,col){for(let i=0;i<(n||10);i++){let d=DUST.find(q=>q.t<=0);if(!d&&DUST.length>=DUST_MAX){d=DUST[0];for(const q of DUST)if(q.t<d.t)d=q}if(!d){d={s:new T.Sprite(new T.SpriteMaterial({map:glowTex,color:col||'#bfae8c',transparent:true,depthWrite:false,opacity:0})),t:0};d.s.renderOrder=5;scene.add(d.s);DUST.push(d)}d.s.material.color.set(col||'#bfae8c');
 d.t=1.4;d.x=x+(Math.random()-.5)*1.2;d.y=y+Math.random()*.4;d.z=z+(Math.random()-.5)*1.2;d.vx=(Math.random()-.5)*.8;d.vy=.25+Math.random()*.5;d.vz=(Math.random()-.5)*.8;d.s.visible=true}};
L.sGrind=(x,z)=>{if(!L.ac())return;const v=L.hear(x,z,30);L.noise(0,1.3,140,70,1.6*v,1.2);L.noise(1.2,.25,220,80,1.2*v)};
L.sCreak=(x,z)=>{if(!L.ac())return;const v=L.hear(x,z,30);L.noise(0,.5,620,980,.9*v,9);L.noise(.45,.6,900,560,.7*v,9);L.noise(1.1,.22,260,90,1.3*v)};
L.sHinge=(x,z)=>{if(!L.ac())return;const v=L.hear(x,z,30);L.noise(0,.35,520,760,.7*v,8);L.noise(.9,.3,240,80,1.5*v)};
L.cine=null;
const look=(px,py,pz,x,y,z)=>{const dx=x-px,dy=y-py,dz=z-pz;return[Math.atan2(-dx,-dz),Math.atan2(dy,Math.hypot(dx,dz))]};
L.reveal=function(r){if(L.cine)L.endCine();const fd=document.getElementById('fade');for(const k in keys)keys[k]=false;
 if(r.view){const sv={x:P.x,y:P.y,z:P.z,yaw:P.yaw,pitch:P.pitch,sit:P.sit};L.cine={mode:'cut',t:0,dur:r.dur||2.8,sv};L.cool=Math.max(L.cool||0,4);if(fd)fd.classList.add('on');
  setTimeout(()=>{if(!L.cine)return;P.sit=null;P.x=r.view[0];P.y=r.view[1];P.ey=P.y;P.z=r.view[2];P.vy=0;const [yw,pt]=look(P.x,P.y+1.66,P.z,r.x,r.y,r.z);P.yaw=yw;P.pitch=pt;L.applyVis(true);if(fd)fd.classList.remove('on');if(r.go)r.go()},180);if(r.msg)L.ltoast(r.msg,(r.dur||2.8)*1000)}
 else{const ey=P.y+(P.sit?P.sit.seat+.86:1.66),[yw,pt]=look(P.x,ey,P.z,r.x,r.y,r.z);let d=yw-P.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));L.cine={mode:'turn',t:0,dur:r.dur||2,y0:P.yaw,p0:P.pitch,y1:P.yaw+d,p1:pt};if(r.go)r.go()}};
L.endCine=function(){const c=L.cine;if(!c)return;L.cine=null;if(c.mode==='cut'){const fd=document.getElementById('fade');if(fd)fd.classList.add('on');setTimeout(()=>{const s=c.sv;P.x=s.x;P.y=s.y;P.ey=s.y;P.z=s.z;P.yaw=s.yaw;P.pitch=s.pitch;P.vy=0;if(s.sit)P.sit=s.sit;L.applyVis(true);L.cool=1;if(fd)fd.classList.remove('on')},180)}};
addEventListener('pointerdown',()=>{if(L.cine&&L.cine.t>.3)L.endCine()},{passive:true});
const k0=L.key;L.key=function(e){if(L.cine){if((e.code==='Escape'||e.code==='Space'||e.code==='KeyE'||e.code==='Enter')&&L.cine.t>.3)L.endCine();return true}return k0(e)};
L.mapMark=function(x0,z0,x1,z1){if(!L.mapCv)return;const c=L.mapCv.getContext('2d');c.putImageData(L.mapBase,0,0);const a=L.mapXY(x0,z0),b=L.mapXY(x1,z1);c.strokeStyle=C.red;c.lineWidth=4;c.setLineDash([10,7]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([]);c.fillStyle=C.red;c.beginPath();c.arc(b[0],b[1],9,0,7);c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();L.mapTex.needsUpdate=true;L.mapMarkT=90};
let SPM2=null,OB=null;L.caseMesh=len=>caseMesh(len);function caseMesh(len){const b=new Batch(),r={faces:[],bk:new Map(),lv:'g'};into(b,()=>L.caseP(r,'x',len,3.3,5,false));const m=new T.Mesh(geoOf(b,true),toon({batch:1}));if(!SPM2){SPM2=toon({spine:1});OB=openBox(3)}r.bk.forEach(a=>{const im=new T.InstancedMesh(OB,SPM2,a.length);a.forEach((t,i)=>{im.setMatrixAt(i,t.m);im.setColorAt(i,tc.set(t.c))});im.frustumCulled=false;m.add(im)});return m}
function recess(x,z,w,ry,col){const g=new T.Group(),blk=new T.Mesh(new T.PlaneGeometry(w,3.3),new T.MeshBasicMaterial({color:'#07090a'}));blk.position.y=1.65;g.add(blk);for(let i=0;i<4;i++){const st=solo(new T.BoxGeometry(w-.3,.08,.3),col||'#5a4c3c',0);st.position.set(0,.05+i*.0,.05+i*.0);st.visible=false;g.add(st)}g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);return g}
const XC={};L.XC=XC;
L.initReveal=function(){
 {const R=L.R.fire,piv=new T.Group(),m=caseMesh(2.8);m.position.set(1.4,0,0);piv.add(m);piv.position.set(-27.4,0,16.02);scene.add(piv);R.im.push(piv);R.im.push(recess(-26,16.03,2.7,0));
  const sg=L.seg('g',-27.3,16.25,-24.7,16.25,.25);XC.fire={piv,sg,op:L.opener(e=>{piv.rotation.y=-1.45*e;sg.off=e>.6},1.4,o=>{L.sCreak(-26,16.5);L.dust(-26,.4,16.6,10)})};
  const bk=solo(new T.BoxGeometry(.1,.4,.32),'#274b7a',1);bk.position.set(-29.3,1.62,16.45);bk.rotation.z=.2;scene.add(bk);R.im.push(bk);XC.fire.book=bk;
  L.pt({x:-29.3,z:17.2,reach:2.9,label:'pull the blue book on the north shelf',btn:'Pull',use:()=>{bk.rotation.z=.7;setTimeout(()=>bk.rotation.z=.2,900);L.open(XC.fire.op,45);L.reveal({x:-26,y:1.6,z:16,dur:2.1});L.guideFor('fire-case');toast('The bookcase beside it swings open. A stair goes down.');log('You','pulled the blue book')}})}
 {const R=L.R.stacks,g=new T.Group(),m=caseMesh(3);g.add(m);g.position.set(21.48,0,-53.5);g.rotation.y=-Math.PI/2;scene.add(g);R.im.push(g);R.im.push(recess(21.47,-53.5,2.8,-Math.PI/2));
  const sg=L.seg('g',21.25,-55,21.25,-52,.25);XC.stacks={g,sg,op:L.opener(e=>{g.position.z=-53.5+3.05*e;sg.off=e>.6},1.4,o=>{L.sGrind(21,-53.5);L.dust(20.9,.3,-53.5,12)})};
  const sc=new T.Group(),arm=solo(new T.CylinderGeometry(.04,.04,.4,6),C.gold,0);arm.position.y=.2;const cnd=solo(new T.CylinderGeometry(.05,.05,.25,6),C.ivory,0);cnd.position.y=.5;sc.add(arm,cnd);sc.position.set(21.4,1.7,-50.6);scene.add(sc);R.im.push(sc);XC.stacks.sc=sc;
  L.pt({x:20.6,z:-50.6,reach:1.8,label:'twist the candle sconce',btn:'Pull',use:()=>{sc.rotation.x=.9;setTimeout(()=>sc.rotation.x=0,1000);L.open(XC.stacks.op,45);L.reveal({x:21.4,y:1.6,z:-53.5,dur:2.1});L.guideFor('stacks-case');toast('The bookcase slides aside. Steps lead down to the catacombs.');log('You','twisted the sconce')}})}
 L.REVEAL={'red-book':{x:-30.2,y:0,z:24.5},'cookbook':{x:-44.6,y:1.6,z:-74},'piano':{x:30,y:1.6,z:20},'sconce':{x:17.7,y:0,z:-64.2,view:[20.4,0,-60.4],msg:'A trapdoor opens in the East Stacks.'},'stuck-book':{x:-18,y:0,z:-57.2,view:[-20.4,0,-60.6],msg:'A trapdoor opens in the West Stacks.'},
  'green-book':{x:-12.5,y:L.YU+1.3,z:-46.5,view:[-8.6,L.YU,-46,],msg:'The catacomb portal wakes for 90 seconds.'},'vault':{x:0,y:L.YU+2.1,z:-53.4,view:[1.5,L.YU,-48.6],msg:"The Burners' vault door swings open."}};
 L.revealFor=function(id){const r=L.REVEAL[id];if(!r)return;L.reveal(Object.assign({dur:r.view?2.8:2},r));if(r.view&&id!=='vault'){const tr={sconce:[36.6,-44],'stuck-book':[3.4,-62.4],'green-book':[-16,-72.4]}[id];if(tr)L.mapMark(tr[0],tr[1],r.x,r.z)}};
 const at=new URLSearchParams(location.search).get('at'),AT={'red-book':[-30.6,22.6,1.2,0],'sconce':[35.4,-44,-1.57,0],'stuck-book':[2.4,-61.6,-2.3,0],'green-book':[-15,-71.4,-.9,0],'cookbook':[-42.4,-68.2,-1.57,0],'piano':[22.5,26.4,0,0],'fire-case':[-29.4,18.7,0,0],'stacks-case':[19.8,-50.6,-1.57,0],'vault':[6.6,-86.4,2.6,0],'tower':[35.6,-76,-.4,0],'overlook':[12,-83,0,0]};
 if(at&&AT[at]){const a=AT[at];P.x=a[0];P.z=a[1];P.yaw=a[2];P.y=a[3];P.ey=a[3];L.atId=at}};
L.updateReveal=function(dt){for(const o of OPS){if(o.hold>0&&o.p>=1){o.hold-=dt;if(o.hold<=0)o.want=0}const pv=o.p;o.p=Math.max(0,Math.min(1,o.p+(o.want?1:-1)*dt/o.dur));if(o.p!==pv)o.apply(L.ease(o.p))}
 for(const d of DUST){if(d.t<=0)continue;d.t-=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;d.s.position.set(d.x,d.y,d.z);const k=1-d.t/1.4;d.s.scale.setScalar(.4+k*1.6);d.s.material.opacity=Math.max(0,.55*(1-k));if(d.t<=0)d.s.visible=false}
 if(L.mapMarkT>0){L.mapMarkT-=dt;if(L.mapMarkT<=0&&L.mapCv){L.mapCv.getContext('2d').putImageData(L.mapBase,0,0);L.mapTex.needsUpdate=true}}
 const c=L.cine;if(c){c.t+=dt;if(c.mode==='turn'){const e=L.ease(Math.min(1,c.t/.6));P.yaw=c.y0+(c.y1-c.y0)*e;P.pitch=c.p0+(c.p1-c.p0)*e}if(c.t>=c.dur)L.endCine()}
 const lv=L.lvAt(P.x,P.z,P.y);if(lv==='g'&&!L.busy&&!L.cine&&!(L.cool>0)&&!P.sit){
  if(XC.fire&&XC.fire.op.p>.85&&Math.hypot(P.x+26,P.z-16.6)<.9){XC.fire.op.want=0;L.tp(-26,L.YU,19,Math.PI,'A hidden stair takes you down into the reading cellar.');log('You','took the stair behind the bookcase')}
  if(XC.stacks&&XC.stacks.op.p>.85&&Math.hypot(P.x-21,P.z+53.5)<1){XC.stacks.op.want=0;L.tp(17.2,L.YU,-53.5,Math.PI/2,'Steps behind the bookcase lead down into the catacomb archive.');log('You','took the steps behind the bookcase')}}};
})();
(function(){const L=window.LIB;
let G=null,mesh=null,fade=0;
function ensure(){if(mesh)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(1500*3),3));g.setAttribute('aS',new T.Float32BufferAttribute(new Float32Array(1500),1));g.setDrawRange(0,0);
 mesh=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:U.uT,uA:{value:1},uPR:U.uPR},
  vertexShader:'attribute float aS;uniform float uT;uniform float uPR;varying float vA;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);float k=fract(aS*.55-uT*1.3);vA=smoothstep(.0,.25,k)*smoothstep(1.,.55,k);gl_PointSize=(7.+9.*vA)*uPR*6./max(1.,-mv.z*.35+2.);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float uA;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;vec3 c=d<.55?mix(vec3(.86,.33,.12),vec3(1.,.86,.45),vA):vec3(.06,.16,.2);float a=(d<.55?1.:1.-smoothstep(.75,1.,d))*(.45+.55*vA)*uA;gl_FragColor=vec4(c,a);}'}));mesh.frustumCulled=false;mesh.renderOrder=7;scene.add(mesh)}
function build(pts){const g=mesh.geometry,P=g.attributes.position.array,S=g.attributes.aS.array;let n=0,s=0;for(let i=0;i<pts.length-1&&n<1500;i++){const a=pts[i],b=pts[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),m=Math.max(1,Math.round(l/.42));for(let k=0;k<m&&n<1500;k++){const t=k/m;P[n*3]=a[0]+(b[0]-a[0])*t;P[n*3+1]=a[1]+(b[1]-a[1])*t;P[n*3+2]=a[2]+(b[2]-a[2])*t;S[n]=-(s+l*t);n++}s+=l}
 g.attributes.position.needsUpdate=true;g.attributes.aS.needsUpdate=true;g.setDrawRange(0,n);g.computeBoundingSphere()}
function route(x0,z0,y0,x1,z1,y1){if(y0<-3||y1<-3||y0>5||y1>5)return[[x0,y0+.25,z0],[x1,y1+.25,z1]];const p=findPath(x0,z0,x1,z1);if(!p)return[[x0,y0+.25,z0],[x1,y1+.25,z1]];const out=[[x0,.25,z0]];for(const q of p)out.push([q.x,.25,q.z]);out.push([x1,.25,z1]);return out}
const TRIG={'red-book':[-32.4,3.38,23.1,-31.6,23.1],'sconce':[37.3,1.5,-44,36.8,-44],'stuck-book':[3.9,1.6,-62.9,3.4,-62.4],'cookbook':[-44,1.25,-68.2,-43.5,-68.2],'green-book':[-16.4,1.7,-72.8,-16,-72.4],'fire-case':[-29.3,1.62,16.45,-29.3,16.95],'stacks-case':[21.4,1.9,-50.6,20.9,-50.6],'piano':[22.5,.95,22.8,22.5,23.6]};
L.guideFor=function(id){const S=L.SEC,X=L.XC;const T0={'red-book':[-30.2,0,24.5,()=>S.T[0].open>0],'sconce':[17.7,0,-64.2,()=>S.T[1].open>0],'stuck-book':[-18,0,-57.2,()=>S.T[2].open>0],'cookbook':[-43.7,0,-74,()=>S.pantry.t>0],'piano':[29.1,0,20,()=>S.bc.t>0],
  'fire-case':[-26,0,16.9,()=>X.fire.op.want===1],'stacks-case':[20.9,0,-53.5,()=>X.stacks.op.want===1],'green-book':[-12.5,L.YU,-46.5,()=>L.wake3>0],'vault':[0,L.YU,-53.4,()=>S.vop.want===1]}[id];if(!T0)return;ensure();
 const tr=TRIG[id];G={id,x:T0[0],y:T0[1],z:T0[2],on:T0[3],t:0,lastX:null,lastZ:null,rt:0};if(T0[1]<-3&&P.y>-3){L.open(X.stacks.op,90);G.via={x:20.9,z:-53.5}}
 const tx=G.via?G.via.x:G.x,tz=G.via?G.via.z:G.z,ty=G.via?0:G.y;let pts;if(tr&&!G.via||tr&&G.via){pts=[[tr[0],tr[1],tr[2]],[tr[3],1.2,tr[4]],[tr[3],.25,tr[4]]].concat(route(tr[3],tr[4],0,tx,tz,ty).slice(1))}else pts=route(P.x,P.z,P.y,tx,tz,ty);
 build(pts);G.lastX=P.x;G.lastZ=P.z;fade=1;mesh.visible=true};
L.updateGuide=function(dt){if(!mesh)return;if(G){G.t+=dt;G.rt-=dt;const under=P.y<-3,tx=G.via&&!under?G.via.x:G.x,tz=G.via&&!under?G.via.z:G.z,ty=G.via&&!under?0:G.y;
  const sameLv=(ty<-3)===under;if(!G.on()||(sameLv&&Math.hypot(P.x-tx,P.z-tz)<2&&!(G.via&&!under))||(G.via&&!under&&Math.hypot(P.x-tx,P.z-tz)<1.5&&false)){G=null}
  else if(G.rt<=0&&!L.cine&&(Math.hypot(P.x-G.lastX,P.z-G.lastZ)>2.5||(G.via&&under&&!G.under))){G.rt=1;G.lastX=P.x;G.lastZ=P.z;if(under)G.under=true;build(route(P.x,P.z,P.y,tx,tz,ty))}}
 if(!G){fade-=dt*1.6;if(fade<=0){fade=0;mesh.visible=false}}mesh.material.uniforms.uA.value=Math.max(0,Math.min(1,fade))};
const rf=()=>{const r0=L.revealFor;L.revealFor=function(id){r0(id);L.guideFor(id)}};
const u0=L.updateReveal;L.updateReveal=function(dt){u0(dt);L.updateGuide(dt)};
const i0=L.initReveal;L.initReveal=function(){i0();rf()};
})();
