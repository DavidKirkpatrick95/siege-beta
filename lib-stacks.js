(function(){
const L=window.LIB;
L.buildStacks=function(){const SC=L.SC,R=L.R;
 const H=L.mk('hall',{see:['hall','fire','music','corr','stacks','garden','terrace'],name:'the Grand Hall'});
 into(H.shell,()=>{const RX=-1.04,RO=16.5,am=Math.acos(-RX/RO),n=9;for(const sd of[-1,1]){for(let i=0;i<n;i++){const a0=am*i/n,a1=am*(i+1)/n;seg(sd*(RX+RO*Math.cos(a0)),12+RO*Math.sin(a0),sd*(RX+RO*Math.cos(a1)),12+RO*Math.sin(a1),.5,66.4,0,i%2?'#56676d':'#5b6d73')}seg(sd*16.3,11.5,sd*15.3,12.4,.5,66.4,0,'#4a5a60')}box(1,.6,66.4,0,12+Math.sqrt(RO*RO-RX*RX)+.15,0,'#3f4f55')});
 L.rect('g',-14,14,-32,32,'hall');
 L.rect('g',-2.4,2.4,-34.4,-30.8,['hall','corr']);
 const W0=L.mk('world',{see:[]});
 
 const CO=L.mk('corr',{see:['corr','hall','stacks'],name:'the stacks passage'});
 L.rect('g',-3,3,-41.2,-33,'corr');
 into(CO.shell,()=>{L.slab(-3,3,-40.4,-33,6,{roof:1});L.wz(-3.4,-40.8,-33,6);L.wz(3.4,-40.8,-33,6)});
 into(CO.inner,()=>{for(const z of[-38.6,-35.2])for(const sd of[-1,1]){box(.2,.5,.3,sd*2.9,3.4,z,C.iron);cyl(.05,.05,.3,sd*2.85,3.75,z,C.ivory,0,6);flame(sd*2.85,3.95,z,1);glow(sd*2.8,3.95,z,1.6,.4)}
  box(3,.06,6.6,0,.02,-36.8,C.red)});
 const S=L.mk('stacks',{see:['stacks','corr','hall','kitchen','nooks','curators','maproom','overlook'],name:'the Genre Stacks',
  lights:[[0,9.5,-59,1.5],[-13,3.6,-47,.9],[13,3.6,-47,.9],[-13,3.6,-71,.9],[13,3.6,-71,.9],[12,3,-82,.5]]});
 L.rect('g',-21.5,21.5,-78,-40,'stacks');
 const z0=-78,z1=-40;
 into(S.shell,()=>{box(45.6,.4,39.6,0,-.2,-59,C.stone,2);
  L.wx(-40.4,-22.3,22.3,12,[[-3,3,0,5]]);L.wx(-78.4,-22.3,22.3,12,[[9,15,0,4.6]]);
  L.wz(-21.9,-78.8,-39.6,12,[[-66,-62,0,4.2],[-47,-43,0,4.2]]);L.wz(21.9,-78.8,-39.6,12,[[-66,-62,0,4.2],[-46,-42,0,4.2]]);
  const cc='#a8977a',rc='#56676d';
  for(const [y,t,col] of[[12.15,.3,cc],[12.75,.7,rc]]){box(43,t,12,0,y,-72,col);box(43,t,12,0,y,-46,col);box(14.5,t,14,-14.25,y,-59,col);box(14.5,t,14,14.25,y,-59,col)}
  const o=new T.Object3D();for(let k=0;k<12;k++){const a=k*Math.PI/6;for(let i=0;i<7;i++){const b0=i*Math.PI/14,b1=(i+1)*Math.PI/14,p0=new T.Vector3(Math.cos(a)*7.2*Math.cos(b0),12.3+7.2*Math.sin(b0),-59+Math.sin(a)*7.2*Math.cos(b0)),p1=new T.Vector3(Math.cos(a)*7.2*Math.cos(b1),12.3+7.2*Math.sin(b1),-59+Math.sin(a)*7.2*Math.cos(b1));
   o.position.copy(p0).add(p1).multiplyScalar(.5);o.lookAt(p1);o.updateMatrix();putM(CUR,new T.BoxGeometry(.18,.18,p0.distanceTo(p1)+.05),C.gold,0,o.matrix,1)}}
  tor(7.25,.2,0,12.35,-59,C.gold,Math.PI/2);sph(.5,0,19.6,-59,C.gold)});
 {const g=new T.SphereGeometry(7.15,24,8,0,Math.PI*2,0,Math.PI/2),m=new T.Mesh(g,new T.MeshBasicMaterial({color:NIGHT?'#1d3550':'#dff0ee',transparent:true,opacity:NIGHT?.5:.32,depthWrite:false,side:T.DoubleSide}));m.position.set(0,12.3,-59);m.renderOrder=3;L.addS(S,m)}
 if(!NIGHT){const g=new T.CylinderGeometry(5.5,2.6,12,20,1,true),m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{uT:U.uT},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uT;varying vec2 vU;void main(){float a=.05*vU.y*(.7+.3*sin(vU.x*40.+uT*.4));gl_FragColor=vec4(1.,.92,.68,a);}'}));m.position.set(0,6.1,-59);L.addI(S,m)}
 const pt=(r,a)=>[SC.x+r*Math.cos(a*Math.PI/180),SC.z+r*Math.sin(a*Math.PI/180)];
 const arcShelf=(genre,r,a0,a1)=>{const n=Math.max(1,Math.round((a1-a0)*Math.PI/180*r/1.3));for(let i=0;i<n;i++){const ta=a0+(a1-a0)*i/n,tb=a0+(a1-a0)*(i+1)/n,[ax,az]=pt(r,ta),[bx,bz]=pt(r,tb);into(S.inner,()=>L.shelfLine(S,genre,ax,az,bx,bz,3.2,5,true,{genre,k:i*7}))}
  const m=(a0+a1)/2*Math.PI/180,[px,pz]=pt(r,(a0+a1)/2),ry=Math.atan2(-Math.cos(m),-Math.sin(m)),cell=L.plaque(L.SHORT[genre]||genre);
  into(S.inner,()=>at(px,0,pz,ry,()=>{box(2.5,.6,.1,0,3.62,0,C.ink);box(.1,.4,.1,-.9,3.3,0,C.gold);box(.1,.4,.1,.9,3.3,0,C.gold);L.labelAt(cell,0,3.62,.06,2.36,.48);L.labelAt(cell,0,3.62,-.06,2.36,.48,true)}))};
 const RING=[[6.2,[['Habits & Discipline',16,74],['Habits & Discipline',106,164],['Mind & Psychology',196,254],['Mind & Psychology',286,344]]]];
 [[9.2,['Study & Learning','Health & Fitness','Philosophy','Spirituality & Faith'],20,22],[12.8,['Business & Money','Marketing','Business Systems','Leadership','Influence & Persuasion','Parenting & Relationships'],50,16],[16.4,['Science & Technology','History & Biography','Memoir','True Crime','Fiction','Historical Fiction','Thriller & Mystery'],5,14]].forEach(([r,gs,off,gap])=>{const st=360/gs.length;RING.push([r,gs.map((g,i)=>[g,off+i*st,off+i*st+st-gap])])});
 L.SEGS=[];RING.forEach(([r,list])=>list.forEach(([g,a0,a1])=>{arcShelf(g,r,a0,a1);L.SEGS.push({g,r,a0,a1})}));
 [['Romance',330,205,382,250],['Fantasy',720,205,668,250],['Horror',330,545,382,500],['Science Fiction',720,545,668,500]].forEach(([g,x0,y0,x1,y1])=>{const ax=(x0-525)/10,az=-59+(y0-370)/10,bx=(x1-525)/10,bz=-59+(y1-370)/10;
  into(S.inner,()=>L.shelfLine(S,g,ax,az,bx,bz,3.2,5,true,{genre:g,k:3}));const mx=(ax+bx)/2,mz=(az+bz)/2,ry=Math.atan2(-(bz-az),bx-ax),cell=L.plaque(g);into(S.inner,()=>at(mx,0,mz,ry,()=>{box(2.5,.6,.1,0,3.62,0,C.ink);L.labelAt(cell,0,3.62,.06,2.36,.48);L.labelAt(cell,0,3.62,-.06,2.36,.48,true)}));L.SEGS.push({g,ax,az,bx,bz})});
 into(S.inner,()=>{cyl(1.15,1.15,.1,0,.82,-59,C.wood,3,16);cyl(.18,.3,.8,0,.4,-59,C.woodD,3,10);cyl(.1,.14,.08,0,.9,-59,C.gold);cyl(.05,.05,.3,0,1.06,-59,C.ivory,0,6);flame(0,1.24,-59,1.1);glow(0,1.3,-59,2.2,.45);box(.34,.06,.48,.4,.9,-58.8,C.red,0,0,.3,0);box(.3,.06,.44,-.4,.9,-59.3,C.teal,0,0,-.4,0);L.cir('g',0,-59,1.25);
  const lamp=(x,z,cr)=>{cyl(.06,.08,2.6,x,1.3,z,C.iron,0,6);cyl(.22,.12,.3,x,2.7,z,C.gold,0,8);sph(.14,x,2.55,z,'#ffe6a8');glow(x,2.55,z,2.4,NIGHT?.6:.36);L.cir('g',x,z,cr||.25)};
  for(const a of[45,135,225,315]){const [x,z]=pt(7,a);lamp(x,z,.09)}for(const a of[0,90,180,270]){const [x,z]=pt(18.4,a+30);lamp(x,z)}
 });
 into(S.inner,()=>{for(let k=0;k<4;k++){const a=45+k*90,[x,z]=pt(3.3,a);chair(x,z,Math.atan2(SC.x-x,SC.z-z),k%2?C.plum:C.red)}});
 into(S.inner,()=>{const o=new T.Object3D();for(let k=0;k<40;k++){const a0=k*9*Math.PI/180,a1=(k+1)*9*Math.PI/180;for(const [rr,y,w,h,col] of[[7.6,7.85,1.7,.3,C.woodD],[6.78,8.95,.12,.1,C.woodL],[8.42,8.95,.12,.1,C.woodL]]){const p0=new T.Vector3(Math.cos(a0)*rr,y,-59+Math.sin(a0)*rr),p1=new T.Vector3(Math.cos(a1)*rr,y,-59+Math.sin(a1)*rr);o.position.copy(p0).add(p1).multiplyScalar(.5);o.lookAt(p1);o.updateMatrix();putM(CUR,new T.BoxGeometry(w,h,p0.distanceTo(p1)+.04),col,3,o.matrix,1)}
  if(k%2===0)for(const rr of[6.78,8.42])cyl(.04,.04,1,Math.cos(a0)*rr,8.45,-59+Math.sin(a0)*rr,C.wood,0,5)}
  for(let k=0;k<8;k++){const a=k*Math.PI/4;cyl(.04,.04,4,Math.cos(a)*7.6,10.1,-59+Math.sin(a)*7.6,C.gold,0,5)}});
 L.ann('w',0,-59,6.78,8.42,'whisper');
};
})();
