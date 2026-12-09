(function(){
const L=window.LIB;if(new URLSearchParams(location.search).get('tier')!=='1')return;
const F=[-38,-50,-62],TY=F[0],FOOT=-112,STEP=20,WH=8,EDGE=12;
const OUTS=[0,1,2].map(k=>({x0:-100-STEP*k,x1:98+STEP*k,z0:-110-STEP*k,z1:222+STEP*k,r:34+STEP*k}));
const HX0=-62-EDGE,HX1=60+EDGE,HZ0=-81-EDGE,HZ1=112+EDGE,FRONT=OUTS[2].z1;
const SPIRE={x:0,z:188,r:13};
const rand=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function ring(o,n){const pts=[],r=o.r,cs=[[o.x1-r,o.z1-r,0],[o.x0+r,o.z1-r,Math.PI/2],[o.x0+r,o.z0+r,Math.PI],[o.x1-r,o.z0+r,Math.PI*1.5]];for(const [cx,cz,a0]of cs)for(let i=0;i<=n;i++){const a=a0+i/n*Math.PI/2;pts.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}return pts}
function lineAt(pts,step){const out=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);const n=Math.max(1,Math.round(l/step));for(let k=0;k<n;k++){const t=k/n;out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
const sdR=(o,x,z)=>{const qx=Math.abs(x-(o.x0+o.x1)/2)-((o.x1-o.x0)/2-o.r),qz=Math.abs(z-(o.z0+o.z1)/2)-((o.z1-o.z0)/2-o.r);return Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0)-o.r};
const inHole=(x,z,m)=>x>HX0-m&&x<HX1+m&&z>HZ0-m&&z<HZ1+m&&!(x>34+m&&z>-24+m&&z<-m);
const NOTCH=[[-62,-50,-62,-30]],CATS=[],RETS=[],OPENALL=(()=>{if(new URLSearchParams(location.search).get('open')==='1')return true;try{return localStorage.getItem('rm-open-all')==='1'}catch(e){return false}})(),GATE={open:[OPENALL,OPENALL]},GKEY='rm-tier-gates';
try{const g=JSON.parse(localStorage.getItem(GKEY)||'[]');if(Array.isArray(g)&&!OPENALL){GATE.open[0]=g[0]===true;GATE.open[1]=g[1]===true}}catch(e){}
function keepGates(){if(OPENALL)return;try{localStorage.setItem(GKEY,JSON.stringify(GATE.open))}catch(e){}}
const K0=[3.4,107.3],K1=[74,-50],CATP=[85,-62],WS={x:17,z0:248.5,z1:257.5},GZ=110.2,HAYC=[390,40];
L.rockOK=(x,y,z,r)=>NOTCH.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)&&x+r*1.3<61&&x-r*1.3>-63&&y>-36;
L.bridgeGap=[125.4,130.6];
function band(x,z,m){const d0=sdR(OUTS[0],x,z),d1=sdR(OUTS[1],x,z),d2=sdR(OUTS[2],x,z);if(d2>-m)return -1;if(d0<-m)return inHole(x,z,m)||Math.hypot(x-SPIRE.x,z-SPIRE.z)<SPIRE.r+m?-1:0;if(d0>m&&d1<-m)return 1;if(d1>m)return 2;return -1}
const WARM='#c9a184',WARM2='#b98b6e',CAP='#dcc0a2',PAVE='#b7a47a';
const ROCKC=['#b9ab90','#b4a68b','#bcae93'],LEDGE='#8d9866',SCRUB=['#6f7d5c','#7c8a63','#65734f'];
const WALLC=['#e9dcc0','#e2d2b0','#efe4ca','#d9c8a4'],ROOFC=['#a63a2a','#8a4a32','#3f6f73','#2f5a62','#b4552f'];
function cliff(pts,rows,seed,st){const r=rand(seed),n=pts.length;let A=0;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];A+=a[0]*b[1]-b[0]*a[1]}const sg=A>0?1:-1;
 const N=pts.map((p,i)=>{const a=pts[(i-1+n)%n],b=pts[(i+1)%n],u=[sg*(p[1]-a[1]),-sg*(p[0]-a[0])],v=[sg*(b[1]-p[1]),-sg*(b[0]-p[0])],lu=Math.hypot(u[0],u[1])||1,lv=Math.hypot(v[0],v[1])||1,n1=[u[0]/lu,u[1]/lu],n2=[v[0]/lv,v[1]/lv];let m=[n1[0]+n2[0],n1[1]+n2[1]];const lm=Math.hypot(m[0],m[1])||1;m=[m[0]/lm,m[1]/lm];const k=1/Math.max(.5,m[0]*n1[0]+m[1]*n1[1]);return[m[0]*k,m[1]*k,m[0],m[1]]});
 const V=pts.map((p,i)=>{const jy={};return rows.map(([y,o],k)=>{const end=k===0||k===rows.length-1;if(!(y in jy))jy[y]=end?0:(r()-.5)*2.6;const dep=Math.min(1,k/3),jh=end?0:(r()-.5)*2.2+(k%2?1:-.5)+dep*(3.6*Math.sin(i*.9+seed)+2.4*Math.sin(i*2.1+seed*2)+1.4*Math.sin(i*.37+k*.9)),oo=end?o:Math.max(.5,o+jh);return[p[0]+N[i][0]*oo,y+jy[y],p[1]+N[i][1]*oo]})});
 const VN=V.map(c=>c.map(()=>[0,0,0]));for(let k=0;k<rows.length-1;k++)for(let i=0;i<n;i++){const j=(i+1)%n,a=V[i][k],b=V[j][k],c=V[i][k+1],e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let nx=e1[1]*e2[2]-e1[2]*e2[1],ny=e1[2]*e2[0]-e1[0]*e2[2],nz=e1[0]*e2[1]-e1[1]*e2[0];if(nx*N[i][2]+nz*N[i][3]<0){nx=-nx;ny=-ny;nz=-nz}const l=Math.hypot(nx,ny,nz)||1;for(const [ci,ck] of[[i,k],[j,k],[i,k+1],[j,k+1]]){VN[ci][ck][0]+=nx/l;VN[ci][ck][1]+=ny/l;VN[ci][ck][2]+=nz/l}}
 for(let k=0;k<rows.length-1;k++){const ledge=rows[k][0]===rows[k+1][0],pos=[];
  const nor=[];for(let i=0;i<n;i++){const j=(i+1)%n,a=V[i][k],b=V[j][k],c=V[i][k+1],d=V[j][k+1];for(const t of[[a,b,c],[b,d,c]]){const e1=[t[1][0]-t[0][0],t[1][1]-t[0][1],t[1][2]-t[0][2]],e2=[t[2][0]-t[0][0],t[2][1]-t[0][1],t[2][2]-t[0][2]],cx=e1[1]*e2[2]-e1[2]*e2[1],cy=e1[2]*e2[0]-e1[0]*e2[2],cz=e1[0]*e2[1]-e1[1]*e2[0],dot=ledge?cy:cx*N[i][2]+cz*N[i][3];const tt=dot<0?[t[0],t[2],t[1]]:t;for(const q of tt){pos.push(q[0],q[1],q[2]);const col=q===a||q===c?i:j,rw=q===a||q===b?k:k+1;if(ledge)nor.push(0,1,0);else{const v=VN[col][rw],bx=v[0]+N[col][2]*1.2,by=v[1]+.3,bz=v[2]+N[col][3]*1.2,l=Math.hypot(bx,by,bz)||1;nor.push(bx/l,by/l,bz/l)}}}
   if(ledge&&r()<.3){const q=V[i][k+1],g=new T.IcosahedronGeometry(1,0);g.scale(1.2+r()*1.4,.7+r()*.6,1.2+r()*1.4);put(CUR,g,SCRUB[Math.floor(r()*3)],0,(q[0]+V[i][k][0])/2,q[1]+.4,(q[2]+V[i][k][2])/2,0,r()*6,0,0);st.scrub++}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));put(CUR,g,ledge?LEDGE:ROCKC[k%ROCKC.length],0,0,0,0,0,0,0,0);st.cliffTris+=pos.length/9}}
