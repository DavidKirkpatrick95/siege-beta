(function(){
const L=window.LIB,T=window.THREE;if(!L||!T)return;
const HX=47,HZ=98,RY=-46,RS=6,RH=5,EX=[161,58],SMALL=.14;
const RED='#a63a2a',IVORY='#f4ecd8',BLACK='#1c1a1c',GOLD='#d9a441',PINK='#f0a6b8',PLUM='#5e1150';
const U=[[-44,44],[-50,58],[-38,72],[-48,88],[-44,102],[-22,103],[0,103],[22,103],[44,102],[50,86],[38,72],[50,58],[44,44]];
const COATS=['#a63a2a','#2f5a62','#3f7a3a','#5e1150','#d9a441'];
const W={ready:false,rab:[],st:'out',fall:0,grow:0,pending:null,noteT:0,cat:null,catT:0,cage:{x0:HX-RS,x1:HX+RS,z0:HZ-RS,z1:HZ+RS,y0:RY,y1:3,eye:1.6}};L.wonder=W;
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
  for(const[dx,dz,w,d]of[[0,-S-.15,2*S+.6,.3],[0,S+.15,2*S+.6,.3],[S+.15,0,.3,2*S],[-S-.15,0,.3,2*S]]){box(w,RH,d,HX+dx,y+RH/2,HZ+dz,wall,0);box(w>1?w:.36,1,d>1?d:.36,HX+dx*(1-.012),y+.5,HZ+dz*(1-.012),'#2f5a62',0)}
  for(const[dx,dz,w,d]of[[-4,0,4,12],[4,0,4,12],[0,-4,4,4],[0,4,4,4]])box(w,.3,d,HX+dx,y+RH+.15,HZ+dz,'#d9cdb0',0);
  const DC=[RED,'#2f5a62','#3f7a3a',PLUM,GOLD,'#8a4a32','#27333a'];let n=0;
  const door=(x,z,ry)=>at(x,y,z,ry,()=>{const c=DC[n++%DC.length];box(1.5,2.9,.1,0,1.45,.05,wood,0);box(1.2,2.6,.1,0,1.36,.1,c,0);box(.9,.9,.04,0,2,.16,wood,0);box(.9,.9,.04,0,.8,.16,wood,0);cyl(.07,.07,.1,.44,1.35,.18,GOLD,0,8);box(.08,.14,.03,.44,1.1,.17,BLACK,0)});
  for(const dx of[-4,-1.3,1.4,4.1]){door(HX+dx,HZ-S,0);door(HX+dx,HZ+S,Math.PI)}for(const dz of[-4,-1,2,4.4])door(HX+S,HZ+dz,-Math.PI/2);for(const dz of[-4.2,-1.2])door(HX-S,HZ+dz,Math.PI/2);
  for(const[dx,dz]of[[-3,-3],[3,-3],[-3,3],[3,3]]){box(.05,1.1,.05,HX+dx,y+RH-.55,HZ+dz,BLACK,0);cyl(.3,.16,.36,HX+dx,y+RH-1.2,HZ+dz,'#ffd27a',0,8)}
  at(HX-2.5,y,HZ-2.5,0,()=>{cyl(1,1,.06,0,1.05,0,'#bfe3ea',0,16);cyl(.94,.94,.02,0,1.09,0,'#e6f6f8',0,16);for(let i=0;i<3;i++){const a=i*2.094;at(Math.cos(a)*.75,0,Math.sin(a)*.75,-a,()=>box(.07,1.04,.07,0,.52,0,'#bfe3ea',0))}
   cyl(.07,.1,.26,.2,1.23,.1,'#7fc4d6',0,10);cyl(.035,.05,.12,.2,1.42,.1,'#7fc4d6',0,8);cyl(.045,.045,.05,.2,1.5,.1,'#8a5a36',0,8);box(.16,.2,.01,.2,1.3,.21,IVORY,0);
   box(.3,.03,.04,-.3,1.115,-.2,GOLD,0);cyl(.07,.07,.03,-.5,1.115,-.2,GOLD,0,8);box(.04,.03,.1,-.2,1.115,-.15,GOLD,0);
   box(.5,.06,.4,.2,.03,.5,'#cfe1e6',0);box(.32,.16,.26,.2,.14,.5,'#e9b7c4',0);box(.34,.04,.28,.2,.24,.5,IVORY,0)});
  at(HX-S,y,HZ+3.4,Math.PI/2,()=>{box(.7,.62,.08,0,.31,.04,wood,0);box(.4,.46,.06,0,.23,.09,'#5aa04a',0);box(.36,.2,.02,0,.33,.125,'#a7d8ee',0);cyl(.03,.03,.04,.14,.24,.13,GOLD,0,6);
   box(.1,1.9,.1,-1.1,2.05,.18,GOLD,0);box(2.5,.08,.08,0,2.96,.18,GOLD,0);for(let i=0;i<5;i++)box(.2,1.9,.08,-1+i*.17,2,.2,i%2?RED:'#8a2a20',0);for(let i=0;i<3;i++)box(.2,1.9,.08,.7+i*.17,2,.2,i%2?RED:'#8a2a20',0)});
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
  box(.12,2.4,.12,1.6,1.2,2.4,'#55361f',0);mushroom(-1.4,1.6,.5,RED);mushroom(-2,2.6,.3,GOLD)}));
 return new T.Mesh(geoOf(b,true),toon({batch:1,out:1}))}
