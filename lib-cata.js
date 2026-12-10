(function(){
const L=window.LIB,QR=(new URLSearchParams(location.search).get('cata')||'').toLowerCase();
if(QR==='old')return;
const QV=['a','b','c'].includes(QR)?QR:'a';
L.cataV=QV;
const YU=L.YU,CZ=-59,PI=Math.PI,TAU=PI*2,LOW=L.tier==='low',MID=L.tier==='mid',POOL=QV==='a';
const WS=YU-.22,WDEEP=YU-2.6,WSH=YU-.66,DX0=-13.5,DX1=13.5,DZ1=-71,PZ1=-66.3,SKEY='rm-cata-sunken';
const STONES=[[-14.6,-72.4,.55],[-12.4,-72.9,.55],[-10.4,-73.4,.55],[-8.4,-73.1,.55],[-6.5,-72.6,.55],[-4.7,-72.5,.55],[-2.5,-72.9,1.1]],CHX=5.4,CHZ=-74.7;
const WST={on:false,swim:false,wade:false,depth:0,inP:false};let EYE=1.68,DIP=0;const DV={t:-1,d:1,a:0,dive:false};
const sunkFound=()=>{try{return localStorage.getItem(SKEY)==='1'}catch(e){return false}};
function inPool(x,z){return POOL&&x>-19.1&&x<19.1&&z<PZ1&&z>-76.2}
function bedAt(x,z){if(z>-66.9)return YU-.12;if(z>-67.5)return YU-.4;const dx=Math.max(DX0-x,x-DX1,0),dz=Math.max(z-DZ1,0),d=Math.hypot(dx,dz);if(d>=1.6)return WSH;const t=d/1.6;return WDEEP+(WSH-WDEEP)*t*t*(3-2*t)}
function stoneAt(x,z){for(const s of STONES)if((x-s[0])*(x-s[0])+(z-s[1])*(z-s[1])<s[2]*s[2])return s[2]>1?YU-.05:YU-.1;return null}
function solidAt(x,z){const s=stoneAt(x,z);return s!=null?s:bedAt(x,z)}
const floatY=()=>WS+.3-EYE;
function playerFloor(x,z){const b=solidAt(x,z),f=floatY();if(b>=f-.02)return b;return Math.max(b,f+Math.sin(tt*1.7)*.045-DIP)}
L.cataWater={st:WST,dv:DV};L.waterAt=(x,z)=>{if(!inPool(x,z))return null;const b=solidAt(x,z);return b>=WS?null:b<floatY()-.02?'deep':'shallow'};
if(POOL){
 const e0=L.edgeH;L.edgeH=function(x,z,y){if(y<-3&&inPool(x,z))return x===P.x&&z===P.z?playerFloor(x,z):Math.max(solidAt(x,z),WS-.3);return e0?e0(x,z,y):null};
 const sp0=L.speed;L.speed=function(){const s=sp0();if(!WST.on||!WST.inP)return s;return WST.swim?s*.42:WST.wade?s*(1-.45*Math.min(1,WST.depth/.44)):s};
 const j0=L.jump;L.jump=function(rep){if(WST.on&&WST.swim&&P.on&&P.ground&&!P.sit&&!L.busy){P.vy=8.2;P.ground=false;P.jmp=true;if(L.waterJump)L.waterJump();return}return j0(rep)};
 const bl0=L.blockedLv;L.blockedLv=function(x,z,r,lv){if(bl0(x,z,r,lv))return true;if(lv==='u'&&WST.on&&P.y<-3&&inPool(P.x,P.z)){const f=inPool(x,z)?solidAt(x,z):YU;if(f-P.y>.62)return true}return false}}
const V={
 a:{h:11,rh:8,stone:'#8c7f66',stoneL:'#d6c8a4',trim:'#d9a441',floor:'#7a6f5a',fur:'#45352e',iron:'#1c2a2e',fog:'#0a1a22',amb:[.1,.13,.21],sun:.12,wA:'#2a5a64',wB:'#0d2730',books:['#a63a2a','#1f5a66','#d9a441','#3c3a6b','#6b2a4a','#2f6b55','#8a4a2a','#efe2c4','#274b7a'],door:'#2a3236',mote:[1,.88,.62],bk:'#4a3a2c'},
 b:{h:6.5,rh:6.5,stone:'#7a5c48',stoneL:'#bfa983',trim:'#9fb59a',floor:'#6e6552',fur:'#37413f',iron:'#1c2a2e',fog:'#0a1e26',amb:[.08,.15,.17],sun:.1,wA:'#2f6f78',wB:'#0b2a33',books:['#1f5a66','#2f6b55','#4a6b2a','#efe2c4','#274b7a','#6b8a7a','#a63a2a','#d9a441'],door:'#22343a',mote:[.7,.92,.88],bk:'#2c4a48'},
 c:{h:8.5,rh:7,stone:'#6e3c2e',stoneL:'#a8774f',trim:'#d9a441',floor:'#4a3a30',fur:'#2a201c',iron:'#161e21',fog:'#170c08',amb:[.15,.08,.06],sun:.08,wA:'#3a2418',wB:'#0e0806',books:['#55361f','#a63a2a','#3a2a22','#6b2a1a','#8a4a2a','#d9a441','#1c2a2e','#7a2a52'],door:'#1a1f22',mote:[1,.55,.22],bk:'#2a1c16'}}[QV];
let sd=20261202;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,rb=(a,b)=>a+r()*(b-a),rp=a=>a[Math.floor(r()*a.length)];
let CA=null,NB=null,UPF=.48;const CAND=[],PERCH=[],DRIP=[],RAYS=[],BAN=[],CH=[],BOATP=[],EM={p:[],c:[]};
const PZ=[-70,-64,-54,-48],PX=[-12,-6,6,12],BAYS=[[-19,-12],[-12,-6],[-6,6],[6,12],[12,19]],RIBZ=[-42.4,-48,-54,-64,-70,-75.6];
const CW=[-4.6,4.1,-61.55],CB=[-1.05,1.85,-61.3],SIDEZ=[[-75.6,-70.6],[-69.4,-64.6],[-63.4,-54.6],[-53.4,-48.6],[-47.4,-42.4]];
function emq(cx,cy,cz,ux,uy,uz,vx,vy,vz,col){const c=new T.Color(col),Q=[[cx-ux-vx,cy-uy-vy,cz-uz-vz],[cx+ux-vx,cy+uy-vy,cz+uz-vz],[cx+ux+vx,cy+uy+vy,cz+uz+vz],[cx-ux+vx,cy-uy+vy,cz-uz+vz]];for(const i of[0,1,2,0,2,3]){EM.p.push(Q[i][0],Q[i][1],Q[i][2]);EM.c.push(c.r,c.g,c.b)}}
function inv(g){g=g.index?g.toNonIndexed():g;const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i+=9)for(let k=0;k<3;k++){const a=p[i+3+k];p[i+3+k]=p[i+6+k];p[i+6+k]=a;const b=n[i+3+k];n[i+3+k]=n[i+6+k];n[i+6+k]=b}for(let i=0;i<n.length;i++)n[i]=-n[i];return g}
function arch(xm,s,ys,h,n){const Q=[];if(h>=s){const R=(s*s+h*h)/(2*s),cx=-s+R,a1=Math.atan2(h,-cx);for(let i=0;i<=n;i++){const a=PI+(a1-PI)*i/n;Q.push([xm+cx+R*Math.cos(a),ys+R*Math.sin(a)])}for(let i=n-1;i>=0;i--){const a=PI+(a1-PI)*i/n;Q.push([xm-cx-R*Math.cos(a),ys+R*Math.sin(a)])}}
 else{const R=(s*s+h*h)/(2*h),cy=h-R,a0=Math.atan2(-cy,-s);for(let i=0;i<=2*n;i++){const a=a0+(PI-2*a0)*i/(2*n);Q.push([xm+R*Math.cos(a),ys+cy+R*Math.sin(a)])}}return Q}
function vault(Q,col,z0,z1,th){const zl=z0-z1,zc=(z0+z1)/2;for(let i=0;i<Q.length-1;i++){const [ax,ay]=Q[i],[bx,by]=Q[i+1];box(Math.hypot(bx-ax,by-ay)+.08,th||.3,zl,(ax+bx)/2,(ay+by)/2,zc,col,1,0,0,Math.atan2(by-ay,bx-ax))}}
function ribs(Q,z,col,w){for(let i=0;i<Q.length-1;i++){const [ax,ay]=Q[i],[bx,by]=Q[i+1],dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy),nx=dy/l,ny=-dx/l;box(l+.05,.3,w||.42,(ax+bx)/2+nx*.2,(ay+by)/2+ny*.2,z,col,0,0,0,Math.atan2(dy,dx))}}
function arcZ(x,za,zb,ys,h,col){const s=Math.abs(zb-za)/2,Q=arch(-(za+zb)/2,s,ys,h,6);at(x,0,0,PI/2,()=>{for(let i=0;i<Q.length-1;i++){const [ax,ay]=Q[i],[bx,by]=Q[i+1];box(Math.hypot(bx-ax,by-ay)+.05,.3,.46,(ax+bx)/2,(ay+by)/2,0,col,0,0,0,Math.atan2(by-ay,bx-ax))}})}
function walls(){const H=V.h,Y=YU;if(POOL)box(40,.4,25.3,0,Y-.2,-53.65,V.floor,2);else box(40,.4,36,0,Y-.2,CZ,V.floor,2);box(39.6,H,.8,0,Y+H/2,-41.6,V.stone,1);box(39.6,H,.8,0,Y+H/2,-76.4,V.stone,1);box(.8,H,35.6,-19.4,Y+H/2,CZ,V.stone,1);box(.8,H,35.6,19.4,Y+H/2,CZ,V.stone,1)}
function ring(rr,th,h,y,col,mat,gap,n){n=n||48;for(let k=0;k<n;k++){const a0=k/n*TAU,a1=(k+1)/n*TAU,m=(a0+a1)/2,mm=Math.atan2(Math.sin(m),Math.cos(m));if(gap&&Math.abs(mm)<gap)continue;const x0=Math.sin(a0)*rr,z0=CZ+Math.cos(a0)*rr,x1=Math.sin(a1)*rr,z1=CZ+Math.cos(a1)*rr;at((x0+x1)/2,0,(z0+z1)/2,Math.atan2(-(z1-z0),x1-x0),()=>box(Math.hypot(x1-x0,z1-z0)+.06,h,th,0,y,0,col,mat))}}
function bookRun(ck,ax,az,bx,bz,y0,y1,pal,perch){const arr=L.chunk(CA,ck),dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz),ry=Math.atan2(-dz,dx),nx=-dz/len,nz=dx/len;
 at((ax+bx)/2,0,(az+bz)/2,ry,()=>{let y=y0;const e0=-len/2+.03,e1=len/2-.03;
  while(y<y1-.14){if(r()<UPF){const bh=Math.min(y1-y,.34+r()*.18);if(bh<.2)break;let u=e0;while(u<e1){const w=.06+r()*.08,h=bh*(.74+r()*.24),d=.26+r()*.08;if(u+w>e1)break;if(r()<.03){u+=.1+r()*.2;continue}const lean=r()<.05?(r()-.5)*.3:0;L.book(arr,u+w/2,y+h/2,d/2+.01,w,h,d,0,lean,rp(pal));u+=w+.004}y+=bh+.02}
   else{const n=2+Math.floor(r()*3);for(let k=0;k<n&&y<y1-.06;k++){let u=e0+r()*.15;const h=.06+r()*.06;while(u<e1-.3){const w=Math.min(e1-u,.4+r()*.3),d=.28+r()*.08;L.book(arr,u+w/2,y+h/2,d/2+.01,w,h,d,(r()-.5)*.08,0,rp(pal));u+=w+.01+r()*.04}y+=h+.004}}}});
 if(y0<YU+2.5)L.seg('u',ax+nx*.2,az+nz*.2,bx+nx*.2,bz+nz*.2,.2);
 if(perch!==false)for(let t=.15;t<.95;t+=1.6/len)PERCH.push([ax+dx*t+nx*.42,rb(y0+.6,Math.max(y0+.8,y1-.3)),az+dz*t+nz*.42,nx,nz])}