function shapeOf(o,holes){const sh=new T.Shape();ring(o,8).forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));for(const h of holes)sh.holes.push(h);const g=new T.ShapeGeometry(sh,4);g.rotateX(-Math.PI/2);return g}
function ringPath(o){const p=new T.Path(),pts=ring(o,8);pts.forEach(([x,z],i)=>i?p.lineTo(x,-z):p.moveTo(x,-z));p.lineTo(pts[0][0],-pts[0][1]);return p}
let ROOF=null;
function house(x,y,z,ry,w,d,h,r){at(x,y,z,ry,()=>{box(w,h,d,0,h/2,0,WALLC[Math.floor(r()*WALLC.length)],0);const g=ROOF.clone(),rr=w/1.73*1.1;g.scale(rr,d*1.08,rr);put(CUR,g,ROOFC[Math.floor(r()*ROOFC.length)],0,0,h+rr*.5,0,-Math.PI/2,0,0,0);if(L.port&&L.port.dress)L.port.dress(w,d,h,r,false);else{box(1.1,2,.08,-w*.2,1,d/2+.02,'#55361f',0);box(1,.9,.08,w*.25,h*.5,d/2+.02,'#3a3a32',0)}})}
function drum(x,y0,z,r,top,n){cyl(r,r*1.07,top-y0,x,(top+y0)/2,z,WARM,1,n);cyl(r+.9,r+.7,1.8,x,top+.9,z,CAP,0,n);const m=Math.max(8,Math.round(r*2.2));for(let k=0;k<m;k++){const a=k/m*Math.PI*2;box(1.2,1.4,.8,x+Math.cos(a)*(r+.5),top+2.5,z+Math.sin(a)*(r+.5),WARM2,0,0,-a+Math.PI/2,0)}
 for(let k=0;k<3;k++){const a=k*2.1+.4,yy=y0+(top-y0)*(.35+k*.2);box(.5,2.2,.3,x+Math.cos(a)*(r+.02),yy,z+Math.sin(a)*(r+.02),'#3a2a1a',0,0,-a+Math.PI/2,0)}}
