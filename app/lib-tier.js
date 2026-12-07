(function(){
const L=window.LIB;if(new URLSearchParams(location.search).get('tier')!=='1')return;
const TY=-38,FOOT=-102,OX0=-100,OX1=98,OZ0=-110,OZ1=160,CR=34,HX0=-74,HX1=72,HZ0=-93,HZ1=124,WH=8;
const rand=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function ring(x0,x1,z0,z1,r,n){const pts=[],cs=[[x1-r,z1-r,0],[x0+r,z1-r,Math.PI/2],[x0+r,z0+r,Math.PI],[x1-r,z0+r,Math.PI*1.5]];for(const [cx,cz,a0]of cs)for(let i=0;i<=n;i++){const a=a0+i/n*Math.PI/2;pts.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}return pts}
function lineAt(pts,step){const out=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);const n=Math.max(1,Math.round(l/step));for(let k=0;k<n;k++){const t=k/n;out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
const OUT=ring(OX0,OX1,OZ0,OZ1,CR,8),RIM=lineAt(OUT,6);
const GATE={x:-40,z:OZ1};
const WALLC=['#e9dcc0','#e2d2b0','#efe4ca','#d9c8a4'],ROOFC=['#a63a2a','#8a4a32','#3f6f73','#2f5a62','#b4552f'];
function terrace(){const sh=new T.Shape();OUT.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));const h=new T.Path();h.moveTo(HX0,-HZ0);h.lineTo(HX1,-HZ0);h.lineTo(HX1,-HZ1);h.lineTo(HX0,-HZ1);h.lineTo(HX0,-HZ0);sh.holes.push(h);
 const g=new T.ShapeGeometry(sh,4);g.rotateX(-Math.PI/2);return g}
function skirt(){const r=rand(9),p=[],ix=[],n=RIM.length,rows=[[TY,0],[TY-14,3],[TY-34,8],[FOOT,15]];
 const cx=(OX0+OX1)/2,cz=(OZ0+OZ1)/2;for(let i=0;i<n;i++){const [x,z]=RIM[i],dx=x-cx,dz=z-cz,dl=Math.hypot(dx,dz)||1;for(let k=0;k<rows.length;k++){const [y,o]=rows[k],j=k?(r()-.4)*5:0;p.push(x+dx/dl*(o+j),y+(k&&k<rows.length-1?(r()-.5)*5:0),z+dz/dl*(o+j))}}
 for(let i=0;i<n;i++){const a=i*rows.length,b=((i+1)%n)*rows.length;for(let k=0;k<rows.length-1;k++)ix.push(a+k,b+k,a+k+1,b+k,b+k+1,a+k+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const f=g.toNonIndexed();f.computeVertexNormals();return f}
let ROOF=null;
function house(x,z,ry,w,d,h,r){at(x,TY,z,ry,()=>{box(w,h,d,0,h/2,0,WALLC[Math.floor(r()*WALLC.length)],0);const g=ROOF.clone(),rr=w/1.73*1.1;g.scale(rr,d*1.08,rr);put(CUR,g,ROOFC[Math.floor(r()*ROOFC.length)],0,0,h+rr*.5,0,-Math.PI/2,0,0,0);box(1.1,2,.08,-w*.2,1,d/2+.02,'#55361f',0);box(1,.9,.08,w*.25,h*.5,d/2+.02,'#3a3a32',0)})}
function tower(x,z,r,h,col){cyl(r,r*1.08,h,x,TY+h/2,z,'#c2b391',1,12);cyl(r+.5,r+.5,.6,x,TY+h,z,'#d8cba8',0,12);put(CUR,new T.ConeGeometry(r+.6,r*2.2,12),col,0,x,TY+h+r*1.1+.3,z,0,0,0,0)}
const inBand=(x,z,m)=>{const ix=x>HX0-m&&x<HX1+m&&z>HZ0-m&&z<HZ1+m;if(ix)return false;const cx=Math.max(OX0+CR,Math.min(OX1-CR,x)),cz=Math.max(OZ0+CR,Math.min(OZ1-CR,z));const dc=Math.hypot(x-cx,z-cz);const edge=(x<OX0+CR||x>OX1-CR)&&(z<OZ0+CR||z>OZ1-CR)?dc<CR-m:x>OX0+m&&x<OX1-m&&z>OZ0+m&&z<OZ1-m;return edge};
const STAIR=[[-8,128,0],[-60,128,-19],[-60,134,-19],[-8,134,TY]];
const ROAD=[[GATE.x,OZ1+6,TY],[40,182,TY-9],[-60,196,TY-18],[30,208,TY-27],[-40,220,TY-36],[-14,236,TY-44]];
function build(){ROOF=new T.CylinderGeometry(1,1,1,3,1);const low=L.tier==='low',b=new Batch(),r=rand(17),T0=performance.now(),st={houses:0,towers:0};
 into(b,()=>{put(CUR,terrace(),'#b7a47a',0,0,TY,0,0,0,0,0);put(CUR,skirt(),'#7d7566',1,0,0,0,0,0,0,0);
  for(let i=0;i<RIM.length;i++){const a=RIM[i],c=RIM[(i+1)%RIM.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]),ry=Math.atan2(-(c[1]-a[1]),c[0]-a[0]),mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;
   if(Math.abs(mx-GATE.x)<7&&mz>OZ1-4)continue;at(mx,TY,mz,ry,()=>{box(l+.2,WH,3.2,0,WH/2,0,'#c9b994',1);box(l+.2,.25,3.6,0,WH+.12,0,'#ddd0ae',0);if(i%2===0)box(l*.55,1.1,.6,0,WH+.8,1.5,'#c9b994',1)})}
  let k=0;for(let i=0;i<RIM.length;i+=8){const [x,z]=RIM[i];if(Math.abs(x-GATE.x)<14&&z>OZ1-6)continue;tower(x,z,3.6,15,k++%2?'#3f6f73':'#a63a2a');st.towers++}
  for(const s of[-1,1])tower(GATE.x+s*7.5,GATE.z,4.2,18,'#a63a2a');box(11,13,6,GATE.x,TY+6.5,GATE.z,'#c9b994',1);box(5,7,6.4,GATE.x,TY+3.5,GATE.z,'#3a2a1a',0);
  for(let i=0;i<STAIR.length-1;i++){const [ax,az,ay]=STAIR[i],[bx,bz,by]=STAIR[i+1],l=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(Math.abs(by-ay)/.6));if(ay===by){box(Math.abs(bx-ax)+5,1,Math.abs(bz-az)+5,(ax+bx)/2,ay-.5,(az+bz)/2,'#d8cba8',0);continue}
   for(let s=0;s<n;s++){const t=(s+.5)/n;box(l/n+.1,.6,4.2,ax+(bx-ax)*t,ay+(by-ay)*t-.3,az+(bz-az)*t,'#d8cba8',0)}const ry=Math.atan2(-(bz-az),bx-ax);at((ax+bx)/2,(ay+by)/2,(az+bz)/2,ry,()=>{box(l,.9,.4,0,.6,2.2,'#c2b391',0);box(l,.9,.4,0,.6,-2.2,'#c2b391',0)})}
  for(let i=0;i<ROAD.length-1;i++){const [ax,az,ay]=ROAD[i],[bx,bz,by]=ROAD[i+1],l=Math.hypot(bx-ax,bz-az,by-ay),ry=Math.atan2(-(bz-az),bx-ax),pit=Math.atan2(by-ay,Math.hypot(bx-ax,bz-az));
   at((ax+bx)/2,(ay+by)/2,(az+bz)/2,ry,()=>{box(l,.8,5,0,0,0,'#d6bd84',0,0,0,pit);box(l,1.2,.5,0,.8,2.7,'#9c8f78',0,0,0,pit)});cyl(4,4,1,bx,by-.4,bz,'#d6bd84',0,10)}
  const want=low?60:130;let tries=0;while(st.houses<want&&tries<want*30){tries++;const x=OX0+r()*(OX1-OX0),z=OZ0+r()*(OZ1-OZ0);if(!inBand(x,z,8))continue;
   if(Math.hypot(x-GATE.x,z-GATE.z)<22||(x>-66&&x<0&&z>122&&z<140)||Math.hypot(x-30,z-142)<15||Math.hypot(x+78,z-140)<12)continue;
   const cx=Math.max(HX0,Math.min(HX1,x)),cz=Math.max(HZ0,Math.min(HZ1,z)),ry=Math.atan2(-(z-cz),x-cx)+Math.PI/2;house(x,z,ry+(r()-.5)*.2,5+r()*3,6+r()*4,4.5+r()*4,r);st.houses++}
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2,x=30+Math.cos(a)*9,z=142+Math.sin(a)*9;at(x,TY,z,-a,()=>{box(3,.15,2.4,0,2.6,0,ROOFC[i%ROOFC.length],0);for(const s of[-1,1])box(.2,2.6,.2,s*1.3,1.3,1,'#55361f',0);box(2.6,.9,1.2,0,.45,-.4,'#8a6a40',0)})}
  cyl(1.6,2,2.4,30,TY+1.2,142,'#c2b391',0,10);cyl(.6,.6,2.2,30,TY+3,142,'#5aa0b0',0,8);
  at(-78,TY,140,0,()=>{box(16,6,9,0,3,0,'#9a6a40',0);const g=ROOF.clone();g.scale(6,10,6);put(CUR,g,'#6b3a24',0,0,8,0,0,0,Math.PI/2,0);for(let i=0;i<3;i++)box(3,2.6,.1,-5+i*5,1.3,4.55,'#3a2a1a',0)});
  at(-78,TY,152,0,()=>{box(4.6,.6,2.4,0,1.2,0,'#a63a2a',0);for(const s of[-1,1])cyl(.9,.9,.3,s*1.8,.9,1.3,'#3a2a1a',0,10,0,0,Math.PI/2)});
  at(-20,TY,150,0,()=>{box(18,7,10,0,3.5,0,'#cfc0a0',1);box(18.4,.6,10.4,0,7.3,0,'#a63a2a',0);box(.2,6,.2,9.4,10,0,'#2a2a2a',0);box(3,1.8,.05,10.9,12,0,'#a63a2a',0)});
  for(const [x,z,c] of[[-36,166,'#a63a2a'],[-44,166,'#a63a2a']])at(x,TY,z,0,()=>{box(.9,1.9,.6,0,.95,0,'#7b2a20',0);box(.6,.6,.6,0,2.2,0,'#e0b89a',0);box(.75,.5,.75,0,2.6,0,'#9aa2a8',0);box(.08,3,.08,.55,1.5,0,'#55361f',0)});
 });
 const fair=new Batch(),fr=rand(23);into(fair,()=>{for(let i=0;i<9;i++){const x=85+fr()*70,z=250+fr()*45,cl=ROOFC[i%ROOFC.length];put(CUR,new T.ConeGeometry(5,6,10),cl,0,x,L.landH(x,z)+3,z,0,0,0,0);cyl(5,5,3,x,L.landH(x,z)+1.5,z,'#efe4ca',0,10);box(.12,3,.12,x,L.landH(x,z)+7.2,z,'#3a2a1a',0);box(1.6,.9,.05,x+.8,L.landH(x,z)+8.2,z,cl,0)}
   const lx=90,lz=300;for(let i=0;i<14;i++)box(3.4,1,.25,lx+i*3.4,L.landH(lx+i*3.4,lz)+1,lz,'#7a4f2e',0);
   const cx=-232,cz=330;for(let i=0;i<8;i++){const a=i/8*Math.PI*2,x=cx+Math.cos(a)*10,z=cz+Math.sin(a)*10,y=L.landH(x,z);at(x,y,z,-a+Math.PI/2,()=>{box(.9,1.8,.5,0,.9,0,'#4a4a52',0);box(.6,.6,.6,0,2.1,.05,'#9db08a',0);box(.5,.8,.06,0,1.4,.45,'#7fd6ff',0)})}
   cyl(3,3,.5,cx,L.landH(cx,cz)+.25,cz,'#2a2a2a',0,10);for(let i=0;i<6;i++){const a=i,x=cx+Math.cos(a)*4,z=cz+Math.sin(a)*4;box(.6,.2,.9,x,L.landH(x,z)+.3,z,'#3a2a1a',0,0,a,0)}
   const px=440,pz=-30,sy=-131.5;for(let i=0;i<6;i++){const x=px+48+i*2,z=pz-60+i*24;at(x,sy+1.2,z,0,()=>{box(10,7,14,0,3.5,0,i%2?'#b48a5a':'#a0765a',0);box(10.4,.6,14.4,0,7.2,0,'#6b3a24',0)})}
   for(let i=0;i<3;i++){const x=px+62,z=pz-40+i*30;at(x,sy+1.2,z,0,()=>{box(.8,12,.8,0,6,0,'#55361f',0);box(9,.6,.6,3.6,11.6,0,'#55361f',0,0,0,-.25);box(.06,5,.06,7.6,8,0,'#2a2a2a',0);box(1.4,1.2,1.4,7.6,5.2,0,'#8a6a40',0)})}
   for(let i=0;i<4;i++){const x=px+86+(i%2)*14,z=pz-55+i*26;at(x,sy+.6,z,Math.PI/2,()=>{box(18,3,5,0,1.5,0,'#6b3a24',0);box(16,.4,4.4,0,3.1,0,'#a07850',0);for(const m of[-4,4]){box(.4,16,.4,m,10,0,'#55361f',0);box(.1,8,6,m,11,0,'#efe4ca',0)}})}});
 const sheep=low?120:320,sg=new T.BoxGeometry(1.2,.8,.7),sm=new T.InstancedMesh(sg,toon({col:'#f3eee2'}),sheep),srr=rand(31);const FL=[[160,430],[230,520],[-120,420],[60,560],[300,380]];
 for(let i=0;i<sheep;i++){const f=FL[i%FL.length],a=srr()*6.28,rd=Math.sqrt(srr())*22,x=f[0]+Math.cos(a)*rd,z=f[1]+Math.sin(a)*rd;dummy.position.set(x,L.landH(x,z)+.5,z);dummy.rotation.set(0,srr()*6.28,0);dummy.scale.setScalar(1);dummy.updateMatrix();sm.setMatrixAt(i,dummy.matrix)}
 const add=m=>{m.visible=!!L.pd;scene.add(m);L.PANO.push(m);return m};
 const m=add(new T.Mesh(geoOf(b,true),toon({batch:1,out:1})));if(!low)add(new T.Mesh(m.geometry,inkMat({batch:1})));
 add(new T.Mesh(geoOf(fair,true),toon({batch:1,out:1})));add(sm);
 L.tierInfo={...st,sheep,ms:+(performance.now()-T0).toFixed(1),rim:RIM.length,walkTop:TY+WH+.25}}
L.landH=(x,z)=>L.land&&L.land.meshH?L.land.meshH(x,z):-125;
const b0=L.build;L.build=function(){b0.apply(this,arguments);try{build()}catch(e){console.warn('The lower tier sketch did not build',e)}};
})();
