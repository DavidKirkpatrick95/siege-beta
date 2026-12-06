(function(){
const L=window.LIB;
L.PADS=[];L.STRIPS=[];
let dashT=0,dashCd=0,fly=0,bx=0,bz=0,dbl=true,ring=null,ringT=0;
const CLR=.85,RT=.45;
L.flying=()=>fly>0;
function puff(){const x=P.x,y=P.y,z=P.z;if(L.dust)L.dust(x,y+.15,z,12,'#efe4c8');
 if(!ring){ring=new T.Mesh(new T.RingGeometry(.32,.46,32),new T.MeshBasicMaterial({color:'#fff3d2',transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.renderOrder=5;scene.add(ring)}
 ring.position.set(x,y+.05,z);ring.scale.setScalar(1);ringT=RT;ring.visible=true;
 if(L.ac()){L.noise(0,.28,320,1300,.3,.7);L.noise(.03,.22,1100,450,.14,.7)}}
const MVR=()=>window.SIEGE_RUN||null,MSC=()=>{const R=MVR();return R?R.CASTLE_MOVE_SPEED_SCALE:1},JV=v=>{const R=MVR();return R?R.jumpVelocity(v):v};
L.jump=function(rep){if(!P.on)return;if(P.ground){P.vy=JV(6.6);P.ground=false;P.jmp=true;dbl=true;return}
 if(rep||!dbl||P.void||P.sit||L.busy)return;dbl=false;P.jmp=true;P.vy=P.vy>JV(5.8)?P.vy+JV(2.2):JV(5.8);puff()};
L.canDouble=()=>dbl&&!P.ground;
L.railOK=function(base){if(P.over)return true;if(P.ground||P.sit||!P.jmp||P.y-base<CLR)return false;P.over=true;return true};
L.fallOut=function(x,y,z,msg){P.over=true;P.void={x,y,z,msg,t:1.15,go:false}};
L.overEdge=function(nx,nz){if(P.ground||P.sit||!P.jmp||P.void||P.y<CLR)return false;const r=Math.hypot(nx-12,nz+86),r0=Math.hypot(P.x-12,P.z+86);if(r<7.15||nz>-80.6||r0<6.3)return false;
 L.fallOut(12+(P.x-12)/r0*5,0,-86+(P.z+86)/r0*5,'You climb back up onto the Overlook.');return true};
L.airGo=(nx,nz)=>P.y>3.3?L.inArea(nx,nz,.42):!blocked(nx,nz);
function landSafe(){const lv=L.lvAt(P.x,P.z,P.y),bad=(x,z)=>lv==='g'?blocked(x,z):blocked(x,z,.42,lv);if(L.inTower(P.x,P.z,P.y)||!bad(P.x,P.z))return;
 for(let d=.3;d<=4.5;d+=.3)for(let k=0;k<16;k++){const a=k*Math.PI/8,x=P.x+Math.cos(a)*d,z=P.z+Math.sin(a)*d;if(!bad(x,z)&&Math.abs(floorH(x,z,P.y)-P.y)<.6){P.x=x;P.z=z;return}}}
L.speed=function(){const k=MSC();let s=6.6*k;if(keys.ShiftLeft||keys.ShiftRight)s=9.4*k;if(dashT>0)s=12.5*k;for(const q of L.STRIPS)if(P.y<1&&P.x>q.x0&&P.x<q.x1&&P.z>q.z0&&P.z<q.z1){s*=1.7;break}return s};
L.dash=function(){if(dashCd>0||!P.on)return;dashT=.75;dashCd=1.4;L.ac();L.noise(0,.35,600,2400,.5)};
function pad(r,x,z,dx,dz,up,push){const l=Math.hypot(dx,dz)||1;L.PADS.push({x,z,dx:dx/l,dz:dz/l,up,push});into(r.inner,()=>{cyl(.75,.85,.16,x,.08,z,C.teal,0,16);cyl(.6,.6,.04,x,.18,z,C.gold,0,16);at(x,.21,z,Math.atan2(dx/l,dz/l),()=>{box(.16,.03,.7,0,0,0,C.ink);for(const sd of[-1,1])box(.14,.03,.4,sd*.14,0,.2,C.ink,0,sd*.7)});glow(x,.5,z,2.2,.4)})}
function strip(r,x0,x1,z0,z1,dir){L.STRIPS.push({x0,x1,z0,z1});const cv=document.createElement('canvas');cv.width=64;cv.height=128;const c=cv.getContext('2d');c.fillStyle=C.teal;c.fillRect(0,0,64,128);c.fillStyle=C.gold;for(let y=0;y<128;y+=64){c.beginPath();c.moveTo(8,y+44);c.lineTo(32,y+20);c.lineTo(56,y+44);c.lineTo(56,y+58);c.lineTo(32,y+34);c.lineTo(8,y+58);c.closePath();c.fill()}
 const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;const w=x1-x0,d=z1-z0,along=dir==='z';t.repeat.set(1,(along?d:w)/1.2);const m=new T.Mesh(new T.PlaneGeometry(along?w:d,along?d:w),new T.MeshBasicMaterial({map:t}));m.rotation.x=-Math.PI/2;if(!along)m.rotation.z=Math.PI/2;m.position.set((x0+x1)/2,.02,(z0+z1)/2);L.addI(r,m);L.STRIPS[L.STRIPS.length-1].tex=t}
function post(r,x,z,boards){into(r.inner,()=>{cyl(.09,.11,3,x,1.5,z,C.woodD,3,6);sph(.14,x,3.05,z,C.gold);boards.forEach(([t,dx,dz],i)=>{const l=Math.hypot(dx,dz),ux=dx/l,uz=dz/l,y=2.6-i*.42,ry=Math.atan2(-uz,ux);
  at(x,0,z,ry,()=>{box(1.9,.34,.08,1,y,0,C.woodL,3);put(CUR,new T.ConeGeometry(.2,.26,3),C.woodL,3,2.06,y,0,0,0,-Math.PI/2,1)});
  const cell=L.plaque(t,null,{bg:'#9a6a3c',fg:C.ivory,edge:C.ink}),cx=x+ux*1,cz=z+uz*1;L.label(cell,cx-uz*.05,y,cz+ux*.05,-uz,ux,1.8,.3);L.label(cell,cx+uz*.05,y,cz-ux*.05,uz,-ux,1.8,.3)})});L.cir('g',x,z,.2)}
L.buildMove=function(){const R=L.R;
 pad(R.hall,-7.6,-14,-1,0,18,4.6);pad(R.hall,6,25.6,0,1,18,3.4);pad(R.overlook,12,-82.6,0,-1,12,4.2);pad(R.stacks,-10,-43.6,10,-15.4,10.5,2.8);pad(R.stacks,10,-74.4,-10,15.4,10.5,2.8);if(R.terrace&&L.gardenObj)pad(R.terrace,-12,35.4,0,1,13,4.6);pad(R.curators,30,-74,0,-1,11,3.2);
 strip(R.corr,-1.2,1.2,-40.6,-33.4,'z');strip(R.curators,29.2,30.8,-72,-52,'z');if(R.terrace)strip(R.terrace,-26,22,35.6,36.6,'x');
 post(R.hall,-3.2,21.6,[['Genre Stacks',0,-1],['Garden',0,1],['Fireplace lounge',-1,0],['Music room',1,0]]);
 post(R.hall,3.4,-27.4,[['Genre Stacks',0,-1],['Grand Hall',0,1],['Rooms board',.4,1]]);
 post(R.stacks,-4.4,-42.2,[['Kitchen',-1,-.3],['Reading nooks',-1,0],['The Overlook',.4,-1],['Grand Hall',0,1]]);
 post(R.stacks,4.4,-42.2,[["Curators' Gallery",1,-.3],['Map room',1,0],['Self-help rotunda',0,-1],['The tower',1,-1]]);
 if(R.terrace)post(R.terrace,4,35.4,[['Garden',0,1],['Grand Hall',0,-1],['Fireplace lounge',-1,0],['Music room',1,0]]);
 post(R.curators,33.6,-75.6,[['The tower',.6,-1],['Genre Stacks',-1,0]]);
 post(R.kitchen,-25,-60,[['Genre Stacks',1,0],['Reading nooks',-.4,1]]);
 L.label(L.plaque('The Garden','through the glass doors'),0,4.55,31.86,0,-1,2.6,.5);L.label(L.plaque('The Garden','through the glass doors'),-29.5,4.55,32.95,0,-1,2.6,.5);L.label(L.plaque('The Garden','through the glass doors'),25,4.55,32.95,0,-1,2.6,.5)};
L.moveExtra=function(dt){if(ringT>0){ringT-=dt;const k=1-Math.max(0,ringT)/RT;ring.scale.setScalar(1+k*2.8);ring.material.opacity=.75*(1-k)*(1-k);if(ringT<=0)ring.visible=false}
 if(P.void){P.void.t-=dt;if(P.void.t<=0&&!P.void.go){const v=P.void;v.go=true;L.tp(v.x,v.y,v.z,null,v.msg,()=>{P.void=null;P.over=false;P.jmp=false;P.vy=0;dbl=true})}}
 else if(P.ground){if(P.over)landSafe();P.over=false;P.jmp=false;dbl=true}
 if(dashT>0)dashT-=dt;if(dashCd>0)dashCd-=dt;for(const q of L.STRIPS)if(q.tex)q.tex.offset.y-=dt*.8;
 if(fly>0){fly-=dt;const nx=P.x+bx*dt,nz=P.z+bz*dt;if(L.inArea(nx,P.z,.42)&&!L.extra(nx,P.z,.42))P.x=nx;if(L.inArea(P.x,nz,.42)&&!L.extra(P.x,nz,.42))P.z=nz;if(P.ground&&fly<1.4)fly=0}
 if(!P.ground||P.sit||L.busy)return;for(const q of L.PADS){if(Math.hypot(P.x-q.x,P.z-q.z)<.75&&Math.abs(P.y)<.3){P.vy=q.up;P.ground=false;P.jmp=true;dbl=true;fly=1.6;bx=q.dx*q.push;bz=q.dz*q.push;L.ac();L.note(220,0,.35,.5);L.note(440,.05,.3,.4);L.noise(0,.25,300,1800,.5);break}}};
})();