function sideRuns(ck,y0,y1,pal){SIDEZ.forEach(([z0,z1],i)=>{bookRun(ck+'w',-19,z1,-19,z0,y0,y1,pal);bookRun(ck+'e',19,z0,19,z1,y0,y1,pal)})}
function heap(ck,x,z,R,top,pal){const arr=L.chunk(CA,ck),K=Math.max(3,Math.round(top/.1));for(let k=0;k<K;k++){const rad=R*(1-k/K)+.15,n=Math.floor(rad*rad*9)+1;for(let j=0;j<n;j++){const a=r()*TAU,q=rad*Math.sqrt(r());L.book(arr,x+Math.cos(a)*q,YU+.05+k*.1,z+Math.sin(a)*q,.42+r()*.2,.09,.3+r()*.06,r()*PI,(r()-.5)*.12,rp(pal))}}}
function cand(x,y,z,h,e){cyl(.045,.05,h,x,y+h/2,z,'#efe2c4',0,6);cyl(.11,.08,.04,x,y+.02,z,V.trim,0,8);CAND.push({x,y:y+h,z,e:e?1:0,k:e?1:0,on:e?1:0,t:1})}
function stand(x,z,h,e){cyl(.03,.03,h,x,YU+h/2,z,V.iron,0,5);cyl(.2,.05,.06,x,YU+.03,z,V.iron,0,6);cand(x,YU+h,z,.22,e)}
function shelves(){L.shelfWall(CA,'Rare books',-16,-76,-4,-76,3.6,5,{genre:'Rare books'});L.shelfWall(CA,'Rare books',4,-76,16,-76,3.6,5,{genre:'Rare books'});L.shelfWall(CA,'Rare books',16,-42,4,-42,3.6,5,{genre:'Rare books'});L.shelfWall(CA,'Rare books',-4,-42,-16,-42,3.6,5,{genre:'Rare books'})}
function ladders(h){at(17.7,YU,-64.2,0,()=>ladder(0,0,h,.5));at(-18,YU,-57.2,0,()=>ladder(0,0,h,.5));L.cir('u',17.7,-64.2,.3);L.cir('u',-18,-57.2,.3)}
function drum(RH,col,lin){const Y=YU;ring(5.6,.6,RH,Y+RH/2,col,1,.42,40);ring(5.6,.6,RH-4.95,Y+4.95+(RH-4.95)/2,col,1,0,40);
 const sh=new T.Shape();sh.moveTo(-2.75,0);sh.lineTo(2.75,0);sh.lineTo(2.75,4.95);sh.lineTo(-2.75,4.95);sh.lineTo(-2.75,0);const ho=new T.Path();ho.absarc(0,2.1,2.25,0,TAU,true);sh.holes.push(ho);
 put(CUR,new T.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:false,curveSegments:24}),lin||V.stoneL,1,0,Y,-53.76,0,0,0,0);
 for(let k=0;k<14;k++){const a=k/14*TAU+PI/14;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.5)continue;box(.34,RH-.1,.2,Math.sin(a)*5.95,Y+RH/2,CZ+Math.cos(a)*5.95,V.stoneL,1,0,a,0)}
 into(NB,()=>{put(NB,new T.CircleGeometry(5.3,36),'#3d342c',2,0,Y+.012,CZ,-PI/2,0,0,0)})}
function furnace(){const Y=YU,col=V.fur,ir=V.iron,RH=V.rh;
 box(1.5,4.6,.5,-1.95,Y+2.3,-61.95,col,1);box(1.5,4.6,.5,1.95,Y+2.3,-61.95,col,1);box(2.5,2.3,.5,0,Y+3.45,-61.95,col,1);box(5.4,4.6,1.2,0,Y+2.3,-63.6,col,1);
 for(const sx of[-1,1])box(.14,2.25,1.1,sx*1.26,Y+1.12,-62.75,'#1a1210',0);box(2.6,.14,1.1,0,Y+2.27,-62.75,'#1a1210',0);
 for(let i=0;i<=8;i++){const a=PI*i/8,x=Math.cos(a)*1.38,y=2.2+Math.sin(a)*.5;box(.34,.42,.56,x,Y+y,-61.9,i%2?V.trim:V.stoneL,0,0,0,a-PI/2)}
 box(5.6,.24,1.7,0,Y+4.72,-63.1,ir);for(const y of[.6,4.2])box(5.5,.16,.08,0,Y+y,-61.68,ir);for(const x of[-2.55,2.55])box(.16,4.5,.08,x,Y+2.25,-61.68,ir);
 for(let i=0;i<10;i++)for(const y of[.6,4.2])box(.09,.09,.06,-2.4+i*.53,Y+y,-61.62,V.trim);
 put(CUR,new T.CylinderGeometry(1.1,2.9,Math.min(RH,7.8)-4.84,4,1),col,1,0,Y+4.84+(Math.min(RH,7.8)-4.84)/2,-62.6,0,PI/4,0,1);
 box(2.3,.3,1.0,0,Y+.15,-62.5,'#2a1a14',0);for(const z of[-61.9,-62.3])box(2.3,.1,.1,0,Y+.42,z,ir);
 const W=[CW[0],Y+CW[1]-.1,CW[2]],B=[CB[0],Y+CB[1]-.1,CB[2]],dx=B[0]-W[0],dy=B[1]-W[1],dz=B[2]-W[2],hl=Math.hypot(dx,dz),ry=Math.atan2(-dz,dx),pt=Math.atan2(dy,hl),ln=Math.hypot(hl,dy);
 at((W[0]+B[0])/2,(W[1]+B[1])/2,(W[2]+B[2])/2,ry,()=>{box(ln,.06,.62,0,0,0,ir,0,0,0,pt);for(const s of[-1,1])box(ln,.16,.05,0,.08,s*.31,V.trim,0,0,0,pt)});
 at(W[0],W[1],W[2],ry,()=>{box(.2,1.1,1.0,-.25,.4,0,ir)});
 heap('pile',1.85,-60.5,.85,.75,V.books.concat(['#2a1a14','#3a2a22']));
 L.bx('u',-2.75,2.75,-64.6,-61.6);L.cir('u',1.85,-60.5,.75);
 for(const sx of[-1,1]){const a=PI+sx*.9,x=Math.sin(a)*5.15,z=CZ+Math.cos(a)*5.15;BAN.push([x,YU+Math.min(RH,7.6)-.6,z,Math.atan2(-x,CZ-z),1.3,2.9])}
 into(NB,()=>{at(W[0],W[1]+.35,W[2],ry,()=>put(NB,new T.PlaneGeometry(.9,.9),'#07090a',0,.02,0,0,0,PI/2,0,0))})}
function poolShell(){const Y=YU,S=V.stone,dk='#2c4a48';
 box(39.6,2.9,.8,0,Y-1.45,-76.4,S,1);for(const sx of[-1,1])box(.8,2.9,10.3,sx*19.4,Y-1.45,-71.2,S,1);
 box(38.8,.6,.6,0,Y-.42,-66.6,V.stoneL,1);box(38.8,.32,.6,0,Y-.56,-67.2,V.stoneL,1);
 {const g=new T.PlaneGeometry(38.4,8.7,LOW?19:38,LOW?9:17);g.rotateX(-PI/2);g.translate(0,0,-71.85);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,bedAt(p.getX(i),p.getZ(i)));g.computeVertexNormals();put(CUR,g,'#4a5a52',2,0,0,0,0,0,0,0)}
 box(38.8,.36,.05,0,WS+.06,-75.97,dk,1);for(const sx of[-1,1])box(.05,.36,9.7,sx*18.97,WS+.06,-71.15,dk,1);
 for(const x of PX)box(1.25,2.9,1.25,x,Y-1.05,-70,V.stoneL,1);for(const sx of[-1,1])box(.7,.9,1,sx*18.75,Y-.45,-70,V.stoneL,1);
 for(const [x,z,rr] of STONES){const b=bedAt(x,z)-.1,top=rr>1?Y-.05:Y-.1;cyl(rr*.92,rr*1.12,top-b,x,(top+b)/2,z,rr>1?V.stoneL:S,1,rr>1?16:10);if(rr>1)tor(rr*.92,.06,x,top,z,V.trim,PI/2,0,0)}
 at(CHX,0,CHZ,.4,()=>{const b=WDEEP;box(.95,.5,.6,0,b+.25,0,'#5a3a22',3);for(const y of[.12,.42])box(1.0,.07,.64,0,b+y,0,V.iron,0);box(.95,.1,.6,0,b+.7,-.42,'#5a3a22',3,-1.25,0,0);box(.14,.16,.05,0,b+.4,.32,V.trim,0);
  for(const [ox,oz,ry] of[[-.9,.3,.5],[.8,-.2,1.9],[-.5,-.55,2.6]])box(.42,.1,.32,ox,b+.05,oz,rp(V.books),3,0,ry,0)})}
function poolInner(){const Y=YU,arr=L.chunk(CA,'Asunk'),sh=LOW?[[9.6,-72.4,.35,Y+.55,2.4],[-9.6,-75.3,-.12,Y+.2,2.2]]:[[9.6,-72.4,.35,Y+.55,2.4],[-9.6,-75.3,-.12,Y+.2,2.2],[12.4,-75.2,-.5,Y+.9,1.8]];
 for(const [x,z,ry,top,len] of sh){const bot=bedAt(x,z)-.1,h=top-bot;at(x,0,z,ry,()=>{for(const sx of[-1,1])box(.08,h,.44,sx*len/2,bot+h/2,0,V.bk,3);box(len,h,.05,0,bot+h/2,-.2,V.bk,3);for(let y=top;y>bot;y-=.5)box(len,.05,.42,0,y,0,V.bk,3);
   for(let y=top-.5;y>Math.max(bot,WS-1.1);y-=.5){let u=-len/2+.08;while(u<len/2-.12){const w=.06+r()*.07,hh=.3+r()*.14;if(r()<.08){u+=.15;continue}L.book(arr,u+w/2,y+.03+hh/2,.02,w,hh,.3,0,r()<.12?(r()-.5)*.4:0,rp(V.books));u+=w+.005}}});
  const c=Math.cos(ry),s2=Math.sin(ry);L.seg('u',x-c*len/2,z+s2*len/2,x+c*len/2,z-s2*len/2,.3)}
 {const [ix,iz]=STONES[STONES.length-1];cyl(.03,.03,1.15,ix+.55,Y-.05+.575,iz-.2,V.iron,0,5);cyl(.2,.05,.06,ix+.55,Y-.02,iz-.2,V.iron,0,6);cand(ix+.55,Y+1.1,iz-.2,.22,1);for(let k=0;k<4;k++)L.book(arr,ix-.25,Y-.05+.05+k*.1,iz+.25,.42+r()*.1,.09,.3,r()*PI,0,rp(V.books))}
 for(const q of LOW?[[5.6,-72.6,2,.7,.13,0],[-5.6,-75.2,1.1,.35,.15,3.3]]:[[5.6,-72.6,2,.7,.13,0],[3.2,-75.2,1.4,.4,.17,2],[10.8,-74.6,1.3,.6,.2,1],[-5.6,-75.2,1.1,.35,.15,3.3]])BOATP.push(q)}
