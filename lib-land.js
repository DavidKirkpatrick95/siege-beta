(function(){
const L=window.LIB;
const G=-125,SEA=-131.5,RAD=1080,CX=0,CZ=15,PW=1.7;
const LAND={sea:SEA,roads:[],towns:[],carts:[],boats:[],mills:[],wheel:null,stats:{}};
L.land=LAND;

function rand(seed){let s=seed%2147483646+1;return()=>(s=s*16807%2147483647)/2147483647}
function hs(x,z){const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)}
function vn(x,z){const ix=Math.floor(x),iz=Math.floor(z),fx=x-ix,fz=z-iz,ux=fx*fx*(3-2*fx),uz=fz*fz*(3-2*fz),a=hs(ix,iz),b=hs(ix+1,iz),c=hs(ix,iz+1),d=hs(ix+1,iz+1);return a+(b-a)*ux+(c-a)*uz+(a-b-c+d)*ux*uz}
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function smoothLine(pts,step){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],0,p[1])),false,'centripetal');const n=Math.max(2,Math.ceil(c.getLength()/step));return c.getSpacedPoints(n).map(v=>[v.x,v.z])}
function nearest(line,x,z){let best=1e18,bi=0;for(let i=0;i<line.length-1;i++){const ax=line[i][0],az=line[i][1],dx=line[i+1][0]-ax,dz=line[i+1][1]-az,l2=dx*dx+dz*dz||1;let t=((x-ax)*dx+(z-az)*dz)/l2;t=t<0?0:t>1?1:t;const qx=ax+dx*t-x,qz=az+dz*t-z,d=qx*qx+qz*qz;if(d<best){best=d;bi=i+t}}return[Math.sqrt(best),bi/(line.length-1)]}

const coast=z=>560+60*Math.sin(z*.007)+30*Math.sin(z*.019+1)-75*Math.exp(-(((z-30)/85)**2))+90*Math.exp(-(((z+200)/45)**2));
let RIVER=null;
const RIVER_AT=()=>smoothLine([[30,-1085],[50,-900],[0,-760],[-90,-620],[-200,-480],[-270,-300],[-290,-120],[-250,60],[-170,230],[-40,370],[110,420],[250,400],[360,330],[440,230],[500,150],[560,110],[680,100]],8);
const LAKE=[-540,60];
function mountainD(x,z){const rx=Math.max(-62-x,0,x-60),rz=Math.max(-81-z,0,z-112);return Math.min(Math.hypot(rx,rz),Math.max(0,Math.hypot(x,z-188)-12))}
function shape(x,z){const r=Math.hypot(x-CX,z-CZ);
 let h=G+2.2*Math.sin(x*.011+1.3)*Math.cos(z*.009)+1.6*Math.sin((x+z)*.023)+(vn(x*.012,z*.012)-.5)*3.2;
 const north=ss(-200,-700,z),west=ss(-150,-650,x);h+=ss(700,1060,r)*(6+14*Math.max(north,west*.8));
 const dp=mountainD(x,z);h+=42*Math.exp(-((dp/68)**2))+12*Math.exp(-((dp/190)**2));
 const [dr,tr]=nearest(RIVER,x,z),w=7+tr*14,kr=1-ss(w*.55,w+16,dr);h+=(SEA-5-h)*kr;
 const la=Math.atan2(z-LAKE[1],x-LAKE[0]),dl=Math.hypot((x-LAKE[0])/1.25,z-LAKE[1])/(115*(1+.12*Math.sin(la*3))),kl=1-ss(.85,1.12,dl);h+=(SEA-6-h)*kl;
 const ks=ss(-25,45,x-coast(z));h+=(SEA-9-h)*ks;
 const fN=vn(x*.008+7,z*.008-3),bank=ss(w+6,w+22,dr)*(1-kl)*(1-ks);
 const rock=ss(45,8,dp);
 const forest=Math.max(ss(.56,.68,fN),west*ss(.36,.5,fN),north*ss(.4,.54,fN))*bank*(1-rock);
 const farm=Math.max(ss(160,320,z),ss(140,300,x)*(1-ss(-200,-420,z)))*(1-west)*(1-forest)*bank;
 return{h,rock,forest,farm,dr,w,dp}}

