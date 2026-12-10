(function(){
const L=window.LIB;
L.PTS=[];L.found=new Set();
L.pt=o=>{L.PTS.push(Object.assign({lv:'g',reach:1.9,on:()=>true},o));return o};
let AC=null,MG=null,WIND=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=5;const cp=AC.createDynamicsCompressor();cp.threshold.value=-14;cp.knee.value=8;cp.ratio.value=5;cp.attack.value=.003;cp.release.value=.15;const lm=AC.createDynamicsCompressor();lm.threshold.value=-2;lm.knee.value=0;lm.ratio.value=20;lm.attack.value=.001;lm.release.value=.08;MG.connect(cp);cp.connect(lm);lm.connect(AC.destination)}catch(e){AC=null}}if(AC&&AC.state==='suspended')AC.resume();return AC}
addEventListener('pointerdown',()=>ac(),{passive:true});addEventListener('keydown',()=>ac());try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
function unlockAudio(){const a=ac();if(!a)return;if(a.state!=='running'){try{a.resume()}catch(e){}}if(!unlockAudio.done){try{const b=a.createBuffer(1,1,22050),q=a.createBufferSource();q.buffer=b;q.connect(a.destination);q.start(0);unlockAudio.done=a.state==='running'}catch(e){}}}
addEventListener('touchend',unlockAudio,{passive:true});addEventListener('click',unlockAudio,{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&AC&&AC.state!=='running'){try{AC.resume()}catch(e){}}});
L.hear=(x,z,far)=>{const d=Math.hypot(x-P.x,z-P.z);far=far||25;return d<3?1:d>far?0:Math.pow(1-(d-3)/(far-3),1.4)};
function note(f,t0,d,v){if(!AC||v<=0)return;const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain();o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2.003;o.connect(g);o2.connect(g);g.connect(MG);const t=AC.currentTime+t0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2*v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05)}
function noise(t0,d,f0,f1,v,q){if(!AC||v<=0)return;const n=Math.max(1,Math.floor(AC.sampleRate*d)),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.5);const s=AC.createBufferSource();s.buffer=b;const bp=AC.createBiquadFilter();bp.type='bandpass';const t=AC.currentTime+t0;bp.frequency.setValueAtTime(f0,t);bp.frequency.linearRampToValueAtTime(f1,t+d);bp.Q.value=q||1.6;const g=AC.createGain();g.gain.value=v;s.connect(bp);bp.connect(g);g.connect(MG);s.start(t)}
L.note=note;L.noise=noise;L.ac=ac;
const FIRES=[[-13,0],[-33,24.5],[-33,-77]],LPF=[520,820,1250];let FIRE=null;
function fireInit(){const sr=AC.sampleRate,pops=[];for(let k=0;k<6;k++){const d=.018+k*.006,n=Math.floor(sr*d),b=AC.createBuffer(1,n,sr),c=b.getChannelData(0),a=Math.floor(sr*(.003+k*.0006));let y=0;
  for(let i=0;i<n;i++){y+=.3*((Math.random()*2-1)-y);const e=i<a?Math.sin(i/a*Math.PI/2)**2:Math.exp(-(i-a)/(n*.28));c[i]=y*e*2.4}pops.push(b)}
 const bus=AC.createGain();bus.gain.value=1;bus.connect(MG);const lps=LPF.map(f=>{const q=AC.createBiquadFilter();q.type='lowpass';q.frequency.value=f;q.Q.value=.6;q.connect(bus);return q});
 const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.04*(Math.random()*2-1))/1.04;c[i]=l*5}
 const s=AC.createBufferSource();s.buffer=b;s.loop=true;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;lp.Q.value=.5;const g=AC.createGain();g.gain.value=0;s.connect(lp);lp.connect(g);g.connect(bus);s.start();
 FIRE={pops,lps,bed:g,lp}}
function firePop(t0,v){if(!AC||v<=0)return;if(!FIRE)fireInit();const s=AC.createBufferSource();s.buffer=FIRE.pops[Math.floor(Math.random()*FIRE.pops.length)];s.playbackRate.value=.7+Math.random()*.55;
 const i=Math.floor(Math.random()*3),q=FIRE.lps[i],t=AC.currentTime+t0;q.frequency.setTargetAtTime(LPF[i]*(.75+Math.random()*.5),t,.015);
 const g=AC.createGain();g.gain.value=v;s.connect(g);g.connect(q);s.start(t)}