function buildA(){const Y=YU,H=V.h,S=V.stone,y1=LOW?Y+2.1:MID?Y+3.1:Y+4.0;UPF=.3;
 into(CA.shell,()=>{walls();
  for(const [x0,x1] of BAYS){const s=(x1-x0)/2,xm=(x0+x1)/2,Q=arch(xm,s,Y+4.2,s>5?6.8:4,8);vault(Q,S,-42,-76);for(const z of RIBZ)ribs(Q,z,V.stoneL)}
  for(const x of PX){box(.55,.5,34.8,x,Y+4.2,CZ,V.stoneL,1);[[-75.6,-70],[-70,-64],[-64,-54],[-54,-48],[-48,-42.4]].forEach(([za,zb])=>{if(Math.abs(x)===6&&za===-64)return;arcZ(x,za,zb,Y+2.6,1.35,V.stoneL)})}
  for(const x of PX)for(const z of PZ){cyl(.42,.5,4.0,x,Y+2.2,z,S,1,10);for(const [ox,oz] of[[.46,0],[-.46,0],[0,.46],[0,-.46]])cyl(.11,.11,4.0,x+ox,Y+2.2,z+oz,V.stoneL,0,6);box(1.25,.4,1.25,x,Y+.2,z,V.stoneL,1);box(1.35,.32,1.35,x,Y+4.05,z,V.trim,0)}
  for(const z of PZ)for(const sx of[-1,1]){box(.7,4.2,1.0,sx*18.75,Y+2.1,z,V.stoneL,1);L.bx('u',sx*18.75-.35,sx*18.75+.35,z-.5,z+.5)}
  for(const [x,y,z] of[[0,Y+10.95,-47.5],[0,Y+10.95,-71.5],[-9,Y+8.2,-58],[9,Y+8.2,-66]]){for(const s of[-1,1]){box(1.5,.16,.14,x,y-.22,z+s*.68,V.iron);box(.14,.16,1.5,x+s*.68,y-.22,z,V.iron)}for(let k=-2;k<=2;k++){box(.05,.1,1.3,x+k*.26,y-.26,z,V.iron);box(1.3,.1,.05,x,y-.26,z+k*.26,V.iron)}RAYS.push([x,y-.3,z])}
  drum(V.rh,S);
  put(CUR,new T.SphereGeometry(6.1,28,8,0,TAU,0,PI/2).scale(1,.42,1),S,1,0,Y+V.rh,CZ,0,0,0,0);tor(5.95,.13,0,Y+V.rh-.15,CZ,V.trim,PI/2,0,0);tor(5.95,.1,0,Y+5.05,CZ,V.trim,PI/2,0,0);cyl(0,.35,1.4,0,Y+V.rh+3.2,CZ,V.trim,0,8);
  ring(7.2,.18,.16,Y+.08,V.stoneL,1,.45,48);ring(5.98,.16,.26,Y+.13,V.stoneL,1,.42,48);box(5.6,.08,1.1,0,Y+.04,-53.05,V.stoneL,2);
  for(const sx of[-1,1]){for(const s of[-1,1])box(.14,.16,22,sx*9+s*.7,Y+.08,-55.3,V.stoneL,1);box(1.54,.16,.14,sx*9,Y+.08,-44.3,V.stoneL,1)}
  furnace();poolShell()});
 into(NB,()=>put(NB,inv(new T.SphereGeometry(5.32,24,8,0,TAU,0,PI/2).scale(1,.4,1)),'#4a3a2c',0,0,Y+V.rh-.02,CZ,0,0,0,0));
 L.Y0=YU;
 into(CA.inner,()=>{
  SIDEZ.forEach(([z0,z1])=>{const zc=(z0+z1)/2,l=z1-z0-.3;for(const sx of[-1,1]){box(.5,.1,l,sx*18.72,Y+1.05,zc,V.stoneL,1);box(.22,.15,l,sx*18.9,Y+.075,zc,V.stoneL,1);for(const o of[-.3,.3])cand(sx*18.62,Y+1.1,zc+o*l,.2+r()*.14)}});
  for(const z of[-76,-42]){const s=z<-50?1:-1;box(7.2,.1,.5,0,Y+1.05,z+s*.25,V.stoneL,1);for(const x of[-2.6,0,2.6])cand(x,Y+1.1,z+s*.25,.22+r()*.12)}
  for(const z of[-44.4,-47.6,-50.8])for(const sx of[-1,1]){const x=sx*2.7;for(const [ox,oz,h] of[[0,0,.75],[.18,.14,.5],[-.12,.2,.34]]){cyl(.14,.14,.01,x+ox*sx,Y+.005,z+oz,'#efe2c4',0,8);cand(x+ox*sx,Y,z+oz,h)}}
  for(const x of PX)for(const z of PZ)cand(x+(x>0?-.52:.52),Y+.4,z+(z>-59?.52:-.52),.24);
  for(const [x,z] of[[-2.95,-52.3],[2.95,-52.3],[-3.6,-50.8],[3.6,-50.8]])stand(x,z,1.15,1);
  ladders(8);shelves();poolInner()});
 sideRuns('A',Y+.15,y1,V.books);
 for(const z of[-76,-42]){const f=z<-50;const run=(a,b,y0,yy)=>f?bookRun('Ae'+z,a,z,b,z,y0,yy,V.books):bookRun('Ae'+z,b,z,a,z,y0,yy,V.books);run(-18.6,-16.2,Y+.15,y1);run(-3.8,3.8,Y+.15,y1);run(16.2,18.6,Y+.15,y1);if(!LOW){run(-16,-4,Y+3.75,y1+.6);run(4,16,Y+3.75,y1+.6)}}
 for(let k=0;k<10;k++){const a0=.62+k*.17,a1=a0+.17;for(const sx of[-1,1]){const x0=sx*Math.sin(a1)*5.28,z0=CZ+Math.cos(a1)*5.28,x1=sx*Math.sin(a0)*5.28,z1=CZ+Math.cos(a0)*5.28;sx>0?bookRun('Ad',x0,z0,x1,z1,Y+.15,LOW?Y+1.8:Y+3.1,V.books,false):bookRun('Ad',x1,z1,x0,z0,Y+.15,LOW?Y+1.8:Y+3.1,V.books,false)}}
 L.Y0=0;
 DRIP.push([9,Y+7.8,-52.5],[-9,Y+7.8,-67.5],[-6.6,Y+5.2,-61.5],[6.5,Y+5.2,-57.4]);
 CA.lights=[[0,Y+2,-46,.4],[0,Y+1.4,-61,2,1,.45,.15],[0,Y+1.3,-52.3,.8,1,.5,.18],[1.4,Y+2.6,-45.4,.32,.72,.85,1],[-8.2,Y+2.6,-55.8,.26,.72,.85,1],[1.4,Y+2.6,-69.4,.3,.72,.85,1]]}
function buildB(){const Y=YU,H=V.h,S=V.stone,stain='#2c4a48';
 into(CA.shell,()=>{walls();box(39.4,.9,.9,0,Y+.45,-41.95,stain,1);box(39.4,.9,.9,0,Y+.45,-76.05,stain,1);box(.9,.9,35.2,-19.05,Y+.45,CZ,stain,1);box(.9,.9,35.2,19.05,Y+.45,CZ,stain,1);
  for(const [x0,x1] of BAYS){const s=(x1-x0)/2,xm=(x0+x1)/2,Q=arch(xm,s,Y+3.4,s>5?3:2,8);vault(Q,S,-42,-76);for(const z of RIBZ)ribs(Q,z,V.stoneL,.5)}
  for(const x of PX){box(.9,.4,34.8,x,Y+3.4,CZ,V.stoneL,1);[[-75.6,-70],[-70,-64],[-64,-54],[-54,-48],[-48,-42.4]].forEach(([za,zb])=>{if(Math.abs(x)===6&&za===-64)return;arcZ(x,za,zb,Y+2.3,.95,V.stoneL)})}
  for(const x of PX)for(const z of PZ){box(1.0,3.4,1.0,x,Y+1.7,z,S,1);box(1.08,.9,1.08,x,Y+.45,z,stain,1);box(1.3,.3,1.3,x,Y+3.3,z,V.stoneL,1)}
  const cw=(w,d,x,z)=>box(w,.24,d,x,Y,z,V.floor,2);
  cw(3.4,10.8,0,-47.9);cw(38,1.8,0,-75.1);cw(38,1.8,0,-42.9);cw(11.4,2.2,13.05,-59);cw(11.4,2.2,-13.05,-59);cw(2.2,12.6,17.5,-59);cw(2.2,6,-17.6,-57.5);
  ring(6.7,1.3,.24,Y,V.floor,2,0,40);
  for(const [x,z] of[[-3.2,-46.5],[-5,-46.5],[-6.8,-46.2],[-8.6,-46.4],[-10.4,-46.6],[3.2,-46],[5,-46.3],[6.8,-46.1],[8.6,-46],[10.4,-46],[12.2,-46],[14,-46],[-9.2,-52],[-9.6,-54.4],[9.4,-66.5],[9.1,-68.8]])cyl(.36,.44,.26,x,Y+.01,z,V.stoneL,2,10);
  drum(H,S);box(5.6,.24,.3,0,Y+4.9,-53.3,V.trim,0);ring(5.98,.2,.9,Y+.45,stain,1,.42,40);
  furnace()});
 into(NB,()=>put(NB,inv(new T.CircleGeometry(5.32,36)),'#3a302a',0,0,Y+5.6,CZ,-PI/2,0,0,0));
 L.Y0=YU;
 into(CA.inner,()=>{
  for(const [x,z] of[[0,-44.6],[0,-49.6],[-9,-61.6],[9,-56.4],[-15.5,-59],[15.5,-59]]){const ly=Y+3.4,top=x===0?Y+6.2:Y+5.2;cyl(.025,.025,top-ly,x,(ly+top)/2,z,V.iron,0,4);box(.34,.06,.34,x,ly+.24,z,V.trim);box(.3,.06,.3,x,ly-.2,z,V.trim);for(const [ox,oz] of[[.15,.15],[-.15,.15],[.15,-.15],[-.15,-.15]])box(.03,.44,.03,x+ox,ly,z+oz,V.iron);
   for(const [nx,nz] of[[1,0],[-1,0],[0,1],[0,-1]])emq(x+nx*.145,ly,z+nz*.145,nz*.13,0,nx*.13,0,.17,0,'#ffc870');flame(x,ly-.12,z,1.4);glow(x,ly,z,3.2,.55)}
  for(const z of[-44.2,-47.2,-50.4])for(const sx of[-1,1]){box(.3,.55,.3,sx*1.95,Y+.27,z,C.woodD,3);cand(sx*1.95,Y+.55,z,.2)}
  for(let k=1;k<8;k++){const a=k/8*TAU;box(.3,.5,.3,Math.sin(a)*7.25,Y+.25,CZ+Math.cos(a)*7.25,C.woodD,3);cand(Math.sin(a)*7.25,Y+.5,CZ+Math.cos(a)*7.25,.22)}
  for(const x of[-15,-10,10,15])for(const z of[-57.8,-60.2]){box(.26,.45,.26,x,Y+.22,z,C.woodD,3);cand(x,Y+.45,z,.2)}
  for(const [x,z] of[[-15.5,-69.5],[15.3,-50.5],[-15.5,-50.8],[15,-69.8]]){put(CUR,new T.SphereGeometry(1.3,9,5,0,TAU,0,PI/2).scale(1,.3,1),'#6d6450',2,x,Y,z,0,0,0,1);cand(x+.5,Y+(LOW?.4:.9),z+.3,.22);cand(x-.4,Y+(LOW?.3:.7),z-.2,.3)}
  for(const [x,z] of[[-3.1,-57.6],[3.2,-57.4]]){const ly=Y+3.6;cyl(.025,.025,1.8,x,ly+1.1,z,V.iron,0,4);box(.32,.06,.32,x,ly+.24,z,V.trim);box(.28,.06,.28,x,ly-.2,z,V.trim);for(const [nx,nz] of[[1,0],[-1,0],[0,1],[0,-1]])emq(x+nx*.14,ly,z+nz*.14,nz*.12,0,nx*.12,0,.17,0,'#ffc870');flame(x,ly-.12,z,1.3);glow(x,ly,z,2.6,.5)}
  ladders(6.5);shelves()});
 for(const [x,z] of[[-15.5,-69.5],[15.3,-50.5],[-15.5,-50.8],[15,-69.8]])heap('Bh'+x+z,x,z,1.25,LOW?.4:1.0,V.books);
 L.Y0=YU-1.1;into(CA.inner,()=>{for(const sx of[-1,1]){L.shelfLine(CA,'Rare books',sx*9,-45.2,sx*9,-50.8,3.2,5,true,{genre:'Rare books'});if(!LOW)L.shelfLine(CA,'Rare books',sx*9,-67.4,sx*9,-73,3.2,5,true,{genre:'Rare books'})}});
 for(const sx of[-1,1])for(const z of[-48,-70])PERCH.push([sx*9+.46,YU+1.2,z,1,0],[sx*9-.46,YU+1.5,z+1.4,-1,0]);
 L.Y0=YU;for(const z of[-76,-42]){const f=z<-50;const run=(a,b,y0,yy)=>f?bookRun('Bz'+z,a,z,b,z,y0,yy,V.books):bookRun('Bz'+z,b,z,a,z,y0,yy,V.books);run(-3.8,3.8,Y+.9,LOW?Y+2.2:Y+3.2)}
 SIDEZ.forEach(([z0,z1],i)=>{if(i===2)return;bookRun('Bw',-19,z1,-19,z0,Y+.9,LOW?Y+2:Y+2.9,V.books);bookRun('Be',19,z0,19,z1,Y+.9,LOW?Y+2:Y+2.9,V.books)});
 L.Y0=0;
 for(const p of[[3.6,-47.8,1.1,4.2,.17,0],[-3.6,-47.4,1.1,4,.15,2],[-15.5,-64.6,1.7,3.2,.16,1],[11.2,-59,1.6,3.1,.14,3],[0,-70.6,4.6,2.6,.12,4],[14.4,-64.8,1.4,3.6,.18,5]])BOATP.push(p);
 DRIP.push([3.4,Y+5.6,-51.4],[-11.5,Y+4.8,-63.5],[6.6,Y+5.2,-61.2],[-2.8,Y+6,-68]);
 CA.lights=[[0,Y+2,-46,.4],[0,Y+1.4,-61,2,1,.45,.15],[0,Y+1.3,-52.3,.8,1,.5,.18],[0,Y+1,-48,.5,1,.78,.42],[0,Y+1,-48,.5,1,.78,.42],[0,Y+1,-48,.5,1,.78,.42]]}