let GRID=null;
function meshH(x,z){const g=GRID,dx=x-CX,dz=z-CZ,r=Math.min(Math.hypot(dx,dz),RAD-.01);let th=Math.atan2(dz,dx);if(th<0)th+=Math.PI*2;
 const fi=g.N*Math.pow(r/RAD,1/PW),i0=Math.floor(fi),ti=fi-i0,fj=th/(Math.PI*2)*g.M,j0=Math.floor(fj)%g.M,j1=(j0+1)%g.M,tj=fj-Math.floor(fj);
 const at=(i,j)=>i===0?g.H[0]:g.H[1+(i-1)*g.M+j];const a=at(i0,j0)+(at(i0,j1)-at(i0,j0))*tj,b=at(i0+1,j0)+(at(i0+1,j1)-at(i0+1,j0))*tj;return a+(b-a)*ti}
LAND.meshH=(x,z)=>GRID?meshH(x,z):shape(x,z).h;LAND.shape=shape;

const NOISE='float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+vec2(1.,1.)),f.x),f.y);}';
function terrain(low){const N=low?64:110,M=low?128:220,n=1+N*M,pos=new Float32Array(n*3),zz=new Float32Array(n*3),H=new Float32Array(n);
 const put1=(k,x,z)=>{const s=shape(x,z);pos[k*3]=x;pos[k*3+1]=s.h;pos[k*3+2]=z;zz[k*3]=s.rock;zz[k*3+1]=s.forest;zz[k*3+2]=s.farm;H[k]=s.h};
 put1(0,CX,CZ);for(let i=1;i<=N;i++){const r=RAD*Math.pow(i/N,PW);for(let j=0;j<M;j++){const a=j/M*Math.PI*2;put1(1+(i-1)*M+j,CX+Math.cos(a)*r,CZ+Math.sin(a)*r)}}
 const idx=[];for(let j=0;j<M;j++)idx.push(0,1+(j+1)%M,1+j);
 for(let i=1;i<N;i++)for(let j=0;j<M;j++){const a=1+(i-1)*M+j,b=1+(i-1)*M+(j+1)%M,c=1+i*M+j,d=1+i*M+(j+1)%M;idx.push(a,b,c,b,d,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('aZ',new T.BufferAttribute(zz,3));g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
 GRID={N,M,H};
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uL:U.uL,uN:{value:NIGHT?1:0},uSea:{value:SEA}},
  vertexShader:'attribute vec3 aZ;varying vec3 vZ;varying vec3 vW;varying vec3 vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normal;vZ=aZ;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform vec3 uL;uniform float uN;uniform float uSea;varying vec3 vZ;varying vec3 vW;varying vec3 vN;'+NOISE+
  'void main(){vec2 p=vW.xz;float n1=nz(p*.02),n2=nz(p*.11);vec3 grass=mix(vec3(.50,.61,.39),vec3(.60,.69,.45),n1)*(.94+.08*n2);'+
  'vec2 q=mat2(.94,.34,-.34,.94)*p/vec2(52.,38.);vec2 id=floor(q),f=fract(q);float k=hh(id);'+
  'vec3 fc=k<.2?vec3(.80,.72,.42):k<.4?vec3(.63,.71,.43):k<.6?vec3(.49,.61,.36):k<.8?vec3(.74,.64,.42):vec3(.56,.66,.40);'+
  'fc*=k>.5?.93+.07*step(.5,fract((f.x+f.y*.15)*9.)):1.;float hedge=1.-smoothstep(.02,.045,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));fc=mix(fc,vec3(.30,.42,.29),hedge*.85);'+
  'vec3 c=mix(grass,fc,smoothstep(.3,.7,vZ.z));vec3 fo=mix(vec3(.36,.50,.34),vec3(.43,.57,.38),nz(p*.05));fo*=1.-.22*smoothstep(.5,.62,nz(p*.45));c=mix(c,fo,smoothstep(.35,.65,vZ.y));'+
  'vec3 rk=mix(vec3(.42,.44,.42),vec3(.56,.55,.50),nz(p*.09));c=mix(c,rk,smoothstep(.3,.7,vZ.x));'+
  'float sand=1.-smoothstep(uSea+.4,uSea+2.6,vW.y);c=mix(c,vec3(.85,.79,.60),sand*.9);'+
  'float l=dot(normalize(vN),uL);c*=.78+.30*smoothstep(-.1,.7,l);c=mix(c,c*vec3(.30,.36,.52),uN);gl_FragColor=vec4(c,1.);}'}));
 return m}