L.firePop=firePop;
const NOTE=[261.6,293.7,329.6,349.2,392,440,493.9,523.3,587.3,659.3];
L.melody=function(x,z,seed){if(!ac())return 0;const v=L.hear(x,z,30);if(v<=0)return 4;let s=seed||Math.floor(Math.random()*1e6);const r=()=>(s=(s*16807)%2147483647)/2147483647;const sc=[0,1,2,4,5,7,9];let t=0,k=2+Math.floor(r()*3);
 for(let i=0;i<10;i++){k=Math.max(0,Math.min(sc.length-1,k+Math.floor(r()*5)-2));const f=NOTE[sc[k]]||NOTE[0],d=i%4===3?.6:.3;note(f,t,1.3,v);if(i%2===0)note(f/2,t,1.6,v*.55);t+=d}note(NOTE[0],t,2.2,v);note(NOTE[2],t,2.2,v*.8);note(NOTE[4]/2,t,2.4,v*.7);return t+1};
const css=document.createElement('style');css.textContent=`#lib{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,94vw);max-height:90vh;overflow:auto;padding:12px 14px;z-index:6;touch-action:pan-y;font-size:14px}
#lib h3{font-family:Georgia,serif;font-size:20px;margin:0}#lib .lv{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#1f5a66}#lib .au{font-size:13px;opacity:.8;margin-bottom:8px}
#lib .bk{display:flex;gap:12px;align-items:flex-start}#lib .pg{flex:0 0 150px;height:220px;border:2px solid #0f2a33;border-radius:2px 8px 8px 2px;background:#fbf3df;box-shadow:3px 3px 0 #0f2a33;overflow:hidden;position:relative;transition:transform .3s;transform-origin:0 50%}
#lib .pg.flip{transform:perspective(500px) rotateY(-16deg)}#lib .pg img{width:100%;height:100%;object-fit:cover;display:block}#lib .pg .tx{position:absolute;inset:9px;font:12px/1.38 Georgia,serif;color:#0f2a33;overflow:hidden}
#lib .pg .dc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10px;background:#1f5a66;color:#efe2c4;font:700 17px Georgia,serif}#lib .pg .dc small{font:600 11px Inter,system-ui,sans-serif;color:#d9a441;margin-top:8px}
#lib .side{flex:1;min-width:0;font-size:13px}#lib .side p{margin:0 0 6px}#lib .btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#lib .btns button{padding:6px 12px;font-size:13px;border-radius:8px}#lib .btns .g{background:#efe2c4}
#lib .read{font:16px/1.55 Georgia,serif;background:#fbf3df;border:2px solid #0f2a33;border-radius:8px;padding:12px 14px;margin:8px 0;user-select:text;-webkit-user-select:text}
#lib .opt{display:block;width:100%;text-align:left;margin:6px 0;background:#fff8e6;font-weight:600}#lib .big{font:700 30px Georgia,serif;margin:4px 0}#lib .note{font-size:12px;opacity:.75}#lib ul{margin:4px 0;padding-left:18px}
#fade{position:fixed;inset:0;background:#0b1418;opacity:0;pointer-events:none;transition:opacity .22s;z-index:4}#fade.on{opacity:1}
#ltoast{position:fixed;left:50%;top:78px;transform:translateX(-50%);padding:6px 14px;font-weight:700;font-size:14px;background:#0f2a33;color:#efe2c4;border:2px solid #d9a441;border-radius:10px;max-width:80vw;text-align:center;pointer-events:none;z-index:3}#ltoast:empty{display:none}
#pkeys{position:fixed;left:50%;bottom:58px;transform:translateX(-50%);display:flex;gap:4px;z-index:3}#pkeys button{width:44px;height:64px;padding:0;border-radius:0 0 8px 8px;background:#fff8e6;font-size:13px}`;
document.head.appendChild(css);
const div=(id,cls)=>{const d=document.createElement('div');d.id=id;if(cls)d.className=cls;document.body.appendChild(d);return d};
let LB,FD,LT,PK;
L.ltoast=(t,ms)=>{LT.textContent=t;clearTimeout(L.ltoast.h);if(ms)L.ltoast.h=setTimeout(()=>{LT.textContent=''},ms)};
L.tp=function(x,y,z,yaw,msg,cb){FD.classList.add('on');L.busy=true;setTimeout(()=>{if(P.sit)standUp();P.x=x;P.z=z;P.y=y;P.ey=y;P.vy=0;if(yaw!=null)P.yaw=yaw;L.applyVis(true);if(cb)cb();setTimeout(()=>{FD.classList.remove('on');L.busy=false;if(msg)toast(msg)},120)},230)};
let modal=null;L.modal=()=>!!modal;
function openM(kind,html){modal=kind;for(const k in keys)keys[k]=false;document.exitPointerLock&&document.exitPointerLock();LB.innerHTML=html;LB.hidden=false}
L.closeModal=function(){if(!modal)return;modal=null;LB.hidden=true;LB.innerHTML='';L.bk=null};
const esc2=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function coverHTML(b){return b.id?`<img alt="" src="${L.B}book-thumbs-1/${b.id}.jpg" onerror="this.outerHTML='<div class=dc>${esc2(b.t).replace(/'/g,'')}<small>${esc2(b.a)}</small></div>'">`:`<div class="dc">${esc2(b.t)}<small>${esc2(b.a)}</small></div>`}
function split(t){const s=t.match(/[^.!?]+[.!?]+/g)||[t],h=Math.ceil(s.length/2);return[s.slice(0,h).join(' '),s.slice(h).join(' ')]}
L.openBook=function(b){const ps=L.passageFor(b.t);L.bk={b,ps,page:0,st:'book'};L.drawBook();ac();noise(0,.18,1800,900,.5);log('You','pulled '+b.t)};
L.drawBook=function(){const k=L.bk,b=k.b,ps=k.ps,pp=split(ps.p.p);let h='';
 if(k.st==='book'){const pg=k.page===0?coverHTML(b):`<div class="tx">${k.page===1&&!ps.own?'<b>A practice passage: '+esc2(ps.p.t)+'</b><br>':''}${esc2(pp[k.page-1]||'')}</div>`;
  h=`<div class="lv">Pulled from ${esc2(b.g.startsWith('the ')?b.g:'the '+b.g+' shelf')}</div><h3>${esc2(b.t)}</h3><div class="au">${esc2(b.a||'')}</div><div class="bk"><div class="pg" id="lpg">${pg}</div><div class="side">`+
  (b.by?`<p><b>${esc2(b.by)}</b> has named this book in public.</p><p class="note">Source: ${esc2(b.src||'')}. Their public recommendations, not an endorsement of this app.</p>`:'')+
  (L.notesHTML?L.notesHTML(b.t):'')+`<p>Page ${k.page+1} of 3.</p><p>${ps.own?'The reading test uses a passage from this book.':'The reading test uses a practice passage, not text from this book.'}</p><p class="note">A practice read: about ${ps.p.p.split(/\s+/).length} words and one question.</p></div></div>`+
  `<div class="btns"><button class="g" data-l="flip">Flip a page<span class="dk"> (F)</span></button><button data-l="test">Take the reading test<span class="dk"> (R)</span></button><button class="g" data-l="close">Put it back<span class="dk"> (E)</span></button></div>`}
 else if(k.st==='intro')h=`<div class="lv">Reading test</div><h3>${esc2(ps.own?b.t:ps.p.t)}</h3><p style="margin:8px 0">Read at your normal pace. The clock starts when you press Start and stops when you press Done. One question follows, without the passage.</p><div class="btns"><button data-l="start">Start<span class="dk"> (Enter)</span></button><button class="g" data-l="back">Back to the book</button></div>`;
 else if(k.st==='read')h=`<div class="lv">Reading</div><div class="read">${esc2(ps.p.p)}</div><div class="btns"><button data-l="done">Done<span class="dk"> (Enter)</span></button></div>`;
 else if(k.st==='q')h=`<div class="lv">One question</div><p style="font-weight:700;margin:8px 0">${esc2(ps.p.q)}</p>${ps.p.o.map((o,i)=>`<button class="opt" data-l="ans:${i}">${i+1}. ${esc2(o)}</button>`).join('')}`;
 else if(k.st==='res'){const ok=k.ans===ps.p.a;h=`<div class="lv">Your read</div><div class="big">${k.wpm} words a minute</div><p>${ok?'You understood it.':'Not this time. The passage said: '+esc2(ps.p.o[ps.p.a])+'.'}</p><p class="note">${Math.round(k.secs)} seconds for ${k.words} words. A practice read in the library.</p><div class="btns"><button data-l="again">Read it again</button><button class="g" data-l="close">Put the book back<span class="dk"> (E)</span></button></div>`}
 if(modal!=='book')openM('book',h);else LB.innerHTML=h};
