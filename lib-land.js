(function(){
const L=window.LIB;
const G=-125,SEA=-131.5,RAD=1080,FAR=3000,SEAR=6440,CX=0,CZ=15,PW=1.7;
const FLATS=[[40,345,62,-124],[-50,650,100,-123],[-150,-560,95,-123.5],[-390,170,52,-124],[186,324,62,-124.5]];
const TORS=[[-430,-330,80,58],[300,-470,95,44],[-620,520,110,66],[130,860,90,38]];
const PORT={qx:512,x0:400,z0:-138,z1:48,y:SEA+3};
const LAND={sea:SEA,far:FAR,rad:RAD,flats:FLATS,port:PORT,roads:[],towns:[],carts:[],boats:[],mills:[],wheel:null,stats:{}};
L.land=LAND;
const FORESTS=[{id:'blackpine',name:'The Blackpine',x:-480,z:-420,r:110,k:0,n:1000,sx:24,sz:-16},{id:'birchlight',name:'The Birchlight',x:250,z:-330,r:110,k:1,n:320,sx:-20,sz:18},{id:'oldoaks',name:'The Old Oaks',x:-260,z:430,r:115,k:2,n:430,sx:26,sz:10},{id:'drowned',name:'The Drowned Wood',x:330,z:560,r:95,k:3,n:180,sx:-12,sz:-20},{id:'tallwood',name:'The Tallwood',x:-600,z:300,r:110,k:4,n:150,sx:18,sz:22}];
LAND.forests=FORESTS;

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
const portK=(x,z)=>ss(358,398,x)*ss(-192,-158,z)*(1-ss(68,102,z));
LAND.portK=portK;
function mountainD(x,z){const rx=Math.max(-62-x,0,x-60),rz=Math.max(-81-z,0,z-112);return Math.min(Math.hypot(rx,rz),Math.max(0,Math.hypot(x,z-188)-12))}
function shape(x,z){const r=Math.hypot(x-CX,z-CZ);
 let h=G+2.2*Math.sin(x*.011+1.3)*Math.cos(z*.009)+1.6*Math.sin((x+z)*.023)+(vn(x*.012,z*.012)-.5)*3.2;
 const north=ss(-200,-700,z),west=ss(-150,-650,x);h+=ss(700,1060,r)*(6+14*Math.max(north,west*.8));
 const dp=mountainD(x,z);h+=42*Math.exp(-((dp/68)**2))+12*Math.exp(-((dp/190)**2));
 const [dr,tr]=nearest(RIVER,x,z),w=7+tr*14,kr=1-ss(w*.55,w+16,dr);h+=(SEA-5-h)*kr;
 const la=Math.atan2(z-LAKE[1],x-LAKE[0]),dl=Math.hypot((x-LAKE[0])/1.25,z-LAKE[1])/(115*(1+.12*Math.sin(la*3))),kl=1-ss(.85,1.12,dl);h+=(SEA-6-h)*kl;
 const ks=ss(-25,45,x-coast(z));h+=(SEA-9-h)*ks;
 const pk0=portK(x,z);let fk=0,fy=0;for(const f of FLATS){const k=ss(f[2]+70,f[2],Math.hypot(x-f[0],z-f[1]));if(k>fk){fk=k;fy=f[3]}}
 const open=ss(250,480,dp)*(1-pk0)*(1-fk)*ss(w+10,w+80,dr)*(1-kl)*(1-ss(-110,-30,x-coast(z)));
 const hill=(30*Math.max(0,vn(x*.0033+11,z*.0033+5)-.36)/.64+10*(vn(x*.011+3,z*.011+8)-.5))*(.5+.9*Math.max(north,west));h+=hill*open;
 let tor=0;for(const q of TORS){const d=Math.hypot(x-q[0],z-q[1]),e=Math.exp(-((d/q[2])**2));h+=q[3]*e*(.75+.5*vn(x*.03,z*.03))*open;tor=Math.max(tor,ss(.3,.62,e)*open)}
 const bl=Math.exp(-((Math.hypot(x-(coast(-205)-28),z+205)/42)**2));h+=9*bl*(1-ss(10,40,x-coast(z)));
 fk*=ss(w+3,w+20,dr);h+=(fy-h)*fk;
 const pk=pk0;h+=(PORT.y-h)*pk*(1-ss(PORT.qx+4,PORT.qx+40,x));h+=(SEA-8-h)*ss(PORT.qx-24,PORT.qx-10,x)*ss(-152,-140,z)*(1-ss(50,62,z));
 const fN=vn(x*.008+7,z*.008-3),bank=ss(w+6,w+22,dr)*(1-kl)*(1-ks);
 const rock=Math.max(ss(45,8,dp),tor,ss(.5,.8,bl)*.7);const den=vn(x*.0045+20,z*.0045-9);
 const forest=Math.max(ss(.56,.68,fN),west*ss(.36,.5,fN),north*ss(.4,.54,fN))*bank*(1-rock);
 const farm=Math.max(ss(160,320,z),ss(140,300,x)*(1-ss(-200,-420,z)))*(1-west)*(1-forest)*bank;
 return{h,rock,forest:forest*(1-pk)*(1-fk),farm:farm*(1-pk)*(1-tor)*(1-fk*.6),dr,w,dp,pk,den,fk}}
function farShape(x,z){const s=shape(x,z),r=Math.hypot(x-CX,z-CZ),t=ss(RAD,RAD+900,r),land=1-ss(-90,30,x-coast(z)),n1=vn(x*.0016+3,z*.0016+7),n2=vn(x*.005,z*.005),n3=vn(x*.017+5,z*.017);
 const mh=t*land*(30+340*n1*n1+70*n2+16*n3);s.h+=mh;s.rock=Math.max(s.rock,ss(150,260,mh)*.8);s.forest=Math.max(s.forest*(1-t),t*land*ss(.38,.6,n2)*(1-s.rock));s.farm*=1-ss(RAD,RAD+140,r);return s}

let GRID=null;
function meshH(x,z){const g=GRID,dx=x-CX,dz=z-CZ,r=Math.min(Math.hypot(dx,dz),RAD-.01);let th=Math.atan2(dz,dx);if(th<0)th+=Math.PI*2;
 const fi=g.N*Math.pow(r/RAD,1/PW),i0=Math.floor(fi),ti=fi-i0,fj=th/(Math.PI*2)*g.M,j0=Math.floor(fj)%g.M,j1=(j0+1)%g.M,tj=fj-Math.floor(fj);
 const at=(i,j)=>i===0?g.H[0]:g.H[1+(i-1)*g.M+j];const a=at(i0,j0)+(at(i0,j1)-at(i0,j0))*tj,b=at(i0+1,j0)+(at(i0+1,j1)-at(i0+1,j0))*tj;return a+(b-a)*ti}
LAND.meshH=(x,z)=>Math.hypot(x-CX,z-CZ)>RAD?farShape(x,z).h+6:GRID?meshH(x,z):shape(x,z).h;LAND.shape=shape;

const NOISE='float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+vec2(1.,1.)),f.x),f.y);}';
function terrain(low){const N=low?64:110,M=low?128:220,n=1+N*M,pos=new Float32Array(n*3),zz=new Float32Array(n*3),H=new Float32Array(n);
 const put1=(k,x,z)=>{const s=shape(x,z);pos[k*3]=x;pos[k*3+1]=s.h;pos[k*3+2]=z;zz[k*3]=s.rock;zz[k*3+1]=s.forest;zz[k*3+2]=s.farm;H[k]=s.h};
 put1(0,CX,CZ);for(let i=1;i<=N;i++){const r=RAD*Math.pow(i/N,PW);for(let j=0;j<M;j++){const a=j/M*Math.PI*2;put1(1+(i-1)*M+j,CX+Math.cos(a)*r,CZ+Math.sin(a)*r)}}
 const idx=[];for(let j=0;j<M;j++)idx.push(0,1+(j+1)%M,1+j);
 for(let i=1;i<N;i++)for(let j=0;j<M;j++){const a=1+(i-1)*M+j,b=1+(i-1)*M+(j+1)%M,c=1+i*M+j,d=1+i*M+(j+1)%M;idx.push(a,b,c,b,d,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('aZ',new T.BufferAttribute(zz,3));g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
 GRID={N,M,H};
 const K=low?12:28,fp=new Float32Array((K+1)*M*3),fz=new Float32Array((K+1)*M*3),fi=[];for(let k=0;k<=K;k++){const r=RAD+(FAR-RAD)*Math.pow(k/K,1.5);for(let j=0;j<M;j++){const a=j/M*Math.PI*2,x=CX+Math.cos(a)*r,z=CZ+Math.sin(a)*r,s=k?farShape(x,z):shape(x,z),q=(k*M+j)*3;fp[q]=x;fp[q+1]=s.h;fp[q+2]=z;fz[q]=s.rock;fz[q+1]=s.forest;fz[q+2]=s.farm}}
 for(let k=0;k<K;k++)for(let j=0;j<M;j++){const a=k*M+j,b=k*M+(j+1)%M,c=(k+1)*M+j,d=(k+1)*M+(j+1)%M;fi.push(a,b,c,b,d,c)}
 const fg=new T.BufferGeometry();fg.setAttribute('position',new T.BufferAttribute(fp,3));fg.setAttribute('aZ',new T.BufferAttribute(fz,3));fg.setIndex(fi);fg.computeVertexNormals();fg.computeBoundingSphere();
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uL:U.uL,uN:{value:NIGHT?1:0},uSea:{value:SEA},uHz:{value:new T.Color(NIGHT?'#1c2c36':'#b4cbc2')}},
  vertexShader:'attribute vec3 aZ;varying vec3 vZ;varying vec3 vW;varying vec3 vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normal;vZ=aZ;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform vec3 uL;uniform float uN;uniform float uSea;uniform vec3 uHz;varying vec3 vZ;varying vec3 vW;varying vec3 vN;'+NOISE+
  'void main(){vec2 p=vW.xz;float n1=nz(p*.02),n2=nz(p*.11);vec3 grass=mix(vec3(.50,.61,.39),vec3(.60,.69,.45),n1)*(.94+.08*n2);'+
  'vec2 q=mat2(.94,.34,-.34,.94)*p/vec2(52.,38.);vec2 id=floor(q),f=fract(q);float k=hh(id);'+
  'vec3 fc=k<.2?vec3(.80,.72,.42):k<.4?vec3(.63,.71,.43):k<.6?vec3(.49,.61,.36):k<.8?vec3(.74,.64,.42):vec3(.56,.66,.40);'+
  'fc*=k>.5?.93+.07*step(.5,fract((f.x+f.y*.15)*9.)):1.;float hedge=1.-smoothstep(.02,.045,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));fc=mix(fc,vec3(.30,.42,.29),hedge*.85);'+
  'vec3 c=mix(grass,fc,smoothstep(.3,.7,vZ.z));vec3 fo=mix(vec3(.36,.50,.34),vec3(.43,.57,.38),nz(p*.05));fo*=1.-.22*smoothstep(.5,.62,nz(p*.45));c=mix(c,fo,smoothstep(.35,.65,vZ.y));'+
  'vec3 rk=mix(vec3(.47,.47,.43),vec3(.60,.58,.51),nz(p*.035));float fd=1.-smoothstep(500.,1300.,distance(vW,cameraPosition));rk*=.94+fd*(.1*step(.55,fract(vW.y*.11+nz(p*.02)*2.5))-.04)+.08*(nz(p*.4)-.5)*fd;c=mix(c,rk,smoothstep(.3,.7,vZ.x+(nz(p*.06)-.5)*.3));c=mix(c,vec3(.94,.95,.93),smoothstep(120.,185.,vW.y+(nz(p*.012)-.5)*90.));'+
  'float sand=1.-smoothstep(uSea+.4,uSea+2.6,vW.y);c=mix(c,vec3(.85,.79,.60),sand*.9);'+
  'float pk=smoothstep(400.,405.,p.x)*smoothstep(-153.,-148.,p.y)*(1.-smoothstep(58.,63.,p.y));pk=smoothstep(.42,.58,pk+(nz(p*.09)-.5)*.2)*step(uSea+1.5,vW.y);'+
  'float va=1.-smoothstep(.5,1.,distance(p,vec2(-150.,-560.))/82.),vb=1.-smoothstep(.6,1.,distance(p,vec2(-50.,650.))/84.);c=mix(c,mix(vec3(.50,.47,.34),vec3(.58,.54,.40),n2),va*(.55+.3*n1)*step(uSea+2.,vW.y));c=mix(c,mix(vec3(.86,.80,.64),vec3(.80,.74,.58),n2),vb*.8);'+
  'vec2 cq=p/1.5;cq.x+=mod(floor(cq.y),2.)*.5;vec2 ci=floor(cq),cf=fract(cq);float ce=min(min(cf.x,1.-cf.x),min(cf.y,1.-cf.y));float cn=1.-smoothstep(40.,150.,distance(vW,cameraPosition));'+
  'vec3 cob=mix(vec3(.70,.64,.52),vec3(.80,.74,.61),hh(ci)*cn+.5*(1.-cn));cob=mix(cob,vec3(.50,.46,.38),(1.-smoothstep(.03,.09,ce))*cn*.8);c=mix(c,cob,pk);'+
  'float l=dot(normalize(vN),uL);c*=.78+.30*smoothstep(-.1,.7,l);c=mix(c,c*vec3(.30,.36,.52),uN);c=mix(c,uHz,smoothstep(650.,3000.,distance(vW,cameraPosition))*.78);gl_FragColor=vec4(c,1.);}'}));
 const fm=new T.Mesh(fg,m.material);return[m,fm]}

