(function(){
const L=window.LIB,T=window.THREE;if(!L||!T)return;
const HX=47,HZ=98,RY=-46,RS=6,RH=5,EX=[161,58],SMALL=.14,BIG=2.7,TX=HX-2.5,TZ=HZ-2.5,DX=HX-RS+.104,DZ=HZ+3.4,TL=4.6,KEY=[-.5,-.25],BOT=[.5,-.25],CAKE=[0,.55],PD=.2;
const RED='#a63a2a',IVORY='#f4ecd8',BLACK='#1c1a1c',GOLD='#d9a441',PINK='#f0a6b8',PLUM='#5e1150';
const U=[[-44,44],[-50,58],[-38,72],[-48,88],[-44,102],[-22,103],[0,103],[22,103],[44,102],[50,86],[38,72],[50,58],[44,44]];
const COATS=['#a63a2a','#2f5a62','#3f7a3a','#5e1150','#d9a441'];
const W={ready:false,rab:[],st:'out',fall:0,grow:0,pending:null,noteT:0,cat:null,catT:0,cage:{x0:HX-RS+.06,x1:HX+RS-.06,z0:HZ-RS+.06,z1:HZ+RS-.06,y0:RY,y1:3,eye:1.6}};L.wonder=W;
const FOLK={
 queen:{name:'The Queen of Hearts',role:'Ruler of the croquet ground',lines:['Who has been painting my roses? I ordered red and I see white. Someone will answer for it.','A reader, are you? Good. The ones who burn books never last one game on my lawn.','If you see a rabbit in a waistcoat, tell him he is late. He always is.']},
 hatter:{name:'The Hatter',role:'Host of a tea party that never ends',lines:['No room! No room! Well, sit down anyway and have some tea.','It is always six o\'clock here, so it is always time to read one more page.','Why is a raven like a writing desk? I have not the slightest idea.']},
 caterpillar:{name:'The Caterpillar',role:'Sits on the tallest mushroom',lines:['Who are you? You hardly know, I suppose, after changing size so many times today.','One bottle makes you small. One cake makes you tall. Read the label before you taste anything.','The little door under the garden leads out through the side of the mountain.']},
 cheshire:{name:'The Cheshire Cat',role:'Comes and goes as it likes',lines:['Stare at a rabbit long enough and it remembers it is late. Then follow it.','Which way you ought to go depends a good deal on where you want to get to.','We are all readers here. You must be, or you would not have come.']},
 twospade:{name:'Two of Spades',role:'Gardener, painting the roses red',lines:['Hush. We planted a white rose tree by mistake, and the Queen wanted red.','If she finds out, it is off with our heads. So we paint, and we paint fast.','The hole under the old tree? The rabbits use it. We are too flat to fall properly.']}
};
function tex(lines,w,h,bg,fg,font){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle=fg;g.lineWidth=6;g.strokeRect(6,6,w-12,h-12);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font=font||'bold 44px Georgia,serif';lines.forEach((t,i)=>g.fillText(t,w/2,h*(i+1)/(lines.length+1),w-28));const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
const SIGNS=[];
function sign(lines,x,y,z,ry,w,h,bg,fg,font){const mt=new T.MeshBasicMaterial({map:tex(lines,256,Math.round(256*h/w),bg||IVORY,fg||BLACK,font)}),m=new T.Group(),a=new T.Mesh(new T.PlaneGeometry(w,h),mt),b=new T.Mesh(new T.PlaneGeometry(w,h),mt);b.rotation.y=Math.PI;a.position.z=.004;b.position.z=-.004;a.frustumCulled=b.frustumCulled=false;m.add(a);m.add(b);m.position.set(x,y,z);m.rotation.y=ry;SIGNS.push(m);return m}
function heart(x,y,z,s,col,ry){at(x,y,z,ry||0,()=>{put(CUR,new T.BoxGeometry(s,s,s*.3),col,0,0,0,0,0,0,Math.PI/4);for(const k of[-1,1])put(CUR,new T.CylinderGeometry(s*.5,s*.5,s*.3,12),col,0,k*s*.36,s*.36,0,Math.PI/2,0,0)})}
function card(x,z,ry,suit,o){o=o||{};const c=suit==='h'||suit==='d'?RED:BLACK;at(x,0,z,ry,()=>{for(const k of[-1,1]){box(.1,.6,.1,k*.2,.3,0,BLACK,0);box(.12,.08,.26,k*.2,.04,.06,BLACK,0);box(.09,.6,.09,k*.5,1.2,0,IVORY,0)}box(.86,1.25,.07,0,1.22,0,IVORY,0);box(.7,1.08,.02,0,1.22,-.045,RED,0);box(.5,.86,.02,0,1.22,-.052,IVORY,0);for(const[px,py]of[[0,1.6],[0,.85],[0,1.22],[-.26,1.22],[.26,1.22]].slice(0,o.n||3))box(.15,.15,.02,px,py,.045,c,0);box(.1,.1,.02,-.32,1.74,.045,c,0);box(.1,.1,.02,.32,.7,.045,c,0);box(.3,.32,.3,0,2.02,0,'#e8c9a8',0);box(.34,.1,.34,0,2.2,0,c,0);
  if(o.spear){box(.07,2.7,.07,.6,1.35,.1,'#55361f',0);heart(.6,2.8,.1,.26,RED)}if(o.brush){box(.06,.7,.06,.6,1.55,.25,'#55361f',0);box(.12,.16,.08,.6,1.94,.25,RED,0);cyl(.16,.14,.24,-.6,.12,.3,'#8a8f92',0,10);cyl(.14,.14,.02,-.6,.25,.3,RED,0,10)}})}
function roseTree(x,z,mix){at(x,0,z,0,()=>{cyl(.12,.16,1.5,0,.75,0,'#55361f',0,8);put(CUR,new T.SphereGeometry(1.05,10,8),'#2f6a35',0,0,2.2,0,0,0,0);for(let i=0;i<22;i++){const a=i*2.4,b=.35+((i*37)%10)/10*2.2,r=1.03;const py=2.2+Math.cos(b)*r,pr=Math.sin(b)*r;box(.2,.2,.2,Math.cos(a)*pr,py,Math.sin(a)*pr,mix&&i%3?IVORY:RED,0)}})}
function topiary(x,z,ry){at(x,0,z,ry,()=>{cyl(.3,.36,.5,0,.25,0,'#a89a7a',0,10);cyl(.09,.1,1.1,0,1,0,'#55361f',0,6);heart(0,1.9,0,.95,'#2f6a35')})}
function mushroom(x,z,s,col){at(x,0,z,0,()=>{cyl(.22,.3,1.3,0,.65,0,IVORY,0,10);put(CUR,new T.SphereGeometry(1,12,6,0,Math.PI*2,0,Math.PI/2),col,0,0,1.2,0,0,0,0);cyl(.95,.95,.06,0,1.2,0,'#e9dcc0',0,12);for(let i=0;i<7;i++){const a=i*.9,r=.35+(i%3)*.22;box(.2,.06,.2,Math.cos(a)*r,1.2+Math.sqrt(Math.max(0,1-r*r))+.01,Math.sin(a)*r,IVORY,0)}},s)}
function person(x,y,z,ry,o){at(x,y,z,ry,()=>{box(.2,.7,.22,-.14,.35,0,o.leg,0);box(.2,.7,.22,.14,.35,0,o.leg,0);box(.62,.7,.36,0,1.05,0,o.coat,0);box(.16,.6,.18,-.4,1.05,0,o.coat,0);box(.16,.6,.18,.4,1.05,0,o.coat,0);box(.4,.4,.38,0,1.62,0,o.skin||'#e8c9a8',0);if(o.hat)o.hat()},o.sc||1)}
function lawn(){const b=new Batch();into(b,()=>{
  const tile=(x,z,i)=>box(2,.06,2,x,-.08,z,i%2?RED:IVORY,0);
  for(const sx of[-1,1])for(let k=0;k<31;k++)for(let j=0;j<2;j++)tile(sx*(43+j*2),42+k*2,k+j);
  for(let k=0;k<41;k++)for(let j=0;j<2;j++)tile(-40+k*2,102+j*2,k+j+1);
  for(const[x,z,m]of[[-36,48,1],[-52,48,0],[-36,64,1],[-54,80,0],[-36,92,0],[-55,96,1]])roseTree(x,z,m);
  card(-37.6,49.4,-2.4,'s',{n:2,brush:1});card(-34.4,47.2,2.2,'s',{n:5,brush:1});card(-37.4,65.4,-2.6,'s',{n:4,brush:1});
  for(const[x,z,ry]of[[-40.6,56,1.57],[-47.4,56,-1.57],[-40.6,84,1.57],[-47.4,84,-1.57],[-40.6,70,1.57],[-47.4,70,-1.57]])card(x,z,ry,'h',{n:5,spear:1});
  for(const[x,z,ry]of[[-50,62,0],[-53,74,.6],[-37,78,-.5],[-51,90,.2],[-36,86,1]])at(x,0,z,ry,()=>{box(.1,1.2,.5,-.7,.6,0,IVORY,0);box(.1,1.2,.5,.7,.6,0,IVORY,0);box(1.5,.1,.5,0,1.24,0,IVORY,0);box(.16,.16,.02,0,1.3,.26,RED,0)});
  for(const[x,z,ry]of[[-49,64,.4],[-38,80,2]])at(x,0,z,ry,()=>{box(.07,1.1,.07,0,.55,0,PINK,0);box(.32,.3,.5,0,1.2,0,PINK,0);box(.08,.5,.08,0,1.55,.3,PINK,0);box(.12,.12,.28,0,1.8,.4,PINK,0);box(.08,.08,.14,0,1.78,.6,BLACK,0)});
  for(const[x,z]of[[-50.5,65.5],[-39,81.2],[-52,76]])at(x,0,z,0,()=>{box(.3,.22,.36,0,.11,0,'#6b4a2e',0);box(.1,.1,.1,0,.1,.22,'#e8c9a8',0)});
  at(-55,0,71,1.57,()=>{box(7,.3,5,0,.15,0,RED,0);box(6,.3,4,0,.45,0,IVORY,0);for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i+j)%2)box(1,.02,1,-2.5+i,.61,-1.5+j,BLACK,0);
   for(const k of[-1,1]){box(1.1,.5,1,k*1.2,.85,-1,RED,0);box(1.1,2,.2,k*1.2,1.6,-1.5,RED,0);box(.2,.7,1,k*1.2-.55,1.2,-1,GOLD,0);box(.2,.7,1,k*1.2+.55,1.2,-1,GOLD,0)}heart(-1.2,2.9,-1.5,.6,GOLD);heart(1.2,2.9,-1.5,.6,GOLD);
   cyl(.3,1,1.5,-1.2,1.35,.2,RED,0,12);cyl(.34,1.02,.3,-1.2,.76,.2,BLACK,0,12);box(.5,.6,.4,-1.2,2.35,.2,RED,0);box(.2,.5,.42,-1.2,2.35,.2,GOLD,0);box(.9,.2,.3,-1.2,2.5,.2,IVORY,0);box(.44,.44,.42,-1.2,2.92,.2,'#e8c9a8',0);box(.5,.12,.46,-1.2,3.16,.2,BLACK,0);cyl(.24,.26,.2,-1.2,3.3,.2,GOLD,0,8);for(let i=0;i<4;i++)box(.08,.18,.08,-1.2+Math.cos(i*1.57)*.2,3.46,.2+Math.sin(i*1.57)*.2,GOLD,0);box(.06,1.3,.06,-1.85,2.2,.4,GOLD,0);heart(-1.85,2.95,.4,.3,RED);
   cyl(.25,.6,1.1,1.2,1.15,.2,PLUM,0,10);box(.44,.5,.36,1.2,1.95,.2,IVORY,0);box(.36,.36,.36,1.2,2.4,.2,'#e8c9a8',0);cyl(.2,.22,.16,1.2,2.66,.2,GOLD,0,8)});
  for(const[x,z,ry]of[[-33,42,0],[-56,42,0],[-33,104.5,0],[-57,104,0],[33,42,0],[56.5,42,0]])topiary(x,z,ry);
  for(const x of[-30,0,30])at(x,0,103,0,()=>{for(const k of[-1,1]){box(.2,3,.2,0,1.5,k*2.3,IVORY,0)}box(.2,.2,4.8,0,3.1,0,IVORY,0);for(let i=0;i<9;i++){box(.34,.34,.34,0,3.25,-2.2+i*.55,i%2?RED:'#2f6a35',0)}for(const k of[-1,1])for(let i=0;i<5;i++)box(.3,.3,.3,0,.5+i*.6,k*2.3,i%2?'#2f6a35':RED,0)});
  at(52,0,58,0,()=>{box(2,.12,10,0,1,0,IVORY,0);box(2.1,.5,10.1,0,.72,0,'#cfe1e6',0);for(const sx of[-1,1])for(const sz of[-4.6,4.6])box(.14,.9,.14,sx*.8,.45,sz,'#55361f',0);
   for(let i=0;i<9;i++){const z=-4.2+i*1.05,cols=['#2f5a62',RED,GOLD,PINK,PLUM];cyl(.13,.09,.14,(i%2?-.45:.45),1.13,z,cols[i%5],0,8);cyl(.2,.2,.03,(i%2?-.45:.45),1.07,z,IVORY,0,10)}
   for(const z of[-3,0,3]){cyl(.26,.3,.34,0,1.23,z,z?'#2f5a62':RED,0,10);box(.3,.08,.08,.36,1.26,z,z?'#2f5a62':RED,0);cyl(.06,.06,.08,0,1.44,z,GOLD,0,6)}
   cyl(.45,.45,.06,0,1.1,1.5,IVORY,0,12);cyl(.3,.3,.3,0,1.28,1.5,PINK,0,12);cyl(.2,.2,.2,0,1.53,1.5,IVORY,0,12);box(.08,.08,.08,0,1.68,1.5,RED,0);
   const chair=(x,z,ry,c)=>at(x,0,z,ry,()=>{box(.6,.1,.6,0,.55,0,c,0);box(.6,.9,.1,0,1.05,-.25,c,0);for(const a of[-1,1])for(const d of[-1,1])box(.08,.55,.08,a*.24,.27,d*.24,'#55361f',0)});
   const cc=[RED,'#2f5a62',GOLD,PLUM,'#3f7a3a'];for(let i=0;i<5;i++){chair(-1.7,-4+i*2,1.57,cc[i]);chair(1.7,-4+i*2,-1.57,cc[(i+2)%5])}at(0,0,-5.9,0,()=>{box(.9,.12,.8,0,.6,0,RED,0);box(.9,1.6,.14,0,1.4,-.35,RED,0);box(.14,.5,.8,-.45,.9,0,RED,0);box(.14,.5,.8,.45,.9,0,RED,0)});
   person(0,.25,-5.7,0,{leg:'#3a3a3a',coat:'#3f7a3a',hat:()=>{cyl(.42,.42,.06,0,1.86,0,'#2f5a62',0,12);cyl(.3,.26,.6,0,2.18,0,'#2f5a62',0,12);cyl(.31,.27,.14,0,1.98,0,GOLD,0,12);box(.2,.26,.02,.2,2.14,.25,IVORY,0);box(.3,.16,.1,0,1.42,.2,PINK,0)}});
   person(1.7,.2,-2,-1.57,{leg:'#6b4a2e',coat:'#8a4a32',skin:'#b98a52',hat:()=>{box(.1,.6,.06,-.12,2.1,0,'#b98a52',0);box(.1,.5,.06,.14,2.02,0,'#b98a52',0);box(.1,.1,.08,0,1.6,.2,PINK,0)}});
   cyl(.3,.34,.4,-.2,1.26,-1.6,IVORY,0,10);box(.24,.2,.24,-.2,1.52,-1.6,'#b9ab8a',0);box(.06,.14,.03,-.28,1.68,-1.6,'#b9ab8a',0);box(.06,.14,.03,-.12,1.68,-1.6,'#b9ab8a',0)});
  mushroom(36,78,2.6,RED);mushroom(40,82,1.5,'#2f5a62');mushroom(34,84,1.1,GOLD);mushroom(38,74,.9,PLUM);mushroom(54,76,1.8,RED);mushroom(52,70,1,'#2f5a62');
  at(36,5.75,78,.6,()=>{for(let i=0;i<5;i++)put(CUR,new T.SphereGeometry(.34-i*.02,8,6),i%2?'#3f8fa8':'#2f6f8a',0,-.6+i*.32,.3+(i>3?.55:0),0,0,0,0);box(.1,.1,.06,.72,.98,.24,BLACK,0);box(.1,.1,.06,.72,.98,-.02,BLACK,0);cyl(.16,.2,.4,1.3,.2,.5,GOLD,0,8);cyl(.03,.03,.5,1.3,.6,.5,GOLD,0,6);box(.5,.04,.04,1.05,.75,.4,RED,0)});
  at(51,0,102,0,()=>{cyl(.9,1.4,7,0,3.5,0,'#55361f',0,10);for(const[a,l]of[[.3,3.6],[2.2,3],[4.1,3.4]])at(0,5.4,0,a,()=>box(l,.4,.4,l/2,0,0,'#55361f',0));put(CUR,new T.SphereGeometry(4.2,10,8),'#2f6a35',0,0,8.6,0,0,0,0);put(CUR,new T.SphereGeometry(2.8,9,7),'#3f7a3a',0,2.6,7.2,1,0,0,0);put(CUR,new T.SphereGeometry(2.6,9,7),'#3f7a3a',0,-2.4,7.4,-1.4,0,0,0);for(const a of[2.6,3.3,4,4.7])at(0,0,0,a,()=>box(3,.5,.5,1.6,.2,0,'#55361f',0))});
  at(HX,0,HZ,0,()=>{for(let i=0;i<14;i++){const a=i/14*Math.PI*2;at(Math.cos(a)*2.3,0,Math.sin(a)*2.3,-a,()=>box(.9,.5+((i*7)%4)*.12,1.1,0,.2,0,i%2?'#6b5a44':'#7d6a50',0))}cyl(1.95,1.95,.05,0,-.07,0,'#050406',0,18);for(let i=0;i<6;i++){const a=i*1.05+.4;box(.3,.26,.3,Math.cos(a)*2.9,.13,Math.sin(a)*2.9,i%2?RED:IVORY,0)}});
  at(43.6,0,95.4,.7,()=>{box(.14,1.6,.14,0,.8,0,'#55361f',0)});
 });return new T.Mesh(geoOf(b,true),toon({batch:1,out:1}))}
function under(){const b=new Batch(),y=RY,S=RS,wall='#e9dcc0',wood='#6b4a2e';into(b,()=>{
  for(let i=0;i<12;i++)for(let j=0;j<12;j++)box(1,.2,1,HX-S+.5+i,y-.1,HZ-S+.5+j,(i+j)%2?BLACK:IVORY,0);
  for(const[dx,dz,w,d]of[[0,-S-.15,2*S+.6,.3],[0,S+.15,2*S+.6,.3],[S+.15,0,.3,2*S]]){box(w,RH,d,HX+dx,y+RH/2,HZ+dz,wall,0);box(w>1?w:.36,1,d>1?d:.36,HX+dx*(1-.012),y+.5,HZ+dz*(1-.012),'#2f5a62',0)}
  const wp=(z0,z1,y0,y1)=>{box(.3,y1-y0,z1-z0,HX-S-.15,y+(y0+y1)/2,(z0+z1)/2,wall,0);if(y0<1)box(.36,1-y0,z1-z0,HX-(S+.15)*.988,y+(y0+1)/2,(z0+z1)/2,'#2f5a62',0)};wp(HZ-S,DZ-.2,0,RH);wp(DZ+.2,HZ+S,0,RH);wp(DZ-.2,DZ+.2,.46,RH);
  for(const[dx,dz,w,d]of[[-4,0,4,12],[4,0,4,12],[0,-4,4,4],[0,4,4,4]])box(w,.3,d,HX+dx,y+RH+.15,HZ+dz,'#d9cdb0',0);
  const DC=[RED,'#2f5a62','#3f7a3a',PLUM,GOLD,'#8a4a32','#27333a'];let n=0;
  const door=(x,z,ry)=>at(x,y,z,ry,()=>{const c=DC[n++%DC.length];box(1.5,2.9,.1,0,1.45,.05,wood,0);box(1.2,2.6,.1,0,1.36,.1,c,0);box(.9,.9,.04,0,2,.16,wood,0);box(.9,.9,.04,0,.8,.16,wood,0);cyl(.07,.07,.1,.44,1.35,.18,GOLD,0,8);box(.08,.14,.03,.44,1.1,.17,BLACK,0)});
  for(const dx of[-4,-1.3,1.4,4.1]){door(HX+dx,HZ-S,0);door(HX+dx,HZ+S,Math.PI)}for(const dz of[-4,-1,2,4.4])door(HX+S,HZ+dz,-Math.PI/2);for(const dz of[-4.2,-1.2])door(HX-S,HZ+dz,Math.PI/2);
  for(const[dx,dz]of[[-3,-3],[3,-3],[-3,3],[3,3]]){box(.05,1.1,.05,HX+dx,y+RH-.55,HZ+dz,BLACK,0);cyl(.3,.16,.36,HX+dx,y+RH-1.2,HZ+dz,'#ffd27a',0,8)}
  at(TX,y,TZ,0,()=>{put(CUR,new T.TorusGeometry(1,.03,6,28),'#8fc6d2',0,0,1.06,0,Math.PI/2,0,0);for(let i=0;i<3;i++){const a=i*2.094+1.05;at(Math.cos(a)*.8,0,Math.sin(a)*.8,-a,()=>{box(.05,1.04,.05,0,.52,0,'#a9d6df',0);box(.12,.03,.12,0,.015,0,'#8fc6d2',0)})}
   const cx=CAKE[0],cz=CAKE[1];box(.5,.06,.4,cx,.03,cz,'#cfe1e6',0);box(.32,.16,.26,cx,.14,cz,'#e9b7c4',0);box(.34,.04,.28,cx,.24,cz,IVORY,0)});
  at(DX,y,DZ,Math.PI/2,()=>{for(const k of[-1,1])box(.07,.53,.09,k*.235,.265,.03,wood,0);box(.54,.07,.09,0,.495,.03,wood,0);
   box(.1,1.9,.1,-1.1,2.05,.1,GOLD,0);box(2.5,.08,.08,0,2.96,.1,GOLD,0);for(let i=0;i<5;i++)box(.2,1.9,.08,-1+i*.17,2,.12,i%2?RED:'#8a2a20',0);for(let i=0;i<3;i++)box(.2,1.9,.08,.7+i*.17,2,.12,i%2?RED:'#8a2a20',0);
   for(let i=0;i<Math.round(TL/.2);i++)for(const j of[0,1])box(.2,.05,.2,-.1+j*.2,-.021,-.1-i*.2,(i+j)%2?RED:IVORY,0);
   const A=new T.Color('#4a3a30'),Bc=new T.Color('#fff1c4'),N=9,z0=-.4,len=(TL-.4)/N;
   for(let i=0;i<N;i++){const c='#'+A.clone().lerp(Bc,Math.pow(i/(N-1),1.5)).getHexString(),zc=z0-len*(i+.5);for(const k of[-1,1])box(.08,.5,len,k*.24,.25,zc,c,0);box(.56,.06,len,0,.49,zc,c,0);if(i)for(const k of[-1,1])box(.03,.46,.03,k*.185,.23,z0-len*i,wood,0)}});
  at(HX,y,HZ,0,()=>{cyl(1.5,1.9,.3,0,.15,0,'#8a6a3e',0,12);for(let i=0;i<16;i++){const a=i*1.3,r=.3+(i%5)*.3;at(Math.cos(a)*r,.3,Math.sin(a)*r,a,()=>box(.9,.06,.1,0,.03+(i%3)*.05,0,i%2?'#6b4a2e':'#a8763e',0))}for(let i=0;i<10;i++){const a=i*2.1;box(.26,.03,.2,Math.cos(a)*1.1,.33,Math.sin(a)*1.1,i%2?'#b5533c':'#d9a441',0)}});
  const sw='#4a3526',h0=y+RH+.3,h1=-.1,hh=h1-h0,ym=(h0+h1)/2,q=2.05;
  for(const[dx,dz,w,d]of[[0,-q,4.4,.3],[0,q,4.4,.3],[q,0,.3,4.4],[-q,0,.3,4.4]])box(w,hh,d,HX+dx,ym,HZ+dz,sw,0);
  const BK=['#a63a2a','#2f5a62','#d9a441','#5e1150','#3f6f73','#efe2c4','#6b7f4a'];let k=0;
  for(let yy=h0+2;yy<h1-3;yy+=3.1){for(let s=0;s<4;s++){const kind=(k+++s)%5;at(HX,yy,HZ,s*Math.PI/2,()=>{const z=-q+.16;
    if(kind===0||kind===3){box(2.4,2.2,.3,0,0,z+.1,wood,0);for(let r=0;r<3;r++)for(let i=0;i<9;i++){const bh=.42+((i*5+r*3+k)%4)*.05;box(.2,bh,.2,-.88+i*.22,-.72+r*.7+bh/2-.2,z+.22,BK[(i+r+k)%7],0)}}
    else if(kind===1){box(1.9,1.4,.06,0,0,z+.04,'#efe2c4',0);box(2.05,.1,.1,0,.74,z+.06,wood,0);box(2.05,.1,.1,0,-.74,z+.06,wood,0);box(.7,.4,.02,-.3,.2,z+.08,'#9bc48a',0);box(.4,.5,.02,.5,-.2,z+.08,'#9bc48a',0);box(.3,.2,.02,.1,-.4,z+.08,'#d9c39a',0)}
    else if(kind===2){box(1.2,1.5,.1,0,0,z+.05,GOLD,0);box(1,1.3,.04,0,0,z+.1,'#2f5a62',0);box(.4,.5,.02,0,-.1,z+.13,'#e8c9a8',0);cyl(.5,.5,.1,1.5,0,z+.06,IVORY,0,12);box(.04,.34,.02,1.5,.14,z+.13,BLACK,0);box(.22,.04,.02,1.6,0,z+.13,BLACK,0)}
    else{box(1.6,.08,.4,0,-.4,z+.2,wood,0);cyl(.16,.16,.34,-.4,-.19,z+.2,'#e08a2c',0,8);cyl(.17,.17,.05,-.4,0,z+.2,IVORY,0,8);cyl(.14,.14,.3,.1,-.21,z+.2,'#b5533c',0,8);cyl(.12,.16,.3,.5,-.21,z+.2,'#3f7a3a',0,8);box(.24,.3,.24,-.9,1,z+.2,'#ffd27a',0)}})}}
 });return new T.Mesh(geoOf(b,true),toon({batch:1}))}
function exitDoor(){const b=new Batch(),gx=EX[0],gz=EX[1],gy=L.landH(gx,gz);W.exit=[gx,gy,gz];(L.walkS=L.walkS||[]).push({cx:gx+3.6,cz:gz,c:1,s:0,hl:4.5,hw:4.5,ya:gy,yb:gy});into(b,()=>at(gx,gy,gz,Math.PI/2,()=>{box(9,6,9,0,-3.004,3.6,'#a89a7a',0);for(const k of[-1,1])box(.4,.5,9,k*4.3,.25,3.6,'#8d8672',0);
  for(const[x,h,w]of[[-1.6,2.6,2.2],[1.5,2.2,2],[0,3.4,2.6],[-3,1.5,1.8],[2.9,1.3,1.6]])put(CUR,new T.DodecahedronGeometry(w,0),'#8d8672',0,x,h*.4,-1.6,0,x,0);
  box(.72,.66,.1,0,.33,.05,'#6b4a2e',0);box(.42,.5,.08,0,.25,.1,'#5aa04a',0);cyl(.03,.03,.04,.14,.26,.15,GOLD,0,6);
  for(let i=0;i<6;i++)box(.5,.05,.5,(i%2?.12:-.12),.03,.6+i*.6,i%2?RED:IVORY,0);
  box(.14,2.5,.14,1.5,1.25,6.4,'#55361f',0);box(2.5,1.2,.08,1.5,1.9,6.34,'#55361f',0);mushroom(-1.4,1.6,.5,RED);mushroom(-2,2.6,.3,GOLD)}));
 return new T.Mesh(geoOf(b,true),toon({batch:1,out:1}))}
function rabbitGeo(coat){const b=new Batch();into(b,()=>{for(const k of[-1,1]){box(.16,.3,.2,k*.13,.15,0,IVORY,0);box(.17,.1,.42,k*.13,.05,.1,IVORY,0);box(.09,.56,.05,k*.1,1.6,-.04,IVORY,0);box(.05,.4,.02,k*.1,1.6,-.012,PINK,0);box(.06,.07,.02,k*.1,1.16,.21,'#d2456a',0)}
  box(.5,.56,.4,0,.6,0,IVORY,0);box(.54,.42,.44,0,.62,0,coat,0);box(.2,.4,.02,0,.62,.225,IVORY,0);for(let i=0;i<3;i++)box(.05,.05,.02,0,.48+i*.13,.24,GOLD,0);box(.22,.1,.06,0,.86,.22,BLACK,0);box(.58,.5,.3,0,.64,-.09,'#27333a',0);
  box(.42,.38,.4,0,1.12,0,IVORY,0);box(.1,.06,.04,0,1.08,.21,PINK,0);box(.14,.14,.14,0,.42,-.26,IVORY,0);box(.12,.4,.12,-.33,.68,.04,'#27333a',0);cyl(.09,.09,.03,-.33,.46,.14,GOLD,0,8)});return geoOf(b,true)}
function leafGeo(){const b=new Batch();into(b,()=>{box(.4,.46,.04,.2,.23,0,'#5aa04a',0);box(.3,.16,.012,.2,.33,.024,'#a7d8ee',0);box(.34,.03,.012,.2,.1,.024,'#3f7a3a',0);cyl(.025,.025,.03,.34,.21,.03,GOLD,0,6);box(.02,.04,.012,.34,.14,.024,BLACK,0)});return geoOf(b,true)}
function bottleGeo(){const b=new Batch();into(b,()=>{cyl(.07,.1,.26,0,.13,0,'#7fc4d6',0,10);cyl(.035,.05,.12,0,.32,0,'#7fc4d6',0,8);cyl(.045,.045,.05,0,.4,0,'#8a5a36',0,8);box(.16,.2,.01,0,.2,.105,IVORY,0)});return geoOf(b,true)}
function keyGeo(){const b=new Batch();into(b,()=>{box(.3,.03,.045,0,0,0,GOLD,0);put(CUR,new T.TorusGeometry(.07,.022,6,12),GOLD,0,-.22,0,0,Math.PI/2,0,0);box(.04,.03,.09,.12,0,.05,GOLD,0);box(.04,.03,.07,.05,0,.04,GOLD,0)});return geoOf(b,true)}
function glowTex(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');let gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#eaf8ff');gr.addColorStop(.62,'#fffbe0');gr.addColorStop(.63,'#9bd66a');gr.addColorStop(1,'#6fb84a');g.fillStyle=gr;g.fillRect(0,0,128,128);for(let i=0;i<14;i++){g.fillStyle=i%2?'#d2342a':'#ffffff';g.beginPath();g.arc(10+i*8.4,92+((i*7)%5)*6,3.2,0,7);g.fill()}gr=g.createRadialGradient(64,56,4,64,56,70);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.45,'rgba(255,252,220,.55)');gr.addColorStop(1,'rgba(255,250,210,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return new T.CanvasTexture(c)}
function resetRoom(){W.key='table';W.door='shut';W.doorA=Math.PI/2;W.big=0;W.peek=0;W.leaving=0;W.down=0;W.sz=1;W.cage.eye=1.6;W.pool=0;W.poolT=0;W.h=0;W.drain=0;W.swim=false;W.spx=null;W.sip=0;W.tinyT=0;if(W.pw)W.pw.visible=false;if(W.td)for(const d of W.td)d.visible=false;if(W.leaf)W.leaf.rotation.y=W.doorA;if(W.keyM)W.keyM.visible=true}
function poolMesh(){const m=new T.Mesh(new T.PlaneGeometry(2*RS,2*RS),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uC:{value:new T.Vector2(HX,HZ)},uR:{value:0},uT:{value:0},uA:{value:0}},vertexShader:'varying vec2 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'uniform vec2 uC;uniform float uR,uT,uA;varying vec2 vW;void main(){float d=distance(vW,uC);float a=smoothstep(uR,uR-.6,d);float r=.5+.5*sin(d*5.-uT*2.4);float w=.5+.5*sin(vW.x*3.1+uT*1.3)*sin(vW.y*2.7-uT*1.1);vec3 c=mix(vec3(.3,.62,.76),vec3(.82,.95,.98),r*.2+w*.16);gl_FragColor=vec4(c,a*uA*(.48+.12*r));}'}));m.rotation.x=-Math.PI/2;m.position.set(HX,RY,HZ);m.renderOrder=4;m.frustumCulled=false;m.visible=false;return m}
function pool(dt,F){const open=W.door==='open',crying=W.big>0;
 if(crying&&!open){if(W.pool<=0)W.pc=[F.x,F.z];W.pool=Math.min(1,W.pool+dt/4.2);W.poolT=75;W.drain=0}
 else if(W.pool>0){if(open||W.poolT<=0){if(!W.drain){W.drain=1;if(!open&&W.noteT<=0)note('The pool of tears soaks away between the tiles.',4)}W.pool=Math.max(0,W.pool-dt/(open?3.5:5))}else W.poolT-=dt}
 const p=W.pool;W.h=PD*p*Math.sqrt(p);const m=W.pw,u=m.material.uniforms;m.visible=p>.002;if(m.visible){m.position.y=RY+.012+W.h;u.uC.value.set(W.pc[0],W.pc[1]);u.uR.value=.8+p*19;u.uT.value+=dt;u.uA.value=Math.min(1,p*5)}
 const sy=Math.sin(F.yaw),cy=Math.cos(F.yaw);for(const d of W.td){if(!d.visible){if(!crying||Math.random()>dt*9)continue;const f=.5+Math.random()*1.1,sd=Math.random()*1.3-.65;d.position.set(F.x-sy*f+cy*sd,F.y-.2-Math.random()*.3,F.z-cy*f-sy*sd);d.userData.v=0;d.visible=true}d.userData.v+=14*dt;d.position.y-=d.userData.v*dt;if(d.position.y<RY+W.h)d.visible=false}}
const HV=[new T.Vector3(),new T.Vector3(),new T.Vector3(),new T.Vector3(),new T.Vector3()];
function hands(dt,F){const s=F.small||1,sy=Math.sin(F.yaw),cy=Math.cos(F.yaw),sp=Math.sin(F.pitch),cp=Math.cos(F.pitch),f=HV[0].set(-sy*cp,sp,-cy*cp),r=HV[1].set(cy,0,-sy),u=HV[2].set(sy*sp,cp,cy*sp),eye=HV[3].set(F.x,F.y,F.z),k=W.kg,b=W.botM;
 if(W.key==='held'){k.position.copy(eye).addScaledVector(f,.5*s).addScaledVector(r,.3*s).addScaledVector(u,-.2*s);k.scale.setScalar(s*.6);k.rotation.set(1.1,F.yaw+.35,0)}else{k.position.set(TX+KEY[0],RY+1.102,TZ+KEY[1]);k.scale.setScalar(1);k.rotation.set(0,.5,0)}
 if(W.sip>0){W.sip-=dt;const t=1.9-W.sip,a=Math.min(1,t/.4)*Math.min(1,Math.max(0,W.sip)/.3);b.position.set(TX+BOT[0],RY+1.09,TZ+BOT[1]).lerp(HV[4].copy(eye).addScaledVector(f,.52).addScaledVector(u,.02),a);b.rotation.set(a*1.75,F.yaw,0);if(W.sip<=0){W.sip=0;F.lock=false;drunk()}}else{b.position.set(TX+BOT[0],RY+1.09,TZ+BOT[1]);b.rotation.set(0,0,0)}}
function armGeo(){const b=new Batch();into(b,()=>{box(.12,.4,.12,0,-.2,0,'#27333a',0);box(.11,.1,.11,0,-.44,0,IVORY,0)});return geoOf(b,true)}
function note(t,s){if(!W.el)return;W.el.textContent=t;W.el.classList.add('on');W.noteT=s||5}
function fade(fn){const f=W.fd;if(!f){fn();return}f.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>f.classList.remove('on'),350)},420)}
function ui(){const F=L.fly;if(!F||!F.ui||W.el)return;const css=document.createElement('style');css.textContent='#flyui .wnote{position:absolute;left:50%;top:calc(110px + env(safe-area-inset-top));transform:translateX(-50%);width:max-content;max-width:min(520px,calc(100vw - 32px));background:rgba(15,42,51,.9);border:2px solid #d9a441;border-radius:12px;padding:10px 14px;font:600 15px Georgia,serif;color:#efe2c4;text-align:center;display:none}#flyui .wnote.on{display:block}@media (max-width:520px){#flyui .wnote{top:calc(128px + env(safe-area-inset-top))}}#flyui .wfade{position:absolute;inset:0;background:#07060a;opacity:0;transition:opacity .4s;pointer-events:none}#flyui .wfade.on{opacity:1}';document.head.appendChild(css);
 W.fd=document.createElement('div');W.fd.className='wfade';F.ui.insertBefore(W.fd,F.ui.firstChild);W.el=document.createElement('div');W.el.className='wnote';F.ui.appendChild(W.el)}