function bookAct(a){const k=L.bk;if(!k)return;if(a==='flip'&&k.st==='book'){k.page=(k.page+1)%3;L.drawBook();const pg=document.getElementById('lpg');if(pg){pg.classList.add('flip');setTimeout(()=>pg.classList.remove('flip'),300)}noise(0,.12,2400,1400,.35)}
 else if(a==='test'){k.st='intro';L.drawBook()}else if(a==='back'){k.st='book';L.drawBook()}else if(a==='start'){k.st='read';k.t0=performance.now();L.drawBook()}
 else if(a==='done'&&k.st==='read'){k.secs=Math.max(1,(performance.now()-k.t0)/1000);k.words=k.ps.p.p.split(/\s+/).length;k.wpm=window.LIBRARY_PLAY.wpm(k.words,k.secs);k.st='q';L.drawBook()}
 else if(a.startsWith('ans:')&&k.st==='q'){k.ans=+a.slice(4);k.st='res';L.drawBook();log('You','read '+(k.ps.own?k.b.t:'a practice passage')+' at '+k.wpm+' words a minute')}
 else if(a.startsWith('note:')&&k.st==='book'&&L.pickNote){L.pickNote(k.b.t,+a.slice(5));L.drawBook()}
 else if(a==='again'){k.st='intro';L.drawBook()}else if(a==='close'){L.closeModal();noise(0,.16,900,1600,.4)}}
