(function(){
const L=window.LIB={};
L.B='https://uwdekpormcfwsvcbkews.supabase.co/storage/v1/object/public/app-assets/';
L.SC={x:0,z:-59};L.YU=-8;L.YT=22;L.YW=8;
const R=L.R={},AR=L.AR={g:[],u:[],t:[],w:[]},SEG=L.SEG={g:[],u:[],t:[],w:[]},CI=L.CI={g:[],u:[],t:[],w:[]},BXL=L.BXL={g:[],u:[],t:[],w:[]},HS=new Map();
L.Y0=0;
L.mk=function(id,o){const r=Object.assign({id,lv:'g',shell:new Batch(),inner:new Batch(),bk:new Map(),sm:[],im:[],see:[id],lights:null,faces:[],pts:[],name:id},o||{});R[id]=r;return r};
L.rect=(lv,x0,x1,z0,z1,room)=>{const a={k:0,x0,x1,z0,z1,room};AR[lv].push(a);return a};
L.circ=(lv,x,z,r,room)=>{const a={k:1,x,z,r,room};AR[lv].push(a);return a};
L.ann=(lv,x,z,r0,r1,room)=>{const a={k:2,x,z,r0,r1,room};AR[lv].push(a);return a};
const inA=(a,x,z,r)=>{if(a.k===0)return x>=a.x0+r&&x<=a.x1-r&&z>=a.z0+r&&z<=a.z1-r;const d=Math.hypot(x-a.x,z-a.z);return a.k===1?d<=a.r-r:d>=a.r0+r&&d<=a.r1-r};
L.inA=inA;
L.inArea=(x,z,r,lv)=>{const A=AR[lv||'g'];for(let i=0;i<A.length;i++){const a=A[i];if(!a.off&&inA(a,x,z,r||0))return true}return false};
const sdist=(s,x,z)=>{const dx=s.bx-s.ax,dz=s.bz-s.az,l2=dx*dx+dz*dz||1e-9;let t=((x-s.ax)*dx+(z-s.az)*dz)/l2;t=t<0?0:t>1?1:t;return Math.hypot(x-s.ax-dx*t,z-s.az-dz*t)};
const hk=(i,j)=>i*4096+j;
L.seg=(lv,ax,az,bx,bz,w)=>{const s={ax,az,bx,bz,w:w||.45};SEG[lv].push(s);if(lv==='g'){const m=s.w+1.2;for(let i=Math.floor((Math.min(ax,bx)-m)/4);i<=Math.floor((Math.max(ax,bx)+m)/4);i++)for(let j=Math.floor((Math.min(az,bz)-m)/4);j<=Math.floor((Math.max(az,bz)+m)/4);j++){const k=hk(i+512,j+512);let l=HS.get(k);if(!l){l=[];HS.set(k,l)}l.push(s)}}return s};
L.cir=(lv,x,z,r)=>{const c={x,z,r};if(lv==='g')circles.push(c);else CI[lv].push(c);return c};
L.bx=(lv,x0,x1,z0,z1)=>{const b={x0,x1,z0,z1,top:0};if(lv==='g')boxes.push(b);else BXL[lv].push(b);return b};
L.garden=null;
L.segAt=(x,z,r)=>{const l=HS.get(hk(Math.floor(x/4)+512,Math.floor(z/4)+512));if(l)for(let i=0;i<l.length;i++){const s=l[i];if(!s.off&&sdist(s,x,z)<s.w+r)return s}return null};
L.gardenBlock=(x,z,r)=>{const g=L.garden;if(g&&z>g.z0-3&&x>g.x0-3&&x<g.x1+3){const q=g.collide(x,z,r);if(Math.abs(q.x-x)+Math.abs(q.z-z)>1e-4)return true}return false};
L.extra=(x,z,r)=>!!L.segAt(x,z,r)||L.gardenBlock(x,z,r);
L.blockedLv=(x,z,r,lv)=>{if(!L.inArea(x,z,r,lv))return true;for(const c of CI[lv]){const q=c.r+r;if((x-c.x)**2+(z-c.z)**2<q*q)return true}
 for(const b of BXL[lv])if(x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)return true;for(const s of SEG[lv])if(!s.off&&sdist(s,x,z)<s.w+r)return true;return false};
L.lvAt=(x,z,y)=>y<-3?'u':y>15?'t':(y>5&&Math.hypot(x-L.SC.x,z-L.SC.z)<9.6)?'w':'g';
L.floorLv=lv=>lv==='u'?L.YU:lv==='t'?L.YT:L.YW;
L.roomAt=(x,z,lv)=>{const A=AR[lv||'g'];let hit=null;for(const a of A){if(a.off||!inA(a,x,z,0))continue;if(Array.isArray(a.room))return a.room;if(!hit)hit=a.room}return hit};
L.wx=function(z,x0,x1,h,ops,col,th){th=th||.8;col=col||C.stone;const Y=L.Y0;let x=x0;const os=(ops||[]).slice().sort((a,b)=>a[0]-b[0]);
 for(const [a,b,bot,top] of os){if(a>x)box(a-x,h,th,(x+a)/2,Y+h/2,z,col,1);if(bot>0)box(b-a,bot,th,(a+b)/2,Y+bot/2,z,col,1);if(top<h)box(b-a,h-top,th,(a+b)/2,Y+(top+h)/2,z,col,1);
  for(const e of[a,b])box(.34,top-bot,th+.16,e,Y+(bot+top)/2,z,C.stoneL);box(b-a+.68,.34,th+.16,(a+b)/2,Y+top,z,C.stoneL);if(bot>0)box(b-a+.3,.14,th+.3,(a+b)/2,Y+bot,z,C.stoneL);else L.ceil(a,b,z-th/2-.4,z+th/2+.4,Y+top-.17);x=b}
 if(x1>x)box(x1-x,h,th,(x+x1)/2,Y+h/2,z,col,1)};
L.wz=function(x,z0,z1,h,ops,col,th){th=th||.8;col=col||C.stone;const Y=L.Y0;let z=z0;const os=(ops||[]).slice().sort((a,b)=>a[0]-b[0]);
 for(const [a,b,bot,top] of os){if(a>z)box(th,h,a-z,x,Y+h/2,(z+a)/2,col,1);if(bot>0)box(th,bot,b-a,x,Y+bot/2,(a+b)/2,col,1);if(top<h)box(th,h-top,b-a,x,Y+(top+h)/2,(a+b)/2,col,1);
  for(const e of[a,b])box(th+.16,top-bot,.34,x,Y+(bot+top)/2,e,C.stoneL);box(th+.16,.34,b-a+.68,x,Y+top,(a+b)/2,C.stoneL);if(bot>0)box(th+.3,.14,b-a+.3,x,Y+bot,(a+b)/2,C.stoneL);else L.ceil(x-th/2-.4,x+th/2+.4,a,b,Y+top-.17);z=b}
 if(z1>z)box(th,h,z1-z,x,Y+h/2,(z+z1)/2,col,1)};
L.slab=function(x0,x1,z0,z1,h,o){o=o||{};const cx=(x0+x1)/2,cz=(z0+z1)/2,Y=L.Y0;box(x1-x0+1.6,.4,z1-z0+1.6,cx,Y-.2,cz,o.floor||C.stone,2);
 if(o.ceil!==false)box(x1-x0+.2,.3,z1-z0+.2,cx,Y+h+.15,cz,o.ceil||'#a8977a');if(o.roof)box(x1-x0+2.2,.7,z1-z0+2.2,cx,Y+h+.65,cz,'#56676d')};
const BK3=new THREE.Matrix4(),BQ=new THREE.Quaternion(),BE=new THREE.Euler(),BP=new THREE.Vector3(),BS=new THREE.Vector3();
L.book=(arr,x,y,z,w,h,d,ry,rz,col)=>{BK3.compose(BP.set(x,y,z),BQ.setFromEuler(BE.set(0,ry||0,rz||0)),BS.set(w,h,d)).premultiply(XF);arr.push({m:BK3.clone(),c:col||pick(BCOL)})};
L.chunk=(r,k)=>{let a=r.bk.get(k);if(!a){a=[];r.bk.set(k,a)}return a};
L.caseP=function(r,ck,len,h,rows,ds,face){const D=.42,Y=L.Y0,arr=L.chunk(r,ck);
 if(ds){box(len,h,.06,0,Y+h/2,0,'#14323b');box(len+.08,.22,2*D+.08,0,Y+.11,0,C.woodD,3);box(len+.16,.24,2*D+.18,0,Y+h-.12,0,C.wood,3);box(len+.2,.06,2*D+.22,0,Y+h-.3,0,C.gold);for(const sx of[-1,1])box(.12,h-.36,2*D+.04,sx*len/2,Y+h/2,0,C.wood,3)}
 else{box(len,h,.06,0,Y+h/2,.03,'#14323b');box(len+.08,.22,D+.08,0,Y+.11,D/2+.04,C.woodD,3);box(len+.16,.24,D+.16,0,Y+h-.12,D/2+.06,C.wood,3);box(len+.2,.06,D+.2,0,Y+h-.3,D/2+.08,C.gold);for(const sx of[-1,1])box(.12,h-.36,D+.04,sx*len/2,Y+h/2,D/2+.02,C.wood,3)}
 const gap=(h-.58)/rows;for(let k=1;k<rows;k++)box(len,.05,ds?2*D:D,0,Y+.22+k*gap,ds?0:D/2+.03,C.woodD,3);
 for(const sd of ds?[1,-1]:[1]){const zb=ds?sd*(D-.03):D-.01;for(let k=0;k<rows;k++){let u=-len/2+.09;const ue=len/2-.09,yb=Y+.22+k*gap+.03;
  while(u<ue){if(rnd()<.04){u+=.12+rnd()*.25;continue}const w=.07+rnd()*.1,bh=gap*(.55+rnd()*.36),bd=.28+rnd()*.1;if(u+w>ue)break;const lean=rnd()<.03?(rnd()-.5)*.25:0;L.book(arr,u+w/2,yb+bh/2,zb-sd*bd/2,w,bh,bd,sd<0?Math.PI:0,lean);u+=w+.006}}
  if(face){const c=wp(0,Y+1.3,zb),n=wp(0,0,sd).sub(wp(0,0,0)),t=wp(1,0,0).sub(wp(0,0,0));r.faces.push(Object.assign({x:c.x,y:c.y,z:c.z,nx:n.x,nz:n.z,tx:t.x,tz:t.z,len,lv:r.lv},face))}}};
L.shelfLine=function(r,ck,ax,az,bx,bz,h,rows,ds,face){const dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz),ry=Math.atan2(-dz,dx);at((ax+bx)/2,0,(az+bz)/2,ry,()=>L.caseP(r,ck,len,h,rows,ds,face));L.seg(r.lv,ax,az,bx,bz,ds?.5:.25)};
L.shelfWall=function(r,ck,ax,az,bx,bz,h,rows,face){const dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz),ry=Math.atan2(-dz,dx),nx=-dz/len,nz=dx/len;at((ax+bx)/2,0,(az+bz)/2,ry,()=>L.caseP(r,ck,len,h,rows,false,face));L.seg(r.lv,ax+nx*.25,az+nz*.25,bx+nx*.25,bz+nz*.25,.3)};
const TXC=document.createElement('canvas');TXC.width=1024;TXC.height=2048;const TXX=TXC.getContext('2d');let txn=0;L.TXQ=[];
L.txCell=function(draw){const i=txn++;if(i>=64)console.warn('Label atlas full');const x=(i%2)*512,y=Math.floor(i/2)*64;TXX.save();TXX.beginPath();TXX.rect(x,y,512,64);TXX.clip();TXX.translate(x,y);draw(TXX,512,64);TXX.restore();return{u0:x/1024+.001,u1:(x+512)/1024-.001,v0:1-(y+64)/2048+.0005,v1:1-y/2048-.0005}};
L.fit=(c,t,max,w,font)=>{let fs=max;c.font=font.replace('#',fs);while(c.measureText(t).width>w&&fs>12){fs-=2;c.font=font.replace('#',fs)}return fs};
const PQ=new Map();L.plaque=function(t,sub,o){o=o||{};const key=t+'|'+(sub||'')+'|'+(o.bg||'');if(PQ.has(key))return PQ.get(key);const cell=L.plaque0(t,sub,o);PQ.set(key,cell);return cell};L.plaque0=function(t,sub,o){return L.txCell((c,w,h)=>{c.fillStyle=o.bg||C.ink;c.fillRect(0,0,w,h);c.strokeStyle=o.edge||C.gold;c.lineWidth=5;c.strokeRect(6,6,w-12,h-12);c.fillStyle=o.fg||C.ivory;c.textAlign='center';c.textBaseline='middle';
 if(sub){L.fit(c,t,30,w-40,'bold #px Georgia,serif');c.fillText(t,w/2,24);c.fillStyle=o.sub||C.gold;L.fit(c,sub,17,w-40,'600 #px Inter,system-ui,sans-serif');c.fillText(sub,w/2,49)}else{L.fit(c,t,34,w-40,'bold #px Georgia,serif');c.fillText(t,w/2,34)}})};
