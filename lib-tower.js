(function(){
const L=window.LIB;
const CX=39,CZ=-83,TWO=Math.PI*2;
L.TH0=2.25+.45;L.TK=22/(Math.PI*6);L.TGAP=2.0;L.TCOL=[];
const offOf=(x,z)=>{const th=Math.atan2(z-CZ,x-CX);return((th-L.TH0)%TWO+TWO)%TWO};
const wallTop=(x,z)=>{const th=((Math.atan2(z-CZ,x-CX))%TWO+TWO)%TWO,k=Math.floor(th/(TWO/28));return k%2===0?23.45:22.9};
L.towerH=function(x,z,y){const r=Math.hypot(x-CX,z-CZ),off=offOf(x,z);
 if(y>21){if(r>4.85)return wallTop(x,z);return off>TWO-L.TGAP?Math.max(18,(off+2*TWO)*L.TK):22}
 if(r>4.85)return 0;if(y<1.5&&off>TWO-1.2)return 0;let best=0,bd=1e9;for(let n=0;n<3;n++){const h=Math.min(22,(off+n*TWO)*L.TK),d=Math.abs(h-(y+.3));if(d<bd){bd=d;best=h}}return best};
L.inTower=(x,z,y)=>y>-1&&(x-CX)*(x-CX)+(z-CZ)*(z-CZ)<6.3*6.3;
L.towerGo=function(nx,nz){const r=Math.hypot(nx-CX,nz-CZ),top=P.y>21.3;if(r<1.02)return false;
 if(top){if(r>5.18){if(P.ground||P.sit||!P.jmp||P.void||P.y<wallTop(nx,nz)-.3)return false;L.fallOut(36,0,-78.6,'You float down to the foot of the tower.');return true}for(const c of L.TCOL)if(Math.hypot(nx-c.x,nz-c.z)<c.r+.42)return false}
 else if(r>4.38){if(P.y>1.5||blocked(nx,nz,.42))return false}
 const c0=floorH(P.x,P.z,P.y),c1=floorH(nx,nz,P.y);return!(c1-P.y>.6||c0-c1>1.6)};
const STEPS=[[12+6.35*Math.cos(3.5),-86+6.35*Math.sin(3.5)],[12+6.35*Math.cos(5.93),-86+6.35*Math.sin(5.93)]];L.edgeH=function(x,z,y){const r=Math.hypot(x-12,z+86);if(r>7.8)return null;for(const s of STEPS)if(Math.abs(x-s[0])<.5&&Math.abs(z-s[1])<.5)return .55;if(z<-80.6&&r>6.95)return 1.14;return null};
function lamp(x,z,y){box(.2,.5,.2,x,y,z,C.iron);flame(x,y+.35,z,1);glow(x,y+.4,z,2,.45)}
L.buildTower=function(){
 const TB=L.mk('towerB',{see:['towerB','curators','towerT'],name:'the tower stair',lights:[,,,,[CX,4,CZ,1],[CX,15,CZ,.8]]});
 L.circ('g',CX,CZ,4.8,'towerB');L.rect('g',34.6,37.4,-80.6,-76.8,['curators','towerB']);
 const W=L.R.world;
 into(W.shell,()=>{cyl(5.6,5.6,.4,CX,-.2,CZ,C.stone,2,24);
  for(let k=0;k<24;k++){const m=(k+.5)/24*TWO,off=((m-L.TH0)%TWO+TWO)%TWO;if(off>TWO-L.TGAP-.08)continue;at(CX,0,CZ,-m,()=>box(4.95,.4,2*4.95*Math.sin(Math.PI/24)+.1,2.47,21.8,0,'#e3d6b4',2))}
  for(let k=0;k<28;k++){const a0=k/28*TWO,m=a0+Math.PI/28,x=CX+Math.cos(m)*5.25,z=CZ+Math.sin(m)*5.25,l=2*5.65*Math.sin(Math.PI/28)+.06,door=Math.abs(Math.atan2(Math.sin(m-2.25),Math.cos(m-2.25)))<.36;
   at(x,0,z,-m+Math.PI/2,()=>{if(door){box(l,19.3,.8,0,3.6+9.65,0,'#c2b391',1)}else box(l,22.9,.8,0,11.45,0,'#c2b391',1);box(l+.02,.12,.95,0,22.9,0,C.stoneL);if(k%2===0)box(l*.92,.55,.8,0,23.18,0,'#c2b391',1);box(l+.04,.4,.9,0,8,0,C.stoneL);box(l+.04,.4,.9,0,15.5,0,C.stoneL)})}
  const o=new T.Object3D();for(let k=0;k<6;k++){const a=k*Math.PI/6;for(let i=0;i<8;i++){for(const sg of[1,-1]){const b0=i*Math.PI/16,b1=(i+1)*Math.PI/16,p0=new T.Vector3(CX+sg*Math.cos(a)*5*Math.cos(b0),23+4.6*Math.sin(b0),CZ+sg*Math.sin(a)*5*Math.cos(b0)),p1=new T.Vector3(CX+sg*Math.cos(a)*5*Math.cos(b1),23+4.6*Math.sin(b1),CZ+sg*Math.sin(a)*5*Math.cos(b1));
   o.position.copy(p0).add(p1).multiplyScalar(.5);o.lookAt(p1);o.updateMatrix();putM(CUR,new T.BoxGeometry(.14,.14,p0.distanceTo(p1)+.04),C.gold,0,o.matrix,1)}}}
  tor(5,.12,CX,23,CZ,C.gold,Math.PI/2);cyl(1.3,1.3,2.4,CX,28.7,CZ,C.gold,0,10);for(let k=0;k<8;k++){const a=k*Math.PI/4;box(.12,2.4,.12,CX+Math.cos(a)*1.32,28.7,CZ+Math.sin(a)*1.32,C.ink)}
  cyl(1.8,1.8,.3,CX,30,CZ,C.ink,0,10);put(CUR,new T.ConeGeometry(1.9,15,10),C.red,0,CX,37.6,CZ,0,0,0,1);sph(.55,CX,45.4,CZ,C.gold);box(.12,4.6,.12,CX,47.6,CZ,C.ink);box(4,1.9,.08,CX+2.02,48.7,CZ,C.red);box(4,.3,.09,CX+2.02,48.1,CZ,C.gold);box(.5,.5,.1,CX+3.6,48.7,CZ,C.gold)});
 glow(CX,28.7,CZ,9,.75);
 {const p=[],c=[];for(let lv=0;lv<5;lv++)for(let k=0;k<4;k++){const a=k*Math.PI/2+lv*.6+.3,y=4+lv*3.6,r=5.67,cx=CX+Math.cos(a)*r,cz=CZ+Math.sin(a)*r,tx=-Math.sin(a)*.35,tz=Math.cos(a)*.35;
   const q=[[cx-tx,y,cz-tz],[cx+tx,y,cz+tz],[cx+tx,y+1.3,cz+tz],[cx-tx,y+1.3,cz-tz]];for(const i of[0,1,2,0,2,3])p.push(...q[i])}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({color:'#ffd27a',side:T.DoubleSide}));L.addS(W,m)}
 into(TB.inner,()=>{cyl(.5,.5,22,CX,11,CZ,C.stoneL,1,10);const n=84;for(let i=0;i<n;i++){const off=(i+.5)/n*Math.PI*6,a=L.TH0+off,y=(off-.5*Math.PI*6/n)*L.TK+.12;at(CX,0,CZ,-a,()=>{box(4.2,.24,1.02,2.62,y-.12,0,C.woodD,3);box(4.2,.05,.16,2.62,y,.42,C.woodL,3)})}
  for(let i=0;i<6;i++){const a=L.TH0+Math.PI*.5+i*Math.PI,y=2.4+i*3.66;lamp(CX+Math.cos(a)*4.78,CZ+Math.sin(a)*4.78,y+1.6)}});
 L.cir('g',CX,CZ,.6);
 const TT=L.mk('towerT',{lv:'t',see:['towerT','towerB','PAN','EXT','garden','overlook'],name:'the Observatory',lights:[,,,,[CX,25,CZ,.7],[CX,28,CZ,.8]]});
 L.circ('t',CX,CZ,5.6,'towerT');
 const ta=5.55,tx=CX+Math.cos(ta)*2.9,tz=CZ+Math.sin(ta)*2.9;L.TELE={x:tx,z:tz};L.TCOL.push({x:tx,z:tz,r:.55});
 into(TT.inner,()=>at(tx,0,tz,0,()=>{for(let i=0;i<3;i++){const a=i*2.09;box(.07,1.3,.07,Math.sin(a)*.4,22.6,Math.cos(a)*.4,C.woodD,0,a,.3)}cyl(.12,.17,2.4,0,23.6,-.5,C.gold,0,10,-1.1,0,0);cyl(.19,.19,.3,0,24.05,-1.45,C.ink,0,10,-1.1,0,0)}));
 const pa=4.45;L.TPORT={x:CX+Math.cos(pa)*4.05,z:CZ+Math.sin(pa)*4.05,yaw:Math.atan2(-Math.cos(pa),-Math.sin(pa))};
 {const x=L.TPORT.x,z=L.TPORT.z,yw=L.TPORT.yaw;for(const sd of[-1,1])L.TCOL.push({x:x+Math.cos(yw)*.85*sd,z:z-Math.sin(yw)*.85*sd,r:.22})}
 into(L.R.overlook.shell,()=>{for(const s of STEPS)box(.9,.55,.9,s[0],.27,s[1],C.stoneL,1)});into(L.R.curators.inner,()=>{box(1.4,.03,25,35.4,.016,-64.5,C.red);box(1.5,.02,25.1,35.4,.008,-64.5,C.gold)});
 L.label(L.plaque('The Tower','climb the spiral stair to the top'),35.95,4.5,-77.95,0,1,2.6,.5);
 const D=[['#2f6b55','#1f4a44',.62,20,-160,60,32,.19,0],['#8a4a2a','#5a2a1a',.7,100,-122,45,40,.24,2.1],['#3c3a6b','#262447',.55,-62,-142,48,24,.22,4.2]];
 D.forEach(([col,wc,sc,cx,cz,r,h,sp,ph])=>{const d=L.dragon(col,wc,sc);Object.assign(d,{cx,cz,r,h,sp,ph,near:1});L.DRAGONS.push(d)})};
})();