function ask(){const api=window.RUN&&window.RUN.api;if(!api||!api.read){W.pending='fall';return}api.read({what:'Do you want to follow the rabbit down the hole? Read to go down.',then:ok=>{if(ok){W.pending='fall';return 'The edge crumbles under your feet. Down you go, after the rabbit.'}return 'The hole stays too dark to climb into. Read it again, or try another book.'}})}
function startFall(){const F=L.fly;resetRoom();W.st='fall';W.fall=0;F.small=1;F.cage=W.cage;W.cage.y1=3;F.glide=null;F.lock=true;F.x=HX;F.z=HZ;F.y=1.2;F.pin=null;note('Down, down, down. Would the fall never come to an end?',6)}
function leave(){const F=L.fly,e=W.exit;fade(()=>{F.cage=null;F.small=SMALL;F.lock=false;F.x=e[0]+2.2;F.z=e[2];F.y=e[1]+.4;F.yaw=-1.3;F.pitch=.2;W.st='tiny';W.grow=5;note('You squeeze out through the side of the mountain. The port is down the road.',5)})}
function ctx(x,y,z){if(!W.ready)return null;const F=L.fly;
 if(W.st==='out'||W.st==='tiny'||W.st==='grow'){if(y<8&&y>-3&&Math.hypot(x-HX,z-HZ)<7)return{label:'Follow the rabbit down the hole',go:ask};return null}
 if(W.st!=='room'||W.peek>0||W.big>0||W.sip>0)return null;const s=F.small||1,sm=s<.5,open=W.door==='open',held=W.key==='held';if(s>1.2)return null;
 const dT=Math.hypot(x-TX,z-TZ),EAT={label:'Eat the cake marked EAT ME',go:eat};
 if(sm&&dT<1.7)return EAT;
 if(!sm&&dT<2.7){let b='',bd=9;for(const[k,o]of[['key',KEY],['bot',BOT],['cake',CAKE]]){if(k==='key'&&held)continue;const d=Math.hypot(x-TX-o[0],z-TZ-o[1]);if(d<bd){bd=d;b=k}}
  return b==='key'?{label:'Pick up the little golden key',go:take}:b==='bot'?{label:'Drink the bottle marked DRINK ME',go:drink}:EAT}
 if(x>=DX-.02&&Math.hypot(x-DX,z-DZ)<(sm?2.2:2.8)){
  if(!open)return held?{label:'Unlock the little door with the golden key',go:unlock}:{label:'Try the little door',go:()=>note(sm?'Locked. You need the little golden key, and it is still up on the glass table, far out of reach. Eat the cake under the table to grow back.':'A door about as tall as your hand, and it is locked. Perhaps the little golden key on the glass table fits it.',7)};
  return sm?{label:'Walk through the little door',go:()=>{F.x=DX+.14;F.z=DZ;F.yaw=Math.PI/2;F.pitch=0}}:{label:'Kneel and look through the little door',go:()=>{W.peek=5;F.lock=true;note('A passage no bigger than a rat hole, and at the end of it the loveliest garden you ever saw. You could not even get your head through. Drink from the bottle to shrink.',7)}}}
 return null}