L.label=(cell,x,y,z,nx,nz,w,h)=>{L.TXQ.push({cell,x,y,z,nx,nz,w,h})};
L.labelAt=(cell,lx,ly,lz,w,h,flip)=>{const c=wp(lx,ly,lz),n=wp(0,0,flip?-1:1).sub(wp(0,0,0));L.label(cell,c.x,c.y,c.z,n.x,n.z,w,h)};
let MAT=null,MINK=null,SPM=null,OB3=null;
L.mount=function(b,arr,ink){if(!b.p.length)return;if(!MAT){MAT=toon({batch:1});MINK=inkMat({batch:1})}const g=geoOf(b,true);g.computeBoundingSphere();g.boundingSphere.radius+=.5;const m=new T.Mesh(g,MAT);scene.add(m);arr.push(m);if(ink!==false&&L.tier!=="low"){const o=new T.Mesh(g,MINK);scene.add(o);arr.push(o)}};
L.mountBooks=function(r){if(!SPM){SPM=toon({spine:1});OB3=openBox(3)}r.bk.forEach(a=>{if(!a.length)return;const m=new T.InstancedMesh(OB3,SPM,a.length),bb=new T.Box3();a.forEach((t,i)=>{m.setMatrixAt(i,t.m);m.setColorAt(i,tc.set(t.c));bb.expandByPoint(_v.setFromMatrixPosition(t.m))});
 const g=OB3.clone();m.geometry=g;g.boundingSphere=bb.getBoundingSphere(new T.Sphere());g.boundingSphere.radius+=1;scene.add(m);r.im.push(m);L.nBooks=(L.nBooks||0)+a.length})};