function water(){const g=new T.CircleGeometry(RAD,96);g.rotateX(-Math.PI/2);g.translate(CX,SEA,CZ);
 return new T.Mesh(g,new T.ShaderMaterial({uniforms:{uT:U.uT,uN:{value:NIGHT?1:0}},
  vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform float uT;uniform float uN;varying vec3 vW;'+NOISE+'void main(){vec2 p=vW.xz;vec3 c=mix(vec3(.30,.55,.58),vec3(.20,.43,.49),smoothstep(350.,900.,p.x));'+
  'c+=(nz(p*.025+vec2(uT*.03,uT*.02))-.5)*.07;float g=nz(vec2(p.x*.18,p.y*.7)+vec2(uT*.3,0.));c=mix(c,mix(vec3(.98,.92,.72),vec3(.75,.82,.95),uN),smoothstep(.84,.9,g)*.55);'+
  'c=mix(c,c*vec3(.30,.36,.55),uN);gl_FragColor=vec4(c,1.);}'}))}

const ROAD_DEF=()=>[
 {w:5.5,p:[[-14,236],[34,250],[-22,268],[28,292],[0,330],[-30,370],[-10,420],[10,520],[-40,600],[-60,650],[-40,780],[20,900],[10,1070]]},
 {w:5,p:[[0,330],[120,345],[240,300],[340,200],[400,80],[430,0],[440,-30]]},
 {w:4.5,p:[[0,330],[-110,300],[-230,250],[-330,195],[-390,170]]},
 {w:4.5,p:[[-110,300],[-125,150],[-130,0],[-140,-200],[-150,-380],[-150,-560],[-210,-700],[-160,-880],[-120,-1070]]},
 {w:4,p:[[440,-30],[480,-120],[coast(-200)-45,-205]]},
 {w:3.5,p:[[120,345],[200,520],[170,720],[230,900]]},
 {w:3.5,p:[[-60,650],[-220,760],[-330,900]]},
 {w:3.5,p:[[240,300],[330,480],[420,560]]},
 {w:3.5,p:[[10,520],[130,600],[200,640]]}];
function roads(cb){const pos=[],col=[],idx=[],c0=new T.Color(NIGHT?'#6d6a5a':'#d6bd84'),c1=new T.Color(NIGHT?'#5b584b':'#c4a86f');
 for(const def of ROAD_DEF()){const pts=smoothLine(def.p,5),ys=pts.map(([x,z])=>Math.max(meshH(x,z)+1.1,SEA+3.4)),wet=pts.map(([x,z])=>meshH(x,z)<SEA+1.2);
  const road={w:def.w,pts,ys,len:0,cum:[0]};for(let i=1;i<pts.length;i++){road.len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);road.cum.push(road.len)}LAND.roads.push(road);
  const base=pos.length/3;for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l*def.w/2,nz=dx/l*def.w/2,c=(i>>2)%2?c0:c1;
   pos.push(pts[i][0]+nx,ys[i],pts[i][1]+nz,pts[i][0]-nx,ys[i],pts[i][1]-nz);col.push(c.r,c.g,c.b,c.r,c.g,c.b);if(i)idx.push(base+2*i-2,base+2*i-1,base+2*i,base+2*i-1,base+2*i+1,base+2*i)}
  let s=-1;for(let i=0;i<=pts.length;i++){const w=i<pts.length&&wet[i];if(w&&s<0)s=i;if(!w&&s>=0){bridge(cb,pts,Math.max(0,s-2),Math.min(pts.length-1,i+1),def.w);s=-1}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);
 return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}
function bridge(cb,pts,i0,i1,w){const a=pts[i0],b=pts[i1],l=Math.hypot(b[0]-a[0],b[1]-a[1])+6,ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),y=SEA+3.1;
 into(cb,()=>at((a[0]+b[0])/2,0,(a[1]+b[1])/2,ry,()=>{box(l,1.4,w+1.6,0,y-.2,0,'#b9ab8a',0);for(const sz of[-1,1])box(l,1,.5,0,y+.9,sz*(w/2+.55),C.stoneL,0);
  const n=Math.max(1,Math.round(l/14));for(let k=0;k<=n;k++)box(2.2,7,w+1.2,-l/2+l*k/n,y-4.5,0,'#a89a7a',0)}))}