function water(){const g=new T.CircleGeometry(SEAR,128);g.rotateX(-Math.PI/2);g.translate(CX,SEA,CZ);
 return new T.Mesh(g,new T.ShaderMaterial({uniforms:{uT:U.uT,uN:{value:NIGHT?1:0},uHz:{value:new T.Color(NIGHT?'#1c2c36':'#b4cbc2')}},
  vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform float uT;uniform float uN;uniform vec3 uHz;varying vec3 vW;'+NOISE+'void main(){vec2 p=vW.xz;vec3 c=mix(vec3(.30,.55,.58),vec3(.20,.43,.49),smoothstep(350.,900.,p.x));'+
  'c+=(nz(p*.025+vec2(uT*.03,uT*.02))-.5)*.07;float g=nz(vec2(p.x*.18,p.y*.7)+vec2(uT*.3,0.));c=mix(c,mix(vec3(.98,.92,.72),vec3(.75,.82,.95),uN),smoothstep(.84,.9,g)*.55);'+
  'c=mix(c,c*vec3(.30,.36,.55),uN);float dC=distance(vW,cameraPosition);c=mix(c,uHz,smoothstep(650.,3000.,dC)*.62+smoothstep(3000.,6200.,dC)*.3);gl_FragColor=vec4(c,1.);}'}))}

const ROAD_DEF=()=>[
 {w:5.5,p:[[-14,236],[34,250],[-22,268],[28,292],[0,330],[-30,370],[-10,420],[10,520],[-40,600],[-60,650],[-40,780],[20,900],[10,1070]]},
 {w:5,p:[[0,330],[120,345],[240,300],[340,200],[378,90],[376,10],[398,-30]]},
 {w:4.5,p:[[0,330],[-110,300],[-230,250],[-330,195],[-390,170]]},
 {w:4.5,p:[[-110,300],[-125,150],[-130,0],[-140,-200],[-150,-380],[-150,-560],[-210,-700],[-160,-880],[-120,-1070]]},
 {w:4,p:[[452,-153],[470,-176],[coast(-205)-36,-203]]},
 {w:3.5,p:[[120,345],[200,520],[170,720],[230,900]]},
 {w:3.5,p:[[-60,650],[-220,760],[-330,900]]},
 {w:3.5,p:[[240,300],[330,480],[420,560]]},
 {w:3.5,p:[[10,520],[130,600],[200,640]]}];
function roads(cb){const pos=[],col=[],idx=[],c0=new T.Color(NIGHT?'#6d6a5a':'#d6bd84'),c1=new T.Color(NIGHT?'#5b584b':'#c4a86f'),sh=new T.Color(NIGHT?'#4a4a3c':'#a99562');
 for(const def of ROAD_DEF()){const pts=smoothLine(def.p,5),ys=pts.map(([x,z])=>Math.max(meshH(x,z)+1.1-.9*portK(x,z),SEA+3.2)),wet=pts.map(([x,z])=>meshH(x,z)<SEA+1.2);
  const road={w:def.w,pts,ys,len:0,cum:[0],lift:0,a:0,b:0};for(let i=1;i<pts.length;i++){road.len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);road.cum.push(road.len)}LAND.roads.push(road);road.lift=LAND.roads.length*.012;road.b=road.len;
  const base=pos.length/3;for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l*def.w/2,nz=dx/l*def.w/2,c=(i>>2)%2?c0:c1;
   {const ry=ys[i]+LAND.roads.length*.012;pos.push(pts[i][0]+nx,ry,pts[i][1]+nz,pts[i][0]-nx,ry,pts[i][1]-nz)}col.push(c.r,c.g,c.b,c.r,c.g,c.b);if(i)idx.push(base+2*i-2,base+2*i-1,base+2*i,base+2*i-1,base+2*i+1,base+2*i)}
   {const sb=pos.length/3,k=2.4/(def.w/2);for(let i=0;i<pts.length;i++){const o=(base+2*i)*3,cx=pts[i][0],cz=pts[i][1];for(const q of[0,3]){const ex=pos[o+q],ey=pos[o+q+1],ez=pos[o+q+2],ox=ex+(ex-cx)*k,oz=ez+(ez-cz)*k;pos.push(ex,ey-.01,ez,ox,Math.min(ey-.3,meshH(ox,oz)-.2),oz);col.push(sh.r,sh.g,sh.b,sh.r,sh.g,sh.b)}if(i&&!wet[i]&&!wet[i-1])for(const q of[0,2]){const a=sb+4*(i-1)+q,b=sb+4*i+q;idx.push(a,a+1,b,a+1,b+1,b)}}}
  let s=-1;for(let i=0;i<=pts.length;i++){const w=i<pts.length&&wet[i];if(w&&s<0)s=i;if(!w&&s>=0){bridge(cb,pts,Math.max(0,s-2),Math.min(pts.length-1,i+1),def.w);s=-1}}}
 bridges(cb);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);
 return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}