L.mountLabels=function(){const p=[],n=[],uv=[];for(const q of L.TXQ){const rx=q.nz,rz=-q.nx,hw=q.w/2,hh=q.h/2,c=q.cell,P=[[q.x-rx*hw,q.y-hh,q.z-rz*hw,c.u0,c.v0],[q.x+rx*hw,q.y-hh,q.z+rz*hw,c.u1,c.v0],[q.x+rx*hw,q.y+hh,q.z+rz*hw,c.u1,c.v1],[q.x-rx*hw,q.y+hh,q.z-rz*hw,c.u0,c.v1]];
 for(const i of[0,1,2,0,2,3]){p.push(P[i][0]+q.nx*.01,P[i][1],P[i][2]+q.nz*.01);n.push(q.nx,0,q.nz);uv.push(P[i][3],P[i][4])}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 const ix=new Uint16Array(L.TXQ.length*6);for(let i=0;i<ix.length;i++)ix[i]=i;g.setIndex(new T.BufferAttribute(ix,1));
 for(const q of L.TXQ){const lv=L.lvAt(q.x,q.z,q.y),r=L.roomAt(q.x+q.nx*.5,q.z+q.nz*.5,lv==='w'?'g':lv);q.rooms=r==null?null:Array.isArray(r)?r:[r]}
 const tx=new T.CanvasTexture(TXC);tx.anisotropy=renderer.capabilities.getMaxAnisotropy();const m=new T.Mesh(g,toon({map:tx}));m.frustumCulled=false;scene.add(m);L.labelMesh=m;L.labelN=L.TXQ.length};
L.labelVis=function(vis,all,sealed){const m=L.labelMesh;if(!m)return;const ix=m.geometry.index,a=ix.array;let n=0;L.TXQ.forEach((q,i)=>{if(all||(q.rooms?q.rooms.some(r=>vis.has(r)):!sealed)){for(let k=0;k<6;k++)a[n*6+k]=i*6+k;n++}});ix.needsUpdate=true;m.geometry.setDrawRange(0,n*6);m.visible=n>0;L.labelN=n};
L.labelShown=()=>L.labelMesh&&L.labelMesh.visible?L.labelN:0;
L.addI=(r,o)=>{scene.add(o);r.im.push(o);return o};
L.addS=(r,o)=>{scene.add(o);r.sm.push(o);return o};
L.keepOut=[];
L.keep=(id,room,x0,x1,y0,y1,z0,z1,pad)=>{const k={id,room,x0,x1,y0,y1,z0,z1,pad:pad||0};L.keepOut.push(k);return k};
L.keptOut=(x,z,r,y0,y1)=>{for(const k of L.keepOut){const p=k.pad+(r||0);if(x>k.x0-p&&x<k.x1+p&&z>k.z0-p&&z<k.z1+p&&(y1==null||y1>k.y0-k.pad)&&(y0==null||y0<k.y1+k.pad))return k}return null};
L.keepRun=(a0,a1,fix,r,y0,y1,alongX)=>{let runs=[[Math.min(a0,a1),Math.max(a0,a1)]];for(const k of L.keepOut){const p=k.pad+r;if(y1<=k.y0-k.pad||y0>=k.y1+k.pad)continue;const f0=alongX?k.z0:k.x0,f1=alongX?k.z1:k.x1;if(fix<=f0-p||fix>=f1+p)continue;const c0=(alongX?k.x0:k.z0)-p,c1=(alongX?k.x1:k.z1)+p,nx=[];for(const [s,e] of runs){if(c1<=s||c0>=e){nx.push([s,e]);continue}if(c0>s)nx.push([s,c0]);if(c1<e)nx.push([c1,e])}runs=nx}return runs.filter(q=>q[1]-q[0]>.05)};
L.ceils=[];
L.ceil=(x0,x1,z0,z1,y)=>{L.ceils.push({x0,x1,z0,z1,y})};
L.headRoom=(x,z,y,eye)=>{let c=null;for(const q of L.ceils){if(x>q.x0-.45&&x<q.x1+.45&&z>q.z0-.45&&z<q.z1+.45&&y<q.y&&y>q.y-7){const m=q.y-eye-.45;if(c==null||m<c)c=m}}return c};
L.backing=(x0,x1,y0,y1,z0,z1,faces,col)=>{const g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0).toNonIndexed(),p=g.attributes.position,n=g.attributes.normal,P=[],N=[],F='XxYyZz';
 for(let f=0;f<6;f++){if(faces&&!faces.includes(F[f]))continue;for(let t=0;t<2;t++){const i=f*6+t*3;for(const k of[i,i+2,i+1]){P.push(p.getX(k),p.getY(k),p.getZ(k));N.push(-n.getX(k),-n.getY(k),-n.getZ(k))}}}
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('normal',new T.Float32BufferAttribute(N,3));put(CUR,q,col||'#0b0d0f',0,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,0,0,0,0)};
})();
