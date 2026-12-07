(function(){
const L=window.LIB;
L.SHIPS=[];
L.buildViews=function(){const low=L.tier==='low',VY=-300;
 const add=(m,fc)=>{if(fc===false)m.frustumCulled=false;scene.add(m);L.PANO.push(m);return m};
 const flatM=(w,d,col,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({color:col}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);return add(m)};
 const cb=new Batch(),mer=[];
 into(L.R.world.shell,()=>{const gc=NIGHT?'#2f4a3f':'#8fa77a';for(const [x0,x1,z0,z1] of[[-62,60,-81,-62],[-50,60,-62,-36],[-50,22,-36,-30],[-62,22,-30,12],[-62,60,12,112]])box(x1-x0,.2,z1-z0,(x0+x1)/2,-.22,(z0+z1)/2,gc);
  const cl=(ax,az,bx,bz)=>{const l=Math.hypot(bx-ax,bz-az)+4,ry=Math.atan2(-(bz-az),bx-ax);at((ax+bx)/2,0,(az+bz)/2,ry,()=>{box(l,440,4,0,-220.3,0,'#4f5a52',1);box(l*.8,60,6,0,-80,3,'#6f675a',1);box(l*.6,90,8,0,-200,5,'#857b6b',1)})};
  cl(-62,-81,60,-81);cl(60,-81,60,-36);cl(60,-36,22,-36);cl(22,-36,22,12);cl(22,12,60,12);cl(60,12,60,112);cl(60,112,-62,112);cl(-62,112,-62,-30);cl(-62,-30,-50,-30);cl(-50,-30,-50,-62);cl(-50,-62,-62,-62);cl(-62,-62,-62,-81)});
 into(cb,()=>{const seg2=(ax,az,bx,bz,h)=>{const l=Math.hypot(bx-ax,bz-az),ry=Math.atan2(-(bz-az),bx-ax);at((ax+bx)/2,0,(az+bz)/2,ry,()=>{box(l,h,h>3?2.4:.9,0,h/2,0,'#b9ab8a',1);box(l,.3,h>3?2.8:1.1,0,h+.15,0,C.stoneL)});
   const n=Math.floor(l/1.7);for(let i=0;i<n;i++){const t=(i+.5)/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t;mer.push([x,h+.95,z,ry,h>3?1:.7])}};
  const X0=-62,X1=60,Z0=-81,Z1=112,H=9;seg2(X0,Z0,1,Z0,H);seg2(23,Z0,33.1,Z0,H);seg2(44.9,Z0,X1,Z0,H);seg2(X1,Z0,X1,-36,H);seg2(X1,-36,22,-36,H);seg2(22,-36,22,12,1);seg2(22,12,X1,12,H);seg2(X1,12,X1,Z1,H);seg2(X1,Z1,6,Z1,H);seg2(-6,Z1,X0,Z1,H);seg2(X0,Z1,X0,-30,H);seg2(X0,-30,-50,-30,H);seg2(-50,-30,-50,-62,1);seg2(-50,-62,X0,-62,H);seg2(X0,-62,X0,Z0,H);
  box(12,13,6,0,6.5,Z1,'#b9ab8a',1);box(5,7,6.4,0,3.5,Z1,'#3a2a1a');for(let i=0;i<5;i++)mer.push([-4.8+i*2.4,13.95,Z1+2.6,0,1]);
  const tower=(x,z,r,h,col)=>{cyl(r,r*1.06,h,x,h/2,z,'#c2b391',1,14);cyl(r+.5,r+.5,.6,x,h,z,C.stoneL,0,14);put(CUR,new T.ConeGeometry(r+.6,r*2.4,14),col,0,x,h+r*1.2+.3,z,0,0,0,1);box(.1,2,.1,x,h+r*2.4+1,z,C.ink);box(1.4,.8,.05,x+.7,h+r*2.4+1.6,z,C.gold);for(let k=0;k<12;k++){const a=k*Math.PI/6;mer.push([x+Math.cos(a)*(r+.3),h+.75,z+Math.sin(a)*(r+.3),-a,1])}
   for(const a of[0,2.1,4.2])box(.5,1.4,.1,x+Math.cos(a)*(r+.02),h*.7,z+Math.sin(a)*(r+.02),C.ink,0,Math.PI/2-a)};
  tower(X0,Z0,5,22,C.red);{cyl(5,5.3,H,X1,H/2,Z0,'#c2b391',1,14);cyl(5.5,5.5,.6,X1,H,Z0,C.stoneL,0,14);for(let k=0;k<12;k++){const a=k*Math.PI/6;mer.push([X1+Math.cos(a)*5.3,H+.75,Z0+Math.sin(a)*5.3,-a,1])}}tower(X0,Z1,5,20,C.teal);tower(X1,Z1,5,20,C.red);tower(22,-33.4,3.4,18,C.red);tower(22,9.4,3.4,18,C.teal);tower(X1,-36,3.6,15,C.teal);tower(X1,12,3.6,15,C.red);tower(-50,-30,3.6,16,C.teal);tower(-50,-62,3.6,16,C.red);tower(-6,Z1,3.6,17,C.red);tower(6,Z1,3.6,17,C.red);tower(1,-82.2,3.4,16,C.teal);tower(X0,40,4,18,C.red)});
 {const m=new T.Mesh(geoOf(cb,true),toon({batch:1,haze:.05}));add(m);if(!low)add(new T.Mesh(m.geometry,inkMat({batch:1})));
  const g=new T.BoxGeometry(.9,1.3,.6),im=new T.InstancedMesh(g,toon({col:C.stoneL}),mer.length);mer.forEach((q,i)=>{dummy.position.set(q[0],q[1],q[2]);dummy.rotation.set(0,q[3],0);dummy.scale.setScalar(q[4]||1);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix)});add(im,false)}
 if(L.buildPano)L.buildPano()};
L.updateViews=function(){if(!L.pd||!L.shipMesh)return;L.SHIPS.forEach((s,i)=>{const a=s.ph+tt*s.sp;dummy.position.set(s.cx+Math.cos(a)*s.r,-300.2+Math.sin(tt*.8+i)*.3,s.cz+Math.sin(a)*s.r*.6);dummy.rotation.set(0,Math.atan2(-Math.sin(a),.6*Math.cos(a)),Math.sin(tt*.7+i)*.03);dummy.scale.setScalar(1);dummy.updateMatrix();L.shipMesh.setMatrixAt(i,dummy.matrix)});L.shipMesh.instanceMatrix.needsUpdate=true};
})();
