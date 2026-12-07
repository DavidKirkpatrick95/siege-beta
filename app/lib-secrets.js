(function(){
const L=window.LIB,SC=L.SC;
const BEAC=[];L.BEAC=BEAC;
function tagSprite(t,col){const cv=document.createElement('canvas');cv.width=512;cv.height=96;const c=cv.getContext('2d');c.font='bold 40px Georgia,serif';const w=Math.min(500,c.measureText(t).width+50);c.fillStyle=C.ink;rr(c,(512-w)/2+4,10,w-4,78,22);c.fill();c.fillStyle=col||C.gold;rr(c,(512-w)/2,4,w-4,78,22);c.fill();c.strokeStyle=C.ink;c.lineWidth=5;c.stroke();c.fillStyle=C.ink;c.textAlign='center';c.textBaseline='middle';c.fillText(t,254,45);
 const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));s.scale.set(1.9,.36,1);s.renderOrder=6;return s}
function beacon(x,y,z,lv,text,col){const g=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:col||'#ffd27a',transparent:true,depthWrite:false,blending:T.AdditiveBlending}));g.scale.set(1.2,1.2,1);g.position.set(x,y,z);scene.add(g);const s=tagSprite(text);s.position.set(x,y+.75,z);scene.add(s);const b={x,y,z,lv,g,s,on:true,base:1.2};BEAC.push(b);return b}
L.secretHint=[];
const trapObj=(x,z,name)=>{const grp=new T.Group(),hole=new T.Mesh(new T.PlaneGeometry(1.3,1.3),new T.MeshBasicMaterial({color:'#07090a'}));hole.rotation.x=-Math.PI/2;hole.position.y=.03;hole.renderOrder=2;hole.visible=false;grp.add(hole);
 const piv=new T.Group();piv.position.set(-.68,.035,0);const lid=solo(new T.BoxGeometry(1.36,.07,1.36),'#9a6a3c',1);lid.position.set(.68,.035,0);piv.add(lid);for(const zz of[-.4,.4]){const band=solo(new T.BoxGeometry(1.38,.08,.08),C.iron,0);band.position.set(.68,.04,zz);piv.add(band)}const ring=solo(new T.TorusGeometry(.09,.02,4,10),C.gold,0);ring.rotation.x=Math.PI/2;ring.position.set(1.15,.08,0);piv.add(ring);grp.add(piv);
 const lad=new T.Group();for(const sx of[-.3,.3]){const r=solo(new T.BoxGeometry(.07,3,.07),C.woodL,0);r.position.set(sx,-1.5,0);lad.add(r)}for(let i=0;i<6;i++){const r=solo(new T.BoxGeometry(.6,.05,.06),C.wood,0);r.position.set(0,-.3-i*.45,0);lad.add(r)}lad.visible=false;grp.add(lad);
 grp.position.set(x,0,z);scene.add(grp);return{x,z,name,grp,hole,piv,lad,open:0,t:0,b:beacon(x,.5,z,'g','Trapdoor','#ff9a5a')}};