const BR=[],DECKS=[];LAND.decks=DECKS;
function deckLift(x,z,y){for(const d of DECKS){const k=d.k,dx=x-k.cx,dz=z-k.cz,u=Math.abs(dx*k.c-dz*k.s),v=Math.abs(dx*k.s+dz*k.c);if(v>d.hw||u>k.hl+6)continue;const t=Math.min(1,(k.hl+6-u)/4),top=d.top+(u<k.hl?d.R*(1+Math.cos(Math.PI*u/k.hl))/2:0);return Math.max(y,y+(top+.01-y)*t)}return y}
function bridge(cb,pts,i0,i1,w){BR.push({a:pts[i0].slice(0,2),b:pts[i1].slice(0,2),w,gaps:[]})}
function deckOf(q,ea,eb){const dx=q.b[0]-q.a[0],dz=q.b[1]-q.a[1],d=Math.hypot(dx,dz)||1,ux=dx/d,uz=dz/d,ax=q.a[0]-ux*ea,az=q.a[1]-uz*ea,bx=q.b[0]+ux*eb,bz=q.b[1]+uz*eb,ry=Math.atan2(-uz,ux);return{cx:(ax+bx)/2,cz:(az+bz)/2,ry,c:Math.cos(ry),s:Math.sin(ry),hl:(d+ea+eb)/2,ux,uz}}
function deckAt(k,x,z,m){const dx=x-k.cx,dz=z-k.cz,u=dx*k.c-dz*k.s,v=dx*k.s+dz*k.c;return Math.abs(u)<k.hl&&Math.abs(v)<m?[u,v]:null}
function bridges(cb){const y=SEA+3.1;for(const q of BR)q.d=deckOf(q,3,3);
 for(const q of BR){q.e=[3,3];[q.a,q.b].forEach((p,n)=>{for(const o of BR){if(o===q)continue;const m=o.w/2+.8;if(!deckAt(o.d,p[0],p[1],m)||deckAt(q.d,o.a[0],o.a[1],q.w/2+.8)||deckAt(q.d,o.b[0],o.b[1],q.w/2+.8))continue;const sg=n?-1:1;let g=0,h;while(g++<400&&(h=deckAt(o.d,p[0],p[1],m))){p[0]+=q.d.ux*sg*.2;p[1]+=q.d.uz*sg*.2}h=deckAt(o.d,p[0],p[1],m+2);if(h)o.gaps.push([h[0],Math.sign(h[1]),q.w/2+.9]);q.e[n]=0;break}})}
 for(const q of BR){const k=deckOf(q,q.e[0],q.e[1]),l=k.hl*2,w=q.w;const R=q.gaps.length||!q.e[0]||!q.e[1]?0:Math.min(8,l*.13),hu=u=>R*(1+Math.cos(Math.PI*u/k.hl))/2;DECKS.push({k,hw:w/2+.3,top:y+.5,R});L.walkS=L.walkS||[];
  if(R){const n=Math.max(8,Math.ceil(l/3)),du=l/n;for(let i=0;i<n;i++){const u0=-l/2+du*i,um=u0+du/2;L.walkS.push({cx:k.cx+um*k.c,cz:k.cz-um*k.s,c:k.c,s:k.s,hl:du/2,hw:w/2+.3,ya:y+.5+hu(u0),yb:y+.5+hu(u0+du)})}
   into(cb,()=>at(k.cx,0,k.cz,k.ry,()=>{for(let i=0;i<n;i++){const u0=-l/2+du*i,h0=hu(u0),h1=hu(u0+du),hm=(h0+h1)/2,len=Math.hypot(du,h1-h0)+.06,rz=Math.atan2(h1-h0,du);put(cb,new T.BoxGeometry(len,1.4,w+1.6),'#b9ab8a',0,u0+du/2,y-.2+hm,0,0,0,rz);for(const sz of[-1,1])put(cb,new T.BoxGeometry(len,1,.5),C.stoneL,0,u0+du/2,y+.9+hm,sz*(w/2+.55),0,0,rz)}
    for(const f of[-.5,-.24,.24,.5]){const h=hu(l*f);box(2.2,7+h,w+1.2,l*f,y-4.5+h/2,0,'#a89a7a',0)}}));continue}
  L.walkS.push({cx:k.cx,cz:k.cz,c:k.c,s:k.s,hl:k.hl,hw:w/2+.3,ya:y+.5,yb:y+.5});
  into(cb,()=>at(k.cx,0,k.cz,k.ry,()=>{box(l,1.4,w+1.6,0,y-.2,0,'#b9ab8a',0);
   for(const sz of[-1,1]){let cuts=q.gaps.filter(g=>g[1]===sz).map(g=>[g[0]-g[2],g[0]+g[2]]).sort((m,n)=>m[0]-n[0]),u=-l/2;for(const[c0,c1]of[...cuts,[l/2,l/2]]){if(c0-u>.4)box(c0-u,1,.5,(u+c0)/2,y+.9,sz*(w/2+.55),C.stoneL,0);u=Math.max(u,c1)}}
   const n=Math.max(1,Math.round(l/14));for(let i=0;i<=n;i++)box(2.2,7,w+1.2,-l/2+l*i/n,y-4.5,0,'#a89a7a',0)}))}}