L.key=function(e){if(L.busy)return true;if(modal){const c=e.code;if(c==='Escape'||c==='KeyE'){if(modal==='book'&&L.bk&&L.bk.st==='read')return true;L.closeModal();return true}
  if(modal==='book'){const k=L.bk;if(c==='KeyF')bookAct('flip');else if(c==='KeyR'&&k.st==='book')bookAct('test');else if(c==='Enter'||c==='Space'){e.preventDefault();bookAct(k.st==='intro'?'start':k.st==='read'?'done':k.st==='res'?'again':'test')}else if(/^Digit[1-4]$/.test(c)&&k.st==='q')bookAct('ans:'+(+c.slice(5)-1))}return true}
 if(P.sit&&P.sit.piano&&/^Digit[1-7]$/.test(e.code)){L.pkey(+e.code.slice(5));return true}return false};
L.pick=function(){if(modal||L.busy)return null;const lv=L.lvAt(P.x,P.z,P.y),fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let best=null,bd=99;
 for(const t of L.PTS){if(t.lv!==lv||!t.on())continue;const dx=t.x-P.x,dz=t.z-P.z,d=Math.hypot(dx,dz);if(d>t.reach)continue;if(d>.6&&(dx*fx+dz*fz)/d<.25)continue;const ds=d-(t.btn==='Pull'||t.btn==='Go'?.7:0)-(t.prio?6:0);if(ds<bd){bd=ds;best={kind:'pt',t,d:ds}}}
 const ids=String(L.cur).split('|');for(const id of ids){const r=L.R[id];if(!r||r.lv!==lv)continue;for(const f of r.faces){const rx=P.x-f.x,rz=P.z-f.z,dn=rx*f.nx+rz*f.nz;if(dn<.15||dn>1.9)continue;const lat=rx*f.tx+rz*f.tz;if(Math.abs(lat)>f.len/2+.25)continue;if(-(fx*f.nx+fz*f.nz)<.35)continue;const d=dn+.35;if(d<bd){bd=d;best={kind:'face',f,lat,d}}}}
 return best};