function buildC(){const Y=YU,H=V.h,S=V.stone,I=V.iron,y1=LOW?Y+1.9:Y+2.7;
 into(CA.shell,()=>{walls();box(39.6,.4,35.6,0,Y+H+.2,CZ,'#2a2420',3);
  for(const z of[-44.5,-50,-55.5,-62.5,-67,-72.5])box(38.4,.7,.5,0,Y+H-.55,z,I,0);for(const x of PX)box(.45,.5,34.4,x,Y+H-1.15,CZ,'#3a2a22',3);
  for(const x of PX)for(const z of PZ){box(1.1,H,1.1,x,Y+H/2,z,S,1);for(const y of[1,3.6,6.2])box(1.22,.2,1.22,x,Y+y,z,I);box(1.32,.32,1.32,x,Y+.16,z,I);for(const [ox,oz] of[[.6,.3],[.6,-.3],[-.6,.3],[-.6,-.3]])box(.06,.06,.06,x+ox,Y+3.6,z+oz,V.trim)}
  for(const z of PZ)for(const sx of[-1,1])box(.8,H,1.0,sx*18.7,Y+H/2,z,S,1);
  drum(V.rh,S,'#8a5a40');for(const y of[1.2,3.4,5.6])tor(5.94,.13,0,Y+y,CZ,I,PI/2,0,0);put(CUR,new T.CylinderGeometry(1.5,6.05,H-V.rh,28,1,true),'#2a201a',3,0,Y+V.rh+(H-V.rh)/2,CZ,0,0,0,0);into(NB,()=>put(NB,inv(new T.CylinderGeometry(1.45,5.32,H-V.rh,28,1,true)),'#2a1d18',0,0,Y+V.rh+(H-V.rh)/2-.05,CZ,0,0,0,0));
  for(let k=0;k<12;k++){const a=k/12*TAU+PI/12;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.6)continue;const sx=Math.sin(a),cz=Math.cos(a);emq(sx*5.92,Y+2.3,CZ+cz*5.92,cz*.07,0,-sx*.07,0,.55,0,'#ff8a2a');emq(sx*5.92,Y+4.5,CZ+cz*5.92,cz*.06,0,-sx*.06,0,.35,0,'#ffb04a')}
  ring(7.2,.2,.3,Y+.15,'#3a2a22',1,.45,48);ring(5.98,.16,.3,Y+.15,I,0,.42,48);box(5.6,.1,1.1,0,Y+.05,-53.05,'#4a3a30',2);
  for(const [x,z] of[[-3.4,-47],[3.4,-47],[-3.4,-71],[3.4,-71]]){cyl(.55,.28,.42,x,Y+1.1,z,I,0,10);for(const a of[0,2.1,4.2])box(.07,.95,.07,x+Math.cos(a)*.32,Y+.45,z+Math.sin(a)*.32,I,0,0,0,(a<1?.2:-.2));for(let i=0;i<5;i++)flame(x+Math.cos(i*1.26)*.24,Y+1.3,z+Math.sin(i*1.26)*.24,1.3+(i%2)*.4);glow(x,Y+1.6,z,3.6,.7);emq(x,Y+1.32,z,.4,0,0,0,0,.4,'#ff9a3a')}
  furnace()});
 L.Y0=YU;
 into(CA.inner,()=>{
  for(const x of PX)for(const z of PZ){const sx=x>0?-1:1;box(.4,.06,.36,x+sx*.75,Y+1.55,z,I);for(const [ox,oz] of[[.15,.15],[-.15,.15],[.15,-.15],[-.15,-.15]])box(.025,.42,.025,x+sx*.75+ox,Y+1.78,z+oz,I);box(.38,.05,.38,x+sx*.75,Y+2,z,I);cand(x+sx*.75,Y+1.58,z,.22)}
  for(const z of[-44.4,-73.6])for(const x of[-8,8])for(const [ox,oz,h] of[[0,0,.6],[.2,.1,.36]])cand(x+ox,Y,z+oz,h);
  const cg=L.chunk(CA,'cage'),hang=(x,top,z,len,i)=>{const bot=top-len;CH.push([x,top,z,len]);if(i%3===2){tor(.16,.03,x,bot-.18,z,I,0,0,0);return}
   for(const [ox,oz] of[[.22,.22],[-.22,.22],[.22,-.22],[-.22,-.22]])box(.03,.62,.03,x+ox,bot-.36,z+oz,I);box(.5,.04,.5,x,bot-.05,z,I);box(.5,.04,.5,x,bot-.67,z,I);at(x,0,z,i,()=>L.book(cg,0,bot-.45,0,.3,.42,.1,0,.2,rp(['#a63a2a','#d9a441','#1f5a66','#efe2c4'])))};
  const ch=LOW?[[-3.4,-50],[3.4,-55.5],[-9,-50],[9,-67]]:[[-3.4,-50],[3.4,-50],[-4.6,-55.5],[4.2,-55.5],[-9,-50],[9,-67],[-15,-62.5],[15,-55.5],[-3.2,-67],[3.2,-72.5],[9,-44.5],[-9,-72.5],[-15,-67],[15,-50]];
  ch.forEach(([x,z],i)=>hang(x,Y+H-.8,z,1.6+((i*7)%5)*.55,i));
  [[-3.3,-57.4,2.2],[3.4,-57.8,1.6],[-1.6,-56,2.8],[3.6,-60.4,2.4]].forEach(([x,z,l],i)=>hang(x,Y+V.rh-.3,z,l,i===2?2:0));
  for(const [x,z] of[[-9.5,-50],[9.5,-50],[-15,-50],[15,-50],[-9.5,-67],[9.5,-67],[-4.5,-72.5],[4.5,-72.5],[-9.5,-72.5],[9.5,-72.5]])BAN.push([x,Y+H-.85,z+.3,0,1.5,3.3]);for(const sx of[-1,1]){const a=sx*.78,x=Math.sin(a)*6.02,z=CZ+Math.cos(a)*6.02;BAN.push([x,Y+6.5,z,a,1.6,3.5])}
  ladders(8.5);shelves()});
 const pal=V.books;SIDEZ.forEach(([z0,z1],i)=>{bookRun('Cw',-19,z1,-19,z0,Y+.15,y1,pal);bookRun('Ce',19,z0,19,z1,Y+.15,y1,pal)});
 for(const z of[-76,-42]){const f=z<-50;const run=(a,b,y0,yy)=>f?bookRun('Cz'+z,a,z,b,z,y0,yy,pal):bookRun('Cz'+z,b,z,a,z,y0,yy,pal);run(-3.8,3.8,Y+.15,y1)}
 L.Y0=0;
 DRIP.push([6.6,Y+H-1.2,-60.8],[-6.7,Y+H-1.2,-57.6]);
 CA.lights=[[0,Y+2,-46,.4],[0,Y+1.4,-61,2,1,.45,.15],[0,Y+1.3,-52.3,.8,1,.5,.18],[-3.4,Y+1.8,-47,1,1,.55,.2],[3.4,Y+1.8,-71,1,1,.55,.2],[0,Y+.4,-50.5,.6,1,.38,.1]]}
const o0=L.buildOut;
L.buildOut=function(){o0();NB=new Batch();CA=L.R.cata;CA.shell=new Batch();CA.inner=new Batch();CA.bk=new Map();CA.faces.length=0;
 for(const A of[FLAMES,GLOWS])for(let i=A.length-1;i>=0;i--){const q=A[i];if(q.y<-3&&q.x>-20&&q.x<20&&q.z>-77&&q.z<-41)A.splice(i,1)}
 const y0=L.Y0;if(QV==='a')buildA();else if(QV==='b')buildB();else buildC();L.Y0=y0;into(CA.shell,()=>L.backing(-19.4,19.4,YU-3.2,YU+V.h+.05,-76.4,-41.6));
 L.mount(NB,CA.im,false)};
const add=m=>{m.frustumCulled=false;scene.add(m);CA.im.push(m);return m};
const DAYK='rm-cata-ember',day=()=>new Date().toDateString();
const doneToday=()=>{try{return localStorage.getItem(DAYK)===day()}catch(e){return false}};
let FOG0=null,SUN0=null,FL=null,FK=null,GL=null,WT=null,MO=null,MT=null,MS=[],DR=null,FIRE=null,SPK=null,SHM=null,CHU=null,CHB=[],PED=null,FLY=null,DOV=null,BT=null,BTI=null,BOATS=[];
const RIP=Array.from({length:10},()=>new THREE.Vector4(0,0,-99,0));let ripI=0;
const FS={st:'burn',saved:false,gold:0,cool:0,pst:'down',ped:0,n:0,fly:null,em:0};
function rip(x,z,a){RIP[ripI].set(x,z,tt,a);ripI=(ripI+1)%RIP.length}
function inWater(x,z){const rc=Math.hypot(x,z-CZ);if(QV==='b'){if(rc>4.55&&rc<5.3){const a=Math.abs(Math.atan2(x,z-CZ));return a>.55&&a<PI-.7}if(x<-18.9||x>18.9||z>-42.1||z<-75.9)return false;if(rc<7.35)return false;if(Math.abs(x)<1.7&&z>-53.3)return false;if(z>-44||z<-74.2)return false;if(Math.abs(z-CZ)<1.1)return false;if(x>16.4&&z<-52.7&&z>-65.3)return false;return true}
 if(rc>6.05&&rc<7.1&&Math.abs(Math.atan2(x,z-CZ))>.45)return true;if(QV==='a'&&Math.abs(Math.abs(x)-9)<.6&&z<-44.4&&z>PZ1)return true;return false}
function glows(n){const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3));
 const aP=new T.InstancedBufferAttribute(new Float32Array(n*4),4),aA=new T.InstancedBufferAttribute(new Float32Array(n),1),aC=new T.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);for(const a of[aP,aA,aC])a.setUsage(T.DynamicDrawUsage);g.setAttribute('aP',aP);g.setAttribute('aA',aA);g.setAttribute('aC',aC);g.instanceCount=n;
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uMap:{value:glowTex},uT:U.uT},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'attribute vec4 aP;attribute float aA;attribute vec3 aC;uniform float uT;varying vec2 vU;varying float vA;varying vec3 vC;void main(){vU=position.xy*.5+.5;vA=aA*(.88+.08*sin(uT*9.+aP.x*3.+aP.z)+.04*sin(uT*21.+aP.z));vC=aC;vec4 mv=viewMatrix*vec4(aP.xyz,1.);mv.xy+=position.xy*aP.w;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform sampler2D uMap;varying vec2 vU;varying float vA;varying vec3 vC;void main(){vec4 t=texture2D(uMap,vU);gl_FragColor=vec4(t.rgb*vC,t.a*vA);}'}));m.frustumCulled=false;m.renderOrder=3;add(m);
 return{n,set(i,x,y,z,s,a,c){aP.setXYZW(i,x,y,z,s/2);aA.setX(i,a);if(c)aC.setXYZ(i,c[0],c[1],c[2])},a(i,v){aA.setX(i,v)},dirty(){aP.needsUpdate=true;aA.needsUpdate=true;aC.needsUpdate=true}}}