function lever(x,y,z,ry){const g=new T.Group();const base=solo(new T.BoxGeometry(.3,.4,.12),C.iron,0);g.add(base);const arm=new T.Group();const st=solo(new T.CylinderGeometry(.035,.035,.6,6),C.iron,0);st.position.y=.3;const kn=solo(new T.SphereGeometry(.07,8,6),C.red,0);kn.position.y=.62;arm.add(st,kn);arm.rotation.x=-.6;g.add(arm);g.position.set(x,y,z);g.rotation.y=ry||0;scene.add(g);return arm}
function bookMesh(x,y,z,col,ry){const m=solo(new T.BoxGeometry(.11,.42,.34),col,1);m.position.set(x,y,z);m.rotation.set(0,ry||0,.18);scene.add(m);return m}
L.buildSecrets=function(){};
const S=L.SEC={};
L.initSecrets=function(){
 const T1=trapObj(-30.2,24.5,'the hearth rug'),T2=trapObj(17.7,-64.2,'the East Stacks'),T3=trapObj(-18,-57.2,'the West Stacks');S.T1=T1;S.T2=T2;S.T3=T3;for(const t of[T1,T2,T3])t.op=L.opener(e=>{t.piv.rotation.z=-1.75*e;t.hole.visible=e>.01;t.lad.visible=e>.01},1.2,()=>{L.sHinge(t.x,t.z);L.dust(t.x,.1,t.z,10)});
 L.R.fire.im.push(T1.grp);L.R.stacks.im.push(T2.grp,T3.grp);
 const openTrap=(t,sec,remote)=>{t.open=sec;t.t=sec;t.remote=remote;t.hole.visible=true;t.lad.visible=true;L.ac();L.noise(0,.3,200,90,1.4);if(remote){L.noise(.05,1,600,200,.3);L.note(784,.1,.9,.3);L.note(1047,.2,.9,.3)}};
 const drop=(t,x,z,msg)=>{L.cool=2;L.tp(x,L.YU,z,null,msg)};
 S.L1=bookMesh(-32.4,3.38,23.1,'#a63a2a',Math.PI/2);beacon(-32.2,3.5,23.1,'g','Pull the red book');
 L.pt({x:-31.4,z:23.1,reach:2.2,label:'pull the red book on the mantel',btn:'Pull',use:()=>{S.L1.rotation.z=.6;setTimeout(()=>S.L1.rotation.z=.18,900);openTrap(T1,5,false);L.revealFor('red-book');toast('The hearth rug folds open at your feet. 5 seconds: step in.');log('You','pulled the red book')}});
 S.L3=bookMesh(3.9,1.6,-62.9,'#2f6b55',-Math.PI/4);beacon(3.6,1.9,-62.6,'g','The stuck book');
 L.pt({x:3.4,z:-62.4,reach:1.9,label:'pull the book that will not come out',btn:'Pull',use:()=>{S.L3.rotation.z=.6;setTimeout(()=>S.L3.rotation.z=.18,900);openTrap(T3,90,true);remoteToast(T3,'the West Stacks');L.revealFor('stuck-book');log('You','tilted a stuck book')}});
 S.L2=lever(37.3,1.5,-44,-Math.PI/2);beacon(37.1,2.5,-44,'g','Pull the sconce lever');
 L.pt({x:36.6,z:-44,reach:2,label:'pull the iron sconce',btn:'Pull',use:()=>{S.L2.rotation.x=.7;setTimeout(()=>S.L2.rotation.x=-.6,1400);openTrap(T2,90,true);remoteToast(T2,'the East Stacks');L.revealFor('sconce');log('You','pulled the iron sconce')}});
 S.GB=bookMesh(-16.4,1.7,-72.8,'#3f8a4a',.7);beacon(-16.3,2,-72.6,'g','Pull the green book');
 L.pt({x:-16,z:-72.4,reach:2,label:'pull the green book',btn:'Pull',use:()=>{S.GB.rotation.z=.6;setTimeout(()=>S.GB.rotation.z=.18,900);L.wake3=90;L.revealFor('green-book');L.ac();L.note(392,0,1,.4);L.note(523,.15,1,.4);toast('Somewhere below the stacks, a portal woke up for 90 seconds.');log('You','pulled the green book')}});
 S.L5=bookMesh(-44,1.25,-68.2,'#6b2a4a',Math.PI/2);beacon(-43.9,1.6,-68.2,'g','The heavy cookbook');
 const pantry=solo(new T.BoxGeometry(.5,3.6,4),C.stone,1);pantry.position.set(-44.75,1.8,-74);scene.add(pantry);L.R.kitchen.im.push(pantry);S.pantry={m:pantry,t:0,op:L.opener(e=>{pantry.position.z=-74-3.8*e},1.4,()=>{L.sGrind(-44.6,-74);L.dust(-44,.3,-74,12)})};
 L.pt({x:-43.3,z:-68.2,reach:2,label:'lift the cookbook nobody can lift',btn:'Pull',use:()=>{S.pantry.t=20;L.revealFor('cookbook');toast('The pantry wall slides back for 20 seconds. Follow the dotted line.');log('You','found the pantry wall')}});
 const bc=new T.Group();{const m=L.caseMesh(3);m.rotation.y=Math.PI/2;m.position.set(0,0,1.5);bc.add(m)}
 bc.position.set(30,0,18.5);scene.add(bc);L.R.music.im.push(bc);S.bc={g:bc,t:0,op:L.opener(e=>{bc.rotation.y=-1.6*e},1.3,()=>{L.sCreak(30,20);L.dust(29.5,.3,20,12)})};beacon(29.4,3,20,'g','Five notes open it');
 L.onTune=()=>{S.bc.t=20;L.revealFor('piano');toast('E D C D E. The bookcase on the east wall swings open for 20 seconds.');log('You','played the five notes')};
 L.pt({x:23.6,z:26.2,reach:1.6,label:'play the five notes carved over the door: sit at the piano',btn:'Hint',on:()=>!P.sit,use:()=>toast('Sit at the piano and play E D C D E with keys 3 2 1 2 3.')});
 const vb=(x,y,z,lv,name,txt,k)=>{beacon(x,y+.6,z,lv,txt);L.pt({x,z,lv,reach:2,label:'pull '+name,btn:'Pull',use:()=>vaultPull(k,name)})};
 vb(16.5,1.6,-46,'u','the chain','Pull the chain','V1');vb(6.1,.8,-88.1,'g','the loose stone','Pull the loose stone','V2');vb(L.TELE.x,23.4,L.TELE.z,'t','the telescope brake','Release the brake','V3');
 {const ch=new T.Group();for(let i=0;i<8;i++){const l=solo(new T.TorusGeometry(.06,.015,4,8),C.iron,0);l.position.y=-i*.11;l.rotation.y=i%2?Math.PI/2:0;ch.add(l)}ch.position.set(16.5,L.YU+2.6,-46);scene.add(ch);L.R.cata.im.push(ch)}
 {const st=solo(new T.BoxGeometry(.6,.3,.45),C.stoneD,1);st.position.set(6.1,.15,-88.1);scene.add(st);L.R.overlook.im.push(st)}
 const door=solo(new T.CylinderGeometry(2.2,2.2,.3,20),C.iron,1);door.rotation.x=Math.PI/2;door.position.set(2.2,0,0);const vp=new T.Group();vp.position.set(-2.2,L.YU+2.1,-53.4);vp.add(door);scene.add(vp);L.R.cata.im.push(vp);S.vdoor=door;S.vop=L.opener(e=>{vp.rotation.y=1.65*e},1.5,()=>{L.sGrind(0,-53.4);L.dust(0,L.YU+.4,-53,14)});beacon(0,L.YU+3.6,-52.8,'u','The sealed vault');
 const tr=(x,z,lv,label,go)=>L.pt({x,z,lv,reach:1.8,label,btn:'Go',use:go});
 tr(-30.2,24.5,'u','climb the ladder up to the hearth',()=>L.tp(-28.9,0,24.5,null,'Back by the fire.'));
 tr(-17.6,29.6,'u','take the pantry stairs up to the kitchen',()=>L.tp(-42.6,0,-74,-Math.PI/2,'You come out through the pantry.'));
 tr(17.7,-64.2,'u','climb the ladder up to the East Stacks',()=>{L.cool=2;L.tp(16.4,0,-64.2,null,'Up in the East Stacks.')});
 tr(-18,-57.2,'u','climb the ladder up to the West Stacks',()=>{L.cool=2;L.tp(-16.8,0,-57.2,null,'Up in the West Stacks.')});
 beacon(36.2,2.4,-81.2,'g','Spiral stair up');
 tr(0,-51.3,'w','take the hidden stair back to the Music room',()=>L.tp(28.4,0,20,Math.PI/2,'Back in the Music room.'));
 for(const [x,z] of[[0,-66.7],[7.7,-59],[-7.7,-59]])L.pt({x,z,lv:'w',reach:2.2,label:'whisper into the wall',btn:'Whisper',use:()=>{const ph=rpick(['Meet me in the middle.','Found a good one.','Did you hear that?','Hello across the dome.']);toast('Your whisper runs round the dome: "'+ph+'"');log('You','whispers: '+ph);setTimeout(()=>toast('From the far side, clear as a bell: "I hear you."'),2200)}});
 L.pt({x:L.TELE.x-.5,z:L.TELE.z+.6,lv:'t',reach:1.7,label:'look through the telescope',btn:'Look',use:()=>{L.scope=7;toast('Following a dragon. Move to stop.')}});
 S.T=[T1,T2,T3];
 L.SECRETS=[['The red book on the Fireplace lounge mantel','opens the trapdoor under the hearth rug'],['The iron sconce lever in the Map room','opens a trapdoor in the East Stacks for 90 seconds'],['The stuck book in the Self-help rotunda','opens a trapdoor in the West Stacks for 90 seconds'],['The green book in the Romance corner','wakes the catacomb portal for 90 seconds'],['The heavy cookbook in the Kitchen','slides the pantry wall: stairs to the cellar'],['Five notes on the piano, E D C D E','swing the Music room bookcase: stair to the Whispering gallery'],['Three vault levers: the catacomb chain, the loose stone on the Overlook, the telescope brake','all within 60 seconds open the sealed vault']];
 initPortals()};