L.useT=function(h){if(h.kind==='pt')return h.t.use(),true;const f=h.f,b=L.bookAt(f.genre,(f.k||0)+Math.floor((h.lat+f.len/2)/.4)+Math.round(f.x*3+f.z*7));L.openBook(b);return true};
L.tipT=function(h,ph){if(h.kind==='pt')return(ph?'':'E: ')+(typeof h.t.label==='function'?h.t.label():h.t.label);return(ph?'Pull a book from ':'E: pull a book from ')+(f=>f==='Classics'?'the shelf':f==='Rare books'?'the rare books':'the '+(L.SHORT[f]||f)+' shelf')(h.f.genre)};
L.tip=function(ph){if(modal)return' ';if(P.sit&&P.sit.piano)return ph?'Tap the keys to play. Stand to leave':'Keys 1 to 7 play notes. E: stand up';if(L.food)return(ph?'Eat ':'E: eat ')+L.FOODN[L.food];if(hud.lib)return L.tipT(hud.lib,ph);return''};
L.useLabel=()=>L.food?'Eat':hud.lib?(hud.lib.kind==='face'?'Pull':hud.lib.t.btn||'Use'):null;
L.use=function(){if(modal){L.closeModal();return true}if(L.busy)return true;if(L.food){L.eat();return true}if(P.sit)return false;pickUse();if(hud.lib&&!P.held){L.useT(hud.lib);return true}return false};
L.pkey=function(n){const f=NOTE[n-1];ac();note(f,0,1.4,1);note(f/2,0,1.2,.4);L.tune=(L.tune||[]).concat(n).slice(-5);L.heardPiano();if(L.tune.join('')==='32123'&&L.onTune){L.tune=[];L.onTune()}};
L.heardPiano=function(){for(const b of bots)if(b.sitK<=0&&b.state!=='race'&&Math.hypot(b.x-22.5,b.z-22.6)<16)b.listenT=7};
L.initPlay=function(){LB=div('lib','card');LB.hidden=true;FD=div('fade');LT=div('ltoast');PK=div('pkeys');PK.hidden=true;PK.innerHTML=['C','D','E','F','G','A','B'].map((n,i)=>`<button data-n="${i+1}">${n}</button>`).join('');
 PK.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b){e.preventDefault();L.pkey(+b.dataset.n)}});
 LB.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)bookAct(b.dataset.l)});
 if(L.initFood)L.initFood();if(L.initSecrets)L.initSecrets();
 L.pt({x:-11.4,z:0,reach:2.6,label:'warm your hands at the fire',btn:'Warm',use:()=>L.warm()});L.pt({x:-31.4,z:24.5,reach:2.4,label:'warm your hands at the fire',btn:'Warm',use:()=>L.warm()});L.pt({x:-33,z:-75.8,reach:2.4,label:'warm your hands at the oven',btn:'Warm',use:()=>L.warm()});
 L.pt({x:30,z:-42.2,reach:2.4,label:'read the table map',btn:'Map',use:()=>L.mapPanel()});
 (L.CURP||[]).forEach(c=>L.pt({x:c.x-.6,z:c.z,reach:1.4,label:c.empty?c.by+"'s shelf is waiting for his picks":'pull '+c.b.t,btn:c.empty?'Look':'Pull',use:()=>{if(c.empty)toast(c.by+"'s shelf is empty until he picks his books.");else L.openBook(c.b)}}));
 const hd=new T.Group();for(const sx of[-1,1]){const m=solo(new T.SphereGeometry(.07,10,8),'#e6b98f',0);m.scale.set(1,1.3,.6);m.position.set(sx*.16,-.22,-.5);hd.add(m)}const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.8}));gl.scale.set(.5,.5,1);gl.position.set(0,-.24,-.52);hd.add(gl);hd.visible=false;cam.add(hd);L.hands=hd};