function pts(n,attrs,vs,fs,uni){const g=new T.BufferGeometry();for(const k in attrs)g.setAttribute(k,new T.Float32BufferAttribute(attrs[k],k==='position'?3:attrs[k].length/n));const m=new T.Points(g,new T.ShaderMaterial({uniforms:Object.assign({uT:U.uT,uPR:U.uPR},uni),transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:vs,fragmentShader:fs}));m.frustumCulled=false;m.renderOrder=4;return add(m)}
function bannerTex(){const cv=document.createElement('canvas');cv.width=256;cv.height=512;const c=cv.getContext('2d');const outline=()=>{c.beginPath();c.moveTo(6,6);c.lineTo(250,6);c.lineTo(250,506);c.lineTo(128,424);c.lineTo(6,506);c.closePath()};
 c.fillStyle=C.red;outline();c.fill();c.strokeStyle=C.ink;c.lineWidth=10;c.stroke();c.strokeStyle=C.gold;c.lineWidth=4;c.beginPath();c.moveTo(22,22);c.lineTo(234,22);c.lineTo(234,474);c.lineTo(128,404);c.lineTo(22,474);c.closePath();c.stroke();
 c.fillStyle=C.ivory;c.textAlign='center';c.font='bold 34px Georgia,serif';c.fillText('THE',128,78);c.font='bold 36px Georgia,serif';c.fillText('BURNERS',128,118);
 c.lineWidth=5;c.strokeStyle=C.ink;const fl=(x,h,w,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x-w,300);c.quadraticCurveTo(x-w*1.2,300-h*.5,x,300-h);c.quadraticCurveTo(x+w*.2,300-h*.55,x+w,300);c.closePath();c.fill();c.stroke()};
 fl(128,140,44,'#e8843a');fl(84,92,30,'#e8843a');fl(172,98,30,'#e8843a');fl(128,92,24,'#ffd27a');
 c.fillStyle=C.ivory;c.beginPath();c.moveTo(48,290);c.lineTo(126,304);c.lineTo(126,370);c.lineTo(48,356);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(130,304);c.lineTo(208,290);c.lineTo(208,356);c.lineTo(130,370);c.closePath();c.fill();c.stroke();
 c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(60,306+i*12);c.lineTo(116,316+i*12);c.stroke();c.beginPath();c.moveTo(140,316+i*12);c.lineTo(196,306+i*12);c.stroke()}
 const t=new T.CanvasTexture(cv);t.anisotropy=4;return t}
function crackTex(){const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d');c.translate(128,128);c.lineCap='round';
 const draw=(w,col,blur)=>{c.strokeStyle=col;c.lineWidth=w;c.shadowColor='#ff7a1a';c.shadowBlur=blur;let s=7;const q=()=>(s=(s*16807)%2147483647)/2147483647;
  c.beginPath();c.arc(0,0,121,0,TAU);c.stroke();for(let k=0;k<9;k++){let a=q()*TAU,rr=20+q()*30;c.beginPath();c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);for(let j=0;j<6;j++){a+=(q()-.5)*.7;rr+=12+q()*14;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);if(rr>118)break}c.stroke()}};
 draw(7,'#c2410c',14);draw(3,'#ffb347',4);draw(1.2,'#fff2c4',0);return new T.CanvasTexture(cv)}
