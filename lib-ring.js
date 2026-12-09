(function(){
const L=window.LIB,D=-2.8,RUN=6.2,TH=.4;
const WEST={id:'wcl',name:'the west passage',x0:-33.2,x1:-30.4,zs:15.2,zn:-39.2,a:'fire',b:'nooks',la:'Passage to the Reading nooks',lb:'Passage to the Fireplace lounge'};
const EAST={id:'ecl',name:'the east passage',x0:15.3,x1:18.1,zs:15.2,zn:-36.4,a:'music',b:'maproom',la:'Passage to the Map room',lb:'Passage to the Music room',porch:{x1:25.5,z0:-39.2,dx0:22.7,dx1:25.5}};
const TUN=[WEST,EAST];
L.RING={tunnels:TUN,depth:D};
L.groundHoles=[];
for(const t of TUN){L.groundHoles.push([t.x0-TH,t.x1+TH,t.zs-RUN-.3,t.zs],[t.x0-TH,t.x1+TH,t.zn,t.zn+RUN+.3])}
function floorAt(t,z){if(z>=t.zs)return 0;if(z>t.zs-RUN)return D*(t.zs-z)/RUN;if(z>t.zn+RUN)return D;if(z>t.zn)return D*(z-t.zn)/RUN;return 0}
L.ringFloor=function(x,z){for(const t of TUN){if(x>t.x0-.6&&x<t.x1+.6&&z<t.zs+.2&&z>t.zn-.2)return floorAt(t,z)}return null};
function stair(t,zHigh,dir){const cx=(t.x0+t.x1)/2,w=t.x1-t.x0,n=14,dz=RUN/n;
 for(let i=0;i<n;i++){const top=D*(i+.5)/n,zc=zHigh+dir*(i+.5)*dz,y0=D-.3,h=top-y0;box(w+.2,h,dz+.02,cx,y0+h/2,zc,i%2?C.stoneL:C.stone,2)}
 const m=6,sl=RUN/m;let last=0;
 for(let k=0;k<m;k++){const u=3.05-.53*k,zc=zHigh+dir*(k+.5)*sl,y0=D-.3;last=u;
  box(w+2*TH+.5,.3,sl+.04,cx,u+.15,zc,'#56676d');
  for(const xw of[t.x0-TH/2,t.x1+TH/2])box(TH,u-y0,sl+.02,xw,y0+(u-y0)/2,zc,C.stone,1)}
 const ze=zHigh+dir*RUN;box(w+2*TH,last+.3+.38,.3,cx,(last+.3-.38)/2,ze,C.stone,1);
 box(w+.5,.22,.5,cx,-.02,zHigh+dir*.1,C.stoneL)}
function torch(x,y,z,sx){box(.1,.5,.1,x,y,z,C.iron);box(.2,.06,.2,x,y+.26,z,C.iron);box(.06,.06,.24,x-sx*.1,y-.1,z,C.iron);flame(x,y+.42,z,.9);glow(x,y+.45,z,2.6,.5)}
function build(t){const cx=(t.x0+t.x1)/2,w=t.x1-t.x0,za=t.zs-RUN,zb=t.zn+RUN,len=za-zb,zc=(za+zb)/2;
 const r=L.mk(t.id,{see:[t.id,t.a,t.b],name:t.name,lights:[[cx,-.9,za-6,.9],[cx,-.9,zb+6,.9]]});
 L.rect('g',t.x0,t.x1,t.zs-1.4,t.zs+2,[t.a,t.id]);
 L.rect('g',t.x0,t.x1,t.porch?t.porch.z0+.1:t.zn+.2,t.zs-.2,t.id);
 if(!t.porch)L.rect('g',t.x0,t.x1,t.zn-2,t.zn+1.4,[t.id,t.b]);
 into(r.shell,()=>{
  stair(t,t.zs,-1);stair(t,t.zn,1);
  box(w+.2,.3,len,cx,D-.15,zc,C.stoneD||C.stone,2);
  box(w+2*TH,.2,len,cx,-.28,zc,C.stoneL,1);
  for(const xw of[t.x0-TH/2,t.x1+TH/2])box(TH,-.18-(D-.3),len,xw,(D-.3-.18)/2,zc,C.stone,1);
  for(let z=za-2;z>zb+1;z-=4){box(w+.1,.24,.36,cx,-.5,z,C.stoneL);for(const sx of[-1,1])box(.22,2.42,.36,cx+sx*(w/2-.11),D+1.21,z,C.stoneL)}
  box(1.1,.03,len-1,cx,D+.02,zc,'#7a2f2a');for(const sx of[-1,1])box(.08,.035,len-1,cx+sx*.59,D+.02,zc,C.gold)});
 into(r.inner,()=>{let k=0;for(let z=za-4;z>zb+2;z-=8){const sx=k++%2?1:-1;torch(cx+sx*(w/2-.14),D+1.75,z,sx)}
  for(const [zq,sx] of[[za-10,1],[zc,-1],[zb+10,1]]){const x=cx+sx*(w/2-.32);box(.5,.9,1.1,x,D+.45,zq,C.wood,3);box(.44,.26,.9,x,D+1.03,zq,'#a63a2a');box(.4,.2,.7,x,D+1.26,zq,'#1f5a66')}});
 L.label(L.plaque(t.la),cx,3.62,t.zs+.86,0,1,3.1,.42);
 if(t.porch)porch(t,r);else L.label(L.plaque(t.lb),cx,3.62,t.zn-.86,0,-1,3.1,.42)}
function porch(t,r){const p=t.porch,x0=t.x0,x1=p.x1,z0=p.z0,z1=t.zn,cx=(x0+x1)/2,cz=(z0+z1)/2,dx=(p.dx0+p.dx1)/2;
 L.rect('g',x0,x1,z0+.1,z1-.1,t.id);L.rect('g',p.dx0,p.dx1,z0-2,z0+1.6,[t.id,t.b]);L.cir('g',22,-33.6,3.75);
 into(r.shell,()=>{box(x1-x0+.9,.14,z1-z0+.3,cx,-.07,cz,C.stoneL,2);
  box(x1-x0+1.3,.26,z1-z0+.7,cx,3.18,cz+.1,'#56676d');box(x1-x0+.9,.12,z1-z0+.2,cx,3.0,cz,C.woodD,3);
  box(TH,3.05,z1-z0+.2,x0-TH/2,1.52,cz,C.stone,1);box(TH,3.05,1.9,x1+TH/2,1.52,z0+.95,C.stone,1);
  box(20.4-t.x1,3.05,TH,(20.4+t.x1)/2+TH/2,1.52,z1+TH/2,C.stone,1);
  for(let x=x0+1.6;x<x1;x+=2.4)box(.16,.2,z1-z0,x,2.86,cz,C.wood,3)});
 into(r.inner,()=>{torch(19.6,1.9,z0+.14,0);torch(x1-.2,1.9,z0+.14,0);box(1.5,.46,.5,20.6,.23,z0+.36,C.wood,3)});
 L.label(L.plaque(t.lb),dx,3.62,-40.06,0,-1,2.7,.42)}
const b0=L.buildRooms;
L.buildRooms=function(){b0();const eh0=L.edgeH;L.edgeH=function(x,z,y){if(y<3){const f=L.ringFloor(x,z);if(f!=null)return f}return eh0?eh0(x,z,y):null};for(const t of TUN){try{build(t)}catch(e){console.warn('ring',t.id,e)}}
 for(const t of TUN)for(const id of[t.a,t.b]){const r=L.R[id];if(r&&r.see&&!r.see.includes(t.id))r.see.push(t.id)}};
})();