function flatTower(x,y,z,r,h){cyl(r,r*1.08,h,x,y+h/2,z,WARM,1,12);cyl(r+.7,r+.5,1.2,x,y+h+.6,z,CAP,0,12);for(let k=0;k<8;k++){const a=k/8*Math.PI*2;box(1,1.2,.6,x+Math.cos(a)*(r+.3),y+h+1.8,z+Math.sin(a)*(r+.3),WARM2,0,0,-a+Math.PI/2,0)}}
function wallRing(o,yb,yt,par,skip,st){const pts=lineAt(ring(o,8),6);for(let i=0;i<pts.length;i++){const a=pts[i],c=pts[(i+1)%pts.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]),ry=Math.atan2(-(c[1]-a[1]),c[0]-a[0]),mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;
 at(mx,yb,mz,ry,()=>{box(l+.2,yt-yb,3.2,0,(yt-yb)/2,0,WARM,1);box(l+.2,.25,3.6,0,yt-yb+.12,0,CAP,0);if(par&&!(skip&&skip(mx,mz)))box(l+.2,par,.6,0,yt-yb+par/2,-1.3,WARM2,1)});st.walls++}return pts}
function flight(ax,bx,z,ay,by,floor,st){const n=Math.round(Math.abs(by-ay)/.6),tr=Math.abs(bx-ax)/n;for(let k=0;k<n;k++){const x=ax+(bx-ax)*(k+.5)/n,top=ay+(by-ay)*(k+1)/n;if(top-floor>.05)box(tr+.05,top-floor,5,x,(top+floor)/2,z,'#c9b994',1);box(tr+.1,.14,5.2,x,top+.07,z,'#ddd0ae',0)}
 box(Math.hypot(bx-ax,by-ay),.9,.4,(ax+bx)/2,(ay+by)/2+.75,z+2.5,'#c2b391',0,0,0,Math.atan((by-ay)/(bx-ax)));st.stair+=Math.hypot(bx-ax,by-ay)}
function knight(x,y,z,ry){at(x,y,z,ry,()=>{box(.95,1.9,.6,0,.95,0,'#9aa2a8',0);box(1.1,.5,.7,0,1.75,0,'#7d858c',0);box(.65,.7,.65,0,2.3,0,'#b8bec4',0);box(.12,.6,.5,0,2.85,0,'#a63a2a',0);box(1,1.6,.08,0,1.2,-.36,'#2f5a62',0);box(.08,3.2,.08,.6,1.6,.1,'#55361f',0);box(.7,.9,.12,-.6,1.2,.35,'#a63a2a',0)})}
function catapult(x,y,z,ax,az,list){const ry=Math.atan2((ax===undefined?455:ax)-x,(az===undefined?-45:az)-z),W='#7a5434',WD='#55361f',WL='#8a6a40',IR='#2a3136',RED='#a63a2a',GD='#d9a441';at(x,y,z,ry,()=>{
 cyl(9.5,9.5,.12,0,.06,-2,'#cfc0a0',0,24);put(CUR,new T.TorusGeometry(9.2,.22,4,32),RED,0,0,.16,-2,Math.PI/2,0,0,0);
 for(const s of[-1,1]){box(.8,.8,13,s*2.6,1.1,-.5,WD,0);box(.8,8,.8,s*2.6,5.4,1,W,0);box(.6,7.6,.6,s*2.6,4.2,-1.9,W,0,.78,0,0);box(.6,7,.6,s*2.6,4.3,3.6,W,0,-.72,0,0);
  for(const wz of[-4.4,3.8]){cyl(1.5,1.5,.5,s*3.4,1.5,wz,WD,0,14,0,0,Math.PI/2);cyl(.4,.4,.7,s*3.4,1.5,wz,IR,0,8,0,0,Math.PI/2);for(let q=0;q<4;q++)box(.14,2.7,.14,s*3.68,1.5,wz,WL,0,q*Math.PI/4,0,0)}}
 for(const cz of[-6.4,-2.6,1,5.4])box(6,.7,.8,0,1.1,cz,WD,0);cyl(.4,.4,6.6,0,9,1,IR,0,8,0,0,Math.PI/2);
 box(.8,.8,15.2,0,6.9,-2.6,WL,0,-.524,0,0);for(const q of[-6,-3,0,3])box(.9,.14,.9,0,6.9+q*.5,-2.6+q*.866,IR,0,-.524,0,0);
 box(.16,2,.16,0,9.6,4.6,IR,0);box(3,3,3,0,7.1,4.6,'#5a5f5c',0);for(const q of[-1,1]){box(3.1,.3,3.1,0,7.1+q*.9,4.6,IR,0)}
 cyl(2.1,1.5,1.3,0,3,-9.3,WD,0,14);cyl(1.85,1.85,.08,0,3.66,-9.3,WL,0,14);put(CUR,new T.TorusGeometry(2,.2,5,18),IR,0,0,3.66,-9.3,Math.PI/2,0,0,0);cyl(1.25,1.3,.34,0,3.84,-9.3,RED,0,12);cyl(.9,.9,.1,0,4.04,-9.3,GD,0,10);
 for(const q of[-1,1])box(.12,2.4,.12,q*1.2,2.1,-8.6,IR,0,.5,0,0);
 cyl(.5,.5,5.2,0,2,-5.6,WL,0,8,0,0,Math.PI/2);for(const s of[-1,1])for(let q=0;q<4;q++)box(.14,2.2,.14,s*2.95,2,-5.6,W,0,q*Math.PI/4,0,0);box(.12,.12,3.4,0,2.6,-7.4,'#c9b28a',0,.2,0,0);
 box(1.6,.5,3.2,3.7,.25,-9.3,WL,0);box(1.6,.5,1.6,3.7,.75,-9.9,WL,0);box(1.6,.5,.8,3.7,1.25,-10.3,WL,0);
 for(const s of[-1,1]){box(.24,9,.24,s*5.6,4.5,7.4,WD,0);box(.08,3.4,1.9,s*5.6,7.1,6.3,s>0?RED:'#2f5a62',0);put(CUR,new T.ConeGeometry(.3,.8,6),GD,0,s*5.6,9.4,7.4,0,0,0,0);
  box(.2,3,.2,s*5.6,1.5,-9.3,WD,0);box(.4,.5,.4,s*5.6,3.2,-9.3,IR,0);put(CUR,new T.ConeGeometry(.3,.8,6),'#ffb24a',0,s*5.6,3.85,-9.3,0,0,0,0)}
 box(11.2,.06,.06,0,8.6,7.4,IR,0);for(let q=0;q<9;q++)box(.7,.7,.04,-4.8+q*1.2,8.2,7.4,[RED,GD,'#2f5a62'][q%3],0,0,0,Math.PI/4);
 at(-6.6,0,-4,.5,()=>{box(.3,4.4,.3,0,2.2,0,WD,0);box(4.2,1.7,.2,0,4,0,RED,0);box(4.4,.14,.24,0,4.9,0,GD,0);box(4.4,.14,.24,0,3.1,0,GD,0);box(2,.34,.06,-.3,4,.12,'#f4ecd8',0);put(CUR,new T.ConeGeometry(.55,1,3),'#f4ecd8',0,1.2,4,.12,0,0,-Math.PI/2,0)});
 for(let q=0;q<5;q++)for(const s of[-1,1]){const g=new T.IcosahedronGeometry(.75+((q*7+s+9)%3)*.12,0);g.scale(1,.7,1);put(CUR,g,q%2?'#d9b45a':'#c9a24a',0,s*(6.6+((q*5)%3)*.5),.5,-1+q*2.1,0,q,0,0)}});
 const sn=Math.sin(ry),cs=Math.cos(ry);(list||CATS).push([x-9.3*sn,y+5.6,z-9.3*cs,ry])}