function remoteToast(t,where){L.remote={t,where};toast('A trapdoor opened somewhere in '+where+'.')}
const VP={};let vaultT=0;
function vaultPull(k,name){VP[k]=tt;L.ac();L.noise(0,.4,300,120,1.2);const live=['V1','V2','V3'].filter(q=>VP[q]!=null&&tt-VP[q]<60);log('You','pulled '+name);
 if(live.length===3){openVault();return}toast('Vault lever '+live.length+' of 3. The other two must be pulled within a minute.');
 const need=['V1','V2','V3'].filter(q=>!live.includes(q)),names={V1:'the catacomb chain',V2:'the loose stone on the Overlook',V3:'the telescope brake'};const helpers=bots.filter(b=>b.sitK<=0).slice(0,need.length);
 need.forEach((q,i)=>{const b=helpers[i];if(!b)return;setTimeout(()=>{log(b.name,'I will take '+names[q]+'!')},1500+i*900);setTimeout(()=>{VP[q]=tt;log(b.name,'pulled '+names[q]);const l2=['V1','V2','V3'].filter(z=>VP[z]!=null&&tt-VP[z]<60);if(l2.length===3)openVault();else toast(b.name+' pulled '+names[q]+'. Lever '+l2.length+' of 3.')},14000+i*9000)})}