function take(){W.key='held';chime([880,1320],.12);note('You take the little golden key. It is far too small for the big doors, so try the little one behind the curtain.',6)}
function unlock(){W.door='open';const sm=(L.fly.small||1)<.5,wet=W.pool>.3;note(sm?wet?'The key turns, the little door swings open, and the pool of tears rushes away down the passage. Follow it to the light.':'The key turns and the little door swings open. Walk down the passage to the light.':wet?'The key fits, and the pool of tears drains away through the little door. The passage is far too small for you, so kneel and look, then find a way to shrink.':'The key fits. The little door opens on a passage far too small for you, so kneel and look, then find a way to shrink.',7)}
function chime(fs,gap){if(!L.ac||!L.ac())return;fs.forEach((f,i)=>L.note(f,i*gap,.5,.5))}
function drink(){if(W.sip>0)return;W.sip=1.9;L.fly.lock=true;if(L.ac&&L.ac()){for(const t of[.5,.85,1.2]){L.note(170,t,.13,.7);L.noise(t,.13,420,160,.5,5)}L.noise(1.55,.3,1200,500,.12,1)}}
function drunk(){W.sz=SMALL;W.tinyT=90;chime([990,740,520,370],.16);const open=W.door==='open',held=W.key==='held';if(W.pool>.5&&!open){W.poolT=Math.max(W.poolT,60);note(held?'Wow, you are tiny, and splash! You are up to your chin in a pool of your own tears. Swim to the little door and use the golden key.':'Wow, you are tiny, and splash! You are swimming in a pool of your own tears. Hopefully that drink wears off, or swim to the cake under the table.',9);return}note(open?'Wow, you are tiny. Now you are the right size for the little door.':held?'Wow, you are tiny. Take the golden key to the little door.':'Wow, you are tiny. Hopefully that drink wears off. The key is still up on the glass table, and the cake under it says EAT ME.',8)}
function eat(){const s=L.fly.small||1;if(L.ac&&L.ac())for(const t of[0,.22,.44])L.noise(t,.1,900,300,.35,2);if(s<.5){W.sz=1;W.tinyT=0;chime([370,520,740,990],.16);note(W.key==='held'?'You grow back to your own size.':'You grow back to your own size. Now you can reach the golden key on the glass table.',6)}else{W.sz=BIG;W.big=5;note('Curiouser and curiouser! You open out like the largest telescope there ever was, until your head strikes the ceiling. Great tears roll down and splash on the floor.',5)}}
W.cage.fix=(F,sm,px)=>{if(W.st!=='room'||W.door!=='open'||sm>.3)return false;const x0=W.cage.x0+.35*sm+.05;if(!(px<x0-.0005||(F.x<x0&&Math.abs(F.z-DZ)<.11)))return false;F.z=Math.max(DZ-.1,Math.min(DZ+.1,F.z));F.x=Math.max(DX-TL+.3,F.x);if(F.x<DX-TL+.7&&!W.leaving){W.leaving=1;leave()}return true};
function stepRabbit(r,dt,F){const body=r.g;let tx,tz;
 if(r.st==='gone'){r.t-=dt;if(r.t<=0){r.i=Math.floor(Math.random()*5);r.next=r.i;r.x=U[r.i][0];r.z=U[r.i][1];r.st='walk';r.dir=1;r.stare=0;body.scale.setScalar(1)}else{body.scale.setScalar(.001);return}}
 if(r.st==='walk'&&F&&F.on&&W.st!=='fall'&&W.st!=='room'){const dx=r.x-F.x,dy=1-F.y,dz=r.z-F.z,d=Math.hypot(dx,dy,dz);if(d<30&&d>.5){const cp=Math.cos(F.pitch),dot=(-Math.sin(F.yaw)*cp*dx+Math.sin(F.pitch)*dy-Math.cos(F.yaw)*cp*dz)/d;r.stare=dot>.975?r.stare+dt:Math.max(0,r.stare-dt*2);if(r.stare>.9){r.st='wave';r.t=2.2;r.stare=0}}else r.stare=0}
 if(r.st==='wave'){r.t-=dt;if(F)r.yaw=Math.atan2(F.x-r.x,F.z-r.z);r.arm.rotation.z=2.5+Math.sin(r.t*12)*.5;body.position.set(r.x,0,r.z);body.rotation.y=r.yaw;if(r.t<=0){r.st='run';r.arm.rotation.z=0;if(F&&Math.hypot(F.x-r.x,F.z-r.z)<40)note('Oh dear! Oh dear! I shall be too late!',3)}return}
 if(r.st==='down'){r.t-=dt;const s=Math.max(.001,r.t/.6);body.scale.setScalar(s);body.position.y=-(1-s)*1.4;if(r.t<=0){r.st='gone';r.t=18+Math.random()*24}return}
 const run=r.st==='run',sp=run?7.5:1.25;
 if(run){if(r.i===8||r.i===9){tx=HX;tz=HZ}else{const n=r.i<8?r.i+1:r.i-1;tx=U[n][0];tz=U[n][1];r.next=n}}else{const n=Math.max(0,Math.min(U.length-1,r.i+r.dir));tx=U[n][0]+r.ox;tz=U[n][1]+r.oz;r.next=n}
 const dx=tx-r.x,dz=tz-r.z,d=Math.hypot(dx,dz);
 if(d<Math.max(.4,sp*dt)){if(run&&tx===HX&&tz===HZ){r.st='down';r.t=.6;return}r.i=r.next;if(!run){if(r.i===0||r.i===U.length-1||Math.random()<.2)r.dir=r.i===0?1:r.i===U.length-1?-1:-r.dir;r.ox=Math.random()*2-1;r.oz=Math.random()*2-1}}
 else{r.x+=dx/d*sp*dt;r.z+=dz/d*sp*dt;r.yaw=Math.atan2(dx,dz)}
 r.ph+=dt*(run?14:6);body.position.set(r.x,Math.abs(Math.sin(r.ph))*(run?.34:.1),r.z);body.rotation.y=r.yaw}