function build(){ROOF=new T.CylinderGeometry(1,1,1,3,1);const low=L.tier==='low',b=new Batch(),r=rand(17),T0=performance.now(),st={houses:0,towers:0,walls:0,scrub:0,cliffTris:0,stair:0,keep:0};
 const ms=[];scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.geometry&&o.geometry.attributes.position)ms.push(o)});const rc=new T.Raycaster(),roofAt=(x,z)=>{rc.set(new T.Vector3(x,150,z),new T.Vector3(0,-1,0));rc.far=200;const h=rc.intersectObjects(ms,false)[0];return h?h.point.y:0};
 const KEEP=[[-28,-72,9.5,94],[-15,-64,8.6,106],[-40,-66,7.8,74],[-30,-54,7.8,84],[-46,-54,6.6,58]],keepAt=KEEP.map(([x,z,rr,top])=>[x,z,rr,top,Math.max(0,roofAt(x,z)-1)]);
 const DOMES=[[330,700],[-320,700],[460,560],[160,820],[-120,840]].map(([x,z])=>[x,z,L.landH(x,z)]).sort((a,c)=>c[2]-a[2]);const DOME=DOMES[0];
 const BACK=[[-30,300],[-46,298],[-20,296],[-40,320]].map(([x,z])=>[x,z,L.landH(x,z)]).filter(q=>q[2]>-128)[0]||[-60,330,L.landH(-60,330)];