function openVault(){if(vaultT>0)return;vaultT=30;L.vaultDoorSeg.off=true;for(const k in VP)delete VP[k];L.ac();[392,494,587,784].forEach((f,i)=>L.note(f,i*.12,1.4,.5));L.revealFor('vault');L.ltoast("The Burners' vault is open for 30 seconds, under the rotunda in the catacombs.",6000);log('Library',"The Burners' vault opened")}
L.openVault=openVault;
const PORT=L.PORTS=[];
function mkPortal(x,y,z,yaw){let o=null;try{if(window.GARDEN&&GARDEN.makePortal)o=GARDEN.makePortal(T,{width:1.7,height:2.6})}catch(e){o=null}
 if(!o){const g=new T.Group(),r=solo(new T.TorusGeometry(1,.1,6,24),C.gold,1);r.scale.set(.85,1.3,1);r.position.y=1.3;g.add(r);o={group:g,tick(){}}}o.group.position.set(x,y,z);o.group.rotation.y=yaw;scene.add(o.group);
 for(const sd of[-1,1]){const px=x+Math.cos(yaw)*.85*sd,pz=z-Math.sin(yaw)*.85*sd;if(y<-3)L.cir('u',px,pz,.2);else if(y<15)L.cir('g',px,pz,.2)}return o}
function initPortals(){const gd=L.gardenObj,gp=id=>gd&&gd.portals?gd.portals.find(p=>p.id===id):null;
 const def=[{n:1,a:[7.6,0,13,-Math.PI/2,'hall'],b:gp('garden-centre'),bn:'the fountain at the centre of the maze',an:'the Grand Hall'},{n:2,a:[35.6,0,-41.6,-Math.PI/2,'maproom'],b:{x:16.3,y:0,z:-84.5,yaw:-Math.PI/2,own:1,room:'overlook'},bn:'the Overlook',an:'the Map room'},
  {n:3,a:[-12.5,L.YU,-46.5,Math.PI/2,'cata'],b:gp('garden-dead-end'),bn:'a dead end in the hedge maze',an:'the catacomb archive',sec:1},{n:4,a:[L.TPORT.x,L.YT,L.TPORT.z,L.TPORT.yaw,'towerT'],b:gp('garden-entrance'),bn:'the rose arch in the garden',an:'the Observatory'}];
 for(const d of def){const [x,y,z,yaw,room]=d.a,pa=mkPortal(x,y,z,yaw);L.R[room].im.push(pa.group);const A={x,y,z,yaw,o:pa,name:d.an,n:d.n,sec:d.sec,room};let B=null;
  if(d.b){B={x:d.b.x,y:d.b.y||0,z:d.b.z,yaw:d.b.yaw||0,name:d.bn,n:d.n,sec:d.sec};if(d.b.own){B.o=mkPortal(B.x,B.y,B.z,B.yaw);L.R[d.b.room].im.push(B.o.group)}}
  A.to=B;if(B)B.to=A;PORT.push(A);if(B)PORT.push(B);beacon(x,y+3.1,z,y<-3?'u':y>15?'t':'g','Portal '+d.n,'#9ad7ff')}}