function init(){CA=L.R.cata;const S=L.SEC||{},Y=YU;FOG0=U.uFog.value.clone();SUN0=SUN.clone();
 const nC=CAND.length;{const g=new T.ConeGeometry(.065,.26,6);g.translate(0,.13,0);const aK=new T.InstancedBufferAttribute(new Float32Array(nC),1);aK.setUsage(T.DynamicDrawUsage);g.setAttribute('aK',aK);
  FL=add(new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:{uT:U.uT},vertexShader:'attribute float aK;uniform float uT;varying float vY;void main(){vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.);float ph=ip.x*7.3+ip.z*3.1;vec3 p=position*aK;vY=position.y/.26;p.y*=1.+.22*sin(uT*9.+ph)+.1*sin(uT*23.+ph*2.);p.x+=sin(uT*6.+ph)*.02*vY*aK;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(p,1.);}',
   fragmentShader:'varying float vY;void main(){vec3 c=vY<.25?vec3(.91,.52,.23):vY<.62?vec3(1.,.82,.48):vec3(1.,.96,.86);gl_FragColor=vec4(c,1.);}'}),nC));FK=aK;const d=new T.Object3D();CAND.forEach((c,i)=>{d.position.set(c.x,c.y,c.z);d.updateMatrix();FL.setMatrixAt(i,d.matrix);aK.setX(i,c.k)})}
 const nX=24;GL=glows(nC+nX);CAND.forEach((c,i)=>GL.set(i,c.x,c.y+.16,c.z,1.3,c.k*.5));GL.dirty();
 {const P=[],add2=g=>{g=g.index?g.toNonIndexed():g;const a=g.attributes.position.array;for(let i=0;i<a.length;i++)P.push(a[i])};
  if(QV==='b'){for(const sx of[-1,1]){const g=new T.RingGeometry(4.55,5.3,16,1,sx>0?-PI/2+.55:PI/2+.7,PI-1.25);g.rotateX(-PI/2);g.translate(0,Y+.04,CZ);add2(g)}const sh=new T.Shape();sh.moveTo(-19,-17);sh.lineTo(19,-17);sh.lineTo(19,17);sh.lineTo(-19,17);sh.lineTo(-19,-17);const ho=new T.Path();ho.absarc(0,0,7.2,0,TAU,true);sh.holes.push(ho);const g=new T.ShapeGeometry(sh,32);g.rotateX(-PI/2);g.translate(0,Y+.04,CZ);add2(g)}else{const g=new T.RingGeometry(6.0,7.12,48,1,3*PI/2+.45,TAU-.9);g.rotateX(-PI/2);g.translate(0,Y+.04,CZ);add2(g);if(QV==='a')for(const sx of[-1,1]){const h=new T.PlaneGeometry(1.26,21.95);h.rotateX(-PI/2);h.translate(sx*9,Y+.04,-55.33);add2(h)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));
  WT=add(new T.Mesh(g,new T.ShaderMaterial({uniforms:{uT:U.uT,uPR:U.uPR,uL:U.uL,uFog:U.uFog,uFD:U.uFD,uA:{value:new T.Color(V.wA)},uB:{value:new T.Color(V.wB)},uRip:{value:RIP},uLP:U.uLP,uLC:U.uLC},vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:GC+'uniform vec3 uA;uniform vec3 uB;uniform vec4 uRip[10];uniform vec4 uLP[6];uniform vec3 uLC[6];varying vec3 vW;void main(){float dist=distance(vW,cameraPosition);vec2 p=vW.xz;float n=noise(p*.7+vec2(uT*.05,uT*.03))*.6+noise(p*2.3-vec2(uT*.08,0.))*.4;vec3 c=mix(uB,uA,smoothstep(.35,.85,n));'+
   'float wl=fract(p.y*2.4+sin(p.x*1.1+uT*.5)*.25+n*.5);c=mix(c,INK,step(.88,wl)*.45*(1.-smoothstep(6.,26.,dist)));float rp=0.;for(int i=0;i<10;i++){vec4 q=uRip[i];float age=uT-q.z;if(age<0.||age>4.)continue;float d=distance(p,q.xy);float rr=age*1.05;float w=.045+age*.02;float f=q.w*(1.-age/4.);rp+=smoothstep(w,0.,abs(d-rr))*f+smoothstep(w,0.,abs(d-rr*.55))*f*.6;}'+
   'c=mix(c,vec3(.95,.91,.8),clamp(rp,0.,1.)*.85);vec3 rf=vec3(0.);for(int i=0;i<6;i++){vec4 l=uLP[i];if(l.w<=0.)continue;vec2 tc=cameraPosition.xz-l.xz;float tl=length(tc);if(tl<.01)continue;tc/=tl;vec2 dp=p-l.xz;float al=dot(dp,tc);float sd=abs(dp.x*tc.y-dp.y*tc.x);float h=max(l.y-vW.y,.3);float s=exp(-sd*sd*5./h)*smoothstep(-.6,.2,al)*exp(-max(al,0.)*.35/h)*(.45+.55*step(.45,fract(al*2.6-uT*.5+sd*2.)));rf+=uLC[i]*min(l.w,2.)*s;}'+
   'c+=rf*.32;gl_FragColor=vec4(mix(c,uFog,smoothstep(18.,150.,dist)*.55),1.);}'})))}
 {const n=LOW?110:MID?200:300,pos=[],s=[];const ry=QV==='a'?RAYS:[];for(let i=0;i<n;i++){let x,y,z;if(ry.length&&i%2===0){const q=ry[i%ry.length],t=r();x=q[0]+1.4*t+rb(-.5,.5);y=q[1]-(q[1]-Y)*t;z=q[2]+2.2*t+rb(-.5,.5)}else{x=rb(-18.5,18.5);y=Y+rb(.3,Math.min(V.h,7));z=rb(-75.5,-42.5)}pos.push(x,y,z);s.push(r(),r(),r(),r())}
  MO=pts(n,{position:pos,aS:s},'attribute vec4 aS;uniform float uT;uniform float uPR;uniform float uRise;uniform float uY0;uniform float uH;varying float vA;void main(){vec3 p=position;p.x+=sin(uT*.21+aS.x*6.3)*.5;p.z+=cos(uT*.17+aS.y*6.3)*.5;p.y+=sin(uT*.13+aS.z*6.3)*.3;if(uRise>.5)p.y=uY0+mod(p.y-uY0+uT*(.25+aS.w*.5),uH);vec4 mv=modelViewMatrix*vec4(p,1.);vA=(.3+.7*abs(sin(uT*.6+aS.x*20.)))*(1.-smoothstep(9.,22.,-mv.z));gl_PointSize=uPR*(1.+1.8*aS.w)*6./max(1.,-mv.z*.35);gl_Position=projectionMatrix*mv;}',
   'uniform vec3 uC;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(uC,(1.-d)*vA*.75);}',{uC:{value:new T.Color().setRGB(V.mote[0],V.mote[1],V.mote[2])},uRise:{value:QV==='c'?1:0},uY0:{value:Y},uH:{value:V.h}})}
 {const n=Math.min(PERCH.length,LOW?10:MID?16:24),g=new T.BufferGeometry(),p=[-0,0,.05,-.16,0,.07,-.12,0,-.08,0,0,.05,-.12,0,-.08,0,0,-.05,0,0,.05,.12,0,-.08,.16,0,.07,0,0,.05,0,0,-.05,.12,0,-.08];g.setAttribute('position',new T.Float32BufferAttribute(p,3));const aF=new T.InstancedBufferAttribute(new Float32Array(n),1);aF.setUsage(T.DynamicDrawUsage);g.setAttribute('aF',aF);
  MT=add(new T.InstancedMesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{uT:U.uT,uAmb:{value:new T.Color(V.mote[0],V.mote[1],V.mote[2])}},vertexShader:'attribute float aF;uniform float uT;varying vec3 vL;varying float vS;void main(){vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.);float ph=ip.x*3.7+ip.z*5.3;vL=position;float a=aF>.5?.2+sin(uT*24.+ph)*1.05:.95+.12*sin(uT*1.6+ph);vec3 p=position;float sx=sign(p.x);p.y=abs(p.x)*sin(a);p.x=p.x*cos(a);vS=sx;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(p,1.);}',
   fragmentShader:'varying vec3 vL;varying float vS;void main(){vec3 c=vec3(.96,.93,.85)*(vS>0.?.92:1.);float ln=step(.6,fract(vL.z*60.))*step(.025,abs(vL.x));c=mix(c,vec3(.06,.16,.2),ln*.4);gl_FragColor=vec4(c,1.);}'}),n));
  const used=new Set();for(let i=0;i<n;i++){let k=Math.floor(r()*PERCH.length);while(used.has(k))k=(k+1)%PERCH.length;used.add(k);const q=PERCH[k];MS.push({k,x:q[0]+q[3]*.05,y:q[1],z:q[2]+q[4]*.05,st:0,t:0,dur:1,a:null,b:null,m:null,aF})}MT.userData.aF=aF}
 {const g=new T.SphereGeometry(.035,6,4);g.scale(1,2.4,1);DR=add(new T.InstancedMesh(g,new T.MeshBasicMaterial({color:'#d8ecee'}),DRIP.length));DRIP.forEach((d,i)=>{d.y0=d[1];d.hy=inPool(d[0],d[2])?WS:Y+.04;d.t=r()*3;d.per=2.6+r()*2.4;d.hit=false})}
 if(EM.p.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(EM.p,3));g.setAttribute('color',new T.Float32BufferAttribute(EM.c,3));add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})))}
 {const g=new T.PlaneGeometry(2.4,2.1);FIRE=add(new T.Mesh(g,new T.ShaderMaterial({uniforms:{uT:U.uT,uPR:U.uPR,uL:U.uL,uFog:U.uFog,uFD:U.uFD,uG:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:GC+'uniform float uG;varying vec2 vU;void main(){float t=uT*mix(1.,.55,uG);float n=noise(vec2(vU.x*5.,vU.y*3.-t*2.4))*.6+noise(vec2(vU.x*11.+3.,vU.y*7.-t*3.8))*.4;float hg=mix(1.,.6,uG);float sh=(1.-vU.y/hg)*(1.-pow(abs(vU.x-.5)*2.,2.));float f=sh*1.6+n*.8-.75;vec3 bg=mix(vec3(.13,.03,.02),vec3(.1,.07,.03),uG);vec3 c1=mix(vec3(.75,.18,.05),vec3(.8,.55,.18),uG);vec3 c2=mix(vec3(1.,.52,.1),vec3(.98,.82,.42),uG);vec3 c3=mix(vec3(1.,.9,.55),vec3(1.,.97,.86),uG);vec3 c=f<0.?bg:f<.25?c1:f<.55?c2:c3;float co=step(vU.y,.17)*(.55+.45*noise(vec2(vU.x*14.,t*.7)));c=mix(c,mix(vec3(1.,.42,.08),vec3(1.,.8,.35),uG),co*.85);gl_FragColor=vec4(c,1.);}'})));FIRE.position.set(0,Y+1.25,-62.85)}
 {const g=new T.PlaneGeometry(3.2,3.8);SHM=add(new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uT:U.uT,uG:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float uT;uniform float uG;varying vec2 vU;void main(){float w=sin(vU.y*38.-uT*5.+sin(vU.x*8.+uT*1.7)*2.2+sin(vU.x*21.-uT*3.)*.6);float b=smoothstep(.75,.95,w);float e=sin(vU.x*3.1416);float a=b*e*(1.-vU.y)*.22*(1.-.75*uG);gl_FragColor=vec4(mix(vec3(1.,.55,.2),vec3(1.,.85,.5),uG),a);}'})));SHM.position.set(0,Y+2.1,-61.3);SHM.renderOrder=5}
 {const n=LOW?50:110,pos=[],s=[],dd=[];for(let i=0;i<n;i++){let o,d;if(QV==='c'&&i%3===2){const a=(Math.floor(r()*12)/12)*TAU+PI/12;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.6){o=[rb(-1,1),Y+.6,-62.4];d=[0,.9]}else{o=[Math.sin(a)*6.05,Y+rb(1.8,4.6),CZ+Math.cos(a)*6.05];d=[Math.sin(a)*.9,Math.cos(a)*.9]}}else{o=[rb(-1,1),Y+.5,-62.5];d=[0,1.1]}pos.push(...o);s.push(r(),r(),r(),r());dd.push(...d)}
  SPK=pts(n,{position:pos,aS:s,aD:dd},'attribute vec4 aS;attribute vec2 aD;uniform float uT;uniform float uPR;uniform float uG;varying float vL;varying float vA;void main(){float sp=mix(.5,.2,uG)*(.6+aS.y*.8);float l=fract(uT*sp+aS.x);vL=l;vec3 p=position+vec3((aS.z-.5)*.9*l+sin(l*7.+aS.x*20.)*.22*l+aD.x*l,l*mix(4.4,2.6,uG)*(.6+aS.y*.6),aD.y*l+(aS.w-.5)*.5*l);vec4 mv=modelViewMatrix*vec4(p,1.);vA=(1.-l)*smoothstep(0.,.08,l);gl_PointSize=uPR*(1.4+2.2*(1.-l))*5./max(1.,-mv.z*.4);gl_Position=projectionMatrix*mv;}',
   'uniform float uG;varying float vL;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;vec3 c=mix(mix(vec3(1.,.86,.45),vec3(.95,.33,.07),vL),mix(vec3(1.,.96,.78),vec3(.95,.76,.3),vL),uG);gl_FragColor=vec4(c,(d<.5?1.:1.-smoothstep(.5,1.,d))*vA);}',{uG:{value:0}})}
 {const g=new T.BoxGeometry(.5,.1,.36),m=add(new T.InstancedMesh(g,toon({spine:1}),7));CHU=m;for(let i=0;i<7;i++){m.setColorAt(i,new T.Color(rp(V.books)));CHB.push({u:i/7})}}
 {const grp=new T.Group(),st=solo(new T.CylinderGeometry(.5,.58,1.15,14),V.stoneL,1);st.position.y=.575;grp.add(st);const cap=solo(new T.CylinderGeometry(.62,.55,.12,14),V.trim,0);cap.position.y=1.2;grp.add(cap);
  const em=new T.Mesh(new T.OctahedronGeometry(.2,0),new T.MeshBasicMaterial({color:'#ffb347'}));em.position.y=1.62;grp.add(em);const eo=new T.Mesh(em.geometry,INK1);em.add(eo);
  const hl=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffd27a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.9}));hl.scale.set(1.6,1.6,1);hl.position.y=1.62;grp.add(hl);grp.position.set(0,Y-1.35,-57);add(grp);PED={grp,em,hl};
  const sm=solo(new T.RingGeometry(.6,.68,24),V.trim);sm.rotation.x=-PI/2;sm.position.set(0,Y+.02,-57);add(sm)}
 {const m=solo(new T.BoxGeometry(.36,.1,.5),C.red,1);m.visible=false;add(m);FLY=m}
 if(S.vdoor){S.vdoor.material.uniforms.uCol.value.set(V.door);const ov=new T.Mesh(new T.CircleGeometry(2.2,40),new T.MeshBasicMaterial({map:crackTex(),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));ov.rotation.x=-PI/2;ov.position.y=.17;S.vdoor.add(ov);DOV=ov;
  const rim=solo(new T.TorusGeometry(1.95,.07,4,28),V.trim,0);rim.rotation.x=PI/2;rim.position.y=.16;S.vdoor.add(rim);const boss=solo(new T.CylinderGeometry(.42,.5,.14,10),V.trim,0);boss.position.y=.2;S.vdoor.add(boss);if(S.vop)S.vop.dur=3.4}
 if(QV==='a'&&RAYS.length){const p=[],uv=[],k=[];const quad=(A,B,Cq,D,u0,u1,kk)=>{for(const [q,uu,vv] of[[A,u0,1],[B,u1,1],[Cq,u1,0],[A,u0,1],[Cq,u1,0],[D,u0,0]]){p.push(q[0],q[1],q[2]);uv.push(uu,vv);k.push(kk)}};
  for(const [x,y,z] of RAYS){const bx=x+1.4,bz=z+2.2,by=inPool(bx,bz)?WS+.015:Y+.02;for(const [px,pz] of[[1,0],[0,1],[.7,-.7]]){const wt=.62,wb=1.25;quad([x-px*wt,y,z-pz*wt],[x+px*wt,y,z+pz*wt],[bx+px*wb,by,bz+pz*wb],[bx-px*wb,by,bz-pz*wb],0,1,0)}
   quad([bx-1.5,by+.01,bz-1.5],[bx+1.5,by+.01,bz-1.5],[bx+1.5,by+.01,bz+1.5],[bx-1.5,by+.01,bz+1.5],0,1,1);quad([x-.62,y+.12,z-.62],[x+.62,y+.12,z-.62],[x+.62,y+.12,z+.62],[x-.62,y+.12,z+.62],0,1,2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('aK',new T.Float32BufferAttribute(k,1));
  const m=add(new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uT:U.uT},vertexShader:'attribute float aK;varying vec2 vU;varying float vK;void main(){vU=uv;vK=aK;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform float uT;varying vec2 vU;varying float vK;void main(){vec3 c=vec3(.8,.92,1.);float a;if(vK>1.5){a=.9;c=vec3(.88,.96,1.);}else if(vK>.5){vec2 q=vU-.5;a=(1.-smoothstep(.1,.5,length(q)))*.32;}else{float e=sin(vU.x*3.1416);a=e*e*smoothstep(0.,.3,vU.y)*(.45+.55*vU.y)*(.75+.25*sin(uT*.6+vU.x*9.+vU.y*4.))*.34;}gl_FragColor=vec4(c,a);}'})));m.renderOrder=4}
 if(QV==='c'){const g=new T.PlaneGeometry(37.8,33.8);g.rotateX(-PI/2);g.translate(0,Y+.022,CZ);const m=add(new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uT:U.uT,uPR:U.uPR,uL:U.uL,uFog:U.uFog,uFD:U.uFD,uH:{value:1}},vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:GC+'uniform float uH;varying vec3 vW;vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}float vor(vec2 p){vec2 n=floor(p),f=fract(p);float d1=8.,d2=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j));vec2 r=g+h2(n+g)-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}return sqrt(d2)-sqrt(d1);}'+
  'void main(){vec2 p=vW.xz;float rc=length(p-vec2(0.,-59.));float m=(rc<5.3?.85:smoothstep(17.,6.5,rc))*(.55+.45*noise(p*.3));m=max(m,smoothstep(.62,.86,noise(p*.16+3.))*.85);float e=vor(p*.5+vec2(noise(p*.9),noise(p*.9+7.))*.7);float w=.045+.05*m;float k=(1.-smoothstep(0.,w,e))*smoothstep(.12,.45,m);float gw=(1.-smoothstep(0.,w*5.,e))*smoothstep(.12,.45,m)*.3;if(rc>5.3&&rc<7.2){k=0.;gw=0.;}float pu=.7+.3*sin(uT*1.6-rc*.55);vec3 c=mix(vec3(.95,.28,.05),vec3(1.,.8,.35),1.-smoothstep(0.,w*.45,e));float a=max(k,gw)*pu*uH;if(a<.01)discard;gl_FragColor=vec4(c,a);}'})));m.renderOrder=1;FS.crk=m}
 if(CH.length){const n=CH.reduce((s,c)=>s+Math.ceil(c[3]/.12),0),g=new T.TorusGeometry(.065,.02,3,6),m=add(new T.InstancedMesh(g,toon({col:'#2e3a3e'}),n)),d=new T.Object3D();let i=0;for(const [x,top,z,len] of CH){const k=Math.ceil(len/.12);for(let j=0;j<k;j++){d.position.set(x,top-j*.12,z);d.rotation.set(0,j%2?PI/2:0,0);d.updateMatrix();m.setMatrixAt(i++,d.matrix)}}}
 if(BAN.length){const p=[],nn=[],uv=[],sw=[];for(const [x,top,z,ry,w,h] of BAN){const tx=Math.cos(ry),tz=-Math.sin(ry),nx=Math.sin(ry),nz=Math.cos(ry),seg=5;for(let s=0;s<seg;s++){const v0=s/seg,v1=(s+1)/seg,y0=top-h*v0,y1=top-h*v1;const Q=[[-w/2,y0,1-v0,0],[w/2,y0,1-v0,1],[w/2,y1,1-v1,1],[-w/2,y1,1-v1,0]];for(const i of[0,3,2,0,2,1]){const q=Q[i];p.push(x+tx*q[0],q[1],z+tz*q[0]);nn.push(nx,0,nz);uv.push(q[3],q[2]);sw.push(1-q[2])}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('aSw',new T.Float32BufferAttribute(sw,1));add(new T.Mesh(g,toon({map:bannerTex(),sway:.12,side:T.DoubleSide})))}
 if(BOATP.length){const b=new Batch();put(b,new T.CylinderGeometry(.42,.24,.16,4,1),'#efe2c4',0,0,.08,0,0,PI/4,0,1);put(b,new T.ConeGeometry(.24,.34,4),'#f4ecd8',0,0,.3,0,0,PI/4,0,1);put(b,new T.BoxGeometry(.13,.16,.13),C.gold,0,0,.52,0,0,0,0,1);
  const g=geoOf(b,true);for(let i=0;i<g.attributes.position.count;i++){const x=g.attributes.position.getX(i),z=g.attributes.position.getZ(i);g.attributes.position.setXYZ(i,x*1.5,g.attributes.position.getY(i),z*.75)}
  BT=add(new T.InstancedMesh(g,toon({batch:1}),BOATP.length));if(!LOW){BTI=add(new T.InstancedMesh(g,inkMat({batch:1}),BOATP.length));BTI.instanceMatrix=BT.instanceMatrix}
  BOATP.forEach((q,i)=>BOATS.push({cx:q[0],cz:q[1],ax:q[2],az:q[3],w:q[4],ph:q[5],x:0,z:0,y:QV==='b'?Y+.03:WS-.01,gi:nC+i}))}
 if(POOL)poolInit(nC+BOATP.length);
 L.pt({x:1.5,z:-60.1,lv:'u',reach:2.5,btn:'Rescue',label:()=>FS.saved?'pull out another book and read it':'rescue a book from the fire',on:()=>inVault()&&FS.st!=='reading'&&!FS.fly,use:rescue});
 L.pt({x:0,z:-57,lv:'u',reach:2.1,btn:'Take',label:'take the ember from the pedestal',on:()=>FS.pst==='up',use:takeEmber});
 L.vaultHold=()=>P.y<-3&&Math.hypot(P.x,P.z-CZ)<6.6;
 L.cataRescue=rescue;L.cataState=FS}
const inVault=()=>P.y<-3&&Math.hypot(P.x,P.z-CZ)<5.4;
let AU=null;
function au(){const ac=L.ac?L.ac():null;if(!ac)return null;if(!AU){const out=ac.createGain();out.gain.value=.75;out.connect(ac.destination);const dl=ac.createDelay(1.2);dl.delayTime.value=.31;const fb=ac.createGain();fb.gain.value=.4;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(out);const wet=ac.createGain();wet.gain.value=.6;wet.connect(dl);
 const n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.03*(Math.random()*2-1))/1.03;c[i]=l*5}const s=ac.createBufferSource();s.buffer=b;s.loop=true;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=200;const g=ac.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(out);s.start();AU={ac,out,wet,roar:g}}return AU}