const S1={x:44,z:OUTS[0].z1+7},S2={x:-20,z:OUTS[1].z1+7};
 into(b,()=>{
  cliff(lineAt([[-62,-81],[60,-81],[60,-36],[22,-36],[22,12],[60,12],[60,112],[-62,112]],7),[[0,0],[-6,1.4],[-6,3.4],[-15,4.8],[-15,6.8],[-26,8.6],[TY,EDGE]],9,st);
  const sp=[];for(let i=0;i<36;i++){const a=i/36*Math.PI*2;sp.push([SPIRE.x+Math.cos(a)*6.5,SPIRE.z+Math.sin(a)*6.5])}cliff(sp,[[-.8,0],[-8,1],[-8,2.6],[-20,4],[-20,5.6],[TY,7]],13,st);
  cliff(lineAt(ring(OUTS[2],8),7),[[F[2],0],[F[2]-7,1.5],[F[2]-7,3.6],[F[2]-16,5],[F[2]-16,7.4],[F[2]-27,9.5],[F[2]-27,11.4],[F[2]-39,13.5],[FOOT,17]],11,st);
  const hole=new T.Path();hole.moveTo(HX0,-HZ0);hole.lineTo(HX1,-HZ0);hole.lineTo(HX1,24);hole.lineTo(34,24);hole.lineTo(34,0);hole.lineTo(HX1,0);hole.lineTo(HX1,-HZ1);hole.lineTo(HX0,-HZ1);hole.lineTo(HX0,-HZ0);const sc=new T.Path();sc.absarc(SPIRE.x,-SPIRE.z,SPIRE.r,0,Math.PI*2,true);
  put(CUR,shapeOf(OUTS[0],[hole,sc]),PAVE,0,0,F[0]+.006,0,0,0,0,0);put(CUR,shapeOf(OUTS[1],[ringPath(OUTS[0])]),PAVE,0,0,F[1]+.006,0,0,0,0,0);put(CUR,shapeOf(OUTS[2],[ringPath(OUTS[1])]),PAVE,0,0,F[2]+.006,0,0,0,0,0);
  wallRing(OUTS[0],F[1],F[0],1.2,(x,z)=>Math.abs(x-S1.x-2)<5&&z>OUTS[0].z1-4,st);wallRing(OUTS[1],F[2],F[1],1.2,(x,z)=>Math.abs(x-S2.x-2)<5&&z>OUTS[1].z1-4,st);
  const rim=wallRing(OUTS[2],F[2],F[2]+WH,0,null,st);for(let i=0;i<rim.length;i+=2){const a=rim[i],c=rim[(i+1)%rim.length],ry=Math.atan2(-(c[1]-a[1]),c[0]-a[0]);at((a[0]+c[0])/2,F[2]+WH,(a[1]+c[1])/2,ry,()=>box(3.4,1.1,.6,0,.8,-1.5,WARM2,1))}
  for(let i=0;i<rim.length;i++){const a=rim[i],c=rim[(i+1)%rim.length],ry=Math.atan2(-(c[1]-a[1]),c[0]-a[0]);at((a[0]+c[0])/2,F[2]+WH,(a[1]+c[1])/2,ry,()=>box(Math.hypot(c[0]-a[0],c[1]-a[1])+.3,.75,.5,0,.6,-1.45,WARM,0))}
  for(let i=0;i<rim.length;i+=9){const [x,z]=rim[i];if(Math.abs(x)<16&&z>FRONT-8)continue;flatTower(x,F[2],z,3.8,WH+9);st.towers++}
  for(const s of[-1,1])flatTower(s*9,F[2],FRONT,4.6,WH+13);
  box(5,-TY,5,-5.7,TY/2,128,'#c9b994',1);box(5.2,.14,5.2,-5.7,.07,128,'#ddd0ae',0);box(5,19,10.6,-62.5,(TY-19)/2,130.6,'#c9b994',1);box(5.1,.14,10.8,-62.5,-18.93,130.6,'#ddd0ae',0);box(.4,1,10.8,-64.9,-18.4,130.6,'#c2b391',0);
  flight(-8.2,-60,128,0,-19,TY,st);flight(-60,-8.2,133.2,-19,TY,TY,st);
  box(5,12,5,S1.x+2.5,F[1]+6,S1.z,'#c9b994',1);flight(S1.x,S1.x-22,S1.z,F[0],F[1],F[1],st);box(5,12,5,S2.x+2.5,F[2]+6,S2.z,'#c9b994',1);flight(S2.x,S2.x-22,S2.z,F[1],F[2],F[2],st);
  for(const [S,k] of[[S1,0],[S2,1]]){box(5,.5,4.2,S.x+2.5,F[k]-.25,OUTS[k].z1+2.9,'#c9b994',0);for(const sd of[-1,1])box(.3,1,4.2,S.x+2.5+sd*2.65,F[k]+.5,OUTS[k].z1+2.9,'#c2b391',0);box(5.6,1,.3,S.x+2.5,F[k]+.5,S.z+2.65,'#c2b391',0);box(.3,1,5,S.x+5.15,F[k]+.5,S.z,'#c2b391',0)}
  const WT=F[2]+WH+.25;at(WS.x,0,WS.z0,-Math.PI/2,()=>flight(WS.z1-WS.z0,0,0,WT,F[2],F[2],st));box(5,WT-F[2],FRONT-1.5-WS.z1,WS.x,(WT+F[2])/2,(FRONT-1.5+WS.z1)/2,'#c9b994',1);box(5.2,.14,FRONT-1.4-WS.z1,WS.x,WT+.02,(FRONT-1.5+WS.z1)/2,'#ddd0ae',0);
  for(const [x,z,rr,top,y0] of keepAt){if(top-y0<12)continue;drum(x,y0,z,rr,top,16);st.keep++}
  for(let i=0;i<keepAt.length-1;i++){const [ax,az,,at1,ay]=keepAt[i],[bx,bz,,bt]=keepAt[i+1],h=Math.min(at1,bt)*.55,l=Math.hypot(bx-ax,bz-az);if(h-ay<6)continue;at((ax+bx)/2,ay,(az+bz)/2,Math.atan2(-(bz-az),bx-ax),()=>{box(l,h-ay,3.4,0,(h-ay)/2,0,WARM,1);box(l,.8,4,0,h-ay+.4,0,CAP,0)})}
  const want=low?70:170,F0=[-66,0,122,140];let tries=0;while(st.houses<want&&tries<want*40){tries++;const x=OUTS[2].x0+r()*(OUTS[2].x1-OUTS[2].x0),z=OUTS[2].z0+r()*(OUTS[2].z1-OUTS[2].z0),k=band(x,z,5.5);if(k<0||(k===0&&band(x,z,7)!==0))continue;
   if((x>F0[0]&&x<F0[1]&&z>F0[2]&&z<F0[3])||Math.hypot(x,z-128)<7||Math.hypot(x,z-164)<7||Math.hypot(x-SPIRE.x,z-SPIRE.z)<24||Math.hypot(x+50,z-185)<15||Math.hypot(x+30,z-146)<12||Math.hypot(x-16,z-141)<20||(x>30&&x<78&&z>-30&&z<6)||(Math.abs(x)<24&&z>FRONT-30)||(Math.abs(x-S1.x+11)<16&&Math.abs(z-S1.z)<6)||(Math.abs(x-S2.x+11)<16&&Math.abs(z-S2.z)<6))continue;
   const cx=Math.max(HX0,Math.min(HX1,x)),cz=Math.max(HZ0,Math.min(HZ1,z)),ry=Math.atan2(-(z-cz),x-cx)+Math.PI/2;house(x,F[k],z,ry+(r()-.5)*.2,k?4+r()*2:5+r()*3,k?5+r()*2:6+r()*4,4.5+r()*4,r);st.houses++}
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2,x=-50+Math.cos(a)*9,z=185+Math.sin(a)*9;at(x,TY,z,-a,()=>{box(3,.15,2.4,0,2.6,0,ROOFC[i%ROOFC.length],0);for(const s of[-1,1])box(.2,2.6,.2,s*1.3,1.3,1,'#55361f',0);box(2.6,.9,1.2,0,.45,-.4,'#8a6a40',0)})}
  cyl(1.6,2,2.4,-50,TY+1.2,185,'#c2b391',0,10);cyl(.6,.6,2.2,-50,TY+3,185,'#5aa0b0',0,8);
  at(-30,TY,146,0,()=>{box(18,7,10,0,3.5,0,'#cfc0a0',1);box(18.4,.6,10.4,0,7.3,0,'#a63a2a',0);box(.2,6,.2,9.4,10,0,'#2a2a2a',0);box(3,1.8,.05,10.9,12,0,'#a63a2a',0)});
  knight(K0[0],0,K0[1],Math.PI+.4);catapult(CATP[0],F[0],CATP[1]);knight(K1[0],F[0],K1[1],-Math.PI/2);for(let q=0;q<4;q++)for(const sd of[-1,1]){const px=-6+q*4.4,pz=134.4+q*.9+sd*2.6;box(.16,3.2,.16,px,F[0]+1.6,pz,'#55361f',0);box(.05,.9,.7,px,F[0]+2.7,pz+.36,q%2?'#a63a2a':'#d9a441',0)}for(const s of[-1,1])at(s*14,F[2],FRONT-6,0,()=>{box(.9,1.9,.6,0,.95,0,'#7b2a20',0);box(.6,.6,.6,0,2.2,0,'#e0b89a',0);box(.75,.5,.75,0,2.6,0,'#9aa2a8',0);box(.08,3,.08,.55,1.5,0,'#55361f',0)});
  catapult(BACK[0],BACK[2],BACK[1],0,200,RETS);catapult(HAYC[0],L.landH(HAYC[0],HAYC[1]),HAYC[1],0,150,RETS);
  at(DOME[0],DOME[2]-2,DOME[1],0,()=>{cyl(25,30,34,0,-9,0,'#7d9a5c',0,20);cyl(20,22,18,0,17,0,WARM,1,18);cyl(21,21,1.2,0,26.6,0,CAP,0,18);put(CUR,new T.SphereGeometry(18,16,7,0,Math.PI*2,0,Math.PI/2),WARM2,0,0,27,0,0,0,0,0);cyl(2.6,2.6,5,0,47.5,0,CAP,0,10);put(CUR,new T.ConeGeometry(3,3,10),WARM2,0,0,51.5,0,0,0,0,0);for(let k=0;k<12;k++){const a=k/12*Math.PI*2;box(1.4,9,.5,Math.cos(a)*21.2,16,Math.sin(a)*21.2,'#3a2a1a',0,0,-a+Math.PI/2,0)}});
 });
 L.tierRoute={floors:F,band,spire:SPIRE,flights:[[-8.2,-60,128,0,-19,TY],[-60,-8.2,133.2,-19,TY,TY],[S1.x,S1.x-22,S1.z,F[0],F[1],F[1]],[S2.x,S2.x-22,S2.z,F[1],F[2],F[2]]],outer:lineAt(ring(OUTS[2],8),12),centre:[(OUTS[2].x0+OUTS[2].x1)/2,(OUTS[2].z0+OUTS[2].z1)/2],keep:keepAt,dome:DOME,back:BACK,cats:CATS,rets:RETS,gate:GATE,knights:[K0,K1],wallStair:WS,land:[WS.x,F[2]+WH+.25,FRONT],gates:[{posts:[[-2.35,0,118.5],[2.35,0,118.5]],path:[[-40,-11.66,128],[-8.2,0,128],[-4.5,0,126.5]],out:[0,1]},{posts:[[S1.x-2.2,F[0],OUTS[0].z1+2],[S1.x+6.2,F[0],OUTS[0].z1+2]],path:[[S1.x-22,F[1],S1.z],[S1.x,F[0],S1.z],[S1.x+2,F[0],S1.z-1.5]],out:[0,1]},{posts:[[S2.x-6.2,F[1],OUTS[1].z1+2],[S2.x+2.2,F[1],OUTS[1].z1+2]],path:[[S2.x-22,F[2],S2.z],[S2.x,F[1],S2.z],[S2.x-2,F[1],S2.z-1.5]],out:[0,1]}]};
 for(const [xa,xb,fz,ya,yb] of L.tierRoute.flights){const lo=xa<xb;(L.walkS=L.walkS||[]).push({cx:(xa+xb)/2,cz:fz,c:1,s:0,hl:Math.abs(xb-xa)/2,hw:2.6,ya:lo?ya:yb,yb:lo?yb:ya})}
 L.walkS.push({cx:WS.x,cz:(WS.z0+WS.z1)/2,c:0,s:-1,hl:(WS.z1-WS.z0)/2,hw:2.6,ya:F[2],yb:F[2]+WH+.25});
