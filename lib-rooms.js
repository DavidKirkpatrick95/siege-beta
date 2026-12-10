(function(){
const L=window.LIB;
const IMC=document.createElement('canvas');IMC.width=2048;IMC.height=1024;const IMX=IMC.getContext('2d');IMX.fillStyle='#2b3f44';IMX.fillRect(0,0,2048,1024);
let imTex=null,imN=0;const IMQ=[];
function drawCover(x,y,w,h,t,a){IMX.fillStyle=['#1f5a66','#a63a2a','#5e1150','#2f6b55','#3c3a6b'][t.length%5];IMX.fillRect(x,y,w,h);IMX.strokeStyle=C.gold;IMX.lineWidth=4;IMX.strokeRect(x+8,y+8,w-16,h-16);IMX.fillStyle=C.ivory;IMX.textAlign='center';
 const words=t.split(' '),lines=[];let cur='';IMX.font='bold 20px Georgia,serif';for(const wd of words){const q=cur?cur+' '+wd:wd;if(IMX.measureText(q).width>w-28&&cur){lines.push(cur);cur=wd}else cur=q}lines.push(cur);lines.slice(0,5).forEach((l,i)=>IMX.fillText(l,x+w/2,y+60+i*24));IMX.font='600 13px Inter,system-ui,sans-serif';IMX.fillStyle=C.gold;IMX.fillText(a||'',x+w/2,y+h-26)}
L.imCell=function(kind,o){let x,y,w,h;if(kind==='p'){x=o.i*330;y=0;w=320;h=400}else{const j=imN++;x=(j%12)*170;y=410+Math.floor(j/12)*250;w=160;h=240}
 if(kind==='p'){if(o.slug){IMX.fillStyle='#2b3f44';IMX.fillRect(x,y,w,h)}else{IMX.fillStyle='#1f3a42';IMX.fillRect(x,y,w,h);IMX.fillStyle=C.ivory;IMX.font='bold 190px Georgia,serif';IMX.textAlign='center';IMX.textBaseline='middle';IMX.fillText('D',x+w/2,y+h/2+10);IMX.textBaseline='alphabetic'}}else drawCover(x,y,w,h,o.t,o.a);
 const url=kind==='p'?(o.slug?L.B+'quote-portraits-2/'+o.slug+'.jpg':null):(o.id?L.B+'book-thumbs-1/'+o.id+'.jpg':null);
 if(url){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{try{const s=Math.max(w/im.width,h/im.height),sw=w/s,sh=h/s;IMX.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,x,y,w,h);if(imTex)imTex.needsUpdate=true}catch(e){}};im.onerror=()=>{};im.src=url}
 return{u0:x/2048,u1:(x+w)/2048,v0:1-(y+h)/1024,v1:1-y/1024}};
L.imQuad=(cell,x,y,z,nx,nz,w,h)=>IMQ.push({cell,x,y,z,nx,nz,w,h});
L.mountImages=function(r){if(!IMQ.length)return;const p=[],n=[],uv=[];for(const q of IMQ){const rx=q.nz,rz=-q.nx,hw=q.w/2,hh=q.h/2,c=q.cell,P=[[q.x-rx*hw,q.y-hh,q.z-rz*hw,c.u0,c.v0],[q.x+rx*hw,q.y-hh,q.z+rz*hw,c.u1,c.v0],[q.x+rx*hw,q.y+hh,q.z+rz*hw,c.u1,c.v1],[q.x-rx*hw,q.y+hh,q.z-rz*hw,c.u0,c.v1]];
 for(const i of[0,1,2,0,2,3]){p.push(P[i][0],P[i][1],P[i][2]);n.push(q.nx,0,q.nz);uv.push(P[i][3],P[i][4])}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 imTex=new T.CanvasTexture(IMC);imTex.anisotropy=renderer.capabilities.getMaxAnisotropy();const m=new T.Mesh(g,new T.MeshBasicMaterial({map:imTex}));L.addI(r,m)};
L.keep('fire','fire',-34,-15,0,8,16,33,.8);
const seats=L.SEATS=[];
L.seat=(x,z,yaw,seat,ax,az,o)=>{seats.push(Object.assign({k:'sit',x,z,yaw,seat:seat||.6,ax:ax==null?x+Math.sin(yaw)*1.2:ax,az:az==null?z+Math.cos(yaw)*1.2:az},o||{}))};
const face=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
function armchair(x,z,ry,col){chair(x,z,ry,col)}
function lamp(x,z,h){cyl(.05,.07,h,x,h/2,z,C.iron,0,6);cyl(.24,.12,.32,x,h+.1,z,C.green,0,8);sph(.12,x,h-.05,z,'#ffe6a8');glow(x,h,z,2.2,NIGHT?.6:.35);L.cir('g',x,z,.22)}
function sideTable(x,z){cyl(.36,.36,.06,x,.62,z,C.wood,3,12);cyl(.05,.05,.6,x,.31,z,C.woodD,0,6);cyl(.04,.04,.24,x+.1,.77,z,C.ivory,0,6);flame(x+.1,.94,z,.8);glow(x+.1,.96,z,1.4,.35);L.cir('g',x,z,.4)}
function sign(t,x,y,z,nx,nz,w){L.label(L.plaque(t),x,y,z,nx,nz,w||2.6,.42)}
L.buildRooms=function(){
 const F=L.mk('fire',{see:['fire','hall','terrace','garden'],name:'the Fireplace lounge',lights:[,,,,[-23,2.4,19,.7],[-32.6,1.4,24.5,1.7,1,.56,.24]]});
 L.rect('g',-34,-15,16,33,'fire');L.rect('g',-16.2,-12.8,25,29,['hall','fire']);
 into(F.shell,()=>{L.slab(-34,-15,16,33,8,{roof:1});L.wx(15.6,-34.8,-14,8,[[-33.2,-30.4,0,3]]);L.wx(33.4,-34.8,-14,8,[[-31.7,-27.3,0,4.2]]);L.wz(-34.4,15.2,33.8,8)});
 into(F.inner,()=>{box(1.5,2.8,1,-33.3,1.4,22.3,C.stoneL,1);box(1.5,2.8,1,-33.3,1.4,26.7,C.stoneL,1);box(1.9,.3,5.6,-32.95,2.95,24.5,C.woodD,3);box(1.95,.08,5.66,-32.95,3.13,24.5,C.gold);box(1.4,4.8,5.2,-33.3,5.5,24.5,C.stone,1);
  box(.1,2.7,3.4,-33.95,1.35,24.5,'#0b181d');box(.1,2.7,1.2,-33.25,1.35,22.9,'#13262c');box(.1,2.7,1.2,-33.25,1.35,26.1,'#13262c');box(2.6,.14,5.4,-32.5,.07,24.5,C.stoneD,2);
  cyl(.17,.17,1.8,-33.2,.3,24.5,'#3a2516',0,8,0,0,1.57);cyl(.15,.15,1.6,-33.1,.55,24.6,'#4a2f1c',0,8,.2,0,1.57);
  for(const z of[22.6,26.4]){cyl(.1,.14,.08,-32.7,3.22,z,C.gold);cyl(.045,.045,.3,-32.7,3.4,z,C.ivory,0,6);flame(-32.7,3.6,z,1);glow(-32.7,3.65,z,1.6,.4)}
  L.bx('g',-34,-32.5,21.6,27.4);glow(-32.6,1.2,24.5,6,.5);
  const ch=[[-29.6,20.8,C.red],[-29.6,28.2,C.plum],[-26.8,21.9,C.plum],[-26.8,27.1,C.red]];ch.forEach(c=>armchair(c[0],c[1],face(c[0],c[1],-32.5,24.5),c[2]));
  box(1.1,.46,4.4,-23.3,.33,24.5,C.red);box(.32,1.05,4.4,-22.75,.9,24.5,C.red,0,0,0,-.12);for(const z of[22.25,26.75])box(1.1,.75,.26,-23.3,.6,z,C.red);box(.9,.1,4,-23.4,.6,24.5,C.stoneL);L.bx('g',-24,-22.5,22.1,26.9);
  for(const z of[23.2,24.5,25.8])L.seat(-23.55,z,-Math.PI/2,.6,-24.85,z);
  sideTable(-27.8,24.5);sideTable(-24.2,20.7);lamp(-17,18,1.7);lamp(-17,31,1.7)});
 into(F.inner,()=>{L.shelfWall(F,'Classics',-30,16,-27.4,16,4,6,{genre:'Classics'});L.shelfWall(F,'Classics',-24.6,16,-15.4,16,4,6,{genre:'Classics'})});
 {const rug=flat(3.8,5.4,rugTex(300,426,'#a63a2a','#d9a441'),-30.1,.016,24.5);rug.rotation.x=-Math.PI/2;F.im.push(rug)}
 L.late=L.late||[];L.late.push(()=>[[0,0],[.5,.6],[-.5,1.3]].forEach((r,i)=>{const mt=fireMat.clone();mt.uniforms.uT=U.uT;mt.uniforms.uK={value:1.7+r[1]*3};const m=new T.Mesh(new T.PlaneGeometry(2.8,2.3-i*.2),mt);m.position.set(-33.5+i*.06,1.25-i*.1,24.5);m.rotation.y=Math.PI/2+r[0];L.addI(F,m)}));
 sign('Fireplace lounge',-13.95,4.85,27,1,0,2.4);
 const M=L.mk('music',{see:['music','hall','terrace','garden'],name:'the Music room',lights:[,,,,[22.5,5,23,1.2],[17,2.6,31,.5]]});
 L.rect('g',15,30,16,33,'music');L.rect('g',12.8,16.2,23.3,27.9,['hall','music']);
 into(M.shell,()=>{L.slab(15,30,16,33,8,{roof:1});L.wx(15.6,14,30.8,8,[[15.3,18.1,0,3]]);L.wx(33.4,14,30.8,8,[[22.8,27.2,0,4.2]]);L.wz(30.4,15.2,33.8,8,[[18.5,21.5,0,3.6]]);box(1.2,3.6,3,31.4,1.8,20,'#0b0f12')});
 into(M.inner,()=>{const s=new T.Shape();s.moveTo(-.78,0);s.lineTo(.78,0);s.lineTo(.78,.9);s.bezierCurveTo(.78,1.3,.2,1.2,.05,1.6);s.bezierCurveTo(-.1,2,-.3,2.1,-.55,2.1);s.bezierCurveTo(-.7,2.1,-.78,2,-.78,1.85);s.lineTo(-.78,0);
  put(CUR,new T.ExtrudeGeometry(s,{depth:.34,bevelEnabled:false,curveSegments:8}),'#14181c',0,22.5,.64,22.6,-Math.PI/2,0,0,0);
  put(CUR,new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false,curveSegments:8}),'#1d2328',0,22.5,1.0,22.6,-Math.PI/2+.3,0,0,0);
  box(1.56,.1,.34,22.5,.93,22.78,C.ivory);for(let i=0;i<22;i++){const k=i%7;if(k===2||k===6)continue;box(.04,.05,.18,21.8+i*.067,1.0,22.7,'#111')}box(1.6,.12,.08,22.5,.98,22.96,'#14181c');box(.8,.36,.03,22.5,1.24,22.44,'#14181c',0,-.2,0,0);
  for(const [x,z] of[[21.85,22.3],[23.15,22.3],[22.3,20.8]])cyl(.07,.06,.64,x,.32,z,'#14181c',0,6);box(.3,.36,.08,22.5,.18,22.3,C.gold);
  box(1.1,.1,.42,22.5,.5,24.75,'#14181c');for(const sx of[-.45,.45])box(.06,.46,.36,22.5+sx,.24,24.75,'#14181c');
  L.bx('g',21.7,23.3,20.5,22.95);L.cir('g',22.5,24.75,.25);
  for(const x of[19.8,25.2]){box(2.6,.1,.5,x,.5,28.6,C.wood,3);box(2.6,.7,.08,x,.85,28.86,C.woodD,3);for(const sx of[-1.1,1.1])box(.08,.5,.45,x+sx,.25,28.6,C.woodD);L.bx('g',x-1.3,x+1.3,28.35,28.9);for(const o of[-.6,.6])L.seat(x+o,28.55,Math.PI,.55,x+o,29.85)}
  lamp(24.9,17.2,1.8);lamp(29,31.8,1.8);cyl(.04,.04,2.6,22.5,6.7,22.6,C.iron,0,6);tor(.9,.06,22.5,5.4,22.6,C.gold,Math.PI/2);for(let k=0;k<8;k++){const a=k*Math.PI/4;cyl(.04,.04,.25,22.5+Math.cos(a)*.9,5.55,22.6+Math.sin(a)*.9,C.ivory,0,5);flame(22.5+Math.cos(a)*.9,5.75,22.6+Math.sin(a)*.9,.9)}glow(22.5,5.6,22.6,4,.4)});
 L.seat(22.5,24.75,Math.PI,.5,22.5,26,{piano:true});
 into(M.inner,()=>L.shelfWall(M,'Classics',18.8,16,24.2,16,4,6,{genre:'Classics'}));
 L.label(L.txCell((c,w,h)=>{c.fillStyle='#cbbb97';c.fillRect(0,0,w,h);c.strokeStyle=C.ink;c.lineWidth=4;for(let i=0;i<5;i++){c.beginPath();c.moveTo(20,8+i*9);c.lineTo(w-20,8+i*9);c.stroke()}
  const ys=[54,58.5,63,58.5,54];['E','D','C','D','E'].forEach((n,i)=>{const x=110+i*75,y=ys[i]-28;c.fillStyle=C.ink;c.beginPath();c.ellipse(x,y,11,8,-.4,0,7);c.fill();c.fillRect(x+9,y-40,4,40);c.font='bold 18px Georgia,serif';c.fillText(n,x+16,62)})}),15.06,5.9,25.6,1,0,3,.47);
 sign('Music room',13.95,4.85,25.6,-1,0,2.2);
 const K=L.mk('kitchen',{see:['kitchen','stacks','nooks'],name:'the Kitchen',lights:[[-38,1.7,-64,.7],[-33,1.7,-64,.7],[-28,1.7,-64,.7],,[-33,2,-76.2,1.6,1,.56,.24]]});
 L.rect('g',-44.5,-22.3,-78,-51.3,'kitchen');L.rect('g',-23.5,-20.3,-66,-62,['stacks','kitchen']);L.rect('g',-34.5,-30.1,-52.5,-49.3,['kitchen','nooks']);
 into(K.shell,()=>{L.slab(-44.5,-22.3,-78,-51.3,8,{roof:1});L.wx(-78.4,-45.3,-21.5,8);L.wz(-44.9,-78.8,-50.5,8,[[-76,-72,0,3.6]]);L.wx(-50.9,-45.3,-21.5,8,[[-34.5,-30.1,0,4]]);box(2.2,3.6,4,-46.3,1.8,-74,'#0b0f12')});
 into(K.inner,()=>{box(6,.6,1.6,-33,.3,-77.2,C.stoneD,1);box(.8,3.2,1.6,-35.6,1.9,-77.2,C.stoneL,1);box(.8,3.2,1.6,-30.4,1.9,-77.2,C.stoneL,1);box(6,1,1.6,-33,4,-77.2,C.stoneL,1);box(4.6,5,1.4,-33,6,-77.3,C.stone,1);box(4.4,2.9,.1,-33,1.9,-77.95,'#0b181d');
  cyl(.5,.38,.6,-33,1.2,-77.2,C.iron,0,10);cyl(.02,.02,1.6,-33,2.3,-77.2,C.iron,0,4);flame(-33.4,.75,-77.3,1.6);flame(-32.6,.75,-77.2,1.4);flame(-33,.75,-77,1.5);glow(-33,1,-77,6,.6);L.bx('g',-36,-30,-78,-76.3);
  table(-38,-64);table(-33,-64);table(-28,-64);
  for(const x of[-38,-33,-28]){box(.08,.08,5,x,3.4,-64,C.iron);for(let i=0;i<4;i++){cyl(.02,.02,.4,x,3.2,-65.8+i*1.2,C.iron,0,4);cyl(.22,.18,.3,x,2.85,-65.8+i*1.2,i%2?'#b87333':C.iron,0,8)}}
  for(const [x,z] of[[-43.6,-77.2],[-42.6,-77.3],[-43.7,-52.3],[-23.4,-77.2]]){cyl(.42,.42,1,x,.5,z,C.woodL,3,10);tor(.43,.03,x,.25,z,C.iron,Math.PI/2);tor(.43,.03,x,.75,z,C.iron,Math.PI/2);L.cir('g',x,z,.45)}
  for(let i=0;i<3;i++){box(4,.06,.4,-26.5,1.2+i*.7,-77.75,C.woodD,3);for(let k=0;k<7;k++)cyl(.09,.09,.24+(k%3)*.06,-28.2+k*.55,1.35+i*.7+(k%3)*.03,-77.7,['#c97a2a','#6a8a3a','#a63a2a','#d9a441'][(k+i)%4],0,7)}L.bx('g',-28.6,-24.4,-78,-77.4)});
 into(K.inner,()=>L.shelfWall(K,'Classics',-44.5,-66,-44.5,-70.4,2.6,4,{genre:'Classics'}));
 sign('Kitchen and feasting hall',-21.4,4.75,-64,1,0,3.2);
 const N=L.mk('nooks',{see:['nooks','kitchen','stacks'],name:'the Reading nooks',lights:[[-40.5,2.4,-45,.9],[-30,2.4,-45,.7]]});
 L.rect('g',-44.5,-22.3,-50.5,-40,'nooks');L.rect('g',-23.5,-20.3,-47,-43,['stacks','nooks']);
 into(N.shell,()=>{L.slab(-44.5,-22.3,-50.5,-40,7,{roof:1});L.wx(-39.6,-45.3,-21.5,7,[[-33.2,-30.4,0,3]]);L.wz(-44.9,-50.9,-39.2,7,[[-49,-47,.9,3.6],[-46,-44,.9,3.6],[-43,-41,.9,3.6]])});
 into(N.inner,()=>{for(const zc of[-48,-45,-42]){box(1.2,.5,1.8,-43.9,.25,zc,C.wood,3);box(1.1,.14,1.7,-43.9,.57,zc,C.plum);L.bx('g',-44.5,-43.3,zc-.9,zc+.9);L.seat(-43.75,zc-.5,0,.6,-42.5,zc-.5);L.seat(-43.75,zc+.5,Math.PI,.6,-42.5,zc+.5)}
  for(const [x,z,ry,col] of[[-37.5,-47.6,-2.2,C.red],[-37.5,-42.4,-.9,C.plum],[-30.5,-47.6,-2.4,C.teal],[-28.2,-42.4,-.7,C.red]])armchair(x,z,ry,col);
  sideTable(-36.2,-45);sideTable(-29.2,-45);lamp(-40.6,-49.6,1.7);lamp(-40.6,-40.6,1.7);lamp(-26,-49.6,1.7)});
 into(N.inner,()=>{L.shelfWall(N,'Classics',-33.8,-40,-39.6,-40,3,5,{genre:'Classics'});L.shelfWall(N,'Classics',-24.6,-40,-30,-40,3,5,{genre:'Study & Learning'})});

 sign('Reading nooks',-21.4,4.75,-45,1,0,2.4);
 const MR=L.mk('maproom',{see:['maproom','curators','stacks'],name:'the Map room',lights:[[30,4,-44,1.1],[36,2.4,-41.5,.5]]});
 L.rect('g',22.3,37.5,-48.2,-40,'maproom');L.rect('g',20.3,23.5,-46,-42,['stacks','maproom']);L.rect('g',28,31,-50.2,-47,['maproom','curators']);
 into(MR.shell,()=>{L.slab(22.3,37.5,-48.2,-40,7,{roof:1});L.wx(-39.6,21.5,38.3,7,[[22.7,25.5,0,3]]);L.wz(37.9,-49,-39.2,7);L.wx(-48.6,21.5,38.3,7,[[28,31,0,3.6]])});
 into(MR.inner,()=>{box(5.2,.12,3.2,30,.92,-44,C.woodD,3);for(const sx of[-2.3,2.3])for(const sz of[-1.3,1.3])box(.16,.86,.16,30+sx,.43,-44+sz,C.woodD,3);L.bx('g',27.4,32.6,-45.6,-42.4);
  for(let i=0;i<3;i++){box(4,.06,.5,31.5,1.1+i*.8,-40.3,C.woodD,3);for(let k=0;k<9;k++)cyl(.07,.07,.46,29.9+k*.4,1.18+i*.8,-40.3,k%2?C.paper:'#e3d6b4',0,6,0,0,1.57)}L.bx('g',29.3,33.7,-40.6,-40)});
 {const cv=document.createElement('canvas');cv.width=512;cv.height=320;const c=cv.getContext('2d');c.fillStyle='#e6d2a4';c.fillRect(0,0,512,320);c.strokeStyle=C.ink;c.lineWidth=3;c.strokeRect(8,8,496,304);
  const sc=5,ox=256,oz=60,rr=(x0,x1,z0,z1,t)=>{c.strokeRect(ox+x0*sc*.5,oz+(z0+80)*sc*.5,(x1-x0)*sc*.5,(z1-z0)*sc*.5);if(t){c.font='italic 12px Georgia,serif';c.fillStyle=C.ink;c.textAlign='center';c.fillText(t,ox+(x0+x1)/2*sc*.5,oz+((z0+z1)/2+80)*sc*.5)}};
  rr(-21.5,21.5,-78,-40,'');for(const r of[6.2,9.2,12.8,16.4]){c.beginPath();c.arc(ox,oz+21*sc*.5,r*sc*.5,0,7);c.stroke()}rr(-44.5,-22.3,-78,-51.3,'Kitchen');rr(-44.5,-22.3,-50.5,-40,'Nooks');rr(22.3,37.5,-78,-49,'Curators');rr(22.3,37.5,-48.2,-40,'Map room');rr(-14,14,-32,20,'Grand Hall');rr(-3,3,-40,-33,'');
  c.beginPath();c.arc(ox+12*sc*.5,oz+(-84+80)*sc*.5,7.6*sc*.5,Math.PI,0);c.stroke();c.fillStyle=C.ink;c.font='italic 12px Georgia,serif';c.fillText('Overlook',ox+12*sc*.5,oz+(-90+80)*sc*.5);c.beginPath();c.arc(ox+39*sc*.5,oz+(-83+80)*sc*.5,5.6*sc*.5,0,7);c.fillStyle=C.red;c.fill();c.stroke();c.fillStyle=C.ink;c.font='bold 13px Georgia,serif';c.fillText('The Tower',ox+39*sc*.5+14,oz+(-83+80)*sc*.5-12);
  L.mapCv=cv;L.mapBase=c.getImageData(0,0,512,320);L.mapXY=(x,z)=>[ox+x*sc*.5,oz+(z+80)*sc*.5];L.mapTex=new T.CanvasTexture(cv);const m=flat(5,3.08,L.mapTex,30,.99,-44);m.rotation.x=-Math.PI/2;MR.im.push(m)}
 sign('Map room',21.4,4.75,-44,-1,0,2.2);
 const CU=L.mk('curators',{see:['curators','maproom','stacks','towerB'],name:"the Curators' Gallery",lights:[[30,4.5,-71,1],[30,4.5,-57,1],[36.6,3.6,-64,.5]]});
 L.rect('g',22.3,37.5,-78,-49,'curators');L.rect('g',20.3,23.5,-66,-62,['stacks','curators']);
 into(CU.shell,()=>{L.slab(22.3,37.5,-78,-49,7,{roof:1});L.wx(-78.4,21.5,38.3,7,[[34.6,37.4,0,3.6]]);L.wz(37.9,-78.8,-48.6,7)});
 const disc=L.plaque('Their public recommendations, not an endorsement of this app',null,{bg:C.ivory,fg:C.ink,edge:C.ink});
 L.CURP=[];
 L.CUR.forEach((cu,i)=>{const z=-74+i*5,pc=L.imCell('p',{i,slug:cu.slug});
  into(CU.inner,()=>{box(.14,2.2,1.76,37.42,2.75,z,C.gold);box(.1,2.36,1.92,37.46,2.75,z,C.woodD,3);box(.5,.06,1.9,37.22,1.02,z,C.wood,3);box(.06,.3,.06,37.4,.86,z-.8,C.iron);box(.06,.3,.06,37.4,.86,z+.8,C.iron);cyl(.05,.05,.5,37.2,4.05,z,C.gold,0,6,0,0,1.57);glow(37.05,3.95,z,1.8,.45)});
  L.imQuad(pc,37.34,2.75,z,-1,0,1.5,1.88);L.label(L.plaque(cu.n,cu.slug?'Recommends':'His picks are coming'),37.34,1.67,z,-1,0,1.6,.22);
  if(cu.books.length)L.label(disc,37.47,.62,z,-1,0,1.86,.29);
  cu.books.forEach(([t,src],k)=>{const c=L.CAT[t]||['',0],n=cu.books.length,bz=z+(k-(n-1)/2)*.48,cc=L.imCell('c',{t,a:c[0],id:c[1]});L.imQuad(cc,37.3,1.27,bz,-1,0,.3,.44);L.CURP.push({x:37.1,y:1.3,z:bz,b:{t,a:c[0],id:c[1],g:"the Curators' Gallery",src,by:cu.n}})});
  if(!cu.books.length)L.CURP.push({x:37.1,y:1.3,z,empty:true,by:cu.n})});
 into(CU.inner,()=>{for(const z of[-66.5,-56.5]){box(.5,.46,2.6,29,.23,z,C.woodD,3);box(.44,.1,2.5,29,.5,z,C.red);L.bx('g',28.7,29.3,z-1.3,z+1.3);for(const o of[-.6,.6])L.seat(29.05,z+o,Math.PI/2,.55,30.3,z+o)}
  for(const z of[-76,-51])lamp(23.2,z,1.8)});
 L.mountImages(CU);
 sign("Curators' Gallery",21.4,4.75,-64,-1,0,2.8);sign('The Genre Stacks',0,4.95,-31.85,0,1,2.8);sign('The Overlook',12,5.25,-77.95,0,1,2.4);
};
L.actsPlay=function(act){for(const s of L.SEATS){if(s.y0!=null){s.by=null;ACTS.push(s)}else act(s)}for(const a of ACTS){if(a.k==='sit'&&a.x<-22&&a.z<-51&&a.z>-78)a.eat=true}};
})();