function nz(t0,d,f0,f1,v,q,echo){const A=au();if(!A||v<=0)return;const ac=A.ac,n=Math.max(1,Math.floor(ac.sampleRate*d)),b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.3);const s=ac.createBufferSource();s.buffer=b;const bp=ac.createBiquadFilter();bp.type='bandpass';const t=ac.currentTime+t0;bp.frequency.setValueAtTime(f0,t);bp.frequency.linearRampToValueAtTime(f1,t+d);bp.Q.value=q||1;const g=ac.createGain();g.gain.value=v;s.connect(bp);bp.connect(g);g.connect(A.out);if(echo)g.connect(A.wet);s.start(t)}
function plink(v){const A=au();if(!A||v<=0)return;const ac=A.ac,t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(1500+Math.random()*500,t);o.frequency.exponentialRampToValueAtTime(560,t+.11);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2*v,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+.28);o.connect(g);g.connect(A.out);g.connect(A.wet);o.start(t);o.stop(t+.32)}
function rescue(){if(FS.fly||FS.st==='reading')return;const b=L.bookAt('Rare books',FS.n++);b.g="the Burners' fire";FS.fly={t:0,b};FS.st='reading';FLY.visible=true;FLY.material.uniforms.uCol.value.set(rp(['#a63a2a','#1f5a66','#6b2a4a','#2f6b55']));L.dust(1.85,YU+.8,-60.5,10,'#e8843a');nz(0,.4,900,2400,.5,.8,true);log('You','pulled a book out of the fire')}
function takeEmber(){if(FS.pst!=='up')return;FS.pst='gone';FS.em=0;try{localStorage.setItem(DAYK,day())}catch(e){}
 if(typeof L.awardEmber==='function')L.awardEmber();else toast("Today's reward: one ember, saved from the Burners' fire.");if(L.note){L.note(523,0,1.4,.45);L.note(659,.1,1.4,.4);L.note(784,.2,1.8,.45)}log('You',"took today's ember from the pedestal")}
let inC=false,wade=0,ign=0,shake=0,prevW=0,mothT=0,roarT=0,popT=0;const dmy=new THREE.Object3D(),_a=new THREE.Vector3(),_b=new THREE.Vector3(),_c=new THREE.Vector3(),M4=new THREE.Matrix4();
function setL(i,x,y,z,w,cr,cg,cb){U.uLP.value[i].set(x,y,z,w*(NIGHT?2.6:1));U.uLC.value[i].set(cr,cg,cb)}
function visit(on){if(on){CAND.forEach((c,i)=>{c.on=c.e;c.k=c.e;c.t=1;FK.setX(i,c.k);GL.a(i,c.k*.5)});FK.needsUpdate=true;GL.dirty();FS.st='burn';FS.saved=false;FS.gold=0;FS.pst='down';FS.ped=0;PED.grp.position.y=YU-1.35;PED.em.visible=true;PED.em.scale.setScalar(1);PED.em.position.y=1.62;if(FS.pc){const a=L.CI.u,k=a.indexOf(FS.pc);if(k>=0)a.splice(k,1);FS.pc=null}}else{U.uFog.value.copy(FOG0);SUN.copy(SUN0)}}
function update(dt){const here=CA&&L.cur==='cata'&&P.y<-3;if(!here){WST.on=false;if(TINT)TINT.visible=false;if(inC){inC=false;visit(false)}return}if(!inC){inC=true;visit(true)}
 const Y=YU,S=L.SEC||{};U.uFog.value.set(V.fog);AMB.set(V.amb[0],V.amb[1],V.amb[2]).multiplyScalar(NIGHT?.7:1);SUN.copy(SUN0).multiplyScalar(V.sun);
 let near=0,dk=false;for(let i=0;i<CAND.length;i++){const c=CAND[i],d=Math.hypot(c.x-P.x,c.z-P.z);if(!c.on&&d<5.6){c.on=1;c.t=0;if(tt-ign>.12){ign=tt;nz(0,.22,2600,900,.12*L.hear(c.x,c.z,12),.7,false)}}
  if(c.on&&c.t<1){c.t=Math.min(1,c.t+dt/.55);c.k=Math.min(1,c.t*1.2)*(1+.5*Math.sin(Math.min(1,c.t)*PI));FK.setX(i,c.k);GL.a(i,Math.min(1,c.k)*.5);dk=true}if(c.on)near+=1/(1+d*d*.12)}
 if(dk){FK.needsUpdate=true;GL.dirty()}
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);setL(0,P.x+fx*1.2,Y+1.9,P.z+fz*1.2,Math.min(.75,near*.12),1,.74,.42);
 const op=S.vop?S.vop.p:0,iv=inVault();
 if(S.vop){if(S.vop.want===1&&prevW!==1){shake=3.2;const v=L.hear(0,-53.4,30);nz(0,3.4,70,42,2.2*v,.7,true);nz(.15,3,190,95,.9*v,2.2,true);nz(.4,2.6,520,300,.25*v,5,true)}prevW=S.vop.want}
 if(shake>0){shake-=dt;if(Math.hypot(P.x,P.z+53.4)<22&&!L.modal())P.kick=Math.max(P.kick,.32*Math.min(1,shake))}
 const gt=FS.saved?1:0;FS.gold+=(gt-FS.gold)*Math.min(1,dt*.7);const G=FS.gold;FIRE.material.uniforms.uG.value=G;SHM.material.uniforms.uG.value=G;SPK.material.uniforms.uG.value=G;if(FS.crk)FS.crk.material.uniforms.uH.value=1-.55*G;
 const fw=iv?2.6-1.2*G:.25+1.9*op*(1-.4*G);setL(1,0,Y+1.5,iv?-60.6:-54.6,fw,1,.45+.37*G,.14+.3*G);
 setL(2,0,Y+1.3,-52.2,(.42+.14*Math.sin(tt*2.3)+.08*Math.sin(tt*5.1))*(1-.5*op),1,.5,.17);
 if(DOV)DOV.material.opacity=(1-op)*(.6+.3*Math.sin(tt*2.3)+.1*Math.sin(tt*7.7));
 if(BOATS.length){const bd=[],rr=QV==='b'?.6:.22;BOATS.forEach((b,i)=>{const a=b.ph+tt*b.w;b.x=b.cx+Math.cos(a)*b.ax;b.z=b.cz+Math.sin(a)*b.az;const hx=-Math.sin(a)*b.ax,hz=Math.cos(a)*b.az;dmy.position.set(b.x,b.y+Math.sin(tt*1.7+i)*.025,b.z);dmy.rotation.set(Math.sin(tt*1.3+i)*.05,Math.atan2(-hz,hx),Math.sin(tt*1.1+i*2)*.06);dmy.updateMatrix();BT.setMatrixAt(i,dmy.matrix);GL.set(b.gi,b.x,b.y+.65,b.z,1.8,.7,[1,.85,.6]);if(Math.random()<dt*rr)rip(b.x,b.z,.35);bd.push([Math.hypot(b.x-P.x,b.z-P.z),b])});
  BT.instanceMatrix.needsUpdate=true;GL.dirty();bd.sort((p,q)=>p[0]-q[0]);if(QV==='b')for(let k=0;k<3;k++){const b=bd[k][1];setL(3+k,b.x,Y+.75,b.z,.55,1,.78,.42)}else if(P.z<-62){const b=bd[0][1];setL(5,b.x,b.y+.72,b.z,.6,1,.78,.42)}else{const q=CA.lights[5];setL(5,q[0],q[1],q[2],q[3],q[4],q[5],q[6])}}
 if(POOL)poolUpdate(dt);
 DRIP.forEach((d,i)=>{d.t+=dt;if(d.t>d.per){d.t=0;d.hit=false}const fall=.5*9.8*d.t*d.t,y=d.y0-fall;if(y>d.hy){dmy.position.set(d[0],y,d[2]);dmy.scale.setScalar(1);dmy.rotation.set(0,0,0)}else{if(!d.hit){d.hit=true;rip(d[0],d[2],1);plink(L.hear(d[0],d[2],18))}dmy.position.set(0,-99,0)}dmy.updateMatrix();DR.setMatrixAt(i,dmy.matrix)});DR.instanceMatrix.needsUpdate=true;
 wade-=dt;if(P.moving&&wade<=0&&inWater(P.x,P.z)){wade=.32;rip(P.x,P.z,.75);nz(0,.18,700+Math.random()*500,350,.18,1.2,true)}
 mothT-=dt;const aF=MT.userData.aF;let md=false;MS.forEach((m,i)=>{const dp=Math.hypot(m.x-P.x,m.z-P.z);if(m.st===0&&(dp<3.2||(mothT<=0&&Math.random()<.04))){if(dp>=3.2)mothT=4;let k=m.k,best=0;for(let j=0;j<8;j++){const c=Math.floor(Math.random()*PERCH.length),q=PERCH[c],dd=Math.hypot(q[0]-P.x,q[2]-P.z);if(dd>best&&!MS.some(o=>o!==m&&o.k===c)){best=dd;k=c}}const q=PERCH[k];m.k=k;m.st=1;m.t=0;m.dur=2.4+Math.random()*2;m.a=[m.x,m.y,m.z];m.b=[q[0]+q[3]*.05,q[1],q[2]+q[4]*.05];m.m=[(m.x+m.b[0])/2+(Math.random()-.5)*5,Math.max(m.y,m.b[1])+1.5+Math.random()*2,(m.z+m.b[2])/2+(Math.random()-.5)*5];aF.setX(i,1);md=true;if(dp<3.2)nz(0,.35,3200,4200,.05,1.5,false)}
  const q=PERCH[m.k];if(m.st===1){m.t+=dt/m.dur;const t=Math.min(1,m.t),u=1-t;m.x=u*u*m.a[0]+2*u*t*m.m[0]+t*t*m.b[0];m.y=u*u*m.a[1]+2*u*t*m.m[1]+t*t*m.b[1]+Math.sin(tt*9+i)*.06*u;m.z=u*u*m.a[2]+2*u*t*m.m[2]+t*t*m.b[2];
   _c.set(2*u*(m.m[0]-m.a[0])+2*t*(m.b[0]-m.m[0]),0,2*u*(m.m[2]-m.a[2])+2*t*(m.b[2]-m.m[2])).normalize();_a.set(0,1,0);_b.crossVectors(_a,_c);M4.makeBasis(_b,_a,_c);if(t>=1){m.st=0;aF.setX(i,0);md=true}}
  else{_a.set(q[3],0,q[4]);_c.set(0,1,0);_b.crossVectors(_a,_c);M4.makeBasis(_b,_a,_c)}M4.setPosition(m.x,m.y,m.z);MT.setMatrixAt(i,M4)});MT.instanceMatrix.needsUpdate=true;if(md)aF.needsUpdate=true;
 const fp=G<.5;CHB.forEach((b,i)=>{if(fp)b.u+=dt*.09;if(b.u>1.25)b.u-=1.25;const W=[CW[0],Y+CW[1],CW[2]],B=[CB[0],Y+CB[1],CB[2]],cy=Math.atan2(-(B[2]-W[2]),B[0]-W[0]),cp=Math.atan2(B[1]-W[1],Math.hypot(B[0]-W[0],B[2]-W[2]));let x,y,z,rx=0;if(b.u<1){x=W[0]+(B[0]-W[0])*b.u;y=W[1]+(B[1]-W[1])*b.u;z=W[2]+(B[2]-W[2])*b.u}else{const t=(b.u-1)/.25;x=B[0]+.5*t;y=B[1]-1.1*t*t-.2*t;z=B[2]-1.1*t;rx=t*4}const s=b.u>1.18?Math.max(0,1-(b.u-1.18)/.07):1;dmy.position.set(x,y,z);dmy.rotation.set(rx,cy,b.u<1?cp:0);dmy.scale.setScalar(s);dmy.updateMatrix();CHU.setMatrixAt(i,dmy.matrix)});CHU.instanceMatrix.needsUpdate=true;
 if(FS.fly){const f=FS.fly;f.t+=dt;const t=Math.min(1,f.t/.7),cp=cam.position;_a.set(1.85,Y+.9,-60.5);_b.set(cp.x+fx*.7,cp.y-.15,cp.z+fz*.7);FLY.position.lerpVectors(_a,_b,t);FLY.position.y+=Math.sin(t*PI)*.9;FLY.rotation.set(t*6,t*3,0);
  if(t>=1){FLY.visible=false;FS.fly=null;L.openBook(f.b);if(L.bk){L.bk.st='intro';L.drawBook()}}}
 if(FS.st==='reading'&&!FS.fly){if(L.bk&&L.bk.st==='res')FS.st='saved';else if(!L.modal())FS.st=FS.saved?'gold':'burn'}
 if(FS.st==='saved'&&!L.modal()){const first=!FS.saved;FS.saved=true;FS.st='cool';FS.cool=0;if(first){L.ltoast('The fire dims and turns gold. One book saved from the Burners.',4200);nz(0,2.2,900,200,.5,.6,true);log('You',"saved a book from the Burners' fire")}}
 if(FS.st==='cool'){FS.cool+=dt;if(FS.cool>2.8){FS.st='gold';if(FS.pst==='down'&&!doneToday()){FS.pst='rise';FS.ped=0;L.sGrind(0,-57);shake=2.4;nz(0,2.6,60,40,1.4,.7,true);toast('A pedestal rises from the floor.')}}}
 if(FS.pst==='rise'){FS.ped=Math.min(1,FS.ped+dt/2.6);PED.grp.position.y=Y-1.35+1.35*L.ease(FS.ped);if(Math.random()<dt*8)L.dust(rb(-.6,.6),Y+.1,-57+rb(-.6,.6),2);if(FS.ped>=1){FS.pst='up';L.cir('u',0,-57,.62);FS.pc=CI_last()}}
 if(FS.pst==='up'||FS.pst==='rise'){PED.em.rotation.y=tt*1.4;PED.em.position.y=1.62+Math.sin(tt*2)*.06;PED.hl.material.opacity=.7+.25*Math.sin(tt*3)}
 if(FS.pst==='gone'&&FS.em<1){FS.em=Math.min(1,FS.em+dt/.6);PED.em.position.y=1.62+FS.em*1.2;PED.em.scale.setScalar(1-FS.em);PED.hl.material.opacity=1-FS.em;if(FS.em>=1)PED.em.visible=false}
 if(FS.pst==='down'&&PED.em&&!PED.em.visible){PED.em.visible=true;PED.em.scale.setScalar(1)}
 roarT-=dt;if(roarT<=0){roarT=.25;const A=AU||(L.ac&&Math.hypot(P.x,P.z-CZ)<14?au():null);if(A){const v=(iv?1:Math.max(0,op*.7+.15)*L.hear(0,-60,16))*(1-.6*G);A.roar.gain.setTargetAtTime(.22*v,A.ac.currentTime,.4)}}
 if(iv){popT-=dt;if(popT<=0){popT=.07+Math.random()*.25;if(L.firePop&&Math.random()<.6)L.firePop(0,(.12+.15*Math.random())*(1-.7*G))}}}