const fair=new Batch(),fr=rand(23);into(fair,()=>{for(let i=0;i<9;i++){const x=150+fr()*70,z=300+fr()*45,cl=ROOFC[i%ROOFC.length];const gy=L.landH(x,z)-.2;cyl(4.2,4.4,2.8,x,gy+1.4,z,'#efe4ca',0,10);put(CUR,new T.ConeGeometry(5.3,3.8,10),cl,0,x,gy+4.7,z,0,0,0,0);box(1.4,2,.1,x,gy+1,z+4.34,'#55361f',0);box(.12,2.4,.12,x,gy+7.6,z,'#3a2a1a',0);box(1.6,.8,.05,x+.8,gy+8.4,z,cl,0)}
   const lx=160,lz=352;for(let i=0;i<14;i++){const fx=lx+i*3.4,fy=L.landH(fx,lz),ny=L.landH(fx+3.4,lz);box(.26,1.5,.26,fx,fy+.6,lz,'#55361f',0);if(i<13)for(const hh of[.7,1.2])box(3.45,.14,.12,fx+1.7,(fy+ny)/2+hh,lz,'#7a4f2e',0,0,0,Math.atan2(ny-fy,3.4))}
   const cx=-232,cz=330;for(let i=0;i<8;i++){const a=i/8*Math.PI*2,x=cx+Math.cos(a)*10,z=cz+Math.sin(a)*10,y=L.landH(x,z);at(x,y,z,-a+Math.PI/2,()=>{box(.9,1.8,.5,0,.9,0,'#4a4a52',0);box(.6,.6,.6,0,2.1,.05,'#9db08a',0);box(.5,.8,.06,0,1.4,.45,'#7fd6ff',0)})}
   cyl(3,3,.5,cx,L.landH(cx,cz)+.25,cz,'#2a2a2a',0,10);for(let i=0;i<6;i++){const a=i,x=cx+Math.cos(a)*4,z=cz+Math.sin(a)*4;box(.6,.2,.9,x,L.landH(x,z)+.3,z,'#3a2a1a',0,0,a,0)}});
 const sheep=low?120:320,sg=new T.BoxGeometry(1.2,.8,.7),sm=new T.InstancedMesh(sg,toon({col:'#f3eee2'}),sheep),srr=rand(31);const FL=[[160,430],[230,520],[-120,420],[60,560],[300,380]];
 for(let i=0;i<sheep;i++){const f=FL[i%FL.length],a=srr()*6.28,rd=Math.sqrt(srr())*22,x=f[0]+Math.cos(a)*rd,z=f[1]+Math.sin(a)*rd;dummy.position.set(x,L.landH(x,z)+.5,z);dummy.rotation.set(0,srr()*6.28,0);dummy.scale.setScalar(1);dummy.updateMatrix();sm.setMatrixAt(i,dummy.matrix)}
 const add=m=>{m.visible=!!L.pd;scene.add(m);L.PANO.push(m);return m};
 const m=add(new T.Mesh(geoOf(b,true),toon({batch:1,out:1})));if(!low)add(new T.Mesh(m.geometry,inkMat({batch:1})));
 add(new T.Mesh(geoOf(fair,true),toon({batch:1,out:1})));add(sm);
 const gb=new Batch();into(gb,()=>{box(2.46,6.8,.22,1.23,3.4,0,'#3a2a1a',0);for(const yy of[1,3.4,5.8])box(2.46,.22,.28,1.23,yy,0,'#2a3136',0);for(let q=0;q<4;q++)box(.08,6.8,.24,.35+q*.6,3.4,0,'#4a3526',0);box(.3,.5,.34,2.1,3.2,0,'#d9a441',0)});const lg=geoOf(gb,true);GATE.leaves=[-1,1].map(sd=>{const m=add(new T.Mesh(lg,toon({batch:1,out:1})));m.position.set(sd*2.5,0,GZ);m.rotation.y=sd>0?Math.PI:0;m.userData.nofoot=1;m.frustumCulled=false;m.onBeforeRender=()=>{const t=(sd>0?Math.PI:0)+(GATE.open[0]?sd*1.5:0);m.rotation.y+=(t-m.rotation.y)*.06};return m});
 L.tierInfo={...st,sheep,ms:+(performance.now()-T0).toFixed(1),walkTop:F[2]+WH+.25}}
