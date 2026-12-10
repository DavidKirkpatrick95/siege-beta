(function(){
const L=window.LIB;if(!L||!window.THREE)return;
const Q=window.LIBRARY_PLAY||null;
const BX=12.7,BZ=20.4,BRY=-Math.PI/2,BW=1.58,BH=2.1,BY=.5,CW=768,CH=1024;
const VIEW={x0:-46,x1:46,z0:-95,z1:44};
const NM={hall:'Grand Hall',towerB:'The tower',corr:'',terrace:'Terrace',garden:'Hedge Garden',world:''};
const nm=id=>id in NM?NM[id]:((L.R[id]&&L.R[id].name)||id).replace(/^the /,'').replace(/^./,c=>c.toUpperCase());
const isWing=id=>!!(Q&&Q.isWing(id));
const dim=id=>isWing(id)&&!!(L.qDimWing&&L.qDimWing(id));
const QS=()=>L.QS||{light:{relit:[],wings:[]},card:[],found:[],daily:{}};
const foundName=n=>L.found&&L.found.has(n)||QS().found.includes(n);
const shapes=lv=>(L.AR[lv]||[]).filter(a=>!a.off);
const mains=lv=>shapes(lv).filter(a=>typeof a.room==='string'&&a.room!=='world');
const doors=lv=>shapes(lv).filter(a=>Array.isArray(a.room));
function shapeDist(a,x,z){if(a.k===0){const dx=Math.max(a.x0-x,0,x-a.x1),dz=Math.max(a.z0-z,0,z-a.z1);return[Math.hypot(dx,dz),Math.max(a.x0,Math.min(a.x1,x)),Math.max(a.z0,Math.min(a.z1,z))]}
 const r=a.k===1?a.r:a.r1,d=Math.hypot(x-a.x,z-a.z)||1e-6,k=Math.max(0,d-r);return[k,k?a.x+(x-a.x)/d*r:x,k?a.z+(z-a.z)/d*r:z]}
function centre(a){return a.k===0?[(a.x0+a.x1)/2,(a.z0+a.z1)/2]:[a.x,a.z]}
L.mapNearest=function(x,z,n){const here=L.roomAt(x,z,'g'),hs=Array.isArray(here)?here:[here],best={};
 for(const a of mains('g')){if(hs.includes(a.room)||!nm(a.room))continue;const [d,px,pz]=shapeDist(a,x,z);if(!best[a.room]||d<best[a.room].d)best[a.room]={id:a.room,name:nm(a.room),d,px,pz,a}}
 return Object.values(best).sort((p,q)=>p.d-q.d).slice(0,n||4)};
function side(fx,fz,dx,dz){const l=Math.hypot(dx,dz)||1,a=Math.atan2((dx*-fz+dz*fx)/l,(dx*fx+dz*fz)/l)*180/Math.PI;return Math.abs(a)<35?'ahead':Math.abs(a)>145?'behind you':a>0?'right':'left'}
function wrap(c,t,w,h,fs,min,font){for(let s=Math.max(fs,min);s>=min;s-=1){c.font=font.replace('#',s);const words=t.split(' '),lines=[];let cur='';for(const wd of words){const tr=cur?cur+' '+wd:wd;if(c.measureText(tr).width<=w||!cur)cur=tr;else{lines.push(cur);cur=wd}}if(cur)lines.push(cur);
  if((lines.every(l=>c.measureText(l).width<=w)&&lines.length*s*1.1<=h)||s===min)return{s,lines}}return{s:min,lines:[t]}}
function text(c,t,x,y,w,h,fs,min,col,font){const r=wrap(c,t,w,h,fs,min,font||'bold #px Georgia,serif');c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';const lh=r.s*1.08;r.lines.forEach((l,i)=>c.fillText(l,x,y+(i-(r.lines.length-1)/2)*lh));return r}
function fitView(V,bx,by,bw,bh){const s=Math.min(bw/(V.x1-V.x0),bh/(V.z1-V.z0)),ox=bx+(bw-(V.x1-V.x0)*s)/2-V.x0*s,oy=by+(bh-(V.z1-V.z0)*s)/2-V.z0*s;return{s,X:x=>ox+x*s,Y:z=>oy+z*s}}
function path(c,a,M,grow){const g=grow||0;c.beginPath();if(a.k===0)c.rect(M.X(a.x0)-g,M.Y(a.z0)-g,(a.x1-a.x0)*M.s+2*g,(a.z1-a.z0)*M.s+2*g);else if(a.k===1)c.arc(M.X(a.x),M.Y(a.z),a.r*M.s+g,0,Math.PI*2);else{c.arc(M.X(a.x),M.Y(a.z),a.r1*M.s+g,0,Math.PI*2);c.arc(M.X(a.x),M.Y(a.z),Math.max(0,a.r0*M.s-g),0,Math.PI*2,true)}}
function hatch(c,a,M,col){c.save();path(c,a,M);c.clip();c.strokeStyle=col;c.lineWidth=Math.max(1,M.s*.18);const sp=Math.max(5,M.s*1.4);let bx0,by0,bw,bh;if(a.k===0){bx0=M.X(a.x0);by0=M.Y(a.z0);bw=(a.x1-a.x0)*M.s;bh=(a.z1-a.z0)*M.s}else{const r=(a.r||a.r1)*M.s;bx0=M.X(a.x)-r;by0=M.Y(a.z)-r;bw=bh=2*r}
 c.beginPath();for(let q=-bh;q<bw;q+=sp){c.moveTo(bx0+q,by0+bh);c.lineTo(bx0+q+bh,by0)}c.stroke();c.restore()}
function plan(c,M,o){const ink=C.ink,lw=Math.max(2,M.s*.42),rooms=mains('g'),dr=doors('g');
 for(const a of rooms){if(a.room==='garden'){path(c,a,M);c.fillStyle='#9fbf7f';c.fill();c.save();path(c,a,M);c.clip();c.strokeStyle='rgba(47,107,85,.55)';c.lineWidth=Math.max(1.5,M.s*.5);const st=Math.max(8,M.s*4);for(let y=M.Y(a.z0)+st/2;y<M.Y(a.z1);y+=st){c.beginPath();c.moveTo(M.X(a.x0)+st*.4,y);c.lineTo(M.X(a.x1)-st*.4,y);c.stroke()}c.restore();c.strokeStyle=ink;c.lineWidth=lw*.7;path(c,a,M);c.stroke()}}
 for(const a of rooms){if(a.room==='garden')continue;const id=a.room,w=isWing(id),d=dim(id);path(c,a,M);c.fillStyle=id==='terrace'?'#d8cbb0':d?'#4a3f36':w?'#f7d98f':'#f3e6c4';c.fill();if(d)hatch(c,a,M,'rgba(239,226,196,.22)')}
 c.strokeStyle=ink;c.lineWidth=lw;c.lineJoin='round';for(const a of rooms){if(a.room==='garden')continue;path(c,a,M);c.stroke()}
 for(const a of dr){path(c,a,M,-lw*.15);c.fillStyle='#f3e6c4';c.fill()}
 if(o.under){c.setLineDash([Math.max(4,M.s*1.2),Math.max(3,M.s*.9)]);for(const a of mains('u')){const r=L.R[a.room];if(!r||!foundName(r.name))continue;path(c,a,M);c.strokeStyle=C.plum;c.lineWidth=Math.max(1.5,lw*.6);c.stroke()}c.setLineDash([])}
 const done=new Set();for(const a of rooms){const id=a.room;if(done.has(id)||!nm(id))continue;done.add(id);const [cx,cz]=id==='garden'?[(a.x0+a.x1)/2,Math.min(a.z1,(o.view.z1+a.z0)/2)]:centre(a);
  const ww=(a.k===0?(a.x1-a.x0):a.r*1.7)*M.s*.9,hh=(a.k===0?Math.min(a.z1,o.view.z1)-a.z0:a.r*1.6)*M.s*.8,d=dim(id),big=id==='hall'||id==='stacks'||id==='garden';
  const r=text(c,nm(id),M.X(cx),M.Y(cz),ww,hh,Math.round(Math.min(o.fs*(big?1.35:1),M.s*(big?4:2.6))),o.min,d?C.ivory:ink);
  if(isWing(id)&&o.state){const lit=!d,need=Q.shelvesToRelight((L.WSEC&&L.WSEC[id]||[]).length||5),got=Math.min(need,Q.relitIn(QS().light,id)),sub=lit?'Lit':id===Q.FINAL_WING?'Dark':'Dark, '+got+' of '+need;
   c.font='600 '+Math.max(o.min-1,Math.round(r.s*.7))+'px Inter,system-ui,sans-serif';c.fillStyle=d?'#f7d98f':C.teal;c.fillText(sub,M.X(cx),M.Y(cz)+r.lines.length*r.s*.54+r.s*.55)}}
 if(o.under){for(const a of mains('u')){const r=L.R[a.room];if(!r||!foundName(r.name))continue;const [cx,cz]=centre(a);c.font='italic 600 '+o.min+'px Georgia,serif';c.fillStyle=C.plum;c.textAlign='center';c.fillText(nm(a.room)+', below',M.X(cx),M.Y(a.k===0?a.z1:cz+a.r)-o.min*.8)}}}
function star(c,x,y,r){c.beginPath();for(let i=0;i<10;i++){const q=-Math.PI/2+i*Math.PI/5,k=i%2?r*.45:r;c.lineTo(x+Math.cos(q)*k,y+Math.sin(q)*k)}c.closePath();c.fillStyle=C.gold;c.fill();c.strokeStyle=C.ink;c.lineWidth=Math.max(1.5,r*.22);c.stroke()}
function secretXZ(id){const r=L.REVEAL&&L.REVEAL[id];if(r)return[r.x,r.z];const X=L.XC||{};if(id==='fire-case'&&X.fire)return[X.fire.piv.position.x+1.4,X.fire.piv.position.z];if(id==='stacks-case'&&X.stacks)return[X.stacks.g.position.x,X.stacks.g.position.z];return null}
function foundSecrets(){if(!Q)return[];const card=QS().card;return Q.CARD_SECRETS.filter(id=>card.includes('secret:'+id))}
function marks(c,M,o){if(o.secrets)for(const id of foundSecrets()){const p=secretXZ(id);if(p)star(c,M.X(p[0]),M.Y(p[1]),Math.max(6,M.s*1.5))}
 if(o.daily&&L.qDaily&&L.qSpot){const db=L.qDaily(),S=QS();if(db&&!(S.daily&&S.daily.found)){const sp=L.qSpot[db.spot];if(sp){const x=M.X(sp.x),y=M.Y(sp.z),r=Math.max(7,M.s*1.6);c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=C.ivory;c.fill();c.strokeStyle=C.red;c.lineWidth=2;c.stroke();c.fillStyle=C.red;c.font='bold '+Math.round(r*1.4)+'px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('?',x,y+1)}}}}
function arrow(c,x0,y0,x1,y1,w,col){const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy);if(l<w*3)return;const ux=dx/l,uy=dy/l,hx=x1-ux*w*2.6,hy=y1-uy*w*2.6;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(hx,hy);c.stroke();c.beginPath();c.moveTo(x1,y1);c.lineTo(hx-uy*w*1.6,hy+ux*w*1.6);c.lineTo(hx+uy*w*1.6,hy-ux*w*1.6);c.closePath();c.fillStyle=col;c.fill()}
function badge(c,x,y,r,t){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=C.red;c.fill();c.strokeStyle=C.ivory;c.lineWidth=Math.max(2,r*.18);c.stroke();c.fillStyle=C.ivory;c.font='bold '+Math.round(r*1.2)+'px Inter,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y+1)}
function dirIcon(c,x,y,r,dx,dz){c.save();c.translate(x,y);c.rotate(Math.atan2(dz,dx));c.beginPath();c.moveTo(r,0);c.lineTo(-r*.5,r*.7);c.lineTo(-r*.2,0);c.lineTo(-r*.5,-r*.7);c.closePath();c.fillStyle=C.red;c.fill();c.restore()}
function you(c,x,y,r,fx,fz){if(fx!=null){c.save();c.translate(x,y);c.rotate(Math.atan2(fz,fx));c.beginPath();c.moveTo(r*2.3,0);c.lineTo(r*.6,r*.95);c.lineTo(r*.6,-r*.95);c.closePath();c.fillStyle=C.red;c.fill();c.strokeStyle=C.ivory;c.lineWidth=Math.max(1.5,r*.25);c.stroke();c.restore()}
 c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=C.red;c.fill();c.strokeStyle=C.ivory;c.lineWidth=Math.max(2,r*.35);c.stroke()}
let tex=null,board=null,cv=null,key0='',chk=0;
function stateKey(){const S=QS();return[(S.light.wings||[]).join(','),(S.light.relit||[]).length,L.found?L.found.size:0,(S.found||[]).length,foundSecrets().length,S.daily&&S.daily.found?1:0].join('|')}
function drawBoard(){const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.fillStyle='#e6d2a4';c.fillRect(0,0,CW,CH);c.strokeStyle=C.ink;c.lineWidth=10;c.strokeRect(5,5,CW-10,CH-10);
 c.fillStyle=C.ink;c.fillRect(10,10,CW-20,104);c.fillStyle=C.gold;c.textAlign='center';c.textBaseline='middle';c.font='bold 50px Georgia,serif';c.fillText('Map of the castle',CW/2,50);c.fillStyle=C.ivory;c.font='600 23px Inter,system-ui,sans-serif';c.fillText('Walk up and press E, or tap Map, to open it',CW/2,92);
 const M=fitView(VIEW,18,126,528,CH-144);c.save();c.beginPath();c.rect(14,120,536,CH-134);c.clip();plan(c,M,{fs:24,min:15,view:VIEW,state:true});
 const near=L.mapNearest(BX,BZ,4),yx=M.X(BX),yy=M.Y(BZ);near.forEach((p,i)=>{const [cx,cz]=centre(p.a),ix=p.px+(cx-p.px)*Math.min(1,3/Math.max(1,Math.hypot(cx-p.px,cz-p.pz))),iz=p.pz+(cz-p.pz)*Math.min(1,3/Math.max(1,Math.hypot(cx-p.px,cz-p.pz)));arrow(c,yx,yy,M.X(ix),M.Y(iz),4,C.red);badge(c,M.X(ix),M.Y(iz),12,String(i+1))});
 you(c,yx,yy,14);c.restore();
 c.font='bold 26px Georgia,serif';const tw=c.measureText('You are here').width+24,lx=Math.max(20,Math.min(540-tw,yx-tw/2)),ty=yy-66;c.fillStyle=C.red;c.fillRect(lx,ty,tw,40);c.beginPath();c.moveTo(yx-9,ty+40);c.lineTo(yx+9,ty+40);c.lineTo(yx,ty+52);c.closePath();c.fill();c.fillStyle=C.ivory;c.textAlign='center';c.fillText('You are here',lx+tw/2,ty+21);
 const px=560;c.fillStyle=C.ink;c.fillRect(px,126,CW-px-16,CH-144);c.fillStyle=C.gold;c.font='bold 30px Georgia,serif';c.textAlign='left';c.fillText('Nearest',px+16,166);
 near.forEach((p,i)=>{const y=226+i*176;badge(c,px+34,y,22,String(i+1));const dx=p.px-BX,dz=p.pz-BZ;dirIcon(c,px+34,y+56,18,dx,dz);text(c,p.name,px+(CW-px-16)/2+28,y,CW-px-90,70,30,18,C.ivory);
  c.font='600 19px Inter,system-ui,sans-serif';c.fillStyle=C.gold;c.textAlign='left';c.fillText(Math.max(1,Math.round(p.d))+' m, '+side(-Math.sin(BRY),-Math.cos(BRY),dx,dz),px+60,y+56)});
 c.fillStyle=C.ivory;c.font='600 19px Inter,system-ui,sans-serif';c.textAlign='left';const ly=CH-118;
 c.fillStyle='#f7d98f';c.fillRect(px+16,ly,26,20);c.fillStyle=C.ivory;c.fillText('Lit wing',px+52,ly+11);c.fillStyle='#4a3f36';c.fillRect(px+16,ly+34,26,20);c.strokeStyle=C.ivory;c.lineWidth=1;c.strokeRect(px+16,ly+34,26,20);c.fillStyle=C.ivory;c.fillText('Dark wing',px+52,ly+45);c.fillText('Up is ahead',px+16,ly+80);
 tex.needsUpdate=true}
function buildBoard(){const ry=BRY,ux=Math.sin(ry),uz=Math.cos(ry);
 L.qMesh(()=>{at(BX,0,BZ,ry,()=>{for(const sx of[-1,1]){box(.14,BY+BH+.35,.14,sx*(BW/2+.1),(BY+BH+.35)/2,-.02,C.woodD,3);box(.4,.12,.5,sx*(BW/2+.1),.06,0,C.woodD,3)}box(BW+.16,BH+.16,.08,0,BY+BH/2,-.06,C.wood,3);box(BW+.36,.12,.24,0,BY+BH+.14,-.04,C.gold);box(BW+.2,.08,.18,0,BY-.06,-.04,C.woodD,3)})},'hall');
 cv=document.createElement('canvas');cv.width=CW;cv.height=CH;tex=new T.CanvasTexture(cv);tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
 board=new T.Mesh(new T.PlaneGeometry(BW,BH),new T.MeshBasicMaterial({map:tex}));board.position.set(BX+ux*.0,BY+BH/2,BZ+uz*.0);board.rotation.y=ry;L.addI(L.R.hall,board);board.visible=L.vis.has('hall');
 for(const sx of[-1,1])L.cir('g',BX+Math.cos(ry)*sx*(BW/2+.1),BZ-Math.sin(ry)*sx*(BW/2+.1),.35);L.bx('g',BX-.25,BX+.25,BZ-.5,BZ+.5);
 key0=stateKey();drawBoard();
 L.pt({x:BX+ux*.3,z:BZ+uz*.3,reach:2.8,label:'open the castle map',btn:'Map',use:()=>open()})}
const css=document.createElement('style');css.textContent=`#mapv{position:fixed;inset:0;z-index:40;background:#0f2a33;display:flex;flex-direction:column;gap:8px;padding:max(10px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left));box-sizing:border-box;touch-action:none}
#mapv[hidden]{display:none}#mapv .mh{display:flex;align-items:center;gap:10px;color:#efe2c4}#mapv .mh b{font:700 20px Georgia,serif;color:#d9a441}#mapv .mh>span{flex:1;font-size:13px;opacity:.85}#mapv .mh button{padding:6px 14px;font-size:13px}
#mapv .mb{flex:1;display:flex;gap:10px;min-height:0}#mapv .mc{flex:1;position:relative;min-width:0;min-height:0;border:2px solid #0f2a33;border-radius:10px;background:#e6d2a4;overflow:hidden}#mapv canvas{position:absolute;left:0;top:0;width:100%;height:100%}
#mapv .side{width:250px;overflow:auto;padding:10px 12px;font-size:13px}#mapv .side h4{margin:0 0 4px;font:700 14px Georgia,serif}#mapv .side ol{margin:0 0 10px;padding-left:20px}#mapv .side li{margin:2px 0}#mapv .side li i{font-style:normal;opacity:.7}
#mapv .lg{display:flex;flex-direction:column;gap:4px;margin:0 0 6px}#mapv .lg span{display:flex;align-items:center;gap:7px}#mapv .sw{width:18px;height:13px;border:2px solid #0f2a33;flex:0 0 auto;box-sizing:border-box}
#mapv .dot{width:13px;height:13px;border-radius:50%;background:#a63a2a;border:2px solid #efe2c4;box-shadow:0 0 0 1px #0f2a33;flex:0 0 auto}#mapv .st{color:#d9a441;font-size:17px;line-height:13px;-webkit-text-stroke:1px #0f2a33;flex:0 0 18px;text-align:center}
#mapv .q{width:14px;height:14px;border-radius:50%;border:2px solid #a63a2a;background:#efe2c4;color:#a63a2a;font:700 10px/10px Georgia,serif;text-align:center;flex:0 0 auto}
@media(max-width:720px){#mapv .mb{flex-direction:column}#mapv .side{width:auto;max-height:24vh;padding:6px 10px;font-size:12px}#mapv .lg{flex-direction:row;flex-wrap:wrap;gap:4px 12px}#mapv .mh>span{display:none}#mapv .side ol{margin-bottom:2px}#mapv .mh b{font-size:18px}}
#info .row{flex-wrap:wrap}`;document.head.appendChild(css);
const V=document.createElement('div');V.id='mapv';V.hidden=true;V.innerHTML='<div class="mh"><b>Map of the castle</b><span>Up is north. The red dot is you.</span><button data-m="x">Close<span class="dk"> (E)</span></button></div><div class="mb"><div class="mc"><canvas></canvas><canvas></canvas></div><div class="side card"></div></div>';document.body.appendChild(V);
const [CB,CD]=V.querySelectorAll('canvas'),SIDE=V.querySelector('.side'),MC=V.querySelector('.mc');let on=false,M=null,okey='',sz='',tk=0;
V.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b&&b.dataset.m==='x')close()});
function oview(){const v=Object.assign({},VIEW,{z1:62});if(P.z>v.z1-6&&P.y>-3)v.z1=Math.min(98,P.z+8);return v}
function drawBase(){const dpr=Math.min(2,window.devicePixelRatio||1),w=MC.clientWidth,h=MC.clientHeight;for(const c of[CB,CD]){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}
 const c=CB.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#e6d2a4';c.fillRect(0,0,w,h);const v=oview();M=fitView(v,8,8,w-16,h-16);M.v=v;M.dpr=dpr;
 plan(c,M,{fs:16,min:10,view:v,state:true,under:true});marks(c,M,{secrets:true,daily:true});
 const S=QS(),fs=foundSecrets().length,lit=(S.light.wings||[]).length,db=L.qDaily&&L.qDaily(),near=L.mapNearest(P.x,P.z,4),fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),esc=t=>String(t).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[ch]);
 SIDE.innerHTML=`<div class="lg"><span><i class="dot"></i>You</span><span><i class="sw" style="background:#f7d98f"></i>Lit wing</span><span><i class="sw" style="background:#4a3f36"></i>Dark wing: pass a reading test there to relight a shelf</span><span><i class="st">&#9733;</i>Secret you found, ${fs} of ${Q?Q.CARD_SECRETS.length:0}</span>${db&&!(S.daily&&S.daily.found)?'<span><i class="q">?</i>Today\'s hidden book</span>':''}</div><h4>${lit} of ${Q?Q.LIBRARY_WINGS.length:0} wings lit</h4>${P.y>-3&&P.y<5?`<h4>Nearest from here</h4><ol>${near.map(p=>`<li>${esc(p.name)} <i>${Math.max(1,Math.round(p.d))} m, ${side(fx,fz,p.px-P.x,p.pz-P.z)}</i></li>`).join('')}</ol>`:''}`;
 sz=w+'x'+h;okey=stateKey()}
function drawDot(){if(!M)return;const c=CD.getContext('2d'),d=M.dpr;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,CD.width,CD.height);c.setTransform(d,0,0,d,0,0);const x=M.X(P.x),y=M.Y(P.z),r=Math.max(6,M.s*1.3),p=.5+.5*Math.sin(performance.now()/260);
 c.beginPath();c.arc(x,y,r*(1.6+p*.8),0,Math.PI*2);c.fillStyle='rgba(166,58,42,'+(.28-.18*p)+')';c.fill();you(c,x,y,r,-Math.sin(P.yaw),-Math.cos(P.yaw));
 if(P.y<-3||P.y>5){c.font='italic 700 12px Georgia,serif';c.fillStyle=C.plum;c.textAlign='center';c.fillText(P.y<-3?'You are below':'You are up high',x,y-r*2.6)}}
function open(){if(!P.on)return;if(L.qKind&&L.qKind()&&L.qClose)L.qClose();if(L.closeModal)L.closeModal();for(const k in keys)keys[k]=false;document.exitPointerLock&&document.exitPointerLock();V.hidden=false;on=true;drawBase();drawDot();if(L.ac&&L.ac())L.noise(0,.2,1400,700,.35)}
function close(){if(!on)return;on=false;V.hidden=true;M=null}
L.mapOpen=open;L.mapClose=close;L.mapOn=()=>on;
const m0=L.modal;L.modal=()=>m0()||on;
const k0=L.key;L.key=function(e){if(on){if(e.code==='Escape'||e.code==='KeyE')close();return true}return k0(e)};
const u0=L.use;L.use=function(){if(on){close();return true}return u0()};
addEventListener('resize',()=>{if(on){drawBase();drawDot()}});
const ray=new THREE.Raycaster(),nd=new THREE.Vector2();let down=null;
addEventListener('pointerdown',e=>{down=e.pointerType==='touch'&&e.target===renderer.domElement?{x:e.clientX,y:e.clientY,t:performance.now()}:null},{passive:true});
addEventListener('pointerup',e=>{const d=down;down=null;if(!d||!board||on||!P.on||L.modal()||!board.visible)return;if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>12||performance.now()-d.t>400)return;if(Math.hypot(P.x-BX,P.z-BZ)>7)return;
 nd.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(nd,cam);if(ray.intersectObject(board).length)open()},{passive:true});
function init(){try{buildBoard()}catch(e){console.warn('Map board failed to start',e)}
 const row=document.querySelector('#info .row');if(row&&!document.getElementById('mapB')){const b=document.createElement('button');b.id='mapB';b.textContent='Map';b.style.background='#efe2c4';b.onclick=()=>{if(P.on)open()};row.appendChild(b)}}
const i0=L.init;L.init=function(){i0();init()};
const up0=L.update;L.update=function(dt){up0(dt);if(on){tk-=dt;if(tk<=0){tk=.5;if(stateKey()!==okey||MC.clientWidth+'x'+MC.clientHeight!==sz)drawBase()}drawDot();return}
 if(!cv)return;chk-=dt;if(chk>0)return;chk=1;const k=stateKey();if(k!==key0){key0=k;drawBoard()}};
window.LIBMAP={open,close,nearest:(x,z,n)=>L.mapNearest(x,z,n),board:()=>board};
})();
