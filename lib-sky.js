(function(){
const L=window.LIB;
const INK='vec3(.059,.165,.2)';
const NB={high:12,mid:10,low:6},NC={high:24,mid:16,low:10};
const RC=new THREE.Vector3(452,384,339),FOC=new THREE.Vector3(8,24,-14),RW=300,RH=520,ROLL=-.87,MS=2.1;
const SV=`attribute vec3 aCol;attribute float aMat;
#ifdef BAL
attribute vec3 aC1;attribute vec3 aC2;attribute vec2 aSt;varying vec3 vC1;varying vec3 vC2;varying vec2 vSt;
#endif
varying vec3 vN;varying vec3 vW;varying vec3 vC;varying vec3 vP;varying float vM;
void main(){mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=modelMatrix*instanceMatrix;
#endif
vec4 w=m*vec4(position,1.);vN=normalize((m*vec4(normal,0.)).xyz);vW=w.xyz;vC=aCol;vM=aMat;vP=position;
#ifdef BAL
vC1=aC1;vC2=aC2;vSt=aSt;
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`;
const SF=`uniform vec3 uL;uniform vec3 uHz;uniform float uHzK;uniform float uNt;uniform vec4 uPl;uniform float uPR;
#ifdef BAL
varying vec3 vC1;varying vec3 vC2;varying vec2 vSt;
#endif
varying vec3 vN;varying vec3 vW;varying vec3 vC;varying vec3 vP;varying float vM;
void main(){
#ifdef CLIP
if(dot(uPl.xyz,vW)+uPl.w<0.)discard;
#endif
vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float dist=distance(vW,cameraPosition);vec3 c=vC;float nr=1.-smoothstep(40.,170.,dist);
#ifdef BAL
if(vM<.5){float g=(atan(vP.x,vP.z)/6.2832+.5)*vSt.x;float k;
 if(vSt.y<.5)k=mod(floor(g),2.);else if(vSt.y<1.5)k=mod(floor(vP.y*2.4),2.);else k=mod(floor(g+vP.y*1.6)+floor(g-vP.y*1.6),2.);
 c=mix(vC1,vC2,k);if(vP.y>.42&&vP.y<.54)c=vec3(.85,.64,.255);
 float sm=min(fract(g),1.-fract(g));c=mix(c,${INK},step(sm,.03)*.55*nr*step(.2,vP.y));}
#endif
float nl=dot(n,uL);float b=nl>.35?1.:nl>-.2?.82:.64;c*=b;
vec2 f=gl_FragCoord.xy/uPR;if(nl<=-.2)c=mix(c,${INK},.28*step(.6,fract((f.x+f.y)/5.))*nr);
c=mix(c,c*vec3(.42,.5,.72),uNt);c=mix(c,uHz,smoothstep(60.,1100.,dist)*uHzK);gl_FragColor=vec4(c,1.);}`;
const OV=`attribute vec3 aON;uniform float uOW;varying vec3 vW;void main(){mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=modelMatrix*instanceMatrix;
#endif
vec4 w=m*vec4(position,1.);vec3 n=normalize((m*vec4(aON,0.)).xyz);float d=distance(w.xyz,cameraPosition);w.xyz+=n*d*uOW;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const OF=`uniform vec3 uHz;uniform float uHzK;uniform vec4 uPl;varying vec3 vW;void main(){
#ifdef CLIP
if(dot(uPl.xyz,vW)+uPl.w<0.)discard;
#endif
gl_FragColor=vec4(mix(${INK},uHz,smoothstep(60.,1100.,distance(vW,cameraPosition))*uHzK),1.);}`;
const CV=`attribute vec4 aA;attribute vec4 aB;uniform float uT;uniform vec3 uCen;uniform float uPx;varying vec2 vQ;varying vec2 vI;varying float vD;varying float vLw;
void main(){float a=aA.x+uT*aB.x;vec3 c=vec3(uCen.x+cos(a)*aA.y,aA.z,uCen.z+sin(a)*aA.y);vec2 dr=normalize(uCen.xz-c.xz);vec3 rt=vec3(-dr.y,0.,dr.x);float s=aA.w;
vec3 w=c+rt*(position.x*s*aB.z)+vec3(0.,position.y*s,0.);vQ=vec2(position.x*aB.z,position.y)*2.;vI=aB.zy;float d=distance(w,cameraPosition);vD=d;vLw=clamp(d*uPx/s*2.,.006,.09);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const CF=`uniform vec3 uHz;uniform float uNt;varying vec2 vQ;varying vec2 vI;varying float vD;varying float vLw;
float h1(float n){return fract(sin(n)*43758.5453);}
void main(){vec2 p=vQ;float as=vI.x,sd=vI.y;float d=1e3;
for(int i=0;i<5;i++){float t=(float(i)+.5)/5.;float r=(.42+.3*h1(sd*7.1+float(i)*3.3))*(1.-1.05*abs(t-.5));float cx=mix(-.68,.68,t)*as+(h1(sd+float(i))-.5)*.2;d=min(d,length(p-vec2(cx,-.36+r*.72))-r);}
d=max(d,-(p.y+.36));if(d>vLw)discard;
vec3 iv=vec3(.957,.925,.847),sh=vec3(.79,.83,.76);float ub=-.12+.07*sin(p.x*3.1+sd*5.);vec3 c=p.y<ub?sh:iv;
float near=1.-smoothstep(200.,700.,vD);if(abs(p.y-ub)<vLw*.5&&d<-vLw)c=mix(c,${INK},.35*near);
if(abs(d+.13)<vLw*.55&&p.y>ub)c=mix(c,${INK},.4*near);if(d>-vLw)c=${INK};
c=mix(c,c*vec3(.42,.5,.72),uNt);c=mix(c,uHz,smoothstep(150.,1100.,vD)*.5);gl_FragColor=vec4(c,1.);}`;
const RV='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const RF=`uniform float uT;uniform float uNt;varying vec2 vU;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec2 p=(vU-.5)*2.;float y=p.y;float cx=.12*sin(y*3.1+.4)+.05*sin(y*7.7);float yy=y/.9;float env=pow(max(0.,1.-yy*yy),.75);
float j1=abs(fract(y*4.3+.2)-.5)*2.,j2=abs(fract(y*9.1)-.5)*2.;float hw=env*(.34+.1*j1+.05*j2)*(1.+.035*sin(uT*1.6));float xl=p.x-cx;float d=abs(xl)-hw;
float tip=smoothstep(1.,.78,abs(y));if(d>.3*tip)discard;vec3 col;float a=1.;
if(d<0.){float r=length(vec2(xl*2.2,y));float an=atan(y,xl);float s=sin(an*3.+r*9.-uT*1.4)+.6*sin(r*17.-uT*2.3+an);float k=floor(clamp(s*.3+.5,0.,.99)*3.)/2.;
 col=mix(vec3(.06,.025,.15),vec3(.3,.11,.48),k);col=mix(col,vec3(.6,.34,.86),smoothstep(.4,0.,r)*.7);
 vec2 sv=vec2(xl*.58,y)*34.;float st=hs(floor(sv));col=mix(col,vec3(.96,.9,1.),step(.9,st)*step(length(fract(sv)-.5),.2)*(.55+.45*sin(uT*3.+st*60.)));
 col=mix(col,vec3(.74,.45,1.),smoothstep(-.09,-.015,d));col=mix(col,vec3(.98,.88,1.),smoothstep(-.03,-.004,d));}
else if(d<.018){col=${INK};}
else{float g=1.-(d-.018)/(.3*tip-.018);g=clamp(g,0.,1.);g=floor(g*g*4.+.5)/4.;col=mix(vec3(.55,.24,.86),vec3(.8,.55,1.),g);a=g*.6*(.86+.14*sin(uT*2.1+y*3.))*tip;}
col=mix(col,col*vec3(.8,.75,1.05),uNt*.3);gl_FragColor=vec4(col,a);}`;
let G=null;
const _o=new THREE.Object3D(),_v=new THREE.Vector3(),_q=new THREE.Quaternion(),_qa=new THREE.Quaternion(),_qb=new THREE.Quaternion(),_qi=new THREE.Quaternion(),_e=new THREE.Euler();
function mats(o){const hz=new T.Color(NIGHT?'#1b3346':'#cbd3b8');const u={uL:{value:o.l||U.uL.value},uHz:{value:hz},uHzK:{value:o.hz==null?.55:o.hz},uNt:{value:NIGHT?1:0},uPl:{value:o.pl||new T.Vector4(0,1,0,1e6)},uPR:U.uPR,uOW:{value:o.ow||.0024}};
 const d={};if(o.bal)d.BAL=1;if(o.clip)d.CLIP=1;
 return[new T.ShaderMaterial({defines:d,uniforms:u,vertexShader:SV,fragmentShader:SF}),new T.ShaderMaterial({defines:o.clip?{CLIP:1}:{},uniforms:u,vertexShader:OV,fragmentShader:OF,side:T.BackSide})]}
function balloonGeo(){const b=new Batch();const pr=[[.2,0],[.3,.14],[.52,.48],[.8,.94],[.97,1.42],[1,1.8],[.95,2.16],[.8,2.46],[.55,2.68],[.28,2.8],[.001,2.84]].map(q=>new T.Vector2(q[0],q[1]));
 put(b,new T.LatheGeometry(pr,18),'#ffffff',0,0,0,0,0,0,0,0);put(b,new T.CylinderGeometry(.21,.17,.16,12,1,true),C.red,3,0,-.06,0,0,0,0,0);
 put(b,new T.BoxGeometry(.46,.34,.46),C.wood,1,0,-1.06,0,0,0,0,1);put(b,new T.BoxGeometry(.52,.07,.52),C.woodD,1,0,-.88,0,0,0,0,1);
 for(const [sx,sz] of[[1,1],[1,-1],[-1,1],[-1,-1]])put(b,new T.CylinderGeometry(.016,.016,.86,3),C.ink,2,sx*.19,-.45,sz*.19,0,0,0,0);
 put(b,new T.CylinderGeometry(.07,.09,.12,6),C.gold,3,0,-.5,0,0,0,0,0);for(const sx of[-1,1])put(b,new T.SphereGeometry(.07,6,4),'#c9b98a',4,sx*.27,-1.02,0,0,0,0,0);
 return geoOf(b,true)}
const PAIRS=[['#a63a2a','#efe2c4'],['#1f5a66','#d9a441'],['#274b7a','#efe2c4'],['#d9a441','#a63a2a'],['#efe2c4','#2f6b55'],['#8fa77a','#efe2c4'],['#5e1150','#d9a441'],['#1f5a66','#efe2c4'],['#a63a2a','#d9a441'],['#efe2c4','#274b7a'],['#2f6b55','#d9a441'],['#d9a441','#1f5a66']];
const BAL=[[6,64,20,10,13,3.4,.03,0],[42,-10,10,22,16,3.4,-.028,1.4],[34,-112,14,9,30,3.2,.034,3],
 [0,-10,170,170,58,6,.006,.6],[0,-10,135,120,40,5,-.008,2.6],[0,-10,230,230,84,7,.005,4.1],[0,-10,290,260,112,8,-.004,5.3],
 [0,-10,560,560,70,10,.0018,.3],[0,-10,700,700,120,12,-.0014,1.9],[0,-10,620,620,42,9,.0016,3.6],[0,-10,780,780,160,13,.0012,5],[0,-10,500,500,96,9,-.002,2.2]];
function buildBalloons(){const g=balloonGeo(),n=BAL.length,c1=[],c2=[],st=[];
 for(let i=0;i<n;i++){const p=PAIRS[i%PAIRS.length],a=new T.Color(p[0]),b=new T.Color(p[1]);c1.push(a.r,a.g,a.b);c2.push(b.r,b.g,b.b);st.push([8,10,12,6][i%4],i%3)}
 g.setAttribute('aC1',new T.InstancedBufferAttribute(new Float32Array(c1),3));g.setAttribute('aC2',new T.InstancedBufferAttribute(new Float32Array(c2),3));g.setAttribute('aSt',new T.InstancedBufferAttribute(new Float32Array(st),2));
 const [fm,om]=mats({bal:1,hz:.5}),m=new T.InstancedMesh(g,fm,n);m.frustumCulled=false;G.root.add(m);G.bal=m;
 if(L.tier!=='low'){const o=new T.InstancedMesh(g,om,n);o.instanceMatrix=m.instanceMatrix;o.frustumCulled=false;G.root.add(o);G.balO=o}}
function updateBalloons(){const n=Math.min(BAL.length,NB[L.tier]||NB.low),m=G.bal;m.count=n;if(G.balO)G.balO.count=n;
 for(let i=0;i<n;i++){const q=BAL[i],a=q[7]+tt*q[6],s=q[5];_o.position.set(q[0]+Math.cos(a)*q[2],q[4]+Math.sin(tt*.42+i*1.7)*.18*s,q[1]+Math.sin(a)*q[3]);
  _o.rotation.set(Math.sin(tt*.5+i)*.035,i*.9+tt*.04*(i%2?1:-1),Math.sin(tt*.37+i*2.1)*.04);_o.scale.setScalar(s);_o.updateMatrix();m.setMatrixAt(i,_o.matrix)}
 m.instanceMatrix.needsUpdate=true}
function buildClouds(){const n=NC.high;let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;const A=[],B=[];
 for(let i=0;i<n;i++){const lay=i%3,rad=lay===0?150+r()*130:lay===1?330+r()*220:650+r()*300,y=lay===0?52+r()*40:lay===1?75+r()*110:70+r()*200,sz=lay===0?24+r()*20:lay===1?50+r()*40:80+r()*70;
  A.push(r()*Math.PI*2,rad,y,sz);B.push((1.6+r()*1.4)/rad*(r()<.25?-1:1),1+r()*20,1.6+r()*.9,lay)}
 const q=new T.PlaneGeometry(1,1),g=new T.InstancedBufferGeometry();g.index=q.index;g.setAttribute('position',q.attributes.position);
 g.setAttribute('aA',new T.InstancedBufferAttribute(new Float32Array(A),4));g.setAttribute('aB',new T.InstancedBufferAttribute(new Float32Array(B),4));g.instanceCount=n;
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uT:U.uT,uCen:{value:new T.Vector3(0,0,-14)},uPx:{value:.0026},uHz:{value:new T.Color(NIGHT?'#1b3346':'#cbd3b8')},uNt:{value:NIGHT?1:0}},vertexShader:CV,fragmentShader:CF,side:T.DoubleSide}));
 m.frustumCulled=false;G.root.add(m);G.cl=m}
function buildRip(){const grp=new T.Group();grp.position.copy(RC);grp.lookAt(FOC);G.root.add(grp);G.rip=grp;
 const m=new T.Mesh(new T.PlaneGeometry(RW,RH),new T.ShaderMaterial({uniforms:{uT:U.uT,uNt:{value:NIGHT?1:0}},vertexShader:RV,fragmentShader:RF,transparent:true,depthWrite:false,side:T.DoubleSide}));m.rotation.z=ROLL;grp.add(m);G.ripM=m;
 grp.updateMatrixWorld(true);const nrm=new T.Vector3(0,0,1).applyQuaternion(grp.quaternion),pl=new T.Vector4(nrm.x,nrm.y,nrm.z,-nrm.dot(RC)-.5);
 const lt=new T.Vector3().subVectors(FOC,RC).normalize().multiplyScalar(.8).add(new T.Vector3(0,.75,0)).normalize();
 const [fm,om]=mats({clip:1,pl,l:lt,hz:.32,ow:.0021});
 const mk=(fn,par)=>{const b=new Batch();fn(b);const g=geoOf(b,true),o=new T.Group(),a=new T.Mesh(g,fm),k=new T.Mesh(g,om);a.frustumCulled=false;k.frustumCulled=false;o.add(a);o.add(k);par.add(o);return o};
 const mon=new T.Group();mon.scale.setScalar(MS);grp.add(mon);mon.visible=false;G.mon=mon;
 const SK='#8fa77a',SKD='#5f7a55',IV='#efe2c4';
 const P0=(b,geo,col,x,y,z,rx,ry,rz)=>put(b,geo,col,0,x,y,z,rx,ry,rz,0);
 const sp=(r,sx,sy,sz,w,h)=>{const g=new T.SphereGeometry(r,w||14,h||10);g.scale(sx,sy,sz);return g};
 const head=mk(b=>{P0(b,sp(24,1,.92,.95,18,12),SK,0,0,0);P0(b,sp(20,1.08,.34,.62),SKD,0,10,11);P0(b,new T.TorusGeometry(11.6,2.6,6,18),SKD,0,1,16.5);
  for(const sx of[-1,1]){P0(b,new T.ConeGeometry(3.4,12,7),IV,sx*13,20,2,0,0,-sx*.45);P0(b,new T.ConeGeometry(4.2,11,6),SK,sx*24,3,-2,0,0,-sx*1.25);P0(b,sp(2.6,1.3,.6,.4,8,6),'#c46a5a',sx*13,-6.5,18.6);P0(b,new T.ConeGeometry(1.9,6,6),IV,sx*6,-10.5,20.6,-.2,0,0)}
  P0(b,sp(9,1.35,.32,.4,12,6),C.ink,0,-13,19.5);P0(b,sp(1.6,1,1,1,6,5),SKD,-9,-1,21.5);P0(b,sp(1.2,1,1,1,6,5),SKD,10,-15,18.6)},mon);
 const eye=mk(b=>{P0(b,sp(11,1,1,1,18,12),'#f4ecd8',0,0,0)},head);{const b=new Batch();P0(b,sp(6.2,1,1,.3,18,8),C.gold,0,0,9.9);P0(b,sp(4.6,1,1,.22,16,8),C.teal,0,0,11.2);P0(b,sp(2.8,1,1,.18,14,6),C.ink,0,0,12.1);P0(b,sp(1.1,1,1,.3,8,4),'#ffffff',1.9,2,12.9);const a=new T.Mesh(geoOf(b,true),fm);a.frustumCulled=false;eye.add(a)}eye.position.set(0,1,17);
 const arm=mk(b=>{P0(b,new T.CylinderGeometry(5,6.4,46,9),SK,0,0,23,Math.PI/2,0,0);P0(b,sp(7.6,1.25,.62,1,12,8),SK,0,0,49);
  for(let i=0;i<4;i++){const x=-6.6+i*4.4,l=i===0||i===3?7:8.5;P0(b,new T.CylinderGeometry(1.7,2,l,6),SK,x,-1.4-l*.28,53.5+l*.38,Math.PI/2+.75,0,0);P0(b,new T.ConeGeometry(1.4,5,6),IV,x,-3.2-l*.62,55.5+l*.6,Math.PI*.98,0,0)}
  P0(b,new T.CylinderGeometry(1.8,2.1,6,6),SK,9.2,1,47,Math.PI/2,0,-.9);P0(b,new T.ConeGeometry(1.3,4,6),IV,12.6,3.1,48.5,0,0,-1.6)},mon);
 head.userData.base=new T.Vector3(2,2,0);arm.userData.base=new T.Vector3(-32,-27,-20);arm.userData.dir=new T.Vector3(.35,-.25,.9).normalize();arm.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),arm.userData.dir);arm.userData.q0=arm.quaternion.clone();
 G.head=head;G.eye=eye;G.arm=arm;G.ph=-1;G.wait=3+Math.random()*3;G.t=0}
const ease=t=>t<=0?0:t>=1?1:1-Math.pow(1-t,3),back=t=>{t=Math.min(1,Math.max(0,t));const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const PEEK=4.2;
function growl(){if(!L.noise||!L.note)return;const v=.6;L.noise(0,2.6,170,70,.045*v,1.3);L.note(65.4,0,3,.22*v);L.note(97.9,.3,2.4,.12*v)}
const SEEV=new THREE.Vector3();
function seen(){const m=G.rip.children[0];if(m&&!m.userData.watch){m.userData.watch=1;m.onBeforeRender=(r,sc,c)=>{G.rip.getWorldPosition(SEEV).project(c);if(SEEV.z<1&&Math.abs(SEEV.x)<.85&&Math.abs(SEEV.y)<.85)G.seenAt=performance.now()}}return performance.now()-(G.seenAt||-1e9)<250}
function updateMonster(dt){if(G.ph<0){G.wait-=dt;if(G.wait<=0){G.ph=0;G.t=0;G.heard=false}G.mon.visible=false;return}
 if(!G.heard&&G.ph===0&&L.pv&&seen()){G.heard=true;growl()}
 G.t+=dt*.5;const t=G.t;if(t>=PEEK){G.ph=-1;G.wait=2+Math.random()*20;G.mon.visible=false;return}
 G.mon.visible=true;const out=t<3.4?back(t/.9):1-ease((t-3.4)/.7),ao=t<3.4?back((t-.25)/.9):1-ease((t-3.3)/.7);
 const hb=G.head.userData.base;G.head.position.set(hb.x+Math.sin(t*1.3)*1.5,hb.y+Math.sin(t*2.1)*1.2,-52+out*(hb.z+70));
 const ab=G.arm.userData.base,ad=G.arm.userData.dir,k=(ao-1)*58;G.arm.position.set(ab.x+ad.x*k,ab.y+ad.y*k,ab.z+ad.z*k);
 _e.set(Math.sin(t*3.1)*.06,Math.sin(t*2.3)*.05,0);_q.setFromEuler(_e);G.arm.quaternion.copy(G.arm.userData.q0).multiply(_q);
 G.head.quaternion.identity();G.mon.updateMatrixWorld(true);G.head.lookAt(cam.position);G.head.quaternion.slerp(_qi,.6);_e.set(0,0,Math.sin(t*1.7)*.08);_q.setFromEuler(_e);G.head.quaternion.multiply(_q);
 G.head.updateMatrixWorld(true);G.eye.lookAt(cam.position);_qb.copy(G.eye.quaternion);_e.set(.35+Math.sin(t*5)*.1,Math.sin(t*2.6)*.7,0);_qa.setFromEuler(_e);
 const lk=ease((t-1)/.45);G.eye.quaternion.copy(_qa).slerp(_qb,lk);
 const bl=t>1.85&&t<2.07?1-Math.sin((t-1.85)/.22*Math.PI)*.92:t>2.95&&t<3.12?1-Math.sin((t-2.95)/.17*Math.PI)*.92:1;G.eye.scale.set(1,bl,1)}
L.SKY={get root(){return G&&G.root},peek(sec){if(!G)return;G.ph=0;G.t=sec||0},rest(sec){if(!G)return;G.ph=-1;G.wait=sec||0;G.mon.visible=false},info(){return G?{balloons:G.bal.count,clouds:G.cl.geometry.instanceCount,monster:G.mon.visible,phase:G.ph,t:G.t}:null}};
function build(){G={root:new T.Group()};scene.add(G.root);buildClouds();buildBalloons();buildRip();
 G.root.traverse(o=>{if(o.isMesh&&typeof NOMIRROR!=='undefined')NOMIRROR.push(o)})}
function update(dt){if(!G)return;const on=!!L.pv&&!!L.sd&&!L.under;G.root.visible=on;updateMonster(dt||0);if(!on)return;
 G.cl.geometry.instanceCount=Math.min(NC.high,NC[L.tier]||NC.low);G.cl.material.uniforms.uPx.value=2.2/Math.max(200,innerHeight);updateBalloons()}
const bo=L.buildOut;L.buildOut=function(){bo.apply(this,arguments);build()};
const uo=L.updateOut;L.updateOut=function(dt){uo.apply(this,arguments);update(dt)};
})();