L.landH=(x,z)=>L.land&&L.land.meshH?L.land.meshH(x,z):-125;
L.folkX=Object.assign(L.folkX||{},{gatek:{name:'Ser Oswin',role:'Knight of the upper gate',lines:['Hold there, reader. Past this gate the stair runs down into the lower city, and past the city there is only the wall.','Beyond the wall the doom scrollers walk the valley with the glass in their hands. They chase what they see, and they take a heart from anyone they catch.','So nobody leaves by this gate unread. Read me one passage and I will open the doors.']},wallk:{name:'Dame Hesper',role:'Knight of the lower wall',lines:['This is the last wall, reader. There is no road down the cliff, so the catapult is the way out, and it drops you in the hay by the port gate.','Out there you are on your own until you reach a gate. If the scrollers take your last heart, you wake up back in the castle.','One more read, the last one, and I will load the arm for you. A second catapult by the hay will throw you home to this wall.']}});
const SAY=[['Read to pass the upper gate','Read for Ser Oswin, and the upper gate opens.','The doors swing open. The stair to the lower city is yours.','Ser Oswin keeps the doors shut. Read it again, or try another book.'],['Read for your launch','Read for Dame Hesper, the last read before the catapult.','Dame Hesper loads the arm. Climb into the bucket when you are ready.','Dame Hesper shakes her head. Read it again, or try another book.']];
const sdO=(x,z)=>sdR(OUTS[2],x,z),lookAt=(x,y,z,tx,ty,tz)=>{const dx=tx-x,dy=ty-y,dz=tz-z,l=Math.hypot(dx,dy,dz)||1;return{x,y,z,yaw:Math.atan2(-dx,-dz),pitch:Math.asin(dy/l)}};
function ask(i){const api=window.RUN&&window.RUN.api;if(!api||!api.read){GATE.open[i]=true;return}api.read({what:SAY[i][1],then:ok=>{if(ok){GATE.open[i]=true;keepGates();return SAY[i][2]}return SAY[i][3]}})}
function knightCtx(i,FC){const id=i?'wallk':'gatek';return FC.heard&&FC.heard[id]?{label:SAY[i][0],go:()=>ask(i)}:{talk:id,who:L.folkX[id]}}
function fling(FC,q,to,name){FC.x=q[0];FC.y=q[1];FC.z=q[2];FC.yaw=Math.atan2(-(to.x-q[0]),-(to.z-q[2]));FC.pitch=.25;FC.vy=0;let dy=to.yaw-FC.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));FC.glide={a:{x:FC.x,y:FC.y,z:FC.z,yaw:FC.yaw,pitch:FC.pitch},b:to,dy:dy*.999,t:0,dur:6.5,lift:150,fling:1};FC.pin={name,x:to.x,y:to.y,z:to.z}}
function rideDown(FC,q){const h=L.port.hay;if(!FC.foot)return fling(FC,q,lookAt(h[0],h[1]+2.3,h[2],h[0]+12,h[1]+3,h[2]-9),'In the hay by the port gate');const dx=HAYC[0]-h[0],dz=HAYC[1]-h[2],l=Math.hypot(dx,dz),x=h[0]+dx/l*8.2,z=h[2]+dz/l*8.2,y=L.landH(x,z)+1.5;fling(FC,q,lookAt(x,y,z,HAYC[0],y+3,HAYC[1]),'By the hay at the port gate')}
function rideUp(FC,q){const R=L.tierRoute.land;fling(FC,q,lookAt(R[0],R[1]+1.5,R[2],R[0]-10,R[1]-4,R[2]-60),'On the lower wall')}
let SAFE=null;
function net(FC,x,y,z){if(!FC.foot||FC.glide||FC.cage)return;const d=sdO(x,z),fy=y-1.5;if(d>1.2)return;if(FC.gr&&fy>F[2]-.6&&fy<F[0]+3)SAFE=[x,y,z];else if(d<0&&fy<F[2]-6&&fy>FOOT-30){const q=SAFE||[-4,TY+1.5,136];FC.x=q[0];FC.y=q[1]+.2;FC.z=q[2];FC.vy=0}}
L.tierWalk=(x0,z0,x1,z1,fy)=>{if(!L.tierRoute)return true;
 if(fy>-12){if(!GATE.open[0]&&((z1>GZ-.6&&z0<=GZ-.6&&Math.abs(x1)<5)||(inHole(x0,z0,0)&&!inHole(x1,z1,0))))return false;if(Math.hypot(x1-SPIRE.x,z1-SPIRE.z)<8.4&&Math.hypot(x0-SPIRE.x,z0-SPIRE.z)>=8.4)return false}
 if(fy<F[0]+6&&fy>F[2]-4&&sdO(x0,z0)<=.85&&sdO(x1,z1)>.85)return false;return true};