const WALL=['#efe2c4','#e4d3ae','#d9c39a','#f1e9d6','#cdb48c'],ROOF=['#b5533c','#a63a2a','#3f6f73','#4d5a66','#8a4a32','#2f5a62'];
let ROOFG=null;const OCC=new Map();
const occKey=(x,z)=>Math.floor(x/10)+','+Math.floor(z/10);
function free(x,z,r){const i0=Math.floor((x-r)/10),i1=Math.floor((x+r)/10),j0=Math.floor((z-r)/10),j1=Math.floor((z+r)/10);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)if(OCC.has(i+','+j))return false;return true}
function take(x,z,r){const i0=Math.floor((x-r)/10),i1=Math.floor((x+r)/10),j0=Math.floor((z-r)/10),j1=Math.floor((z+r)/10);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)OCC.set(i+','+j,1)}
function roadNear(x,z){let best=1e9,ry=0;for(const r of LAND.roads){const [d,t]=nearest(r.pts,x,z);if(d<best){best=d;const i=Math.min(r.pts.length-2,Math.floor(t*(r.pts.length-1)));ry=Math.atan2(-(r.pts[i+1][1]-r.pts[i][1]),r.pts[i+1][0]-r.pts[i][0])}}return[best,ry]}
function okSite(x,z,r){if(Math.hypot(x-CX,z-CZ)>RAD-40)return false;const s=shape(x,z);if(s.dp<85||s.dr<s.w+10)return false;if(meshH(x,z)<SEA+1.8||meshH(x+r,z)<SEA+1.2||meshH(x-r,z)<SEA+1.2||meshH(x,z+r)<SEA+1.2||meshH(x,z-r)<SEA+1.2)return false;return true}
function house(x,z,ry,w,d,h,rnd,big){const y=meshH(x,z)-.6,wall=WALL[Math.floor(rnd()*WALL.length)],roof=ROOF[Math.floor(rnd()*ROOF.length)],rr=w/1.73*1.1;
 at(x,y,z,ry,()=>{box(w,h,d,0,h/2,0,wall,0);const g=ROOFG.clone();g.scale(rr,d*1.08,rr);put(CUR,g,roof,0,0,h+rr*.5,0,-Math.PI/2,0,0,0);
  if(!big){box(1,.9,.08,w*.25,h*.45,d/2+.02,'#3a3a32',0);box(1.1,2,.08,-w*.2,1,d/2+.02,'#55361f',0)}else box(3,3.4,.08,0,1.7,d/2+.02,'#55361f',0);
  if(rnd()<.55){box(.9,2.6,.9,w*.28,h+rr*.6,d*.2,'#8a7f6a',0);LAND.smoke.push([x+Math.cos(ry)*w*.28+Math.sin(ry)*d*.2,y+h+rr*.6+1.4,z-Math.sin(ry)*w*.28+Math.cos(ry)*d*.2])}});
 LAND.lights.push([x,y+h*.55,z])}
function town(cb,cx,cz,count,rad,seed,o={}){const rnd=rand(seed);let made=0,tries=0;LAND.towns.push({x:cx,z:cz,count});
 into(cb,()=>{while(made<count&&tries<count*40){tries++;const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*rad,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;
  const big=o.port&&rnd()<.25,w=big?10+rnd()*3:5.5+rnd()*2.5,d=big?14+rnd()*4:7+rnd()*4,h=big?7+rnd()*2:4.5+rnd()*2.5,rr=Math.max(w,d)*.62;
  const [dr,ry]=roadNear(x,z);if(dr<rr+3)continue;if(!free(x,z,rr)||!okSite(x,z,rr))continue;take(x,z,rr);house(x,z,dr<30?ry:rnd()*6.28,w,d,h,rnd,big);made++}});return made}