function build(){if(!L.landH||!L.port||!L.port.folk||!L.port.state)return false;
 const add=(m,cull)=>{m.frustumCulled=!!cull;m.visible=!!L.pd;scene.add(m);if(L.PANO)L.PANO.push(m);return m};
 add(lawn(),1);add(under(),1);add(exitDoor(),1);
 sign(['DRINK ME'],TX+BOT[0],RY+1.285,TZ+BOT[1]+.113,0,.15,.19,IVORY,BLACK,'bold 40px Georgia,serif');
 const cx=TX+CAKE[0],cz=TZ+CAKE[1],ef='bold 64px Georgia,serif',et=sign(['EAT ME'],cx,RY+.263,cz,0,.3,.24,IVORY,RED,'bold 60px Georgia,serif');et.rotation.x=-Math.PI/2;
 for(const k of[-1,1]){sign(['EAT ME'],cx,RY+.14,cz+k*.133,0,.3,.13,IVORY,RED,ef);sign(['EAT ME'],cx+k*.163,RY+.14,cz,Math.PI/2,.24,.13,IVORY,RED,ef)}
 {const g=new T.Mesh(new T.CylinderGeometry(1,1,.05,28),new T.MeshBasicMaterial({color:'#d8f3f7',transparent:true,opacity:.24,depthWrite:false}));g.position.set(TX,RY+1.06,TZ);g.renderOrder=5;add(g);
  const kg=new T.Group();W.keyM=new T.Mesh(keyGeo(),toon({batch:1}));W.keyM.frustumCulled=false;kg.add(W.keyM);kg.position.set(TX+KEY[0],RY+1.102,TZ+KEY[1]);kg.rotation.order='YXZ';kg.rotation.y=.5;add(kg);W.kg=kg;
  {const bg=new T.Group();bg.rotation.order='YXZ';bg.add(new T.Mesh(bottleGeo(),toon({batch:1})));bg.children[0].frustumCulled=false;add(bg);W.botM=bg;const gl=new T.Mesh(new T.CylinderGeometry(1,1,.03,28),new T.MeshBasicMaterial({color:'#bfe6f2',transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide}));gl.position.set(TX,RY+1.075,TZ);gl.renderOrder=3;add(gl)}
  W.leaf=add(new T.Mesh(leafGeo(),toon({batch:1})));W.leaf.position.set(DX+.03,RY,DZ+.2);W.leaf.rotation.y=Math.PI/2;
  {const pg=new T.Group();W.pw=poolMesh();pg.add(W.pw);W.td=[];const tg=new T.SphereGeometry(.07,8,6),tm=new T.MeshBasicMaterial({color:'#bfe6f2',transparent:true,opacity:.85});for(let i=0;i<12;i++){const d=new T.Mesh(tg,tm);d.scale.set(1,1.7,1);d.visible=false;d.frustumCulled=false;d.userData.v=0;pg.add(d);W.td.push(d)}add(pg,0)}
   const e=add(new T.Mesh(new T.PlaneGeometry(.5,.48),new T.MeshBasicMaterial({map:glowTex(),fog:false})));e.position.set(DX-TL,RY+.23,DZ);e.rotation.y=Math.PI/2}
 sign(['DOWN','the rabbit hole'],43.6,2,95.4,.7+Math.PI,1.6,.9,IVORY,BLACK,'bold 36px Georgia,serif');sign(['THIS WAY','THAT WAY'],-30,2.2,100.4,0,1.6,.9,IVORY,RED);sign(['THE QUEEN\'S','CROQUET GROUND'],-41,2.4,41,0,2.4,1,RED,IVORY,'bold 30px Georgia,serif');sign(['TEA PARTY','always six o\'clock'],41,2.4,41,0,2.4,1,'#2f5a62',IVORY,'bold 30px Georgia,serif');
 sign(['TO THE PORT','down the road'],W.exit[0]+6.26,W.exit[1]+1.9,W.exit[2]-1.5,Math.PI/2,2.3,1,IVORY,BLACK,'bold 38px Georgia,serif');
 for(const s of SIGNS)add(s);
 {const b=new Batch();into(b,()=>{at(0,0,0,0,()=>{for(let i=0;i<5;i++)put(CUR,new T.SphereGeometry(.3,8,6),i%2?PLUM:'#c05a9a',0,-.7+i*.3,0,0,0,0,0);put(CUR,new T.SphereGeometry(.36,8,6),'#c05a9a',0,.85,.2,0,0,0,0);box(.12,.2,.08,.72,.54,0,PLUM,0);box(.12,.2,.08,.98,.54,0,PLUM,0);box(.1,.7,.1,-.9,.3,0,PLUM,0);box(.4,.1,.04,.85,.14,.34,IVORY,0)})});W.cat=add(new T.Mesh(geoOf(b,true),toon({batch:1,out:1})));W.cat.position.set(52.4,5.85,104.2);W.cat.rotation.y=-2.2}
 for(let i=0;i<5;i++){const g=new T.Group(),m=new T.Mesh(rabbitGeo(COATS[i]),toon({batch:1,out:1})),arm=new T.Mesh(armGeo(),toon({batch:1,out:1}));m.frustumCulled=arm.frustumCulled=false;arm.position.set(.33,.88,.04);g.add(m);g.add(arm);add(g);const s=[0,3,6,9,12][i];W.rab.push({g,arm,i:s,next:s,x:U[s][0],z:U[s][1],yaw:0,dir:i%2?1:-1,st:'walk',t:0,ph:i,stare:0,ox:0,oz:0})}
 Object.assign(L.port.folk,FOLK);const tk=L.port.state.talkers||(L.port.state.talkers=[]);
 tk.push({x:-53.2,y:.6,z:71.6,talk:'queen',sc:1.3},{x:52,y:.25,z:52.3,talk:'hatter',sc:1},{x:36,y:5.6,z:78,talk:'caterpillar',sc:.6},{x:52.4,y:4.6,z:104.2,talk:'cheshire',sc:.5},{x:-37.6,y:0,z:49.4,talk:'twospade',sc:1});
 (L.flyCtx=L.flyCtx||[]).push(ctx);W.ready=true;return true}