(L.flyCtx=L.flyCtx||[]).push((x,y,z)=>{const FC=L.fly,R=L.tierRoute;if(!FC||!FC.on||!R)return null;net(FC,x,y,z);const ft=FC.foot,near=(q,r)=>Math.hypot(x-q[0],z-q[1])<r;
 if(ft&&!GATE.open[0]&&near(K0,6)&&Math.abs(y-1.5)<4)return knightCtx(0,FC);
 if(ft&&!GATE.open[1]&&near(K1,6)&&Math.abs(y-1.5-F[0])<4)return knightCtx(1,FC);
 const c=CATS.find(q=>ft?Math.hypot(x-q[0],z-q[2])<16&&Math.abs(y-1.5-q[1]+5.6)<5:Math.hypot(x-q[0],z-q[2])<17&&Math.abs(y-q[1])<14);
 if(c){if(ft&&!GATE.open[1])return{label:'The arm is not loaded. Speak to the knight of the wall',go:()=>{}};return L.port&&L.port.hay?{label:'Ride the catapult to the port',go:()=>rideDown(FC,c)}:null}
 const r=RETS.find(q=>Math.hypot(x-q[0],z-q[2])<17&&Math.abs(y-q[1])<14);return r?{label:'Ride the catapult back to the castle wall',go:()=>rideUp(FC,r)}:null});
const b0=L.build;L.build=function(){b0.apply(this,arguments);try{build()}catch(e){console.warn('The lower tier sketch did not build',e)}};
})();