function church(cb,x,z){const y=meshH(x,z)-.6;take(x,z,16);into(cb,()=>at(x,y,z,.4,()=>{box(10,9,20,0,4.5,0,'#efe2c4',0);const g=ROOFG.clone();g.scale(6.4,21,6.4);put(CUR,g,'#a63a2a',0,0,9+3.2,0,-Math.PI/2,0,0,0);
 box(6,20,6,0,10,-12,'#e4d3ae',0);put(CUR,new T.ConeGeometry(4.6,12,4),'#a63a2a',0,0,26,-12,0,Math.PI/4,0,0);box(.2,3,.2,0,33,-12,C.gold,0)}))}
function lighthouse(cb,x,z){const y=meshH(x,z)-.5;take(x,z,8);into(cb,()=>{cyl(5,6.5,2,x,y+1,z,'#9a948a',0,10);for(let k=0;k<4;k++)cyl(3.4-k*.25,3.6-k*.25,6,x,y+5+k*6,z,k%2?'#a63a2a':'#f1e9d6',0,12);cyl(2.6,2.6,3,x,y+30.5,z,C.gold,0,10);put(CUR,new T.ConeGeometry(3.2,3.4,10),'#a63a2a',0,x,y+33.7,z,0,0,0,0)});LAND.beacon=[x,y+30.5,z]}
function docks(cb){const y=SEA+1.1;into(cb,()=>{for(const z of[-62,-30,2]){const x0=coast(z)-14;box(48,1,5,x0+24,y,z,'#7a4f2e',0);for(let k=0;k<5;k++)box(.8,5,.8,x0+6+k*10,y-2.6,z+2.6,'#55361f',0)}
 for(let k=0;k<3;k++){const z=-110+k*16,x=coast(z)-8;box(14,7,10,x-8,meshH(x-8,z)+3,z,'#cdb48c',0)}})}
function farmstead(cb,rnd){for(let t=0;t<60;t++){const a=rnd()*Math.PI*2,r=260+rnd()*700,x=CX+Math.cos(a)*r,z=CZ+Math.sin(a)*r,s=shape(x,z);if(s.farm<.6)continue;if(!free(x,z,14)||!okSite(x,z,12))continue;const [dr,ry]=roadNear(x,z);if(dr<14)continue;take(x,z,14);
 into(cb,()=>{house(x,z,ry,6.5,9,5,rnd,false);const bx=x+Math.cos(ry)*12,bz=z-Math.sin(ry)*12;const y=meshH(bx,bz)-.6;at(bx,y,bz,ry,()=>{box(9,6,12,0,3,0,'#8a4a32',0);const g=ROOFG.clone();g.scale(5.7,13,5.7);put(CUR,g,'#5a3a22',0,0,6+2.85,0,-Math.PI/2,0,0,0)})});return true}return false}
function windmill(cb,x,z,i){const y=meshH(x,z)-.5;take(x,z,9);into(cb,()=>{cyl(2.6,4.2,15,x,y+7.5,z,'#f1e9d6',0,10);put(CUR,new T.ConeGeometry(3.4,4.5,10),'#8a4a32',0,x,y+17.2,z,0,0,0,0)});const ry=Math.atan2(-(CZ-z),CX-x)+.6*i;LAND.mills.push({x:x+Math.cos(ry)*3.3,y:y+15.5,z:z-Math.sin(ry)*3.3,ry,a:i*.9,sp:.55+i*.12})}

function sailsMesh(n){const b=new Batch();into(b,()=>{for(let k=0;k<4;k++){const a=k*Math.PI/2;box(.35,9,.25,Math.cos(a+Math.PI/2)*4.6,Math.sin(a+Math.PI/2)*4.6,0,'#55361f',0,0,0,a);box(1.8,7.6,.12,Math.cos(a+Math.PI/2)*4.9+Math.cos(a)*1,Math.sin(a+Math.PI/2)*4.9+Math.sin(a)*1,.1,'#efe2c4',0,0,0,a)}cyl(.7,.7,.8,0,0,0,'#55361f',0,8,Math.PI/2,0,0)});
 return new T.InstancedMesh(geoOf(b,true),toon({batch:1,out:1}),Math.max(1,n))}
