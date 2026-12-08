(function(){
const L=window.LIB;
const TH={
 library:{root:196,sc:[0,2,4,7,9],bpm:50,bar:4,prog:[[0,7,16],[-3,4,12],[5,12,21],[0,7,14]],pad:.05,padW:'sine',mel:.3,melW:'sine',melV:.07,oct:2,dur:2.4,bass:0},
 castle:{root:146.8,sc:[0,2,3,5,7,9,10],bpm:60,bar:4,prog:[[0,7,15],[5,12,21],[-2,5,14],[0,7,12]],pad:.045,padW:'triangle',mel:.4,melW:'triangle',melV:.05,oct:2,dur:1.6,bass:.5},
 trail:{root:220,sc:[0,2,4,7,9],bpm:84,bar:4,prog:[[0,7,16],[5,12,16],[7,14,19],[0,7,16]],pad:.03,padW:'sine',mel:.6,melW:'triangle',melV:.06,oct:1,dur:.9,bass:.5},
 port:{root:174.6,sc:[0,2,4,5,7,9,11],bpm:108,bar:6,prog:[[0,7,16],[5,12,21],[7,14,23],[0,7,16],[9,16,24],[5,12,21],[7,14,23],[0,7,12]],pad:.03,padW:'sawtooth',lp:900,mel:.55,melW:'square',melLp:1500,melV:.03,oct:1,dur:.5,bass:.34,lilt:1},
 forest:{root:110,sc:[0,1,3,5,7,8],bpm:40,bar:4,prog:[[0,7,13],[0,6,15],[-2,5,12],[0,7,15]],pad:.05,padW:'triangle',lp:500,mel:.22,melW:'sine',melV:.05,oct:2,dur:3.2,bass:.25,wind:.016,windF:[300,700]},
 sea:{root:130.8,sc:[0,2,7,9,14],bpm:36,bar:4,prog:[[0,7,14],[-5,2,9],[-7,0,7],[0,7,14]],pad:.05,padW:'sine',mel:.2,melW:'sine',melV:.05,oct:2,dur:4,bass:.25,wind:.03,windF:[240,520]},
 sky:{root:261.6,sc:[0,2,4,7,9,11],bpm:44,bar:4,prog:[[0,7,11],[5,12,16],[-3,4,11],[2,9,14]],pad:.04,padW:'sine',mel:.3,melW:'sine',melV:.045,oct:2,dur:3.4,bass:0},
 chapel:{root:130.8,sc:[0,2,4,5,7,9,11],bpm:46,bar:4,prog:[[0,7,16,24],[5,12,21,24],[-5,7,14,23],[0,7,16,19]],pad:.035,padW:'sawtooth',lp:1100,mel:.16,melW:'sine',melV:.04,oct:2,dur:3,bass:.5},
 wonder:{root:207.7,sc:[0,2,4,6,7,9,11],bpm:132,bar:3,prog:[[0,7,16],[2,9,18],[-3,4,12],[5,11,19]],pad:.025,padW:'sine',mel:.6,melW:'sine',melV:.05,oct:3,dur:.7,bass:.4},
 indoors:{root:196,sc:[0,2,4,5,7,9,10],bpm:76,bar:4,prog:[[0,7,16],[5,12,21],[0,7,16],[7,14,22]],pad:.025,padW:'triangle',mel:.5,melW:'triangle',melV:.05,oct:1,dur:.8,bass:.5}
};
const AREA=[[/chapel|church/i,'chapel'],[/sea$/i,'sea'],[/^Lost in/,'forest'],[/Key$|Sands$|Hollow$/,'forest'],[/harbour|quay|port town|ship|lighthouse/i,'port'],[/^Above/,'sky'],[/castle/i,'castle'],[/valley|village|city/i,'trail']];
const M={on:true,cur:null,bus:null,g:{},st:{},next:0,theme:themeOf};
function themeOf(){const F=L.fly;if(L.wonder&&L.wonder.zone&&L.wonder.zone())return 'wonder';if(!F||!F.on)return L.pv?'castle':'library';const a=F.area||'';if(L.land&&L.land.forests&&L.land.forests.some(f=>f.name===a))return 'forest';for(const[r,t]of AREA)if(r.test(a))return t;return L.port&&L.port.roomAt&&L.port.roomAt(F.x,F.y,F.z)?'indoors':'trail'}
function bus(A){if(M.bus)return;M.bus=A.createGain();M.bus.gain.value=M.on?.9:0;const d=A.createDelay(1),fb=A.createGain(),wet=A.createGain();d.delayTime.value=.37;fb.gain.value=.34;wet.gain.value=.3;M.bus.connect(A.destination);M.bus.connect(d);d.connect(fb);fb.connect(d);d.connect(wet);wet.connect(A.destination)}
function gainOf(A,k){if(!M.g[k]){const g=A.createGain();g.gain.value=0;g.connect(M.bus);M.g[k]=g;M.st[k]={b:0,k:2,r:k.length*7919+1}}return M.g[k]}
function rnd(s){s.r=(s.r*16807)%2147483647;return s.r/2147483647}
function tone(A,out,w,f,t,d,v,a,lp){const o=A.createOscillator(),g=A.createGain();o.type=w;o.frequency.value=f;let n=o;if(lp){const q=A.createBiquadFilter();q.type='lowpass';q.frequency.value=lp;o.connect(q);n=q}n.connect(g);g.connect(out);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(0,t+Math.max(a,d*.45),d*.22);o.start(t);o.stop(t+d*1.6+.2)}
function wind(A,out,t,d,v,f){const n=Math.floor(A.sampleRate*d),b=A.createBuffer(1,n,A.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.sin(i/n*Math.PI)**2;const s=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain();s.buffer=b;q.type='bandpass';q.Q.value=.8;q.frequency.setValueAtTime(f[0],t);q.frequency.linearRampToValueAtTime(f[1],t+d*.5);q.frequency.linearRampToValueAtTime(f[0],t+d);g.gain.value=v;s.connect(q);q.connect(g);g.connect(out);s.start(t)}
function beat(A,k,t){const h=TH[k],s=M.st[k],out=M.g[k],bl=60/h.bpm,ch=h.prog[Math.floor(s.b/h.bar)%h.prog.length],p=s.b%h.bar,hz=n=>h.root*Math.pow(2,n/12);
 if(p===0){for(const n of ch)tone(A,out,h.padW,hz(n),t,bl*h.bar*1.05,h.pad,bl*1.2,h.lp);if(h.wind)wind(A,out,t,bl*h.bar,h.wind,h.windF)}
 if(h.bass&&(p===0||(h.lilt&&p===3))&&rnd(s)<h.bass+.5)tone(A,out,'sine',hz(ch[0])/2,t,bl*2,.08,.03);
 const strong=h.lilt?p%3===0:p%2===0;if(rnd(s)<h.mel*(strong?1.3:.7)){s.k=Math.max(0,Math.min(h.sc.length*2-1,s.k+Math.floor(rnd(s)*5)-2));const n=h.sc[s.k%h.sc.length]+12*Math.floor(s.k/h.sc.length);tone(A,out,h.melW,hz(n)*Math.pow(2,h.oct-1),t,h.dur,h.melV,.02,h.melLp)}
 s.b++;return bl}
function tick(){if(!L.ac)return;const A=L.ac();if(!A||A.state!=='running')return;bus(A);const k=themeOf(),now=A.currentTime;
 if(k!==M.cur){if(M.cur&&M.g[M.cur])M.g[M.cur].gain.setTargetAtTime(0,now,1.1);gainOf(A,k).gain.setTargetAtTime(1,now,1.4);M.cur=k;if(M.next<now)M.next=now+.2}
 if(document.hidden||!M.on)return;if(M.next<now-.5)M.next=now+.1;let n=0;while(M.next<now+.6&&n++<8)M.next+=beat(A,k,M.next)}
M.set=v=>{M.on=!!v;if(M.bus&&L.ac){const A=L.ac();M.bus.gain.setTargetAtTime(M.on?.9:0,A.currentTime,.25)}};
setInterval(tick,200);
L.music=M;
})();