const WALL=['#efe2c4','#e4d3ae','#d9c39a','#f1e9d6','#cdb48c'],ROOF=['#b5533c','#a63a2a','#3f6f73','#4d5a66','#8a4a32','#2f5a62'];
let ROOFG=null;const OCC=new Map();
const occKey=(x,z)=>Math.floor(x/10)+','+Math.floor(z/10);
function free(x,z,r){const i0=Math.floor((x-r)/10),i1=Math.floor((x+r)/10),j0=Math.floor((z-r)/10),j1=Math.floor((z+r)/10);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)if(OCC.has(i+','+j))return false;return true}
function take(x,z,r){const i0=Math.floor((x-r)/10),i1=Math.floor((x+r)/10),j0=Math.floor((z-r)/10),j1=Math.floor((z+r)/10);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)OCC.set(i+','+j,1)}
function roadNear(x,z){let best=1e9,ry=0;for(const r of LAND.roads){const [d,t]=nearest(r.pts,x,z);if(d<best){best=d;const i=Math.min(r.pts.length-2,Math.floor(t*(r.pts.length-1)));ry=Math.atan2(-(r.pts[i+1][1]-r.pts[i][1]),r.pts[i+1][0]-r.pts[i][0])}}return[best,ry]}
function okSite(x,z,r){if(Math.hypot(x-CX,z-CZ)>RAD-40)return false;const s=shape(x,z);if(s.dp<85||s.dr<s.w+10)return false;if(meshH(x,z)<SEA+1.8||meshH(x+r,z)<SEA+1.2||meshH(x-r,z)<SEA+1.2||meshH(x,z+r)<SEA+1.2||meshH(x,z-r)<SEA+1.2)return false;return true}
function house(x,z,ry,w,d,h,rnd,big){const y=meshH(x,z)-.6,wall=WALL[Math.floor(rnd()*WALL.length)],roof=ROOF[Math.floor(rnd()*ROOF.length)],rr=w/1.73*1.1;
 at(x,y,z,ry,()=>{box(w,h,d,0,h/2,0,wall,0);box(w+.3,3,d+.3,0,-1.3,0,'#a89a7a',0);const g=ROOFG.clone();g.scale(rr,d*1.08,rr);put(CUR,g,roof,0,0,h+rr*.5,0,-Math.PI/2,0,0,0);
  if(L.port&&L.port.dress){}else if(!big){box(1,.9,.08,w*.25,h*.45,d/2+.02,'#3a3a32',0);box(1.1,2,.08,-w*.2,1,d/2+.02,'#55361f',0)}else box(3,3.4,.08,0,1.7,d/2+.02,'#55361f',0);
  if(rnd()<.55){box(.9,2.6,.9,w*.28,h+rr*.6,d*.2,'#8a7f6a',0);LAND.smoke.push([x+Math.cos(ry)*w*.28+Math.sin(ry)*d*.2,y+h+rr*.6+1.4,z-Math.sin(ry)*w*.28+Math.cos(ry)*d*.2])}
  if(L.port&&L.port.dress)L.port.dress(w,d,h,rnd,big)});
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
function cartMesh(n){const b=new Batch();into(b,()=>{box(2.8,.16,1.5,0,.74,0,'#5a3a22',0);for(const sz of[-.71,.71])box(2.8,.62,.08,0,1.12,sz,'#7a4f2e',0);for(const sx of[-1.36,1.36])box(.08,.62,1.34,sx,1.12,0,'#6b4426',0);for(const hx of[-1.05,-.35,.35,1.05])put(CUR,new T.TorusGeometry(.72,.035,4,10,Math.PI),'#4a3320',0,hx,1.42,0,0,Math.PI/2,0,0);cyl(.7,.7,2.5,-.02,1.44,0,'#efe2c4',0,10,0,0,Math.PI/2);for(const sx of[-.75,.8])for(const sz of[-.86,.86]){cyl(.52,.52,.12,sx,.52,sz,'#3a2a1a',0,10,Math.PI/2,0,0);cyl(.12,.12,.16,sx,.52,sz,'#8a6a48',0,6,Math.PI/2,0,0)}box(.5,.1,1.1,1.62,1.2,0,'#5a3a22',0);for(const sz of[-.42,.42])box(1.7,.07,.07,2.4,.95,sz,'#4a3320',0);box(1.7,.8,.6,2.75,1.25,0,'#6b4a30',0);box(.4,.85,.36,3.62,1.72,0,'#6b4a30',0,0,0,-.5);box(.66,.34,.32,3.98,2.08,0,'#6b4a30',0);for(const sx of[2.15,3.3])for(const sz of[-.2,.2])box(.15,.9,.15,sx,.45,sz,'#55381f',0)});
 return new T.InstancedMesh(geoOf(b,true),toon({batch:1,out:1}),Math.max(1,n))}
function boatMesh(n){if(L.port&&L.port.shipGeo){const g=L.port.shipGeo(22,true,1,97);g.scale(.5,.5,.5);return new T.InstancedMesh(g,toon({batch:1,out:1}),Math.max(1,n))}const b=new Batch();into(b,()=>{box(10,1.8,3.4,0,.6,0,'#6b3f22',0);box(3,.9,3.6,-4.2,1.6,0,'#7a4f2e',0);box(2.6,1.4,2.4,-1.8,2.2,0,'#e4d3ae',0);cyl(.18,.2,9,1,5.5,0,'#3a2a1a',0,6);box(5,6.4,.15,1.2,5.6,0,'#f4ecd8',0)});
 return new T.InstancedMesh(geoOf(b,true),toon({batch:1,out:1}),Math.max(1,n))}

function trees(low){const rnd=rand(909),nP=low?700:2400,nR=low?400:1200,pine=new T.ConeGeometry(3,11,6);pine.translate(0,5.5,0);const round=new T.IcosahedronGeometry(3.6,0);round.translate(0,5.2,0);
 const mp=new T.InstancedMesh(pine,toon({out:1}),nP),mr=new T.InstancedMesh(round,toon({out:1}),nR),c=new T.Color();let ip=0,ir=0,tries=0;
 const PG=['#2f4d3c','#365a44','#2a4637','#3d6249'],RG2=['#4f7a4a','#5c8650','#46703f'],AU=['#a5543c','#b8703a','#c08a3a','#8f3f2e'];
 while((ip<nP||ir<nR)&&tries<110000){tries++;const a=rnd()*Math.PI*2,r=120+Math.sqrt(rnd())*(RAD-150),x=CX+Math.cos(a)*r,z=CZ+Math.sin(a)*r,s=shape(x,z);
  if(FORESTS.some(f=>Math.hypot(x-f.x,z-f.z)<f.r+6))continue;let want=s.forest>.5?.3+.7*ss(.3,.62,s.den):s.farm>.5?.03:.03+.42*ss(.56,.78,s.den);if(s.rock>.4||s.dr<s.w+6||s.pk>.15)want=0;if(rnd()>want)continue;if(OCC.has(occKey(x,z)))continue;const y=meshH(x,z);if(y<SEA+1.5||roadNear(x,z)[0]<5)continue;if(y<SEA+1.5)continue;
  const sc=(.75+rnd()*.6)*(s.forest>.5?.8+.7*s.den:1),isP=s.forest>.5?rnd()<.3+.6*s.den:rnd()<.25;dummy.position.set(x,y-.4,z);dummy.rotation.set(0,rnd()*6.28,0);dummy.scale.set(sc,sc*(.85+rnd()*.4),sc);dummy.updateMatrix();
  const west=ss(-200,-520,x)*ss(.55,.75,vn(x*.035/1+3,z*.035+3));
  if(isP&&ip<nP){mp.setMatrixAt(ip,dummy.matrix);mp.setColorAt(ip,c.set(PG[Math.floor(rnd()*PG.length)]));ip++}
  else if(!isP&&ir<nR){mr.setMatrixAt(ir,dummy.matrix);mr.setColorAt(ir,c.set(rnd()<west*.9?AU[Math.floor(rnd()*AU.length)]:RG2[Math.floor(rnd()*RG2.length)]));ir++}}

 const ico=(r,x,y,z,c)=>put(CUR,new T.IcosahedronGeometry(r,0),c,0,x,y,z,0,0,0,0),cone=(r,h,y,c,n)=>put(CUR,new T.ConeGeometry(r,h,n||7),c,0,0,y,0,0,0,0,0);
 const KIND=[()=>{cyl(.35,.5,3,0,1.5,0,'#4a3320',0,6);cone(3.2,5,4.5,'#22392e');cone(2.5,4.5,7.3,'#2a4637');cone(1.7,4,10,'#2f4d3c')},
  ()=>{cyl(.16,.22,7,0,3.5,0,'#efe9dc',0,6);for(const yy of[1.6,3.1,4.4])box(.38,.12,.38,0,yy,0,'#2a2620',0);ico(1.5,0,7.4,0,'#b9c66a');ico(1.1,.8,6.3,.3,'#a8bb5c');ico(1,-.7,6.6,-.4,'#c9cf74')},
  ()=>{cyl(.7,1,4.5,0,2.25,0,'#5a3f28',0,7);box(.4,2.6,.4,1.2,4.6,.3,'#5a3f28',0,0,0,-.8);ico(3.6,0,7,0,'#4f7a4a');ico(2.8,2.4,5.8,.8,'#46703f');ico(2.7,-2.2,6,-1,'#5c8650');ico(2.5,.3,6.2,2.4,'#557f48')},
  ()=>{cyl(.25,.5,6.5,0,3.25,0,'#7d7468',0,6);box(.14,2.6,.14,.8,5.6,0,'#7d7468',0,0,0,-.9);box(.14,2.2,.14,-.7,4.6,.2,'#8a8174',0,0,0,.8);box(.12,1.8,.12,.2,6.8,-.5,'#7d7468',0,.7,0,0);ico(.5,0,.3,0,'#55604a')},
  ()=>{cyl(1.5,2.3,30,0,15,0,'#6b4630',0,9);for(let q=0;q<5;q++){const a=q*1.257;box(.9,2.4,2.6,Math.cos(a)*2.3,.9,Math.sin(a)*2.3,'#5e3d2a',0,0,-a,0)}cone(8,12,30,'#2a4637',8);cone(6.5,10,37,'#2f4d3c',8);cone(4.5,9,43,'#365a44',8)}];
 const out=[mp,mr],fr=rand(4141);let ft=0;for(const f of FORESTS){const b=new Batch();into(b,KIND[f.k]);const n=low?Math.round(f.n*.34):f.n,m=new T.InstancedMesh(geoOf(b,true),toon({batch:1,out:1}),n);let k=0,tr=0;
  while(k<n&&tr<n*30){tr++;const a=fr()*6.283,rr=Math.sqrt(fr())*f.r,x=f.x+Math.cos(a)*rr,z=f.z+Math.sin(a)*rr;if(Math.hypot(x-f.x-f.sx,z-f.z-f.sz)<12)continue;if(fr()>.3+.7*vn(x*.03+7,z*.03+7))continue;const y=meshH(x,z);if(y<SEA+1.2||roadNear(x,z)[0]<4)continue;
   const sc=f.k===4?.75+fr()*.5:.8+fr()*.6;dummy.position.set(x,y-.3,z);dummy.rotation.set(0,fr()*6.28,0);dummy.scale.set(sc,sc*(.9+fr()*.3),sc);dummy.updateMatrix();m.setMatrixAt(k++,dummy.matrix)}
  m.count=k;ft+=k;m.geometry.boundingSphere=new T.Sphere(new T.Vector3(f.x,meshH(f.x,f.z)+15,f.z),f.r+70);m.userData.cull=1;out.push(m)}
 mp.count=ip;mr.count=ir;LAND.stats.trees=ip+ir+ft;LAND.stats.forestTrees=ft;return sectors(mp,420).concat(sectors(mr,420),out.slice(2))}
function sectors(m,cell){const by=new Map(),M4=new T.Matrix4(),c=new T.Color(),res=[];for(let i=0;i<m.count;i++){m.getMatrixAt(i,M4);const e=M4.elements,k=Math.floor(e[12]/cell)+','+Math.floor(e[14]/cell);if(!by.has(k))by.set(k,[]);by.get(k).push(i)}
 for(const ids of by.values()){const q=new T.InstancedMesh(m.geometry,m.material,ids.length);ids.forEach((i,j)=>{m.getMatrixAt(i,M4);q.setMatrixAt(j,M4);if(m.instanceColor){m.getColorAt(i,c);q.setColorAt(j,c)}});res.push(q)}return res}

function smokeMesh(){const src=LAND.smoke,per=3,pos=new Float32Array(src.length*per*3),ph=new Float32Array(src.length*per);src.forEach((s,i)=>{for(let k=0;k<per;k++){const j=i*per+k;pos[j*3]=s[0];pos[j*3+1]=s[1];pos[j*3+2]=s[2];ph[j]=k/per+hs(i,k)*.2}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('aP',new T.BufferAttribute(ph,1));
 const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:U.uT,uPR:{value:renderer.getPixelRatio()},uC:{value:new T.Color(NIGHT?'#6a7488':'#efe9dc')}},
  vertexShader:'uniform float uT;uniform float uPR;attribute float aP;varying float vA;void main(){float t=fract(uT*.07+aP);vec3 p=position+vec3(t*7.,t*15.,t*2.5);vA=(1.-t)*smoothstep(0.,.15,t);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(5.+t*10.)*uPR*300./max(1.,-mv.z);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform vec3 uC;varying float vA;void main(){float a=smoothstep(.5,.15,length(gl_PointCoord-.5))*vA*.6;if(a<.01)discard;gl_FragColor=vec4(uC,a);}'}));m.frustumCulled=false;return m}