let PW=null,SB=null,SGI=0,TINT=null,pg=true,lvy=0,wT=0,iT=0,spT=0,under=false,airY=-99;
function poolInit(gi){const found=sunkFound();SGI=gi;
 {const g=new T.PlaneGeometry(38.8,9.9,LOW?20:40,LOW?6:12);g.rotateX(-PI/2);g.translate(0,WS,-71.25);const p=g.attributes.position,aD=new Float32Array(p.count);for(let i=0;i<p.count;i++)aD[i]=WS-bedAt(p.getX(i),p.getZ(i));g.setAttribute('aD',new T.BufferAttribute(aD,1));
  PW=add(new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uT:U.uT,uPR:U.uPR,uL:U.uL,uFog:U.uFog,uFD:U.uFD,uA:{value:new T.Color(V.wA)},uB:{value:new T.Color(V.wB)},uRip:{value:RIP},uLP:U.uLP,uLC:U.uLC,uGS:{value:new T.Vector4(CHX,CHZ,1.1,found?0:1)}},
   vertexShader:'attribute float aD;varying vec3 vW;varying float vD;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vD=aD;gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:GC+'uniform vec3 uA;uniform vec3 uB;uniform vec4 uRip[10];uniform vec4 uLP[6];uniform vec3 uLC[6];uniform vec4 uGS;varying vec3 vW;varying float vD;void main(){float dist=distance(vW,cameraPosition);vec2 p=vW.xz;float n=noise(p*.7+vec2(uT*.05,uT*.03))*.6+noise(p*2.3-vec2(uT*.08,0.))*.4;float dp=smoothstep(.1,1.8,vD);vec3 c=mix(uB,uA,smoothstep(.35,.85,n));c=mix(c*1.12+vec3(.03,.05,.04),c*.62,dp);'+
   'float wl=fract(p.y*2.4+sin(p.x*1.1+uT*.5)*.25+n*.5);c=mix(c,INK,step(.88,wl)*.4*(1.-smoothstep(6.,26.,dist)));float rp=0.;for(int i=0;i<10;i++){vec4 q=uRip[i];float age=uT-q.z;if(age<0.||age>4.)continue;float d=distance(p,q.xy);float rr=age*1.05;float w=.045+age*.02;float f=q.w*(1.-age/4.);rp+=smoothstep(w,0.,abs(d-rr))*f+smoothstep(w,0.,abs(d-rr*.55))*f*.6;}'+
   'c=mix(c,vec3(.95,.91,.8),clamp(rp,0.,1.)*.85);vec3 rf=vec3(0.);for(int i=0;i<6;i++){vec4 l=uLP[i];if(l.w<=0.)continue;vec2 tc=cameraPosition.xz-l.xz;float tl=length(tc);if(tl<.01)continue;tc/=tl;vec2 dq=p-l.xz;float al=dot(dq,tc);float sd=abs(dq.x*tc.y-dq.y*tc.x);float h=max(l.y-vW.y,.3);float s=exp(-sd*sd*5./h)*smoothstep(-.6,.2,al)*exp(-max(al,0.)*.35/h)*(.45+.55*step(.45,fract(al*2.6-uT*.5+sd*2.)));rf+=uLC[i]*min(l.w,2.)*s;}'+
   'c+=rf*.32;float gd=distance(p,uGS.xy);float gk=uGS.w*exp(-gd*gd/(uGS.z*uGS.z))*(.8+.2*sin(uT*2.3));c+=vec3(1.,.74,.32)*gk*.55+vec3(1.,.85,.5)*gk*gk*step(.86,fract(gd*2.2-uT*.6))*.15;float a=mix(.45,.94,dp)*(1.-.62*gk);if(!gl_FrontFacing){c=mix(c,vec3(.12,.32,.36),.55);a=.72;}gl_FragColor=vec4(mix(c,uFog,smoothstep(18.,150.,dist)*.55),a);}'})));PW.renderOrder=2}
 SB=solo(new T.BoxGeometry(.34,.08,.46),'#d9a441',1);SB.position.set(CHX,WDEEP+.6,CHZ);SB.visible=!found;add(SB);GL.set(gi,CHX,WDEEP+.72,CHZ,2.6,found?0:.9,[1,.82,.45]);GL.dirty();
 TINT=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({color:'#0d3c47',transparent:true,opacity:.5,depthTest:false,depthWrite:false}));TINT.position.z=-.15;TINT.renderOrder=30;TINT.frustumCulled=false;TINT.visible=false;cam.add(TINT);
 L.waterJump=()=>splash(.3,false);
 L.pt({x:CHX,z:CHZ,lv:'u',reach:1.9,btn:'Dive',label:'dive down to the glowing book',on:()=>WST.on&&WST.swim&&!sunkFound()&&DV.t<0,use:dive})}
function splash(k,big){rip(P.x,P.z,1);if(big)rip(P.x+.35,P.z-.25,.8);nz(0,.45+.3*k,1800,260,.2+.5*k,.8,true);nz(0,.3,320,110,.15+.45*k,1.1,true);if(L.dust)L.dust(P.x,WS+.12,P.z,Math.round(6+12*k),'#d6eef0')}
function dive(){if(DV.t>=0||sunkFound())return;DV.t=0;DV.d=2.1;DV.a=1.75;DV.dive=true;DV.got=false;nz(0,.5,900,200,.3,1,true)}
function sunkGet(){try{localStorage.setItem(SKEY,'1')}catch(e){}if(SB)SB.visible=false;GL.a(SGI,0);GL.dirty();if(PW)PW.material.uniforms.uGS.value.w=0;if(L.found)L.found.add('the sunken book in the catacomb');
 if(L.note)[523.3,659.3,784,1046.5].forEach((f,i)=>L.note(f,i*.1,1.4,.45));rip(P.x,P.z,1);L.ltoast('A secret found: a book sealed in wax at the bottom of the flood. Dry inside, it is a first edition of The Odyssey.',5200);log('You','found the sunken book in the flooded crypt')}
function poolUpdate(dt){if(P.ground&&!P.sit&&P.sitK<.02&&!P.moving&&!(P.dance>0)&&!(P.kick>0)&&DV.t<0){const e=cam.position.y-P.ey;if(e>1.2&&e<2.2)EYE+=(e-EYE)*.2}
 const inP=inPool(P.x,P.z),b=inP?solidAt(P.x,P.z):YU,sw=inP&&b<floatY()-.02,dpt=WS-b,wd=inP&&!sw&&dpt>.04&&P.y<WS+.05;
 WST.on=true;WST.inP=inP;WST.swim=sw;WST.wade=wd;WST.depth=Math.max(0,dpt);
 if(DV.t>=0){DV.t+=dt;const k=Math.min(1,DV.t/DV.d);DIP=DV.a*Math.sin(k*PI);if(DV.dive&&!DV.got&&k>.5){DV.got=true;sunkGet()}if(k>=1){DV.t=-1;DIP=0}}
 if(!P.ground)airY=Math.max(airY,P.y);if(!pg&&P.ground&&inP&&(sw||wd)&&lvy<-2.4&&airY>WS){const k=Math.min(1,-lvy/10);splash(k,true);if(sw&&DV.t<0){DV.t=0;DV.d=.7+.4*k;DV.a=.3+.6*k;DV.dive=false;DV.got=false}}if(P.ground)airY=-99;
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
 if(P.ground&&(sw||wd)){if(P.moving){wT-=dt;if(wT<=0){wT=sw?.95:.36;if(sw){rip(P.x,P.z,.9);nz(0,.6,380,900,.2,.8,true);nz(.25,.4,900,500,.08,1,false)}else{const v=Math.min(1,dpt/.44);rip(P.x+fx*.25,P.z+fz*.25,.6+.4*v);nz(0,.2,1000+Math.random()*700,420,.12+.22*v,1.2,true);nz(.03,.12,2600+Math.random()*900,1500,.05+.07*v,2,false)}}}else wT=Math.min(wT,.12);
  iT-=dt;if(iT<=0){iT=sw?1.5:1.25;rip(P.x,P.z,sw?.45:.32)}}
 const cp=cam.position,u=inPool(cp.x,cp.z)&&cp.y<WS-.02;if(u!==under){under=u;if(u)nz(0,.5,260,120,.35,1.4,false);else nz(0,.25,700,1600,.15,1,false)}TINT.visible=u;if(u)TINT.material.opacity=.42+.12*Math.min(1,(WS-cp.y)*1.5);
 if(SB&&SB.visible){SB.position.y=WDEEP+.6+Math.sin(tt*1.3)*.05;SB.rotation.y=tt*.3;PW.material.uniforms.uGS.value.w=.85+.15*Math.sin(tt*2)}
 spT-=dt;if(spT<=0){spT=.9;rip(Math.random()<.5?-9:9,-67.3,.4)}
 pg=P.ground;lvy=P.vy}
function CI_last(){const a=L.CI.u;return a[a.length-1]}
const i0=L.init;L.init=function(){i0();try{init()}catch(e){console.warn('cata init',e)}const v=L.vis.has('cata');CA.im.forEach(m=>m.visible=v)};
const u0=L.update;L.update=function(dt){u0(dt);if(FL)update(dt)};
})();