function exitOf(p){const nx=Math.sin(p.yaw),nz=Math.cos(p.yaw),lv=p.y<-3?'u':p.y>15?'t':'g';for(const s of[1,-1]){const x=p.x+nx*1.6*s,z=p.z+nz*1.6*s;if(!blocked(x,z,.42,lv))return[x,z,Math.atan2(-nx*s,-nz*s)]}return[p.x+nx*1.6,p.z+nz*1.6,0]}
L.updateSecrets=function(dt){if(L.cool>0)L.cool-=dt;if(L.wake3>0)L.wake3-=dt;if(L.scope>0){L.scope-=dt;const d=L.DRAGONS[0];if(d){const dx=d.grp.position.x-cam.position.x,dy=d.grp.position.y-cam.position.y,dz=d.grp.position.z-cam.position.z;P.yaw=Math.atan2(-dx,-dz);P.pitch=Math.atan2(dy,Math.hypot(dx,dz))}cam.fov=18;cam.updateProjectionMatrix();if(P.moving||L.scope<=0){L.scope=0;cam.fov=72;cam.updateProjectionMatrix()}}
 const lv=L.lvAt(P.x,P.z,P.y);
 for(const t of S.T||[]){t.op.want=t.open>0?1:0;if(t.open>0){t.open-=dt;if(t.remote&&L.remote&&L.remote.t===t){const n=Math.ceil(t.open);if(n!==L.remote.n){L.remote.n=n;L.ltoast('A trapdoor is open somewhere in '+L.remote.where+': '+n+' s to find it.')}}
   if(lv==='g'&&!L.busy&&!(L.cool>0)&&Math.hypot(P.x-t.x,P.z-t.z)<.7){t.open=Math.min(t.open,.6);L.cool=2;const land=t===S.T[0]?[-28.9,24.5,'You drop into the hidden reading cellar.']:t===S.T[1]?[16.4,-64.2,'You drop into the catacomb archive.']:[-16.8,-57.2,'You drop into the catacomb archive.'];if(L.remote&&L.remote.t===t){L.ltoast('');L.remote=null}L.tp(land[0],L.YU,land[1],null,land[2]);log('You','found the trapdoor in '+t.name)}
   if(t.open<=0){t.open=0;if(L.remote&&L.remote.t===t){L.remote=null;L.ltoast('The trapdoor closed.',2000)}}}
  t.b.g.material.opacity=t.open>0?.6+.4*Math.sin(tt*6):.35;t.b.g.scale.setScalar(t.open>0?2.2:1.2)}
 if(S.pantry){if(S.pantry.t>0){S.pantry.t-=dt;S.pantry.op.want=1;if(S.pantry.op.p>.8&&lv==='g'&&!L.busy&&P.x<-43.4&&P.z<-72.2&&P.z>-75.8){S.pantry.t=0;L.tp(-18.4,L.YU,29.6,Math.PI/2,'Down the pantry stairs into the hidden reading cellar.');log('You','took the pantry stairs')}}else S.pantry.op.want=0}
 if(S.bc){if(S.bc.t>0){S.bc.t-=dt;S.bc.op.want=1;if(S.bc.op.p>.8&&lv==='g'&&!L.busy&&P.x>28.3&&P.z>18.4&&P.z<21.6&&!P.sit){S.bc.t=0;L.tp(0,L.YW,-51.3,0,'The hidden stair climbs into the Whispering gallery.')}}else S.bc.op.want=0}
 if(vaultT>0){if(!(L.vaultHold&&L.vaultHold()))vaultT-=dt;S.vop.want=1;if(vaultT<=0){L.vaultDoorSeg.off=false;L.ltoast('The vault rolls shut.',2500)}}else if(S.vop)S.vop.want=0;
 for(const p of PORT){if(p.o){p.o.tick(tt);const sw=p.o.group.children[2];const awake=!p.sec||L.wake3>0;if(sw)sw.visible=awake}
  const plv=p.y<-3?'u':p.y>15?'t':'g';if(plv!==lv||L.busy||L.cool>0)continue;if(Math.abs(P.y-p.y)>1.2||Math.hypot(P.x-p.x,P.z-p.z)>.6)continue;
  if(p.sec&&!(L.wake3>0)){L.cool=1.5;toast('The portal is asleep. Something in the stacks wakes it.');continue}if(!p.to){L.cool=1.5;toast('The garden opens soon.');continue}if(L.portalBlocked&&L.portalBlocked(p.to)){L.cool=1.5;toast('The Observatory portal stays dark until you read at the tower door.');continue}
  const q=p.to,[ex,ez,yw]=exitOf(q);L.cool=1.8;L.ac();L.note(660,0,.6,.35);L.note(990,.1,.6,.3);L.tp(ex,q.y,ez,yw,'Through the portal to '+q.name+'.');log('You','stepped through portal '+p.n)}
 for(const b of BEAC){const d=Math.hypot(b.x-P.x,b.z-P.z),vis=b.lv===lv&&d<16&&!L.modal();b.g.visible=vis;b.s.visible=vis&&d<9;if(vis)b.g.material.opacity=Math.max(b.g.material.opacity*.0,.45+.25*Math.sin(tt*3+b.x))}};
})();