function cartMesh(n){const b=new Batch();into(b,()=>{box(2.8,1,1.5,0,1.1,0,'#7a4f2e',0);cyl(.75,.75,2.6,-.1,1.6,0,'#efe2c4',0,8,0,0,Math.PI/2);for(const sz of[-.8,.8])cyl(.5,.5,.18,0,.5,sz,'#3a2a1a',0,8,Math.PI/2,0,0);box(1.9,1.1,.7,2.5,1.2,0,'#6b4a30',0);box(.8,.7,.5,3.5,1.9,0,'#6b4a30',0)});
 return new T.InstancedMesh(geoOf(b,true),toon({batch:1,out:1}),Math.max(1,n))}
function boatMesh(n){const b=new Batch();into(b,()=>{box(10,1.8,3.4,0,.6,0,'#6b3f22',0);box(3,.9,3.6,-4.2,1.6,0,'#7a4f2e',0);box(2.6,1.4,2.4,-1.8,2.2,0,'#e4d3ae',0);cyl(.18,.2,9,1,5.5,0,'#3a2a1a',0,6);box(5,6.4,.15,1.2,5.6,0,'#f4ecd8',0)});
 return new T.InstancedMesh(geoOf(b,true),toon({batch:1,out:1}),Math.max(1,n))}

function trees(low){const rnd=rand(909),nP=low?700:2400,nR=low?400:1200,pine=new T.ConeGeometry(3,11,6);pine.translate(0,5.5,0);const round=new T.IcosahedronGeometry(3.6,0);round.translate(0,5.2,0);
 const mp=new T.InstancedMesh(pine,toon({out:1}),nP),mr=new T.InstancedMesh(round,toon({out:1}),nR),c=new T.Color();let ip=0,ir=0,tries=0;
 const PG=['#2f4d3c','#365a44','#2a4637','#3d6249'],RG2=['#4f7a4a','#5c8650','#46703f'],AU=['#a5543c','#b8703a','#c08a3a','#8f3f2e'];
 while((ip<nP||ir<nR)&&tries<110000){tries++;const a=rnd()*Math.PI*2,r=120+Math.sqrt(rnd())*(RAD-150),x=CX+Math.cos(a)*r,z=CZ+Math.sin(a)*r,s=shape(x,z);
  let want=s.forest>.5?.85:s.farm>.5?.035:.12;if(s.rock>.4||s.dr<s.w+6)want=0;if(rnd()>want)continue;if(OCC.has(occKey(x,z)))continue;const y=meshH(x,z);if(y<SEA+1.5||roadNear(x,z)[0]<5)continue;if(y<SEA+1.5)continue;
  const sc=.75+rnd()*.6,isP=s.forest>.5?rnd()<.65:rnd()<.3;dummy.position.set(x,y-.4,z);dummy.rotation.set(0,rnd()*6.28,0);dummy.scale.set(sc,sc*(.85+rnd()*.4),sc);dummy.updateMatrix();
  const west=ss(-200,-520,x)*ss(.55,.75,vn(x*.035/1+3,z*.035+3));
  if(isP&&ip<nP){mp.setMatrixAt(ip,dummy.matrix);mp.setColorAt(ip,c.set(PG[Math.floor(rnd()*PG.length)]));ip++}
  else if(!isP&&ir<nR){mr.setMatrixAt(ir,dummy.matrix);mr.setColorAt(ir,c.set(rnd()<west*.9?AU[Math.floor(rnd()*AU.length)]:RG2[Math.floor(rnd()*RG2.length)]));ir++}}
 mp.count=ip;mr.count=ir;LAND.stats.trees=ip+ir;return[mp,mr]}

function smokeMesh(){const src=LAND.smoke,per=3,pos=new Float32Array(src.length*per*3),ph=new Float32Array(src.length*per);src.forEach((s,i)=>{for(let k=0;k<per;k++){const j=i*per+k;pos[j*3]=s[0];pos[j*3+1]=s[1];pos[j*3+2]=s[2];ph[j]=k/per+hs(i,k)*.2}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('aP',new T.BufferAttribute(ph,1));
 const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:U.uT,uPR:{value:renderer.getPixelRatio()},uC:{value:new T.Color(NIGHT?'#6a7488':'#efe9dc')}},
  vertexShader:'uniform float uT;uniform float uPR;attribute float aP;varying float vA;void main(){float t=fract(uT*.07+aP);vec3 p=position+vec3(t*7.,t*15.,t*2.5);vA=(1.-t)*smoothstep(0.,.15,t);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(5.+t*10.)*uPR*300./max(1.,-mv.z);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform vec3 uC;varying float vA;void main(){float a=smoothstep(.5,.15,length(gl_PointCoord-.5))*vA*.6;if(a<.01)discard;gl_FragColor=vec4(uC,a);}'}));m.frustumCulled=false;return m}
