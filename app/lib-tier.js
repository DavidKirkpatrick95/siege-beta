(function(){
const L=window.LIB;if(new URLSearchParams(location.search).get('tier')!=='1')return;
const TY=-38,FOOT=-102,OX0=-100,OX1=98,OZ0=-110,OZ1=222,CR=34,HX0=-74,HX1=72,HZ0=-93,HZ1=124,WH=8,GRADE=.12;
const rand=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function ring(x0,x1,z0,z1,r,n){const pts=[],cs=[[x1-r,z1-r,0],[x0+r,z1-r,Math.PI/2],[x0+r,z0+r,Math.PI],[x1-r,z0+r,Math.PI*1.5]];for(const [cx,cz,a0]of cs)for(let i=0;i<=n;i++){const a=a0+i/n*Math.PI/2;pts.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}return pts}
function lineAt(pts,step){const out=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);const n=Math.max(1,Math.round(l/step));for(let k=0;k<n;k++){const t=k/n;out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
const OUT=ring(OX0,OX1,OZ0,OZ1,CR,8),RIM=lineAt(OUT,6);
const GATE={x:0,z:OZ1},SPIRE={x:0,z:188,r:13};
const inHole=(x,z)=>x>HX0&&x<HX1&&z>HZ0&&z<HZ1;
const inOut=(x,z)=>{const cx=Math.max(OX0+CR,Math.min(OX1-CR,x)),cz=Math.max(OZ0+CR,Math.min(OZ1-CR,z));return Math.hypot(x-cx,z-cz)<CR};
L.rockOK=(x,y,z)=>inHole(x,z)||Math.hypot(x-SPIRE.x,z-SPIRE.z)<SPIRE.r+3||!inOut(x,z);
L.bridgeGap=[125.4,130.6];
const ROCK=['#6b6f6a','#5a605d','#7a7d74','#4d5452','#85827a','#636a66'];
const SKIRT=[[0,0],[14,3],[34,8],[64,15]];
const off=d=>{for(let i=1;i<SKIRT.length;i++)if(d<=SKIRT[i][0]){const [a,o]=SKIRT[i-1],[c,q]=SKIRT[i];return o+(q-o)*(Math.max(0,d)-a)/(c-a)}return 15};
const WALLC=['#e9dcc0','#e2d2b0','#efe4ca','#d9c8a4'],ROOFC=['#a63a2a','#8a4a32','#3f6f73','#2f5a62','#b4552f'];
function terrace(){const sh=new T.Shape();OUT.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));const h=new T.Path();h.moveTo(HX0,-HZ0);h.lineTo(HX1,-HZ0);h.lineTo(HX1,-HZ1);h.lineTo(HX0,-HZ1);h.lineTo(HX0,-HZ0);sh.holes.push(h);const c=new T.Path();c.absarc(SPIRE.x,-SPIRE.z,SPIRE.r,0,Math.PI*2,true);sh.holes.push(c);
 const g=new T.ShapeGeometry(sh,4);g.rotateX(-Math.PI/2);return g}
function skirt(){const r=rand(9),p=[],ix=[],n=RIM.length,rows=[[TY,0],[TY-14,3],[TY-34,8],[FOOT,15]];
 const cx=(OX0+OX1)/2,cz=(OZ0+OZ1)/2;for(let i=0;i<n;i++){const [x,z]=RIM[i],dx=x-cx,dz=z-cz,dl=Math.hypot(dx,dz)||1;for(let k=0;k<rows.length;k++){const [y,o]=rows[k],j=k?(r()-.4)*5:0;p.push(x+dx/dl*(o+j),y+(k&&k<rows.length-1?(r()-.5)*5:0),z+dz/dl*(o+j))}}
 for(let i=0;i<n;i++){const a=i*rows.length,b=((i+1)%n)*rows.length;for(let k=0;k<rows.length-1;k++)ix.push(a+k,b+k,a+k+1,b+k,b+k+1,a+k+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const f=g.toNonIndexed();f.computeVertexNormals();return f}
let ROOF=null;
function house(x,z,ry,w,d,h,r){at(x,TY,z,ry,()=>{box(w,h,d,0,h/2,0,WALLC[Math.floor(r()*WALLC.length)],0);const g=ROOF.clone(),rr=w/1.73*1.1;g.scale(rr,d*1.08,rr);put(CUR,g,ROOFC[Math.floor(r()*ROOFC.length)],0,0,h+rr*.5,0,-Math.PI/2,0,0,0);box(1.1,2,.08,-w*.2,1,d/2+.02,'#55361f',0);box(1,.9,.08,w*.25,h*.5,d/2+.02,'#3a3a32',0)})}
function tower(x,z,r,h,col){cyl(r,r*1.08,h,x,TY+h/2,z,'#c2b391',1,12);cyl(r+.5,r+.5,.6,x,TY+h,z,'#d8cba8',0,12);put(CUR,new T.ConeGeometry(r+.6,r*2.2,12),col,0,x,TY+h+r*1.1+.3,z,0,0,0,0)}
const inBand=(x,z,m)=>{const ix=x>HX0-m&&x<HX1+m&&z>HZ0-m&&z<HZ1+m;if(ix)return false;const cx=Math.max(OX0+CR,Math.min(OX1-CR,x)),cz=Math.max(OZ0+CR,Math.min(OZ1-CR,z));const dc=Math.hypot(x-cx,z-cz);const edge=(x<OX0+CR||x>OX1-CR)&&(z<OZ0+CR||z>OZ1-CR)?dc<CR-m:x>OX0+m&&x<OX1-m&&z>OZ0+m&&z<OZ1-m;return edge};
const FLIGHTS=[[-8.2,-60,128,0,-19],[-60,-8.2,133.2,-19,TY]];
function roadPath(){const sx=OX1-CR,sz=OZ1-CR,A=[];for(let x=GATE.x+8;x<sx;x+=4)A.push([x,OZ1,0,1]);
 for(let i=0;i<=12;i++){const a=Math.PI/2*(1-i/12);A.push([sx+Math.cos(a)*CR,sz+Math.sin(a)*CR,Math.cos(a),Math.sin(a)])}
 for(let z=sz-4;z>=OZ0+CR;z-=4)A.push([OX1,z,1,0]);
 const legs=[[A,0],[A.slice().reverse(),10]],out=[[GATE.x,GATE.z+6,TY,0,1,0]];let len=0;
 for(const [pts,e] of legs)for(const [rx,rz,nx,nz] of pts){const q=out[out.length-1];let y=q[2],x=0,z=0;
  for(let k=0;k<2;k++){const o=off(TY-y)+6+e;x=rx+nx*o;z=rz+nz*o;y=TY-GRADE*(len+Math.hypot(x-q[0],z-q[1]))}
  len+=Math.hypot(x-q[0],z-q[1]);const g=L.landH(x,z);if(y<=g+.3){out.push([x,z,g,nx,nz,e]);return{pts:out,len}}out.push([x,z,y,nx,nz,e])}
 return{pts:out,len}}
function rock(rr,x,y,z,r){const g=new T.DodecahedronGeometry(1,0);g.scale(r*(.8+rr()*.5),r*(.75+rr()*.9),r*(.8+rr()*.5));put(CUR,g,ROCK[Math.floor(rr()*ROCK.length)],0,x,y,z,rr()*3,rr()*6.3,rr()*3,0)}
function build(){ROOF=new T.CylinderGeometry(1,1,1,3,1);const low=L.tier==='low',b=new Batch(),r=rand(17),T0=performance.now(),st={houses:0,towers:0};
 into(b,()=>{put(CUR,terrace(),'#b7a47a',0,0,TY,0,0,0,0,0);put(CUR,skirt(),'#7d7566',1,0,0,0,0,0,0,0);
  for(let i=0;i<RIM.length;i++){const a=RIM[i],c=RIM[(i+1)%RIM.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]),ry=Math.atan2(-(c[1]-a[1]),c[0]-a[0]),mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;
   if(Math.abs(mx-GATE.x)<7&&mz>OZ1-4)continue;at(mx,TY,mz,ry,()=>{box(l+.2,WH,3.2,0,WH/2,0,'#c9b994',1);box(l+.2,.25,3.6,0,WH+.12,0,'#ddd0ae',0);if(i%2===0)box(l*.55,1.1,.6,0,WH+.8,1.5,'#c9b994',1)})}
  let k=0;for(let i=0;i<RIM.length;i+=8){const [x,z]=RIM[i];if(Math.abs(x-GATE.x)<14&&z>OZ1-6)continue;tower(x,z,3.6,15,k++%2?'#3f6f73':'#a63a2a');st.towers++}
  for(const s of[-1,1])tower(GATE.x+s*7.5,GATE.z,4.2,18,'#a63a2a');box(11,13,6,GATE.x,TY+6.5,GATE.z,'#c9b994',1);box(5,7,6.4,GATE.x,TY+3.5,GATE.z,'#3a2a1a',0);
  box(5,-TY,5,-5.7,TY/2,128,'#c9b994',1);box(5.2,.14,5.2,-5.7,.07,128,'#ddd0ae',0);box(6,19,10.6,-60,(TY-19)/2,130.6,'#c9b994',1);box(6.2,.14,10.8,-60,-18.93,130.6,'#ddd0ae',0);
  let stairLen=0;for(const [ax,bx,z,ay,by] of FLIGHTS){const n=Math.round(Math.abs(by-ay)/.6),tr=Math.abs(bx-ax)/n;stairLen+=Math.hypot(bx-ax,by-ay);
   for(let k=0;k<n;k++){const x=ax+(bx-ax)*(k+.5)/n,top=ay+(by-ay)*(k+1)/n;if(top-TY>.05)box(tr+.05,top-TY,5,x,(top+TY)/2,z,'#c9b994',1);box(tr+.1,.14,5.2,x,top+.07,z,'#ddd0ae',0)}
   const pit=Math.atan((by-ay)/(bx-ax)),rl=Math.hypot(bx-ax,by-ay);box(rl,.9,.4,(ax+bx)/2,(ay+by)/2+.75,z+2.5,'#c2b391',0,0,0,pit)}
  const RD=roadPath();at(GATE.x,TY,GATE.z+5.5,0,()=>{box(16,1,11,0,-.5,0,'#d6bd84',0);box(16,22,11,0,-12,0,'#c9b994',1);box(12,22,8,0,-34,-1.5,'#bfae8a',1)});
  for(let i=0;i<RD.pts.length-1;i++){const [ax,az,ay]=RD.pts[i],[bx,bz,by,nx,nz,e]=RD.pts[i+1],h=Math.hypot(bx-ax,bz-az),ry=Math.atan2(-(bz-az),bx-ax),pit=Math.atan2(by-ay,h),sg=Math.sign((-(bz-az))*nx+(bx-ax)*nz)||1;
   at((ax+bx)/2,(ay+by)/2,(az+bz)/2,ry,()=>{box(h+.6,.8,5,0,-.4,0,'#d6bd84',0,0,0,pit);box(h+.6,1,.5,0,.5,sg*2.75,'#c9b994',0,0,0,pit);
    box(h+.6,16,7.5+e,0,-8.8,sg*(-1.25-e/2),'#c9b994',1);box(h+.6,16,4,0,-24.8,sg*(-3-e),'#bfae8a',1)})}
  const rr=rand(57),lv=[[TY-9,4,6],[TY-20,7,9],[TY-34,10,11],[TY-50,13,13]],ccx=(OX0+OX1)/2,ccz=(OZ0+OZ1)/2;let rocks=0;
  for(const [y0,o0,rad] of lv)for(const [px,pz] of lineAt(OUT,rad*(low?1.7:1.15))){const dx=px-ccx,dz=pz-ccz,dl=Math.hypot(dx,dz),o=o0+rr()*rad*.6,x=px+dx/dl*o,z=pz+dz/dl*o,y=y0+(rr()-.5)*3,top=y+rad*1.4;
   if(Math.hypot(x-GATE.x,z-GATE.z-6)<rad+12&&top>TY-18)continue;if(RD.pts.some(q=>Math.hypot(x-q[0],z-q[1])<rad*1.3+4+(q[5]||0)&&top>q[2]-2))continue;rock(rr,x,y,z,rad);rocks++}
  st.rocks=rocks;L.tierRoute={road:RD.pts.map(q=>q.slice()),stair:FLIGHTS.map(f=>f.slice()),ty:TY,inBand:(x,z,m)=>inBand(x,z,m),spire:SPIRE,gate:GATE};st.road=Math.round(RD.len);st.stair=Math.round(stairLen);st.roadEnd=RD.pts[RD.pts.length-1].map(v=>+v.toFixed(1)).slice(0,3);
  const want=low?70:170;let tries=0;while(st.houses<want&&tries<want*30){tries++;const x=OX0+r()*(OX1-OX0),z=OZ0+r()*(OZ1-OZ0);if(!inBand(x,z,8))continue;
   if(Math.hypot(x-GATE.x,z-GATE.z)<22||(x>-66&&x<0&&z>122&&z<140)||Math.hypot(x,z-128)<7||Math.hypot(x,z-164)<7||Math.hypot(x-SPIRE.x,z-SPIRE.z)<24||Math.hypot(x+50,z-185)<15||Math.hypot(x-40,z-200)<14||Math.hypot(x+30,z-146)<12)continue;
   const cx=Math.max(HX0,Math.min(HX1,x)),cz=Math.max(HZ0,Math.min(HZ1,z)),ry=Math.atan2(-(z-cz),x-cx)+Math.PI/2;house(x,z,ry+(r()-.5)*.2,5+r()*3,6+r()*4,4.5+r()*4,r);st.houses++}
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2,x=-50+Math.cos(a)*9,z=185+Math.sin(a)*9;at(x,TY,z,-a,()=>{box(3,.15,2.4,0,2.6,0,ROOFC[i%ROOFC.length],0);for(const s of[-1,1])box(.2,2.6,.2,s*1.3,1.3,1,'#55361f',0);box(2.6,.9,1.2,0,.45,-.4,'#8a6a40',0)})}
  cyl(1.6,2,2.4,-50,TY+1.2,185,'#c2b391',0,10);cyl(.6,.6,2.2,-50,TY+3,185,'#5aa0b0',0,8);
  at(40,TY,198,0,()=>{box(16,6,9,0,3,0,'#9a6a40',0);const g=ROOF.clone();g.scale(6,10,6);put(CUR,g,'#6b3a24',0,0,8,0,0,0,Math.PI/2,0);for(let i=0;i<3;i++)box(3,2.6,.1,-5+i*5,1.3,4.55,'#3a2a1a',0)});
  at(40,TY,209,0,()=>{box(4.6,.6,2.4,0,1.2,0,'#a63a2a',0);for(const s of[-1,1])cyl(.9,.9,.3,s*1.8,.9,1.3,'#3a2a1a',0,10,0,0,Math.PI/2)});
  at(-30,TY,146,0,()=>{box(18,7,10,0,3.5,0,'#cfc0a0',1);box(18.4,.6,10.4,0,7.3,0,'#a63a2a',0);box(.2,6,.2,9.4,10,0,'#2a2a2a',0);box(3,1.8,.05,10.9,12,0,'#a63a2a',0)});
  for(const [x,z,c] of[[GATE.x-4,GATE.z+7,'#a63a2a'],[GATE.x+4,GATE.z+7,'#a63a2a']])at(x,TY,z,0,()=>{box(.9,1.9,.6,0,.95,0,'#7b2a20',0);box(.6,.6,.6,0,2.2,0,'#e0b89a',0);box(.75,.5,.75,0,2.6,0,'#9aa2a8',0);box(.08,3,.08,.55,1.5,0,'#55361f',0)});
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