function windowLights(){const src=LAND.lights,pos=new Float32Array(src.length*3);src.forEach((s,i)=>{pos[i*3]=s[0];pos[i*3+1]=s[1];pos[i*3+2]=s[2]});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));
 const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uPR:{value:renderer.getPixelRatio()}},
  vertexShader:'uniform float uPR;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=max(2.5,900./max(1.,-mv.z))*uPR;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'void main(){float a=smoothstep(.5,.0,length(gl_PointCoord-.5));gl_FragColor=vec4(vec3(1.,.78,.42)*a,a);}'}));m.frustumCulled=false;return m}
function build(){if(new URLSearchParams(location.search).get('land')==='0')return;const low=L.tier==='low',t0=performance.now();RIVER=RIVER_AT();LAND.river=RIVER;OCC.clear();LAND.smoke=[];LAND.lights=[];
 ROOFG=new T.CylinderGeometry(1,1,1,3,1);
 const add=m=>{m.visible=!!L.pd;scene.add(m);L.PANO.push(m);return m};
 terrain(low).forEach(m=>{m.position.y-=.05;add(m)});add(water());
 const cb=new Batch();add(roads(cb));
 const portX=440,portZ=-30;
 if(!(L.port&&L.port.build))church(cb,-50,650);
 const hasPort=!!(L.port&&L.port.build);if(hasPort){for(let x=PORT.x0-10;x<=PORT.qx+70;x+=10)for(let z=PORT.z0-10;z<=PORT.z1+10;z+=10)take(x,z,1)}
 LAND.stats.houses=(hasPort?0:town(cb,portX,portZ,low?26:64,80,11,{port:true}))+town(cb,40,345,low?12:26,48,12)+(hasPort?0:town(cb,-50,650,low?14:34,58,13)+town(cb,-150,-560,low?10:22,44,14))+town(cb,-390,170,low?6:14,34,15);
 if(hasPort){for(const f of[FLATS[1],FLATS[2]])for(let x=f[0]-f[2];x<=f[0]+f[2];x+=10)for(let z=f[1]-f[2];z<=f[1]+f[2];z+=10)if(Math.hypot(x-f[0],z-f[1])<f[2]-4)take(x,z,1);take(coast(-205)-28,-205,22);into(cb,()=>L.port.build({add,low,rand,SEA,meshH:LAND.meshH,shape,roadNear,light:[coast(-205)-28,-205]}))}else{docks(cb);lighthouse(cb,coast(-205)-28,-205)}
 const fr=rand(303);let fs=0;for(let k=0;k<(low?9:22);k++)if(farmstead(cb,fr))fs++;LAND.stats.farms=fs;
 const WM=[[180,600],[300,470],[-180,720],[90,700]];WM.slice(0,low?2:4).forEach(([x,z],i)=>windmill(cb,x,z,i));
 {const t=nearest(RIVER,-150,-560)[1],i=Math.round(t*(RIVER.length-1)),p=RIVER[i],q=RIVER[Math.min(RIVER.length-1,i+1)],ang=Math.atan2(q[1]-p[1],q[0]-p[0]),w=7+t*14,wx=p[0]+Math.cos(ang+Math.PI/2)*(w*.7),wz=p[1]+Math.sin(ang+Math.PI/2)*(w*.7);
  const wb=new Batch();into(wb,()=>{cyl(4.2,4.2,1.6,0,0,0,'#6b4a30',0,14,Math.PI/2,0,0);for(let k=0;k<8;k++){const a=k*Math.PI/4;box(.5,2.4,2,Math.cos(a)*4.2,Math.sin(a)*4.2,0,'#55361f',0,0,0,a)}});
  const wm=new T.Mesh(geoOf(wb,true),toon({batch:1,out:1}));wm.position.set(wx,SEA+2.6,wz);wm.rotation.y=-ang;LAND.wheel=wm;add(wm)}
 add(new T.Mesh(geoOf(cb,true),toon({batch:1,out:1})));
 trees(low).forEach(m=>{add(m);if(m.userData.cull)m.frustumCulled=true});
 const sm=sailsMesh(LAND.mills.length);LAND.sails=sm;add(sm);
 const nc=low?7:16,cm=cartMesh(nc),cr=rand(77);for(let i=0;i<nc;i++){const r=LAND.roads[i%LAND.roads.length];LAND.carts.push({r,s:cr()*r.len,v:(cr()<.5?-1:1)*(2.2+cr()*1.6),k:0,of:1})}for(const r of LAND.roads){const on=LAND.carts.filter(c=>c.r===r);on.forEach((c,k)=>{c.k=k;c.of=on.length})}LAND.cartMesh=cm;add(cm);
 const nb=low?6:13,bm=boatMesh(nb+(low?2:4)),br=rand(88);for(let i=0;i<nb;i++){const off=i%3;LAND.boats.push(off===0?{k:'bay',cx:hasPort?735:640,cz:-20,rx:55+br()*30,rz:80+br()*40,a:br()*6.28,v:.05+br()*.04}:{k:'sea',cx:760+br()*80,cz:(br()-.5)*560,rx:60+br()*60,rz:50+br()*50,a:br()*6.28,v:(br()<.5?-1:1)*(.025+br()*.02)})}
 for(let i=0;i<(low?2:4);i++)LAND.boats.push({k:'river',s:.62+br()*.3,v:(br()<.5?-1:1)*(.006+br()*.004)});LAND.boatMesh=bm;add(bm);
 if(LAND.smoke.length)add(smokeMesh());if(NIGHT&&LAND.lights.length)add(windowLights());
 if(L.PSHIPS)L.PSHIPS.forEach(s=>{s.y=SEA+.2});
 LAND.stats.ms=Math.round(performance.now()-t0);LAND.stats.carts=nc;LAND.stats.boats=LAND.boats.length;LAND.stats.mills=LAND.mills.length}