function windowLights(){const src=LAND.lights,pos=new Float32Array(src.length*3);src.forEach((s,i)=>{pos[i*3]=s[0];pos[i*3+1]=s[1];pos[i*3+2]=s[2]});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));
 const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uPR:{value:renderer.getPixelRatio()}},
  vertexShader:'uniform float uPR;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=max(2.5,900./max(1.,-mv.z))*uPR;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'void main(){float a=smoothstep(.5,.0,length(gl_PointCoord-.5));gl_FragColor=vec4(vec3(1.,.78,.42)*a,a);}'}));m.frustumCulled=false;return m}
function build(){if(new URLSearchParams(location.search).get('land')==='0')return;const low=L.tier==='low',t0=performance.now();RIVER=RIVER_AT();OCC.clear();LAND.smoke=[];LAND.lights=[];
 ROOFG=new T.CylinderGeometry(1,1,1,3,1);
 const add=m=>{m.visible=!!L.pd;scene.add(m);L.PANO.push(m);return m};
 add(terrain(low));add(water());
 const cb=new Batch();add(roads(cb));
 const portX=440,portZ=-30;
 church(cb,-50,650);
 LAND.stats.houses=town(cb,portX,portZ,low?26:64,80,11,{port:true})+town(cb,40,345,low?12:26,48,12)+town(cb,-50,650,low?14:34,58,13)+town(cb,-150,-560,low?10:22,44,14)+town(cb,-390,170,low?6:14,34,15);
 docks(cb);lighthouse(cb,coast(-205)-28,-205);
 const fr=rand(303);let fs=0;for(let k=0;k<(low?9:22);k++)if(farmstead(cb,fr))fs++;LAND.stats.farms=fs;
 const WM=[[180,600],[300,470],[-180,720],[90,700]];WM.slice(0,low?2:4).forEach(([x,z],i)=>windmill(cb,x,z,i));
 {const t=nearest(RIVER,-150,-560)[1],i=Math.round(t*(RIVER.length-1)),p=RIVER[i],q=RIVER[Math.min(RIVER.length-1,i+1)],ang=Math.atan2(q[1]-p[1],q[0]-p[0]),w=7+t*14,wx=p[0]+Math.cos(ang+Math.PI/2)*(w*.7),wz=p[1]+Math.sin(ang+Math.PI/2)*(w*.7);
  const wb=new Batch();into(wb,()=>{cyl(4.2,4.2,1.6,0,0,0,'#6b4a30',0,14,Math.PI/2,0,0);for(let k=0;k<8;k++){const a=k*Math.PI/4;box(.5,2.4,2,Math.cos(a)*4.2,Math.sin(a)*4.2,0,'#55361f',0,0,0,a)}});
  const wm=new T.Mesh(geoOf(wb,true),toon({batch:1,out:1}));wm.position.set(wx,SEA+2.6,wz);wm.rotation.y=-ang;LAND.wheel=wm;add(wm)}
 add(new T.Mesh(geoOf(cb,true),toon({batch:1,out:1})));
 trees(low).forEach(add);
 const sm=sailsMesh(LAND.mills.length);LAND.sails=sm;add(sm);
 const nc=low?7:16,cm=cartMesh(nc),cr=rand(77);for(let i=0;i<nc;i++){const r=LAND.roads[i%LAND.roads.length];LAND.carts.push({r,s:cr()*r.len,v:(cr()<.5?-1:1)*(2.2+cr()*1.6)})}LAND.cartMesh=cm;add(cm);
 const nb=low?6:13,bm=boatMesh(nb+(low?2:4)),br=rand(88);for(let i=0;i<nb;i++){const off=i%3;LAND.boats.push(off===0?{k:'bay',cx:640,cz:-20,rx:55+br()*30,rz:80+br()*40,a:br()*6.28,v:.05+br()*.04}:{k:'sea',cx:760+br()*80,cz:(br()-.5)*560,rx:60+br()*60,rz:50+br()*50,a:br()*6.28,v:(br()<.5?-1:1)*(.025+br()*.02)})}
 for(let i=0;i<(low?2:4);i++)LAND.boats.push({k:'river',s:.55+br()*.35,v:(br()<.5?-1:1)*(.006+br()*.004)});LAND.boatMesh=bm;add(bm);
 if(LAND.smoke.length)add(smokeMesh());if(NIGHT&&LAND.lights.length)add(windowLights());
 if(L.PSHIPS)L.PSHIPS.forEach(s=>{s.y=SEA+.2});
 LAND.stats.ms=Math.round(performance.now()-t0);LAND.stats.carts=nc;LAND.stats.boats=LAND.boats.length;LAND.stats.mills=LAND.mills.length}

