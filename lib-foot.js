(function(){
const L=window.LIB,CELL=4,H=new Map(),HF=new Map(),SEEN=new WeakSet(),Q=[];
let TR=new Float32Array(9*32768),n=0,TF=new Float32Array(9*32768),nf=0,scanT=0;
const FT=L.foot={tris:()=>n,flats:()=>nf,pending:()=>Q.length,ready:false};
const key=(i,j)=>(i+4096)*8192+(j+4096);
function tri(ax,ay,az,bx,by,bz,cx,cy,cz){
 const ux=bx-ax,uy=by-ay,uz=bz-az,vx=cx-ax,vy=cy-ay,vz=cz-az,nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz);
 if(ny>l*.6){if(l>.5)flat(ax,ay,az,bx,by,bz,cx,cy,cz);return}
 if(l<.06||ny<-l*.6)return;
 const y0=Math.min(ay,by,cy),y1=Math.max(ay,by,cy);if(y1-y0<.3)return;
 if(n*9+9>TR.length){const t=new Float32Array(TR.length*2);t.set(TR);TR=t}
 const o=n*9;TR[o]=ax;TR[o+1]=ay;TR[o+2]=az;TR[o+3]=bx;TR[o+4]=by;TR[o+5]=bz;TR[o+6]=cx;TR[o+7]=cy;TR[o+8]=cz;
 const i0=Math.floor(Math.min(ax,bx,cx)/CELL),i1=Math.floor(Math.max(ax,bx,cx)/CELL),j0=Math.floor(Math.min(az,bz,cz)/CELL),j1=Math.floor(Math.max(az,bz,cz)/CELL);
 if((i1-i0+1)*(j1-j0+1)>400)return;
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=key(i,j);let c=H.get(k);if(!c){c=[];H.set(k,c)}c.push(n)}
 n++}
function flat(ax,ay,az,bx,by,bz,cx,cy,cz){const i0=Math.floor(Math.min(ax,bx,cx)/CELL),i1=Math.floor(Math.max(ax,bx,cx)/CELL),j0=Math.floor(Math.min(az,bz,cz)/CELL),j1=Math.floor(Math.max(az,bz,cz)/CELL);if((i1-i0+1)*(j1-j0+1)>6000)return;
 if(nf*9+9>TF.length){const t=new Float32Array(TF.length*2);t.set(TF);TF=t}const o=nf*9;TF[o]=ax;TF[o+1]=ay;TF[o+2]=az;TF[o+3]=bx;TF[o+4]=by;TF[o+5]=bz;TF[o+6]=cx;TF[o+7]=cy;TF[o+8]=cz;
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=key(i,j);let c=HF.get(k);if(!c){c=[];HF.set(k,c)}c.push(nf)}nf++}
FT.floor=function(x,z,top){const c=HF.get(key(Math.floor(x/CELL),Math.floor(z/CELL)));let best=-1e9;if(!c)return best;
 for(let k=0;k<c.length;k++){const o=c[k]*9,ax=TF[o],az=TF[o+2],bx=TF[o+3],bz=TF[o+5],cx=TF[o+6],cz=TF[o+8],d=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(d>-1e-9&&d<1e-9)continue;
  const u=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/d,v=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/d,w=1-u-v;if(u<-.001||v<-.001||w<-.001)continue;const y=u*TF[o+1]+v*TF[o+4]+w*TF[o+7];if(y<=top&&y>best)best=y}
 return best};
function find(){scene.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.parent!==scene)return;const g=m.geometry;if(!g||SEEN.has(g)||!g.attributes.aCol||!g.attributes.position||g.attributes.position.count<200)return;
 if(m.userData.nofoot||(m.material&&m.material.side===1))return;SEEN.add(g);Q.push({p:g.attributes.position.array,ix:g.index?g.index.array:null,i:0,n:g.index?g.index.count:g.attributes.position.count,ox:m.position.x,oy:m.position.y,oz:m.position.z})})}
FT.scan=function(ms){const t0=performance.now();if(!Q.length){if(t0-scanT<2500)return;scanT=t0;find();if(!Q.length){FT.ready=true;return}}
 while(Q.length){const q=Q[0],p=q.p,ix=q.ix,end=Math.min(q.n,q.i+6000);
  for(let i=q.i;i<end;i+=3){const a=(ix?ix[i]:i)*3,b=(ix?ix[i+1]:i+1)*3,c=(ix?ix[i+2]:i+2)*3;tri(p[a]+q.ox,p[a+1]+q.oy,p[a+2]+q.oz,p[b]+q.ox,p[b+1]+q.oy,p[b+2]+q.oz,p[c]+q.ox,p[c+1]+q.oy,p[c+2]+q.oz)}
  q.i=end;if(q.i>=q.n)Q.shift();if(performance.now()-t0>(ms||6))return}};
function ray(o,ox,oy,oz,ux,uz,len){const ax=TR[o],ay=TR[o+1],az=TR[o+2],e1x=TR[o+3]-ax,e1y=TR[o+4]-ay,e1z=TR[o+5]-az,e2x=TR[o+6]-ax,e2y=TR[o+7]-ay,e2z=TR[o+8]-az;
 const px=-uz*e2y,py=uz*e2x-ux*e2z,pz=ux*e2y,det=e1x*px+e1y*py+e1z*pz;if(det>-1e-7&&det<1e-7)return false;
 const inv=1/det,tx=ox-ax,ty=oy-ay,tz=oz-az,u=(tx*px+ty*py+tz*pz)*inv;if(u<0||u>1)return false;
 const qx=ty*e1z-tz*e1y,qy=tz*e1x-tx*e1z,qz=tx*e1y-ty*e1x,v=(ux*qx+uz*qz)*inv;if(v<0||u+v>1)return false;
 const t=(e2x*qx+e2y*qy+e2z*qz)*inv;return t>0&&t<len}
FT.hit=function(x0,z0,x1,z1,fy){const dx=x1-x0,dz=z1-z0,d=Math.hypot(dx,dz);if(d<1e-6||!n)return false;const ux=dx/d,uz=dz/d,len=d+.4,ex=x0+ux*len,ez=z0+uz*len;
 const i0=Math.floor(Math.min(x0,ex)/CELL),i1=Math.floor(Math.max(x0,ex)/CELL),j0=Math.floor(Math.min(z0,ez)/CELL),j1=Math.floor(Math.max(z0,ez)/CELL);
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const c=H.get(key(i,j));if(!c)continue;for(let k=0;k<c.length;k++){const o=c[k]*9;if(ray(o,x0,fy+.8,z0,ux,uz,len)||ray(o,x0,fy+1.4,z0,ux,uz,len))return true}}
 return false};
})();