const _p=[0,0,0,0];let clearN=-1;
function clearRoads(){const F=L.foot;if(!F||!F.hit)return;if(!F.ready){F.scan(2);return}if(F.tris()===clearN)return;clearN=F.tris();
 for(const r of LAND.roads){const cuts=[0];let px=0,pz=0,py=0,ph=0;for(let s0=0;s0<=r.len;s0+=1.5){const h=roadAt(r,s0),x=_p[0],y=_p[1]+r.lift,z=_p[2];if(s0>0){const sx=Math.sin(ph)*1.2,sz=Math.cos(ph)*1.2,tx=Math.sin(h)*1.2,tz=Math.cos(h)*1.2;if(F.hit(px,pz,x,z,py)||F.hit(px+sx,pz+sz,x+tx,z+tz,py)||F.hit(px-sx,pz-sz,x-tx,z-tz,py))cuts.push(s0)}px=x;pz=z;py=y;ph=h}cuts.push(r.len);
  let a=0,b=0;for(let i=1;i<cuts.length;i++)if(cuts[i]-cuts[i-1]>b-a){a=cuts[i-1];b=cuts[i]}const m=Math.min(4,(b-a)/4);r.a=a+(a>0?m:0);r.b=b-(b<r.len?m:0)}}
function roadAt(r,s){const c=r.cum;let lo=0,hi=c.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(c[m]<=s)lo=m;else hi=m}const t=(s-c[lo])/((c[hi]-c[lo])||1),a=r.pts[lo],b=r.pts[hi];_p[0]=a[0]+(b[0]-a[0])*t;_p[2]=a[1]+(b[1]-a[1])*t;_p[1]=r.ys[lo]+(r.ys[hi]-r.ys[lo])*t;_p[3]=(r.ys[hi]-r.ys[lo])/((c[hi]-c[lo])||1);return Math.atan2(-(b[1]-a[1]),b[0]-a[0])}
function step(dt){if(!L.pd||!LAND.cartMesh)return;if(L.port&&L.port.step)L.port.step(dt);if(L.guard)L.guard.step(dt);if(L.wonder)L.wonder.step(dt);if(L.voyage)L.voyage.step(dt);if(L.woods)L.woods.step(dt);
 clearRoads();dummy.rotation.order='YXZ';LAND.carts.forEach((c,i)=>{const r=c.r;const w=(r.b-r.a)/c.of,lo=r.a+w*c.k+(c.k?4:0),hi=r.a+w*(c.k+1)-(c.k<c.of-1?4:0);c.s+=c.v*dt;if(c.s<lo){c.s=lo;c.v=Math.abs(c.v)}if(c.s>hi){c.s=hi;c.v=-Math.abs(c.v)}const back=c.v<0,ry=roadAt(r,c.s)+(back?Math.PI:0);const by=_p[1]+r.lift,sl=_p[3]*(back?-1:1),ya=deckLift(_p[0],_p[2],by),yb=deckLift(_p[0]+Math.cos(ry),_p[2]-Math.sin(ry),by+sl);dummy.position.set(_p[0],ya,_p[2]);dummy.rotation.set(0,ry,Math.atan(yb-ya));dummy.scale.setScalar(1.5);dummy.updateMatrix();LAND.cartMesh.setMatrixAt(i,dummy.matrix)});dummy.rotation.set(0,0,0);dummy.rotation.order='XYZ';LAND.cartMesh.instanceMatrix.needsUpdate=true;
 LAND.boats.forEach((b,i)=>{let x,z,ry;if(b.k==='river'){b.s+=b.v*dt;if(b.s<.6||b.s>.93){b.v=-b.v;b.s=Math.max(.6,Math.min(.93,b.s))}const f=b.s*(RIVER.length-1),j=Math.floor(f),p=RIVER[j],q=RIVER[j+1]||p,t=f-j;x=p[0]+(q[0]-p[0])*t;z=p[1]+(q[1]-p[1])*t;ry=Math.atan2(-(q[1]-p[1]),q[0]-p[0])+(b.v<0?Math.PI:0);dummy.scale.setScalar(.8)}
  else{b.a+=b.v*dt;x=b.cx+Math.cos(b.a)*b.rx;z=b.cz+Math.sin(b.a)*b.rz;const dx=-Math.sin(b.a)*b.rx*Math.sign(b.v),dz=Math.cos(b.a)*b.rz*Math.sign(b.v);ry=Math.atan2(-dz,dx);dummy.scale.setScalar(b.k==='sea'?2.2:1.6)}
  dummy.position.set(x,SEA+.1+Math.sin(tt*.9+i)*.15,z);dummy.rotation.set(0,ry,Math.sin(tt*.8+i)*.05);dummy.updateMatrix();LAND.boatMesh.setMatrixAt(i,dummy.matrix)});LAND.boatMesh.instanceMatrix.needsUpdate=true;
 LAND.mills.forEach((m,i)=>{m.a+=m.sp*dt;dummy.position.set(m.x,m.y,m.z);dummy.rotation.set(0,m.ry,m.a);dummy.scale.setScalar(1);dummy.updateMatrix();LAND.sails.setMatrixAt(i,dummy.matrix)});LAND.sails.instanceMatrix.needsUpdate=true;
 if(LAND.wheel)LAND.wheel.rotation.z-=dt*.8}

const b0=L.build;L.build=function(){b0.apply(this,arguments);try{build()}catch(e){console.warn('The land below did not build',e)}};
const u0=L.update;L.update=function(dt){u0(dt);step(Math.min(dt,.05))};
})();