const _p=[0,0,0];
function roadAt(r,s){const c=r.cum;let lo=0,hi=c.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(c[m]<=s)lo=m;else hi=m}const t=(s-c[lo])/((c[hi]-c[lo])||1),a=r.pts[lo],b=r.pts[hi];_p[0]=a[0]+(b[0]-a[0])*t;_p[2]=a[1]+(b[1]-a[1])*t;_p[1]=r.ys[lo]+(r.ys[hi]-r.ys[lo])*t;return Math.atan2(-(b[1]-a[1]),b[0]-a[0])}
function step(dt){if(!L.pd||!LAND.cartMesh)return;
 LAND.carts.forEach((c,i)=>{c.s+=c.v*dt;if(c.s<0){c.s=0;c.v=-c.v}if(c.s>c.r.len){c.s=c.r.len;c.v=-c.v}const ry=roadAt(c.r,c.s);dummy.position.set(_p[0],_p[1]-.9,_p[2]);dummy.rotation.set(0,ry+(c.v<0?Math.PI:0),0);dummy.scale.setScalar(1.5);dummy.updateMatrix();LAND.cartMesh.setMatrixAt(i,dummy.matrix)});LAND.cartMesh.instanceMatrix.needsUpdate=true;
 LAND.boats.forEach((b,i)=>{let x,z,ry;if(b.k==='river'){b.s+=b.v*dt;if(b.s<.5||b.s>.93){b.v=-b.v;b.s=Math.max(.5,Math.min(.93,b.s))}const f=b.s*(RIVER.length-1),j=Math.floor(f),p=RIVER[j],q=RIVER[j+1]||p,t=f-j;x=p[0]+(q[0]-p[0])*t;z=p[1]+(q[1]-p[1])*t;ry=Math.atan2(-(q[1]-p[1]),q[0]-p[0])+(b.v<0?Math.PI:0);dummy.scale.setScalar(.8)}
  else{b.a+=b.v*dt;x=b.cx+Math.cos(b.a)*b.rx;z=b.cz+Math.sin(b.a)*b.rz;const dx=-Math.sin(b.a)*b.rx*Math.sign(b.v),dz=Math.cos(b.a)*b.rz*Math.sign(b.v);ry=Math.atan2(-dz,dx);dummy.scale.setScalar(b.k==='sea'?2.2:1.6)}
  dummy.position.set(x,SEA+.1+Math.sin(tt*.9+i)*.15,z);dummy.rotation.set(0,ry,Math.sin(tt*.8+i)*.05);dummy.updateMatrix();LAND.boatMesh.setMatrixAt(i,dummy.matrix)});LAND.boatMesh.instanceMatrix.needsUpdate=true;
 LAND.mills.forEach((m,i)=>{m.a+=m.sp*dt;dummy.position.set(m.x,m.y,m.z);dummy.rotation.set(0,m.ry,m.a);dummy.scale.setScalar(1);dummy.updateMatrix();LAND.sails.setMatrixAt(i,dummy.matrix)});LAND.sails.instanceMatrix.needsUpdate=true;
 if(LAND.wheel)LAND.wheel.rotation.z-=dt*.8}

const b0=L.build;L.build=function(){b0.apply(this,arguments);try{build()}catch(e){console.warn('The land below did not build',e)}};
const u0=L.update;L.update=function(dt){u0(dt);step(Math.min(dt,.05))};
})();