function rabbitGeo(coat){const b=new Batch();into(b,()=>{for(const k of[-1,1]){box(.16,.3,.2,k*.13,.15,0,IVORY,0);box(.17,.1,.42,k*.13,.05,.1,IVORY,0);box(.09,.56,.05,k*.1,1.6,-.04,IVORY,0);box(.05,.4,.02,k*.1,1.6,-.012,PINK,0);box(.06,.07,.02,k*.1,1.16,.21,'#d2456a',0)}
  box(.5,.56,.4,0,.6,0,IVORY,0);box(.54,.42,.44,0,.62,0,coat,0);box(.2,.4,.02,0,.62,.225,IVORY,0);for(let i=0;i<3;i++)box(.05,.05,.02,0,.48+i*.13,.24,GOLD,0);box(.22,.1,.06,0,.86,.22,BLACK,0);box(.58,.5,.3,0,.64,-.09,'#27333a',0);
  box(.42,.38,.4,0,1.12,0,IVORY,0);box(.1,.06,.04,0,1.08,.21,PINK,0);box(.14,.14,.14,0,.42,-.26,IVORY,0);box(.12,.4,.12,-.33,.68,.04,'#27333a',0);cyl(.09,.09,.03,-.33,.46,.14,GOLD,0,8)});return geoOf(b,true)}
function armGeo(){const b=new Batch();into(b,()=>{box(.12,.4,.12,0,-.2,0,'#27333a',0);box(.11,.1,.11,0,-.44,0,IVORY,0)});return geoOf(b,true)}
function note(t,s){if(!W.el)return;W.el.textContent=t;W.el.classList.add('on');W.noteT=s||5}
function fade(fn){const f=W.fd;if(!f){fn();return}f.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>f.classList.remove('on'),350)},420)}
function ui(){const F=L.fly;if(!F||!F.ui||W.el)return;const css=document.createElement('style');css.textContent='#flyui .wnote{position:absolute;left:50%;top:calc(110px + env(safe-area-inset-top));transform:translateX(-50%);width:max-content;max-width:min(520px,calc(100vw - 32px));background:rgba(15,42,51,.9);border:2px solid #d9a441;border-radius:12px;padding:10px 14px;font:600 15px Georgia,serif;color:#efe2c4;text-align:center;display:none}#flyui .wnote.on{display:block}@media (max-width:520px){#flyui .wnote{top:calc(128px + env(safe-area-inset-top))}}#flyui .wfade{position:absolute;inset:0;background:#07060a;opacity:0;transition:opacity .4s;pointer-events:none}#flyui .wfade.on{opacity:1}';document.head.appendChild(css);
 W.fd=document.createElement('div');W.fd.className='wfade';F.ui.insertBefore(W.fd,F.ui.firstChild);W.el=document.createElement('div');W.el.className='wnote';F.ui.appendChild(W.el)}
