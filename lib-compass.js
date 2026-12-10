(function(){
const L=window.LIB;if(!L)return;const Q=new URLSearchParams(location.search);if(Q.get('explore')!=='1'||Q.get('fly')==='1')return;
const CP={el:null,target:null,rel:0,dist:0,label:'',shown:false};L.compass=CP;
const HALF=Math.PI/3,NEAR=80,CITY=[90,130],GARDEN=[-60,36],CAT=[85,-62],PERCH=[39,-83];
const C=()=>L.chests,S=()=>L.story,M=()=>L.missions;
const pose=()=>{const F=L.fly;if(F&&F.on)return{x:F.x,z:F.z,yaw:F.yaw,out:true};if(typeof P!=='undefined'&&P.on)return{x:P.x,z:P.z,yaw:P.yaw,out:false};return null};
const shut=c=>!c.open&&!(c.wait&&c.wait());
const nearest=(p,list)=>{let b=null,bd=1e9;for(const q of list){const d=Math.hypot(q[0]-p.x,q[1]-p.z);if(d<bd){bd=d;b=q}}return b};
const books=(p,f)=>{const ch=C();if(!ch)return null;return nearest(p,ch.list.filter(c=>shut(c)&&(!f||f(c))).map(c=>[c.x,c.z]))};
const site=id=>{const s=S()&&S().byId[id];return s?[s.x,s.z]:null};
const FIND={
 gate1:p=>{const a=window.RUN&&window.RUN.api;return a&&a.gates?nearest(p,a.gates().filter(g=>!g.open).map(g=>[g.x,g.z])):null},
 chest1:p=>books(p,c=>!c.out),
 castle3:p=>books(p,c=>!c.out),
 garden:()=>GARDEN,
 talk3:p=>{const K=L.port,F=L.fly,h=(F&&F.heard)||{};return K&&K.state?nearest(p,K.state.talkers.filter(t=>!h[t.talk]).map(t=>[t.x,t.z])):GARDEN},
 rabbit:()=>{const W=L.wonder,h=W&&W.api&&W.api.holeAt&&W.api.holeAt();return h?[h[0],h[2]]:GARDEN},
 dragon:()=>PERCH,
 city:()=>CITY,
 camp1:p=>{const s=S();return s?nearest(p,s.camps.filter(c=>!s.done(c[0])).map(c=>[c[2],c[3]])):CITY},
 camps:p=>FIND.camp1(p),
 catapult:()=>CAT,
 gun:()=>{const s=S();return s&&s.rackAt?[s.rackAt[0],s.rackAt[2]]:site('port')},
 port:()=>site('port'),pine:()=>site('pine'),hill:()=>site('hill'),
 forest:p=>books(p,c=>/^wood-/.test(c.id)),
 sail:()=>{const V=L.voyage;return V&&V.dock?[V.dock[0],V.dock[1]]:site('port')},
 shelf:p=>books(p),
 reins:()=>PERCH};
function pick(p){const ch=C(),s=S(),m=M();if(ch&&ch.carry&&ch.carry.size&&s&&s.shelfAt)return{t:'Set the golden book on the Great Shelf',at:s.shelfAt};
 if(!m||!m.list)return null;const left=m.list.filter(q=>!m.done.has(q.id));if(!left.length)return null;const q=left[0],f=FIND[q.id];let at=null;try{at=f?f(p):null}catch(e){}return{t:q.t,at}}
function ui(){if(CP.el)return true;const host=document.getElementById('missionui');if(!host)return false;const css=document.createElement('style');
 css.textContent='#cpass{position:fixed;left:50%;top:78px;transform:translateX(-50%);width:360px;z-index:95;pointer-events:none;display:none;text-align:center}#cpass .s{position:relative;height:24px;overflow:hidden;background:rgba(15,42,51,.86);border:2px solid #d9a441;border-radius:12px}#cpass .s:after{content:"";position:absolute;left:50%;top:0;width:2px;height:6px;margin-left:-1px;background:#efe2c4}#cpass .c{position:absolute;top:3px;width:20px;margin-left:-10px;font:700 12px Inter,system-ui,sans-serif;color:#9fb4b0}#cpass .g{position:absolute;top:5px;width:10px;height:10px;margin-left:-6px;background:#ffd27a;border:2px solid #0f2a33;transform:rotate(45deg);box-sizing:content-box}#cpass .g.edge{border-radius:50%;transform:none}#cpass .b{position:absolute;top:8px;width:5px;height:5px;margin-left:-4px;border:2px solid #d9a441;transform:rotate(45deg)}#cpass .l{display:inline-block;margin-top:4px;padding:2px 10px;border-radius:9px;background:rgba(15,42,51,.86);color:#efe2c4;font:700 13px Inter,system-ui,sans-serif;white-space:nowrap}#cpass .l b{color:#ffd27a}body.cpon #ltoast{top:136px}body.rgoalon.cpon #ltoast{top:136px}body.phone #cpass{transform:none;width:186px}body.phone #cpass .l{font-size:12px;padding:1px 8px;margin-top:2px}@media (max-width:520px){body.phone #cpass{left:auto;right:max(8px,env(safe-area-inset-right));top:calc(72px + env(safe-area-inset-top));width:146px}}body.phone.cpon #ltoast{top:104px}';
 document.head.appendChild(css);const el=document.createElement('div');el.id='cpass';el.innerHTML='<div class="s"></div><span class="l"></span>';host.appendChild(el);CP.el=el;CP.strip=el.firstChild;CP.lab=el.lastChild;
 CP.card=['N','E','S','W'].map(k=>{const d=document.createElement('span');d.className='c';d.textContent=k;CP.strip.appendChild(d);return d});CP.dots=[];for(let i=0;i<4;i++){const d=document.createElement('span');d.className='b';CP.strip.appendChild(d);CP.dots.push(d)}
 CP.gold=document.createElement('span');CP.gold.className='g';CP.strip.appendChild(CP.gold);return true}
const relOf=(p,dx,dz)=>{const fx=-Math.sin(p.yaw),fz=-Math.cos(p.yaw);return Math.atan2(dz*fx-dx*fz,dx*fx+dz*fz)};
const set=(d,k,v)=>{if(d['_'+k]!==v){d['_'+k]=v;d.style[k]=v}};
const px=r=>(50+r/HALF*50).toFixed(1)+'%';
function draw(){const p=pose(),R=window.RUN,hide=!p||!R||R.ph==='title'||(L.modal&&L.modal())||(S()&&S().opening)||(L.ride&&L.ride.on);
 if(hide){if(CP.shown){CP.shown=false;CP.el.style.display='none';document.body.classList.remove('cpon')}return}
 if(!CP.shown){CP.shown=true;CP.el.style.display='block';document.body.classList.add('cpon')}place();
 const DIR=[[0,-1],[1,0],[0,1],[-1,0]];CP.card.forEach((d,i)=>{const r=relOf(p,DIR[i][0],DIR[i][1]),on=Math.abs(r)<HALF;set(d,'display',on?'block':'none');if(on)set(d,'left',px(r))});
 const ch=C(),near=[];if(ch)for(const c of ch.list){if(!shut(c))continue;const dx=c.x-p.x,dz=c.z-p.z,d=Math.hypot(dx,dz);if(d>NEAR||d<2)continue;const r=relOf(p,dx,dz);if(Math.abs(r)<HALF)near.push(r)}
 CP.dots.forEach((d,i)=>{const on=i<near.length;set(d,'display',on?'block':'none');if(on)set(d,'left',px(near[i]))});
 const t=pick(p);CP.target=t;let lab='';
 if(t&&t.at){const dx=t.at[0]-p.x,dz=t.at[1]-p.z,dist=Math.hypot(dx,dz),r=relOf(p,dx,dz),edge=Math.abs(r)>HALF*.94;CP.rel=r;CP.dist=dist;set(CP.gold,'display','block');set(CP.gold,'left',px(Math.max(-HALF*.94,Math.min(HALF*.94,r))));const cn='g'+(edge?' edge':'');if(CP.gold.className!==cn)CP.gold.className=cn;
  const m=dist<10?Math.round(dist):Math.round(dist/5)*5,turn=Math.abs(r)>Math.PI*.75?'behind you':r>HALF?'to your right':r<-HALF?'to your left':'ahead';lab=(document.body.classList.contains('phone')?'':esc(t.t)+' · ')+'<b>'+(dist<3?'here':m+' m '+turn)+'</b>'}
 else{set(CP.gold,'display','none');CP.rel=0;CP.dist=0;lab=t?(document.body.classList.contains('phone')?'Read the clue':esc(t.t)+' · <b>no mark, read the clue</b>'):'<b>Every mission is done</b>'}
 if(CP.label!==lab){CP.label=lab;CP.lab.innerHTML=lab}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEEP=['#mtrack','#chestchip','#flyui .bar','#rgoal','#ltoast'];
function place(){const ph=document.body.classList.contains('phone'),el=CP.el;if(!ph){if(CP.lay!=='pc'){CP.lay='pc';el.style.left='';el.style.top='';el.style.width=''}return}
 const W=innerWidth,H=46,boxes=[];for(const q of KEEP){const e=document.querySelector(q);if(!e)continue;const r=e.getBoundingClientRect();if(r.width&&r.height&&getComputedStyle(e).visibility!=='hidden')boxes.push(r)}
 const fit=top=>{const band=boxes.filter(r=>r.top<top+H&&r.bottom>top);let lo=8,hi=W-8;for(const r of band){if(r.left+r.width/2<W/2)lo=Math.max(lo,r.right+8);else hi=Math.min(hi,r.left-8)}return{lo,hi}};
 let top=50,f=fit(top);if(f.hi-f.lo<150){top=Math.ceil(Math.max(50,...boxes.filter(r=>r.top<120).map(r=>r.bottom))+6);f=fit(top)}
 const w=Math.max(150,Math.min(220,f.hi-f.lo)),l=Math.round(Math.max(f.lo,Math.min((W-w)/2,f.hi-w))),k=l+','+top+','+w;if(CP.lay!==k){CP.lay=k;el.style.left=l+'px';el.style.top=top+'px';el.style.width=w+'px'}}
CP.dbg=()=>({shown:CP.shown,t:CP.target&&CP.target.t,at:CP.target&&CP.target.at,rel:+CP.rel.toFixed(2),dist:+CP.dist.toFixed(1),label:CP.label});
let next=0;function tick(t){requestAnimationFrame(tick);if(t<next)return;next=t+100;if(!ui())return;draw()}
requestAnimationFrame(tick);
})();