W.area=(x,y,z)=>{if(L.fly&&L.fly.cage===W.cage)return W.st==='fall'?'Down the rabbit hole':x<DX-.05?'The little passage':W.swim?'The pool of tears':'The hall of doors';if(y<12&&y>-2&&z>38&&z<108&&Math.abs(x)<59&&(Math.abs(x)>29||z>99.5))return x<-29?'The Queen\'s croquet ground':x>29?'The mad tea party':'The rose walk';return null};
W.zone=()=>{const F=L.fly;return !!(F&&F.on&&W.area(F.x,F.y,F.z))};
W.step=function(dt){if(!W.ready){if(L.pd)build();return}const F=L.fly;ui();
 if(W.noteT>0){W.noteT-=dt;if(W.noteT<=0&&W.el)W.el.classList.remove('on')}
 for(const r of W.rab)stepRabbit(r,dt,F);
 if(W.cat){W.catT+=dt;W.cat.visible=!!L.pd&&(W.catT%16)<10}
 if(!F||!F.on)return;
 if(W.pending==='fall'&&!(L.qKind&&L.qKind())){W.pending=null;startFall()}
 if(W.st==='fall'){W.fall=Math.min(1,W.fall+dt/7.5);const t=W.fall,e=t*t*(3-2*t);F.x=HX+Math.sin(t*9)*.25;F.z=HZ+Math.cos(t*7)*.25;F.y=1.2+(RY+1.75-1.2)*e;F.yaw+=dt*.5;F.pitch=-.5*(1-e);if(t>=1){W.st='room';F.lock=false;W.cage.y1=RY+RH;W.sz=1;note('Thump. You land on a heap of sticks and dry leaves, in a long low hall of locked doors. A little golden key lies on the glass table.',7)}return}
 if(W.st==='room'){if(F.cage!==W.cage||Math.hypot(F.x-HX,F.z-HZ)>30||(F.glide&&!F.cage)){F.cage=null;F.small=1;F.lock=false;W.st='out';return}
  W.keyM.visible=W.door!=='open';hands(dt,F);if(W.sip>0)return;
  if(W.tinyT>0&&W.sz<.5&&W.door!=='open'){W.tinyT-=dt;if(W.tinyT<=0){W.sz=1;chime([370,520,740,990],.16);note(W.key==='held'?'The drink wears off and you shoot back up to your own size.':'The drink wears off and you shoot back up to your own size. Now you can reach the golden key on the glass table.',6)}}
W.doorA+=((W.door==='open'?.2:Math.PI/2)-W.doorA)*Math.min(1,dt*3);W.leaf.rotation.y=W.doorA;pool(dt,F);
  if(W.peek>0){W.peek-=dt;const k=Math.min(1,dt*4);let d=Math.PI/2-F.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));W.cage.eye+=(.24-W.cage.eye)*k;F.x+=(DX+.45-F.x)*k;F.z+=(DZ-F.z)*k;F.yaw+=d*k;F.pitch-=F.pitch*k;F.y=RY+W.cage.eye;if(W.peek<=0)F.lock=false;return}
  if(W.cage.eye<1.6)W.cage.eye=Math.min(1.6,W.cage.eye+dt*2.5);
  if(W.big>0){W.big-=dt;if(W.big<=0){W.sz=1;note(W.pool>.5?'The cake wears off and you settle back to your own size, ankle deep in a pool of your own tears. To get smaller, drink from the bottle.':W.door==='open'?'The cake wears off and you settle back to your own size. Your tears have run away down the little passage.':'The cake wears off, and you settle back to your own size. To get smaller, drink from the bottle.',6)}}
  const s=F.small||1,to=W.sz||1;if(Math.abs(s-to)>.004){const n=s+(to-s)*Math.min(1,dt*1.3);F.small=Math.abs(n-to)<.006?to:n}
  if(F.small>1.003){F.y=Math.min(F.y,RY+1.6*F.small+.05);W.down=1}else if(W.down){F.y=Math.min(F.y,RY+1.65);W.down=0}
   {const sc=F.small||1,deep=sc<.5&&W.h+.05>1.6*sc;W.swim=deep;if(deep){W.swT=(W.swT||0)+dt;const ey=(W.h+.05+Math.sin(W.swT*2.6)*.008)/sc;if(ey>1.6){W.cage.eye=ey;F.y=RY+ey*sc}
     if(W.spx!=null){F.x=W.spx+(F.x-W.spx)*.62;F.z=W.spz+(F.z-W.spz)*.62}const dx=DX+.7-F.x,dz=DZ-F.z,d=Math.hypot(dx,dz);if(d>.6){F.x+=dx/d*.16*dt;F.z+=dz/d*.16*dt}W.spx=F.x;W.spz=F.z}else{W.spx=null;if(W.cage.eye>1.6)W.cage.eye=1.6}}return}
 if(W.st==='tiny'){F.small=SMALL;W.grow-=dt;if(W.grow<=0){W.st='grow';note('You are your own size again.',4)}return}
 if(W.st==='grow'){const s=(F.small||1)+dt*.6;if(s>=1){F.small=1;W.st='out'}else F.small=s}};
})();