function ask(){const api=window.RUN&&window.RUN.api;if(!api||!api.read){W.pending='fall';return}api.read({what:'Do you want to follow the rabbit down the hole? Read to go down.',then:ok=>{if(ok){W.pending='fall';return 'The edge crumbles under your feet. Down you go, after the rabbit.'}return 'The hole stays too dark to climb into. Read it again, or try another book.'}})}
function startFall(){const F=L.fly;W.st='fall';W.fall=0;F.small=1;F.cage=W.cage;W.cage.y1=3;F.glide=null;F.lock=true;F.x=HX;F.z=HZ;F.y=1.2;F.pin=null;note('Down, down, down. Would the fall never come to an end?',6)}
function leave(){const F=L.fly,e=W.exit;fade(()=>{F.cage=null;F.lock=false;F.x=e[0]+2.2;F.z=e[2];F.y=e[1]+.4;F.yaw=-Math.PI/2;F.pitch=0;W.st='tiny';W.grow=5;note('You squeeze out through the side of the mountain. The port is down the road.',5)})}
function ctx(x,y,z){if(!W.ready)return null;const F=L.fly;
 if(W.st==='out'||W.st==='tiny'||W.st==='grow'){if(y<8&&y>-3&&Math.hypot(x-HX,z-HZ)<7)return{label:'Follow the rabbit down the hole',go:ask};return null}
 if(W.st!=='room')return null;const tx=HX-2.5,tz=HZ-2.5,sm=(F.small||1)<.5;
 if(Math.hypot(x-tx,z-tz)<(sm?1.6:2.6))return sm?{label:'Eat the cake marked EAT ME',go:()=>{W.sz=1;note('You shoot up to your own size again.',4)}}:{label:'Drink the bottle marked DRINK ME',go:()=>{W.sz=SMALL;note('What a curious feeling. You are shutting up like a telescope.',5)}};
 if(Math.hypot(x-(HX-RS),z-(HZ+3.4))<(sm?2.6:3))return sm?{label:'Go through the little door',go:leave}:{label:'Look at the little door',go:()=>note('The door is about as tall as your hand. Beyond it is the loveliest garden. You will have to be much smaller.',6)};
 return null}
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
 sign(['DRINK ME'],HX-2.3,RY+1.3,HZ-2.5+.222,0,.15,.19,IVORY,BLACK,'bold 40px Georgia,serif');
 const eat=sign(['EAT ME'],HX-2.3,RY+.262,HZ-2,0,.3,.24,IVORY,RED,'bold 60px Georgia,serif');eat.rotation.x=-Math.PI/2;
 sign(['DOWN','the rabbit hole'],43.6,2,95.4,.7+Math.PI,1.6,.9,IVORY,BLACK,'bold 36px Georgia,serif');sign(['THIS WAY','THAT WAY'],-30,2.2,100.4,0,1.6,.9,IVORY,RED);sign(['THE QUEEN\'S','CROQUET GROUND'],-41,2.4,41,0,2.4,1,RED,IVORY,'bold 30px Georgia,serif');sign(['TEA PARTY','always six o\'clock'],41,2.4,41,0,2.4,1,'#2f5a62',IVORY,'bold 30px Georgia,serif');
 sign(['TO THE PORT'],W.exit[0]+2.4,W.exit[1]+2,W.exit[2]+1.6,Math.PI/2,1.5,.6,IVORY,BLACK,'bold 34px Georgia,serif');
 for(const s of SIGNS)add(s);
 {const b=new Batch();into(b,()=>{at(0,0,0,0,()=>{for(let i=0;i<5;i++)put(CUR,new T.SphereGeometry(.3,8,6),i%2?PLUM:'#c05a9a',0,-.7+i*.3,0,0,0,0,0);put(CUR,new T.SphereGeometry(.36,8,6),'#c05a9a',0,.85,.2,0,0,0,0);box(.12,.2,.08,.72,.54,0,PLUM,0);box(.12,.2,.08,.98,.54,0,PLUM,0);box(.1,.7,.1,-.9,.3,0,PLUM,0);box(.4,.1,.04,.85,.14,.34,IVORY,0)})});W.cat=add(new T.Mesh(geoOf(b,true),toon({batch:1,out:1})));W.cat.position.set(52.4,5.85,104.2);W.cat.rotation.y=-2.2}
 for(let i=0;i<5;i++){const g=new T.Group(),m=new T.Mesh(rabbitGeo(COATS[i]),toon({batch:1,out:1})),arm=new T.Mesh(armGeo(),toon({batch:1,out:1}));m.frustumCulled=arm.frustumCulled=false;arm.position.set(.33,.88,.04);g.add(m);g.add(arm);add(g);const s=[0,3,6,9,12][i];W.rab.push({g,arm,i:s,next:s,x:U[s][0],z:U[s][1],yaw:0,dir:i%2?1:-1,st:'walk',t:0,ph:i,stare:0,ox:0,oz:0})}
 Object.assign(L.port.folk,FOLK);const tk=L.port.state.talkers||(L.port.state.talkers=[]);
 tk.push({x:-53.2,y:.6,z:71.6,talk:'queen',sc:1.3},{x:52,y:.25,z:52.3,talk:'hatter',sc:1},{x:36,y:5.6,z:78,talk:'caterpillar',sc:.6},{x:52.4,y:4.6,z:104.2,talk:'cheshire',sc:.5},{x:-37.6,y:0,z:49.4,talk:'twospade',sc:1});
 (L.flyCtx=L.flyCtx||[]).push(ctx);W.ready=true;return true}