L.warm=function(){L.warmT=4;ac();for(let i=0;i<10;i++)firePop(Math.random()*1.4,.2+Math.random()*.15);toast('Your hands warm up by the fire.');log('You','warm your hands')};
L.mapPanel=function(){const all=['the Grand Hall','the Fireplace lounge','the Music room','the Genre Stacks','the Kitchen','the Reading nooks',"the Curators' Gallery",'the Map room','the Overlook','the Observatory','the hidden reading cellar','the catacomb archive','the Whispering gallery'],got=all.filter(n=>L.found.has(n));
 openM('map',`<div class="lv">The table map</div><h3>${got.length} of ${all.length} places found</h3><p style="margin:6px 0">Places light up on the map once you have walked in. Secret rooms stay dark until you find them.</p><ul>${all.map(n=>`<li>${got.includes(n)?'<b>'+esc2(n)+'</b>':'<span style="opacity:.5">'+(/cellar|catacomb|Whispering/.test(n)?'A place nobody has mapped':esc2(n))+'</span>'}</li>`).join('')}</ul><div class="btns"><button class="g" data-l="close">Close<span class="dk"> (E)</span></button></div>`)};
L.onRoom=function(id){const r=L.R[id];if(r&&r.name)L.found.add(r.name==='the tower stair'?'the Observatory':r.name);if(L.lvAt(P.x,P.z,P.y)==='w')L.found.add('the Whispering gallery')};
let fx=0;
let HL=null;
function hiLite(){if(!HL){const cv=document.createElement('canvas');cv.width=64;cv.height=64;const c=cv.getContext('2d'),g=c.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,214,140,.9)');g.addColorStop(1,'rgba(255,180,90,0)');c.fillStyle=g;c.fillRect(0,0,64,64);
 HL=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.55}));HL.renderOrder=4;scene.add(HL)}
 const h=hud.lib;if(h&&h.kind==='face'&&!modal){const f=h.f,lat=Math.max(-f.len/2+.4,Math.min(f.len/2-.4,h.lat));HL.visible=true;HL.position.set(f.x+f.tx*lat+f.nx*.06,f.y+.2,f.z+f.tz*lat+f.nz*.06);HL.lookAt(HL.position.x+f.nx,HL.position.y,HL.position.z+f.nz);HL.scale.set(1.1,2.4,1);HL.material.opacity=.4+.15*Math.sin(tt*4)}else HL.visible=false}
L.updatePlay=function(dt){hiLite();if(L.warmT>0){L.warmT-=dt;L.hands.visible=L.warmT>0&&!P.held;L.hands.children[2].material.opacity=.55+.25*Math.sin(tt*9)}else if(L.hands)L.hands.visible=false;
 PK.hidden=!(P.sit&&P.sit.piano&&isPhone());if(P.sit&&P.sit.piano&&!L.atPiano){L.atPiano=true;L.melody(22.5,22.6);L.heardPiano();log('You','play the piano')}if(!(P.sit&&P.sit.piano))L.atPiano=false;
 if(AC){let vm=0;for(const [x,z] of FIRES)vm=Math.max(vm,L.hear(x,z,14)*(L.under?0:1));if(vm>.02&&!FIRE)fireInit();if(FIRE)FIRE.bed.gain.setTargetAtTime(.025*vm*(.85+.15*Math.sin(tt*1.7)),AC.currentTime,.4);
  fx-=dt;if(fx<=0){fx=.08+Math.random()*.26;for(const [x,z] of FIRES){const v=L.hear(x,z,14)*(L.under?0:1);if(v>.05&&Math.random()<.55){const r=Math.random();firePop(0,v*.2*(.3+.7*r*r))}}}
  if(!WIND){const n=AC.sampleRate*3,b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;c[i]=l*6}const s=AC.createBufferSource();s.buffer=b;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=700;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(MG);s.start();WIND={g,f}}
  const w=L.cur==='overlook'?.55:L.cur==='towerT'?.45:String(L.cur).includes('overlook')?.25:0;WIND.g.gain.setTargetAtTime(w*(.75+.25*Math.sin(tt*.4)),AC.currentTime,.6);WIND.f.frequency.setTargetAtTime(500+250*Math.sin(tt*.23),AC.currentTime,.8)}
 if(L.updateFood)L.updateFood(dt);if(L.updateSecrets)L.updateSecrets(dt);if(L.updateBots)L.updateBots(dt)};
})();