W.area=(x,y,z)=>{if(L.fly&&L.fly.cage===W.cage)return W.st==='fall'?'Down the rabbit hole':'The hall of doors';if(y<12&&y>-2&&z>38&&z<108&&Math.abs(x)<59&&(Math.abs(x)>29||z>99.5))return x<-29?'The Queen\'s croquet ground':x>29?'The mad tea party':'The rose walk';return null};
W.zone=()=>{const F=L.fly;return !!(F&&F.on&&W.area(F.x,F.y,F.z))};
W.step=function(dt){if(!W.ready){if(L.pd)build();return}const F=L.fly;ui();
 if(W.noteT>0){W.noteT-=dt;if(W.noteT<=0&&W.el)W.el.classList.remove('on')}
 for(const r of W.rab)stepRabbit(r,dt,F);
 if(W.cat){W.catT+=dt;W.cat.visible=!!L.pd&&(W.catT%16)<10}
 if(!F||!F.on)return;
 if(W.pending==='fall'&&!(L.qKind&&L.qKind())){W.pending=null;startFall()}
 if(W.st==='fall'){W.fall=Math.min(1,W.fall+dt/7.5);const t=W.fall,e=t*t*(3-2*t);F.x=HX+Math.sin(t*9)*.25;F.z=HZ+Math.cos(t*7)*.25;F.y=1.2+(RY+1.75-1.2)*e;F.yaw+=dt*.5;F.pitch=-.5*(1-e);if(t>=1){W.st='room';F.lock=false;W.cage.y1=RY+RH;W.sz=1;note('Thump. You land on a heap of sticks and dry leaves, in a long low hall of locked doors.',6)}return}
 if(W.st==='room'){if(F.cage!==W.cage||Math.hypot(F.x-HX,F.z-HZ)>30||(F.glide&&!F.cage)){F.cage=null;F.small=1;F.lock=false;W.st='out';return}const s=F.small||1,to=W.sz||1;if(Math.abs(s-to)>.004){const n=s+(to-s)*Math.min(1,dt*1.3);F.small=Math.abs(n-to)<.006?to:n}return}
 if(W.st==='tiny'){F.small=SMALL;W.grow-=dt;if(W.grow<=0){W.st='grow';note('You are your own size again.',4)}return}
 if(W.st==='grow'){const s=(F.small||1)+dt*.6;if(s>=1){F.small=1;W.st='out'}else F.small=s}};
})();
