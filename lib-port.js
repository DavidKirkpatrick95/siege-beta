(function(){
const L=window.LIB,PORT={};L.port=PORT;
const PI=Math.PI;
const WALLP=['#efe2c4','#e8d5a9','#dcbf93','#e6c9a8','#cfd8c0','#e3b7a0','#f1e9d6','#c9d3d6','#e9cf8e'];
const ROOFP=['#a63a2a','#8a4a32','#3f6f73','#2f5a62','#b4552f','#4d5a66','#7c3626'];
const SHUT=['#2f5a62','#a63a2a','#3f6f73','#55361f','#d9a441','#4d5a66','#6b7f4a'];
const AWN=['#a63a2a','#2f5a62','#d9a441','#3f6f73','#b4552f'];
const STONE='#c9bd9f',STONED='#a89c80',STONEL='#e3d8bb',WOOD='#7a4f2e',WOODD='#55361f',WOODL='#a47a4c',IRON='#27333a',SILL='#f1e9d6',SAIL='#f4ecd8',GOLD='#d9a441';
const glass=()=>NIGHT?'#f2c46a':'#27424d';
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=(a,r)=>a[Math.floor(r()*a.length)%a.length];
let ROOFG=null;
const roofG=()=>ROOFG||(ROOFG=new T.CylinderGeometry(1,1,1,3,1));

const ZS=.04,ZG=.06,ZC=.09,ZF=.115;
let ZQ=0,MUTE=0,PKB=null,CLIP=null;const zq=()=>.004+((ZQ=(ZQ+1)%32)+1)*.0006;
const clipHit=(x,y,hw,hh)=>{for(const q of CLIP)if(x+hw>q[0]&&x-hw<q[1]&&y+hh>q[2]&&y-hh<q[3])return true;return false};
const pl=(w,h,x,y,z,col,mat)=>MUTE||(CLIP&&clipHit(x,y,w/2,h/2))?0:put(CUR,new T.PlaneGeometry(w,h),col,mat||0,x,y,z+zq(),0,0,0,0);
const tint=(c,k,to)=>'#'+new T.Color(c).lerp(new T.Color(to||'#2a2620'),k).getHexString();
function tri(w,h,x,y,z,col,mat){if(MUTE)return;const g=new T.CircleGeometry(1,3,PI/2);g.scale(w/1.732,h/1.5,1);put(CUR,g,col,mat||0,x,y+h/3,z+zq(),0,0,0,0)}
function disc(rad,x,y,z,col,n){if(MUTE)return;put(CUR,new T.CircleGeometry(rad,n||10),col,0,x,y,z+zq(),0,0,0,0)}
function archG(ww,x,y,z,col,k){if(k===2){tri(ww,ww*.85,x,y,z,col);return}const g=new T.CircleGeometry(ww/2,6,0,PI);if(k===3)g.scale(1,.38,1);put(CUR,g,col,0,x,y,z,0,0,0,0)}
const archH=(ww,k)=>k===1?ww/2:k===2?ww*.85:k===3?ww*.19:0;
const R0=rnd(1207);
const ROOMC=['#2b3c44','#3b3430','#34424a','#2f3a36','#3a3038'],CURT=['#a63a2a','#efe2c4','#3f6f73','#d9a441','#7c5a8a','#6b7f4a','#e3b7a0'];
function pane(ww,wh,x,y,hd,o,r){const pk=o.pkOn,lit=NIGHT&&r()<.72,bg=NIGHT?(lit?pick(['#f2c46a','#eab65c','#f6d488'],r):'#1b272d'):pick(ROOMC,r),ak=o.arch||0,top=y+wh/2,yb=y-wh/2;
 if(o.lv<2){if(pk){for(const s of[-1,1])pl(.12,wh+.12,x+s*(ww/2+.06),y,hd+ZS,SILL)}else pl(ww+.24,wh+.12,x,y,hd+ZS,SILL);if(ak)archG(ww+.24,x,top+.05,hd+ZS,SILL,ak)}
 if(!pk)pl(ww,wh,x,y,hd+ZG,bg);if(ak)archG(ww,x,top,hd+ZG,pk&&!NIGHT?'#5d7f8a':bg,ak);if((o.lv<2&&r()<.5)||(NIGHT&&!lit))return;
 const z=hd+ZC,dk=NIGHT?'#5a3a1c':null,a=r(),c=r();
 if(a<.5){const cc=dk?tint(pick(CURT,r),.35,'#7a4a1c'):pick(CURT,r),op=(.2+r()*.16)*(pk?.4:1);for(const s of[-1,1])pl(ww*op,wh,x+s*ww*(.5-op/2),y,z,cc);pl(ww,wh*.13,x,top-wh*.065,z,tint(cc,.18))}
 else if(a<.6)pl(ww,wh*(.25+r()*.3)*(pk?.3:1),x,top-wh*(pk?.06:.2),z,dk||'#e9dcc0');
 MUTE=pk?1:0;
 if(c<.16){pl(ww*.8,.05,x,y+.02,z,dk||WOODL);for(let k=0;k<4;k++){const bh=.2+r()*.14;pl(.11,bh,x-ww*.28+k*.13,y+.045+bh/2,z,dk||pick(['#a63a2a','#2f5a62','#d9a441','#5e1150'],r))}}
 else if(c<.32){const px=x+(r()-.5)*ww*.4;pl(.24,.2,px,yb+.1,z,dk||'#c96f43');tri(.5,.5,px,yb+.2,z,dk||'#5c8650');tri(.3,.36,px+.12,yb+.2,z,dk||'#6b8f4a')}
 else if(c<.46){const px=x+(r()-.5)*ww*.3,sk=dk||pick(['#e0b89a','#c99a78','#8a5a3c'],r);pl(.5,.42,px,yb+.21,z,dk||pick(['#2f5a62','#a63a2a','#efe2c4','#6b7f4a'],r));disc(.15,px,yb+.56,z,sk,8);pl(.3,.08,px,yb+.7,z,dk||'#3a2a1a')}
 else if(c<.56){const px=x+(r()-.5)*ww*.4,cc=dk||pick(['#2a2620','#c98a4a','#e9e3d6'],r);pl(.36,.2,px,yb+.1,z,cc);pl(.17,.16,px+.14,yb+.27,z,cc);tri(.07,.09,px+.09,yb+.35,z,cc);tri(.07,.09,px+.19,yb+.35,z,cc);pl(.05,.24,px-.19,yb+.2,z,cc)}
 else if(c<.68){const px=x+(r()-.5)*ww*.4;pl(.06,.2,px,yb+.1,z,dk||SILL);tri(.1,.16,px,yb+.2,z,'#ffd98a');pl(.2,.04,px,yb+.02,z,dk||GOLD)}
 else if(c<.76){pl(.5,.34,x,yb+.5,z,dk||WOOD);pl(.4,.24,x,yb+.5,z+.012,dk?'#f2c46a':'#8fb0b8')}MUTE=0}
function win(x,y,hd,o){const r=o.r||R0,ww=o.ww||1,wh=o.wh||1.5,ak=o.arch||0,yb=y-wh/2,top=y+wh/2,fr=o.frame||SILL,ah=archH(ww,ak);pane(ww,wh,x,y,hd,o,r);if(o.lv<1){if(o.pkOn){pl(.07,wh,x,y,hd+ZF,fr);pl(ww,.06,x,yb+wh*.36,hd+ZF,fr);pl(ww+.24,.1,x,yb-.03,hd+ZF,fr)}if(o.balc){box(ww+.6,.09,.42,x,yb-.02,hd+.21,STONEL,0);box(ww+.6,.05,.05,x,yb+.95,hd+.4,IRON,0);for(const k of[0,2.5,5])box(.035,.95,.035,x-(ww+.5)/2+k*(ww+.5)/5,yb+.48,hd+.4,IRON,0)}return}
 box(ww+.34,.12,.26,x,yb-.06,hd+.1,o.sillCol||SILL,0);if(o.lv<2)return;
 const z=hd+ZF;pl(.06,wh+ah*.85,x,y+ah*.42,z,fr);pl(ww,.055,x,yb+wh*.36,z,fr);if(wh>1.6)pl(ww,.055,x,yb+wh*.7,z,fr);for(const s of[-1,1])pl(.12,wh,x+s*(ww/2+.06),y,z,fr);
 if(ak===1)put(CUR,new T.RingGeometry(ww/2,ww/2+.14,8,1,0,PI),fr,0,x,top,z,0,0,0,0);else if(ak===2){for(const s of[-1,1])box(.1,ww*.99,.05,x+s*ww*.25,top+ww*.425,z,fr,0,0,0,s*.53)}else pl(ww+.3,.15,x,top+ah+.075,z,fr);
 if(o.key)box(.22,.32,.12,x,top+ah+.08,hd+.1,o.keyCol||STONEL,0);if(o.ped)tri(ww+.7,.46,x,top+ah+.2,z,fr);
 if(o.shut)for(const s of[-1,1]){if(r()<.06)continue;const c=r()<.3?tint(o.shut,.18):o.shut,sx=x+s*(ww/2+.34);if(r()<.07)box(.44,wh,.04,sx+s*.06,y-.07,hd+.08,c,0,0,0,s*-.11);else{pl(.44,wh,sx,y,hd+ZC,c);for(const k of[-.3,0,.3])pl(.34,.04,sx,y+wh*k,hd+ZF,tint(c,.3))}}
 if(o.balc){box(ww+.6,.09,.42,x,yb-.02,hd+.21,STONEL,0);box(ww+.6,.05,.05,x,yb+.95,hd+.4,IRON,0);for(let k=0;k<=5;k++)box(.035,.95,.035,x-(ww+.5)/2+k*(ww+.5)/5,yb+.48,hd+.4,IRON,0);if(r()<.5){cyl(.13,.1,.2,x-ww*.3,yb+.13,hd+.26,'#c96f43',0,6);box(.24,.22,.2,x-ww*.3,yb+.33,hd+.26,pick(['#c0453a','#5c8650','#e0b040'],r),0)}}
 if(o.flower){box(ww+.1,.22,.28,x,yb-.26,hd+.18,WOODD,0);box(ww,.16,.22,x,yb-.1,hd+.18,'#5c8650',0);box(.2,.12,.16,x-.25,yb,hd+.18,'#c0453a',0);box(.2,.12,.16,x+.22,yb,hd+.18,pick(['#e0b040','#d98ab0','#f1e9d6'],r),0)}
 else if(r()<.06)pl(.5,.7,x+(r()-.5)*.3,yb-.48,hd+.13,pick(['#efe2c4','#a63a2a','#7d95a3'],r))}
function door(x,hd,o){const r=o.r||R0,c=o.doorCol||WOODD;if(o.door===2){pl(2.9,3.3,x,1.65,hd+ZG,WOODD,3);pl(.08,3.3,x,1.65,hd+ZC,IRON);if(o.lv>1){box(3.4,.3,.2,x,3.45,hd+.08,STONEL,0);for(const s of[-1,1])for(const yy of[.8,2.5])pl(1.1,.1,x+s*.75,yy,hd+ZC,IRON)}return}
 const dw=1.2,dh=2.15,ak=o.darch==null?(o.arch===1||o.arch===3?1:0):o.darch;pl(dw,dh,x,dh/2,hd+ZG,c,3);if(ak)archG(dw,x,dh,hd+ZG,o.lv>1?glass():c,1);if(o.lv<2)return;
 const fr=o.frame||STONEL;if(ak){put(CUR,new T.RingGeometry(dw/2,dw/2+.16,8,1,0,PI),fr,0,x,dh,hd+ZF,0,0,0,0);for(const a of[-.8,0,.8])box(.04,dw/2,.03,x-Math.sin(a)*dw/4,dh+Math.cos(a)*dw/4,hd+ZC,fr,0,0,0,a)}else box(1.56,.2,.18,x,dh+.1,hd+.08,fr,0);
 for(const s of[-1,1])pl(.16,dh,x+s*(dw/2+.08),dh/2,hd+ZF,fr);pl(.04,dh,x,dh/2,hd+ZC,tint(c,.35));for(const yy of[.5,1.7])pl(dw-.16,.07,x,yy,hd+ZC,IRON);
 box(1.7,.18,.6,x,.09,hd+.3,STONED,0);box(.08,.08,.08,x+.4,1.05,hd+.12,GOLD,0);const k=r();
 if(k<.4){box(.05,.05,.42,x+dw/2+.5,2.55,hd+.21,IRON,0);box(.22,.3,.22,x+dw/2+.5,2.34,hd+.4,NIGHT?'#ffd98a':'#f0c060',0);box(.28,.05,.28,x+dw/2+.5,2.51,hd+.4,IRON,0)}
 else if(k<.7){cyl(.22,.17,.4,x-dw/2-.5,.2,hd+.4,'#c96f43',0,7);put(CUR,new T.IcosahedronGeometry(.3,0),pick(['#5c8650','#4f7a4a'],r),0,x-dw/2-.5,.62,hd+.4,0,r()*3,0,0)}}
function face(width,hd,h,o){const st=Math.max(1,Math.floor((h-.3)/3)),n=o.n||Math.max(1,Math.floor((width-.8)/2.5)),gap=width/n,slot=o.slot==null?Math.floor(n/2):o.slot;
 for(let s=o.from||0;s<st;s++){const y=s*3+1.75+(o.wy||0),hz=hd+(s>0?(o.jet||0):0),oo=s===1&&o.noble?Object.assign({},o,o.noble):o;
  for(let i=0;i<n;i++){const x=-width/2+gap*(i+.5);if(s===0&&o.door&&i===slot){door(x,hd,o);continue}win(x,y,hz,o.pk&&s<o.pk?Object.assign({},oo,{pkOn:1}):oo)}}}
function sides(w,d,h,front,rest,back){at(0,0,0,0,()=>face(w,d/2,h,front));if(!rest)return;at(0,0,0,PI,()=>face(w,d/2,h,back||rest));at(0,0,0,PI/2,()=>face(d,w/2,h,rest));at(0,0,0,-PI/2,()=>face(d,w/2,h,rest))}

PORT.dress=function(w,d,h,_r,big){const low=L.tier==='low',r=rnd(Math.round(w*977+d*313+h*131)),ak=r()<.5?1:3;
 sides(w,d,h,{door:big?2:1,lv:1,slot:big?null:0,arch:ak,wh:1.3,wy:-.12,r,doorCol:pick([WOODD,'#3f5a4a','#6b2a1a'],r)},low?null:{lv:0,arch:ak,wh:1.3,wy:-.12,r})};

function roof(w,len,h,col,flat,cross){const g=roofG().clone(),rr=w/1.73*1.12,f=flat||1;g.scale(rr,len,rr*f);const go=()=>put(CUR,g,col,0,0,h+rr*f*.5,0,-PI/2,0,0,0);if(cross)at(0,0,0,PI/2,go);else go();return rr*f*1.5}
function chimney(x,z,h,top,smoke,r){const lean=r?(r()-.5)*.09:0;box(.9,top-h+1.2,.9,x,(top+h)/2+.1,z,STONED,1,0,0,lean);box(1.1,.2,1.1,x,top+.8,z,STONE,0,0,0,lean);if(r)for(const s of[-.22,.22])cyl(.14,.17,.4,x+s,top+1.1,z,'#c96f43',0,6);if(smoke){const p=new T.Vector3(x,top+1.6,z).applyMatrix4(XFM());L.land.smoke.push([p.x,p.y,p.z])}}
let _xf=null;const XFM=()=>_xf();
function wearLite(w,d,h,wall,r){const z=d/2+ZS*.5,dk=tint(wall,.17);for(let k=0;k<2;k++){const x=(r()-.5)*(w-1.8),y=1+r()*(h-2.2),s=.5+r()*.9;pl(s*1.3,s*.8,x,y,z,dk);pl(s*.8,s*1.25,x+s*.2,y-s*.3,z,dk)}pl(w,.45,0,.23,z,tint(wall,.3,'#3a4030'));const x=(r()-.5)*(w-1.2),l=1.1+r()*1.5;pl(.2,l,x,h-.3-l/2,z,dk)}
function wear(w,d,h,wall,r,jet,base){const zf=yy=>d/2+(yy>base?jet:0)+ZS,dk=tint(wall,.17),dk2=tint(wall,.3,'#3a4030');
 for(let k=0;k<3;k++){const x=(r()-.5)*(w-1.8),y=1+r()*(h-2.2),s=.5+r()*.9;pl(s*1.3,s*.8,x,y,zf(y),dk);pl(s*.8,s*1.25,x+s*.2,y-s*.3,zf(y),dk)}
 for(let k=0;k<2;k++){const x=(r()-.5)*(w-1.2),l=1.1+r()*1.5;pl(.16+r()*.2,l,x,h-.3-l/2,zf(h),dk)}
 pl(w,.45,0,.23,zf(0),dk2);pl(w*.36,.85,(r()-.5)*w*.55,.42,zf(0),dk2);
 if(r()<.5){const x=(r()-.5)*(w-2.2),y=Math.max(base+.9,3.4)+r()*Math.max(.1,h-base-2.6),z=zf(y)+.004;pl(1.1,.8,x,y,z,'#a85c44',1);pl(.7,.5,x+.5,y-.45,z,'#a85c44',1);pl(.5,.4,x-.5,y+.35,z,'#9a5440',1)}
 if(r()<.65){let x=(r()-.5)*(w-2),y=h-.4-r()*1.5;const c=tint(wall,.5);for(let k=0;k<4;k++){const dx=(r()-.5)*.55,l=.5+r()*.5;if(!CLIP||!clipHit(x+dx/2,y-l/2,.3,l/2))box(.05,l,.02,x+dx/2,y-l/2,zf(y-l/2)+.01,c,0,0,0,Math.atan2(dx,l));x+=dx;y-=l*.96}}
 if(r()<.2){const sx=r()<.5?-1:1,top=h*(.5+r()*.4);for(let k=0;k<8;k++){const yy=.4+r()*top,g=new T.IcosahedronGeometry(.45+r()*.4,0);g.scale(1,1,.3);put(CUR,g,pick(['#4f7a4a','#46703f','#5c8650'],r),0,sx*(w/2-.5-r()*1.4*(1-yy/top)),yy,zf(yy)+.08,0,0,r()*3,0)}}}
const STY={fr:{walls:['#efe6d2','#e9dcc0','#e3d6bc','#f1e9d6','#e6dccb'],roofs:['#4d5a66','#3f4f5c','#56606a'],shuts:['#7d95a3','#9aa9a0','#5f7f8c','#8a9a84']},
 dutch:{walls:['#a85c44','#b0694a','#9a5440','#8f4a3a','#b8785a'],roofs:['#55361f','#7c3626','#4d5a66']},
 baroque:{walls:['#e8c9b0','#d7dcc0','#e6d59a','#cbd6dc','#e3b7a0','#d9c4d6','#c9d8c4'],roofs:['#a63a2a','#8a4a32','#b4552f','#7c3626']}};
function peekHoles(w,h,st,pkN,n,fo){const q=[],gap=w/n;for(let s=0;s<Math.min(st,pkN);s++){const oo=s===1&&fo.noble?Object.assign({},fo,fo.noble):fo,ww=oo.ww||1,wh=oo.wh||1.5,yc=s*3+1.75+(fo.wy||0);for(let i=0;i<n;i++){const xi=-w/2+gap*(i+.5);q.push([xi-ww/2-.06,xi+ww/2+.06,yc-wh/2-.06,yc+wh/2+.06])}}return q}
function peekWall(x,y,z,ry,w,d,h,PD,pkN,st,jet,hbS,wall,wm,n,slot,fo){const t=.16,gap=w/n,slots=[],FL='#8a6a40';
 for(let s=0;s<Math.min(st,pkN);s++){const ya=s*3,yb=s===st-1?h:ya+3,jz=s>0?jet:0,stn=s===0&&hbS>=3,W=stn?w+.05:jz?w+.1:w,zF=d/2+jz+(stn?.025:0),zc=zF-t/2,col=stn?STONE:wall,mt=stn?1:wm,oo=s===1&&fo.noble?Object.assign({},fo,fo.noble):fo,ww=oo.ww||1,wh=oo.wh||1.5,yc=ya+1.75+(fo.wy||0),y0=yc-wh/2,y1=Math.min(yb-.1,yc+wh/2),zm=d/2-PD/2+jz/2;
  box(W,y0-ya,t,0,(ya+y0)/2,zc,col,mt);box(W,yb-y1,t,0,(yb+y1)/2,zc,col,mt);let e=-W/2;
  for(let i=0;i<n;i++){const xi=-w/2+gap*(i+.5);if(s===0&&i===slot)continue;box(xi-ww/2-e,y1-y0,t,(e+xi-ww/2)/2,(y0+y1)/2,zc,col,mt);e=xi+ww/2;slots.push({x:xi,y:ya+.1,s,g:gap,z0:d/2-PD,z1:zF-t,top:yb-ya-.1,wy:y0-ya-.1,wh:y1-y0})}
  box(W/2-e,y1-y0,t,(e+W/2)/2,(y0+y1)/2,zc,col,mt);
  for(const sx of[-1,1])box(.16,yb-ya,PD+jz-t,sx*(W/2-.08),(ya+yb)/2,zm-t/2,col,mt);box(w-.3,.1,PD+jz-t,0,ya+.05,zm-t/2,FL,3)}
 PORT.peekQ.push({x,y,z,ry,w,d,PD,slots,st:Math.min(st,pkN),seed:Math.round(x*131+z*977+w*53)})}
function townhouse(x,y,z,ry,w,d,h,r,o){o=o||{};const lv=o.lv,sty=o.style||(o.plain?'plain':pick(['fr','fr','timber','timber','dutch','baroque','baroque','plain'],r)),S=STY[sty]||{},wall=o.wall||pick(S.walls||WALLP,r),rf=o.roof||pick(S.roofs||ROOFP,r),shut=o.shutCol||pick(S.shuts||SHUT,r),
  timber=sty==='timber'||(sty==='plain'&&!o.plain&&r()<.4),stoneBase=o.stone===false?false:(o.stone||sty==='fr'||r()<.4),brick=o.brick||sty==='dutch',G=o.hollow||0,base=G||3,jet=sty==='timber'&&lv>1&&h>6.2?.4:0,trim=sty==='dutch'?'#f1e9d6':sty==='baroque'?'#f7f2e6':STONEL,wm=brick?1:o.mat||0,PD=1.4,st0=Math.max(1,Math.floor((h-.3)/3)),pkN=!PKB||G||o.door===2||o.noPeek||d<6||w<4.4?0:lv>1?9:1,HP=pkN>=st0?h:pkN*3;let hbS=0;
 at(x,y,z,ry,()=>{if(pkN){if(jet){box(w,3,d-PD,0,1.5,-PD/2,wall,wm);box(w+.1,h-3,d+.4-PD,0,(h+3)/2,.2-PD/2,wall,wm)}else if(HP<h){box(w,HP,d-PD,0,HP/2,-PD/2,wall,wm);box(w,h-HP,d,0,(h+HP)/2,0,wall,wm)}else box(w,h,d-PD,0,h/2,-PD/2,wall,wm)}else if(G){if(jet)box(w+.1,h-G,d+.4,0,(h+G)/2,.2,wall,wm);else box(w,h-G,d,0,(h+G)/2,0,wall,wm)}else if(jet){box(w,3,d,0,1.5,0,wall,wm);box(w+.1,h-3,d+.4,0,(h+3)/2,.2,wall,wm)}else box(w,h,d,0,h/2,0,wall,wm);
  box(w+.2,2.4,d+.2,0,-1.2,0,STONED,0);
  if(stoneBase&&lv>0&&!G){const hb=sty==='fr'||o.stone?3.05:r()<.5?3.05:1.1;hbS=hb;if(pkN){box(w+.05,hb,d+.05-PD,0,hb/2,-PD/2,STONE,1);if(hb<2){box(w+.05,hb,.22,0,hb/2,d/2-.085,STONE,1);for(const sx of[-1,1])box(.2,hb,PD,sx*(w/2-.075),hb/2,d/2-PD/2,STONE,1)}}else box(w+.05,hb,d+.05,0,hb/2,0,STONE,1)}
  const st=Math.max(1,Math.floor((h-.3)/3)),zf=yy=>d/2+(yy>=base?jet:0);
  const n=Math.max(2,Math.floor((w-.8)/2.5)),
   ws=sty==='fr'?{arch:3,wh:1.6,noble:{wh:1.9,balc:1}}:sty==='timber'?{arch:0,ww:.95,wh:1.35}:sty==='dutch'?{arch:1,ww:.85,wh:1.42,wy:-.12,frame:'#f7f2e6',key:1}:sty==='baroque'?{arch:1,ww:.95,wh:1.32,wy:-.14,key:1,frame:'#f7f2e6',noble:{ped:1}}:{arch:o.arch==null?3:o.arch,wh:1.4},fo=Object.assign({},ws,o.ww?{ww:o.ww}:null,o.wh?{wh:o.wh}:null),holes=pkN?peekHoles(w,h,st,pkN,n,fo):o.clip||null;
  if(lv>1){for(let s=1;s<=st;s++){const yy=Math.min(h-.12,s*3+.15);if(G&&yy<G)continue;box(w+.2,.22,.16,0,yy,zf(yy+.3)+.06,timber?WOODD:trim,0)}
   if(G)box(w+.2,.24,.18,0,G+.05,zf(G)+.07,timber?WOODD:trim,0);
   if(timber){const z0=zf(base+1)+.05,n2=Math.max(2,Math.round(w/1.3));for(let k=0;k<=n2;k++){const bx=-w/2+.1+k*(w-.2)/n2;if(pkN&&holes.some(q=>bx+.1>q[0]&&bx-.1<q[1]))continue;box(.2,h-base-.1,.12,bx,(h+base+.1)/2,z0,WOODD,0)}
    for(let s=Math.ceil(base/3);s<st;s++)for(const sx of[-1,1]){CLIP=holes;if(!holes||!clipHit(sx*(w/2-.78),s*3+1.6,.7,1.3))box(.16,2.9,.1,sx*(w/2-.78),s*3+1.6,z0,WOODD,0,0,0,sx*.45);CLIP=null}
    if(jet)for(let k=0;k<=n2;k++)box(.18,.36,.42,-w/2+.1+k*(w-.2)/n2,base-.2,d/2+.2,WOODD,0,.5,0,0)}
   if(sty==='fr'||sty==='baroque'){for(const sx of[-1,1])for(let k=0;k<Math.floor((h-.6)/1.2);k++)box(k%2?.5:.34,.5,.1,sx*(w/2-(k%2?.25:.17)),.5+k*1.2,d/2+.05,trim,0);box(w+.5,.3,.42,0,h-.15,d/2+.12,trim,0);box(w+.3,.14,.3,0,h-.42,d/2+.1,trim,0)}
   if(!o.clean){CLIP=holes;wear(w,d,h,wall,r,jet,base);CLIP=null}}else if(!o.clean){CLIP=holes;wearLite(w,d,h,wall,r);CLIP=null}
  const cross=o.cross==null?(sty==='dutch'||sty==='baroque'?false:sty==='fr'?true:r()<.3):o.cross,gab=(sty==='dutch'||sty==='baroque')&&!cross&&!o.flatRoof;let rh=0,chT=0;
  if(o.flatRoof){box(w+.3,.55,d+.3,0,h+.27,0,wall,0);box(w-.5,.06,d-.5,0,h+.56,0,'#d8cdb4',0);if(lv>0&&r()<.5){box(1.6,2.2,1.6,w*.2,h+1.1,-d*.2,wall,0);pl(.7,1.5,w*.2,h+.8,-d*.2+.81,o.doorCol||WOODD)}if(lv>1&&r()<.6)for(let k=0;k<3;k++){cyl(.22,.16,.4,-w*.3+k*.6,h+.78,d*.3,'#c96f43',0,7);box(.3,.3,.3,-w*.3+k*.6,h+1.1,d*.3,'#5c8650',0)}}
  else if(sty==='fr'){const mh=2.7,g=new T.CylinderGeometry(.53,.7072,1,4,1);g.rotateY(PI/4);g.scale(w+.4,mh,d+.4);put(CUR,g,rf,0,0,h+mh/2,0,0,0,0,0);box(w*.75,.22,d*.75,0,h+mh+.1,0,tint(rf,.2),0);rh=mh+.2;chT=h+mh+1.3;
   if(lv>0){const n=Math.max(1,Math.floor((w-.8)/2.5)),gap=w/n;for(let i=0;i<n;i++){const xx=-w/2+gap*(i+.5);box(1.05,1.25,.9,xx,h+1.1,d/2-.15,wall,0);pl(.7,.85,xx,h+1.12,d/2+.31,glass());archG(.7,xx,h+1.545,d/2+.31,glass(),3);if(lv>1){box(1.25,.1,1,xx,h+1.78,d/2-.12,rf,0);pl(.05,.95,xx,h+1.16,d/2+.33,SILL);box(.95,.08,.2,xx,h+.66,d/2+.34,SILL,0)}}}}
  else{const f=o.flat||(sty==='timber'?1.15:sty==='dutch'?1.25:sty==='baroque'?1.05:.85);rh=cross?roof(d,w+.9,h,rf,f*.85,true):roof(w,gab?d-.3:d+.9,h,rf,f,false);
   if(lv>0&&!gab){const gz=(cross?w:d)/2+.49,gw=(cross?d:w)*1.04,go=()=>{tri(gw,rh*.93,0,h,gz,wall,wm);if(cross)return;if(timber&&lv>1){for(const s of[-1,1])box(.16,rh*.62,.1,s*gw*.17,h+rh*.3,gz+.03,WOODD,0,0,0,s*.42);box(gw*.6,.16,.1,0,h+rh*.36,gz+.03,WOODD,0)}
     if(sty==='timber'||r()<.5){pl(.75,.95,0,h+rh*.36+.62,gz+.02,glass());if(lv>1){pl(.95,.1,0,h+rh*.36+.1,gz+.05,SILL);pl(.05,.95,0,h+rh*.36+.62,gz+.05,SILL)}}else{disc(.42,0,h+rh*.36,gz+.02,glass(),10);if(lv>1)put(CUR,new T.RingGeometry(.42,.54,10),SILL,0,0,h+rh*.36,gz+.05,0,0,0,0)}};
    if(cross){at(0,0,0,PI/2,go);at(0,0,0,-PI/2,go)}else{go();at(0,0,0,PI,()=>tri(gw,rh*.93,0,h,gz,wall,wm))}}
   if(gab&&lv>0){const zz=[d/2+.03,-d/2-.03];if(sty==='dutch'){const n=5;for(const z1 of zz)for(let k=0;k<n;k++){box((w+.3)*(1-k/n),rh/n+.04,.36,0,h+rh*(k+.5)/n,z1,wall,1);if(lv>1)box((w+.3)*(1-k/n)+.16,.09,.46,0,h+rh*(k+1)/n+.045,z1,trim,0)}box(.5,.9,.4,0,h+rh+.5,zz[0],trim,0)}
    else for(const z1 of zz){for(let k=0;k<3;k++){const wk=(w+.3)*(1-k*.3);box(wk,rh/3+.04,.36,0,h+rh*(k+.5)/3,z1,wall,0);if(lv>1){box(wk+.14,.09,.46,0,h+rh*(k+1)/3+.045,z1,trim,0);if(k)for(const s of[-1,1])cyl(.5,.5,.38,s*(wk/2+.3),h+rh*k/3+.5,z1,wall,0,10,PI/2,0,0)}}cyl(w*.19,w*.19,.36,0,h+rh+.02,z1,wall,0,12,PI/2,0,0);if(lv>1)box(.3,.6,.3,0,h+rh+w*.19+.3,z1,GOLD,0)}
    const gz=d/2+.03+.2;disc(.45,0,h+rh*.34,gz,glass(),10);if(lv>1){put(CUR,new T.RingGeometry(.45,.58,10),trim,0,0,h+rh*.34,gz+.03,0,0,0,0);pl(.9,.05,0,h+rh*.34,gz+.03,trim);pl(.05,.9,0,h+rh*.34,gz+.03,trim)}}}
  if(o.hoist){const hy=h+rh*.62,hz=d/2+(gab?.2:.5);box(.28,.28,2.4,0,hy,hz+1,WOODD,0);box(.05,2.6,.05,0,hy-1.4,hz+1.9,IRON,0);box(.7,.7,.7,0,hy-3,hz+1.9,WOODL,3)}
  if(!o.flatRoof&&(r()<.75||o.smoke)){if(sty==='fr')chimney(w*.22*(r()<.5?-1:1),-d*.12,h+rh-1.2,chT,lv>0,lv>1?r:null);else chimney(cross?w*.28:w*.22,cross?0:-d*.2,h,h+rh*(cross?.9:.55)+1.2,lv>0,lv>1?r:null)}
  const slot=o.slot==null?Math.floor(r()*n):o.slot;
  const noSh=o.noShut||sty==='dutch'||(sty==='baroque'&&r()<.5);
  if(pkN)peekWall(x,y,z,ry,w,d,h,PD,pkN,st0,jet,hbS,wall,wm,n,slot,fo);
  sides(w,d,h,Object.assign({door:G?0:o.door||1,from:G?1:0,lv,r,jet,pk:pkN,shut:noSh?null:shut,flower:lv>1&&sty!=='fr'&&r()<.55,slot,n,doorCol:o.doorCol||pick([WOODD,'#3f5a4a','#6b2a1a','#2f4a55','#7c3626'],r)},ws,o.ww?{ww:o.ww}:null,o.wh?{wh:o.wh}:null),lv>0&&!o.frontOnly?Object.assign({lv:Math.min(1,lv),r,from:G?1:0},ws,{noble:null}):null,lv>1&&!o.frontOnly?Object.assign({lv,r,from:G?1:0,shut:noSh?null:shut},ws,{noble:null}):null);
  if(o.shop&&lv>0&&!G){const aw=pick(AWN,r),gap=w/n,sx=-w/2+gap*(slot+.5)+(slot<n-1?gap:-gap);
   for(let k=0;k<4;k++)box(.6,.08,1.7,sx-.9+k*.6,2.75,d/2+.8,k%2?SILL:aw,0,.38,0,0);box(2.4,.3,.06,sx,2.4,d/2+1.62,aw,0);
   box(2.2,.8,.9,sx,.4,d/2+.75,WOOD,3);for(let k=0;k<3;k++)box(.55,.3,.6,sx-.7+k*.7,.95,d/2+.75,pick(['#c0453a','#e0b040','#6b8f4a','#b9c4cc','#d98a3a'],r),0);
   box(.1,.1,1.1,-w/2+.5,4.3,d/2+jet+.55,IRON,0);box(.06,.5,.06,-w/2+.5,4.05,d/2+jet+1,IRON,0);const sc=pick(AWN,r);if(r()<.5)box(1,.7,.08,-w/2+.5,3.5,d/2+jet+1,sc,0);else cyl(.5,.5,.08,-w/2+.5,3.5,d/2+jet+1,sc,0,10,PI/2,0,0);box(.44,.3,.1,-w/2+.5,3.5,d/2+jet+1,GOLD,0)}
  L.land.lights.push((()=>{const p=new T.Vector3(0,h*.55,d/2+.3).applyMatrix4(XFM());return[p.x,p.y,p.z]})())})}

function lamp(x,y,z){cyl(.09,.13,3.6,x,y+1.8,z,IRON,0,6);box(.8,.08,.08,x,y+3.5,z,IRON,0);box(.36,.5,.36,x+.35,y+3.2,z,NIGHT?'#ffd98a':GOLD,0);box(.46,.08,.46,x+.35,y+3.5,z,IRON,0);L.land.lights.push([x+.35,y+3.2,z])}
function barrel(x,y,z,s){s=s||1;cyl(.42*s,.42*s,1.1*s,x,y+.55*s,z,WOOD,3,8);cyl(.45*s,.45*s,.1*s,x,y+.3*s,z,IRON,0,8);cyl(.45*s,.45*s,.1*s,x,y+.8*s,z,IRON,0,8)}
function crate(x,y,z,s,ry,books,r){box(s,s,s,x,y+s/2,z,WOODL,3,0,ry,0);if(books)for(let k=0;k<3;k++)box(s*.24,s*.12,s*.7,x-s*.28+k*s*.28,y+s+.03,z,pick(['#a63a2a','#2f5a62','#d9a441','#5e1150','#3f6f73'],r),0,0,ry,0)}
function cargo(x,y,z,r,n){for(let k=0;k<n;k++){const a=r()*6.28,d=r()*2.4,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;if(r()<.4)barrel(px,y,pz,.9+r()*.3);else{const s=.8+r()*.5;crate(px,y,pz,s,r()*1.5,r()<.5,r);if(r()<.35)crate(px+.1,y+s,pz,s*.8,r()*1.5,true,r)}}}
function bench(x,y,z,ry){at(x,y,z,ry,()=>{box(1.8,.1,.5,0,.5,0,WOOD,3);box(1.8,.5,.08,0,.85,-.24,WOOD,3);for(const s of[-1,1])box(.1,.5,.45,s*.8,.25,0,IRON,0)})}
function tree(x,y,z,s,r){{const q=wp(x,y,z);if(L.keptOut(q.x,q.z,1.2*s,q.y+.05,q.y+5.6*s)){r();r();r();return}}cyl(.22*s,.3*s,2.6*s,x,y+1.3*s,z,WOODD,0,6);const g=new T.IcosahedronGeometry(1.9*s,0);put(CUR,g,pick(['#4f7a4a','#5c8650','#46703f'],r),0,x,y+3.6*s,z,0,r()*6,0,0);const g2=new T.IcosahedronGeometry(1.3*s,0);put(CUR,g2,'#5c8650',0,x+.9*s,y+3*s,z+.5*s,0,r()*6,0,0);cyl(1.1*s,1.2*s,.45,x,y+.22,z,STONE,1,8)}
function stall(x,y,z,ry,r,kind){const aw=pick(AWN,r);at(x,y,z,ry,()=>{box(3,.9,1.3,0,.45,0,WOOD,3);for(const sx of[-1.4,1.4])for(const sz of[-.6,.6])box(.1,2.7,.1,sx,1.35,sz,WOODD,0);
 for(let k=0;k<5;k++)box(.66,.07,2,-1.32+k*.66,2.85,.05,k%2?SILL:aw,0,.22,0,0);box(3.3,.28,.05,0,2.55,1.02,aw,0);
 const cols=kind==='fish'?['#b9c4cc','#9fb0b8','#d4dde2']:kind==='books'?['#a63a2a','#2f5a62','#d9a441','#5e1150']:['#c0453a','#e0b040','#6b8f4a','#d98a3a'];
 for(let k=0;k<4;k++){box(.6,.14,.9,-1.05+k*.7,.97,0,WOODL,0);box(.5,.14,.8,-1.05+k*.7,1.08,0,pick(cols,r),0)}})}
function fountain(x,y,z){cyl(4.4,4.7,.9,x,y+.45,z,STONE,1,10);cyl(4.55,4.55,.16,x,y+.9,z,STONEL,0,10);cyl(3.9,3.9,.08,x,y+.96,z,'#5aa0b0',0,10);cyl(.7,1,2.6,x,y+1.3,z,STONEL,0,8);cyl(2,1.2,.5,x,y+2.8,z,STONE,0,10);cyl(1.7,1.7,.06,x,y+3.06,z,'#5aa0b0',0,10);cyl(.35,.5,1.6,x,y+3.8,z,STONEL,0,8);
 box(1.5,.14,1.1,x-.72,y+4.9,z,GOLD,0,0,0,.28);box(1.5,.14,1.1,x+.72,y+4.9,z,GOLD,0,0,0,-.28);box(.1,.3,1.1,x,y+4.75,z,'#a47a1e',0)}
function clock(x,y,z,ry){at(x,y,z,ry,()=>{cyl(1.5,1.5,.14,0,0,0,SILL,0,14,PI/2,0,0);cyl(1.7,1.7,.1,0,0,-.03,WOODD,0,14,PI/2,0,0);box(.12,1,.06,0,.42,.1,IRON,0);box(.12,.7,.06,.26,.1,.1,IRON,0,0,0,-1.2)})}
function wallRun(ax,az,bx,bz,y,h,gaps){const l=Math.hypot(bx-ax,bz-az),ry=Math.atan2(-(bz-az),bx-ax);at(ax,y,az,ry,()=>{let x=0;const segs=[],gs=(gaps||[]).slice().sort((a,c)=>a[0]-c[0]);for(const [g0,g1] of gs){if(g0>x)segs.push([x,g0]);x=g1}if(x<l)segs.push([x,l]);
  for(const [s0,s1] of segs){const w=s1-s0,c=(s0+s1)/2;box(w,h+2,2.4,c,h/2-1,0,STONE,1);box(w,.3,3.1,c,h+.15,0,STONEL,0);box(w,1,.4,c,h+.8,-1.3,STONE,1);for(let k=0;k<Math.floor(w/2.4);k++)box(1.2,1.9,.55,s0+1.2+k*2.4,h+1.25,1.25,STONE,1)}
  for(const [g0,g1] of gs){const c=(g0+g1)/2,w=g1-g0;box(w+.4,h-4.4,2.4,c,(h+4.4)/2,0,STONE,1);box(w+.4,.3,3.1,c,h+.15,0,STONEL,0);box(w+1.2,.5,2.9,c,4.3,0,STONEL,0);for(const s of[-1,1])box(.7,4.4,2.8,c+s*(w/2+.1),2.2,0,STONEL,1)}})}
function wtower(x,y,z,h,roofed,r){cyl(3.6,4,h+3,x,y+h/2-.5,z,STONE,1,12);cyl(4.1,3.9,.6,x,y+h+1.2,z,STONEL,0,12);for(let k=0;k<10;k++){const a=k/10*PI*2;box(1.1,1.3,.6,x+Math.cos(a)*3.8,y+h+2.1,z+Math.sin(a)*3.8,STONE,1,0,-a+PI/2,0)}
 for(let k=0;k<3;k++){const a=k*2.1+r()*2;box(.5,1.5,.2,x+Math.cos(a)*3.85,y+h*.6,z+Math.sin(a)*3.85,glass(),0,0,-a+PI/2,0)}
 if(roofed){put(CUR,new T.ConeGeometry(4.4,5.4,12),'#2f5a62',0,x,y+h+4.6,z,0,0,0,0);box(.1,2.2,.1,x,y+h+8.2,z,IRON,0);box(1.5,.8,.05,x+.75,y+h+8.8,z,'#a63a2a',0)}else{cyl(.5,.3,.9,x,y+h+1.95,z,IRON,0,8);box(.5,.5,.5,x,y+h+2.6,z,NIGHT?'#ffb04a':'#e0803a',0);L.land.lights.push([x,y+h+2.6,z]);box(.1,4,.1,x+2.4,y+h+3.4,z,IRON,0);box(1.6,1,.05,x+3.2,y+h+4.8,z,GOLD,0)}}
function gate(x,y,z,lv){at(x,y,z,PI/2,()=>{for(const s of[-1,1]){box(3.4,8,3.4,s*5,4,0,STONE,1);box(3.9,.6,3.9,s*5,8.3,0,STONEL,0);put(CUR,new T.ConeGeometry(2.9,3.4,4),'#a63a2a',0,s*5,10.3,0,0,PI/4,0,0);if(lv>0)box(.6,1.2,.1,s*5,5.6,1.74,glass(),0)}
  box(7,1.6,2.4,0,7,0,STONE,1);box(7.4,.4,2.8,0,8,0,STONEL,0);box(2.6,1,.1,0,7,1.24,'#2f5a62',0);box(.9,.5,.12,-.42,7,1.3,GOLD,0,0,0,.25);box(.9,.5,.12,.42,7,1.3,GOLD,0,0,0,-.25);
  for(const s of[-1,1]){box(.5,5,.3,s*3,2.5,.3,WOODD,3,0,s*.9,0);lamp(s*2.6,0,2.6)}})}
function crane(x,y,z,ry,r){at(x,y,z,ry,()=>{cyl(3,3.3,3.4,0,1.7,0,STONE,1,10);box(4.6,4.2,4.6,0,5.5,0,WOOD,3);put(CUR,new T.ConeGeometry(3.8,3.2,4),'#4d5a66',0,0,9.2,0,0,PI/4,0,0);
  box(.5,.5,13,0,9.2,5,WOODD,3,-.5,0,0);box(.3,.3,7,0,6.6,4,WOODD,3,-1.05,0,0);box(.05,7.5,.05,0,8.4,10.6,IRON,0);box(1.2,1.1,1.2,0,4.2,10.6,WOODL,3);box(1.3,.08,.08,0,4.9,10.6,IRON,0);
  cyl(1.6,1.6,.5,2.5,5.2,0,WOODD,3,12,0,0,PI/2)})}
function pier(z,x0,x1,y,r,lv){const len=x1-x0;(L.walkS=L.walkS||[]).push({cx:(x0+x1)/2,cz:z,c:1,s:0,hl:len/2,hw:2.5,ya:y,yb:y});box(len,.4,5,(x0+x1)/2,y-.2,z,WOOD,3);for(let k=0;k<=len/7;k++)for(const s of[-1,1]){const x=x0+3+k*7;if(x>x1)continue;cyl(.32,.36,6.4,x,y-2.8,z+s*2.4,WOODD,0,7);if(lv>0&&k%2===0)cyl(.2,.24,.9,x,y+.45,z+s*2.25,IRON,0,6)}
 if(lv>0){lamp(x1-1.2,y,z+1.9);cargo(x0+10+r()*8,y,z-1,r,4);cargo(x1-9,y,z+.6,r,3)}}
function hullShape(len,beam){const s=new T.Shape(),h=len/2,b=beam/2;s.moveTo(-h,-b*.62);s.quadraticCurveTo(-h*.2,-b*1.12,h*.55,-b*.7);s.quadraticCurveTo(h*.9,-b*.3,h,0);s.quadraticCurveTo(h*.9,b*.3,h*.55,b*.7);s.quadraticCurveTo(-h*.2,b*1.12,-h,b*.62);s.lineTo(-h,-b*.62);return s}
function hull(len,beam,y0,y1,col,sc,mat){const g=new T.ExtrudeGeometry(hullShape(len*(sc||1),beam*(sc||1)),{depth:y1-y0,bevelEnabled:false,curveSegments:5});g.rotateX(-PI/2);put(CUR,g,col,mat||0,0,y0,0,0,0,0,0)}
function mast(x,h,yd,sails,set,r){cyl(.2,.3,h,x,yd+h/2,0,WOODD,0,7);const n=sails;for(let k=0;k<n;k++){const y=yd+h*(.42+k*.3),w=(7.5-k*1.8)*(h/17);cyl(.11,.11,w,x,y,0,WOODD,0,6,PI/2,0,0);
  if(set){box(.16,h*.25,w*.94,x+.2,y-h*.135,0,SAIL,0);const g=new T.SphereGeometry(1,8,4);g.scale(.55,h*.11,w*.4);put(CUR,g,SAIL,0,x+.3,y-h*.135,0,0,0,0,0)}else{cyl(.3,.3,w*.86,x,y-.34,0,SAIL,0,6,PI/2,0,0);for(const s of[-1,0,1])box(.7,.1,.1,x,y-.34,s*w*.3,WOODD,0)}}
 box(.06,1.4,.06,x,yd+h+.6,0,IRON,0);box(1.5,.6,.05,x+.75,yd+h+1,0,pick(['#a63a2a','#2f5a62','#d9a441'],r),0)}
let SGB=null;
function hullRing(len,beam,y0,y1,col,sc,mat,hs){const s=hullShape(len*sc,beam*sc);s.holes.push(new T.Path().setFromPoints(hullShape(len*.955*(hs||1),beam*.92*(hs||1)).getPoints(8)));const g=new T.ExtrudeGeometry(s,{depth:y1-y0,bevelEnabled:false,curveSegments:5});g.rotateX(-PI/2);put(CUR,g,col,mat||0,0,y0,0,0,0,0,0)}
function hullDeck(len,beam,y0,y1,col,sc,holes){const s=hullShape(len*sc,beam*sc);for(const [x0,x1,z0,z1] of holes){const p=new T.Path();p.moveTo(x0,-z1);p.lineTo(x1,-z1);p.lineTo(x1,-z0);p.lineTo(x0,-z0);p.lineTo(x0,-z1);s.holes.push(p)}const g=new T.ExtrudeGeometry(s,{depth:y1-y0,bevelEnabled:false,curveSegments:5});g.rotateX(-PI/2);put(CUR,g,col,3,0,y0,0,0,0,0,0)}
function hullHW(len,beam){const p=hullShape(len*.955,beam*.92).getPoints(10);return x=>{let m=0;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];if((a.x-x)*(b.x-x)<=0&&a.x!==b.x){const t=(x-a.x)/(b.x-a.x);m=Math.max(m,Math.abs(a.y+(b.y-a.y)*t))}}return m}}
const BOOKS=['#a63a2a','#2f5a62','#d9a441','#5e1150','#3f6f73','#7a4f2e','#efe2c4','#6b7f4a','#27333a','#b4552f'],LIT=()=>NIGHT?'#ffe2a0':'#f6cf6a';
function shelfRun(w,h,n,r,lo){box(w,h,.34,0,h/2,0,WOODD,3);box(w-.12,h-.12,.04,0,h/2,.16,'#3a2a1c',0);for(let k=0;k<n;k++){const y0=.1+k*(h-.14)/n;box(w-.1,.05,.3,0,y0-.02,.04,WOOD,3);let xx=-w/2+.1;while(xx<w/2-.14){const bw=(.07+r()*.1)*(lo?2.2:1),bh=(h-.14)/n*(.55+r()*.35);if(r()<.07){xx+=bw;continue}box(Math.min(bw,w/2-.08-xx),bh,.22,xx+bw/2,y0+bh/2,.08,pick(BOOKS,r),0);xx+=bw+.012}}}
function lantern(x,y,z,l){box(.03,l,.03,x,y-l/2,z,IRON,0);box(.26,.34,.26,x,y-l-.17,z,LIT(),0);box(.34,.05,.34,x,y-l,z,IRON,0);box(.34,.05,.34,x,y-l-.34,z,IRON,0)}
function candleS(x,y,z){cyl(.03,.03,.16,x,y+.08,z,SILL,0,5);put(CUR,new T.ConeGeometry(.035,.1,5),'#ffd98a',0,x,y+.21,z,0,0,0,0)}
function cabin(L,W,Y,CH,dz,big,r,lv){const OUT='#6b4426',IN='#dcc7a0',t=.22,lo=!lv,
  gl=(w,h,cx,cy,cz,zw)=>{if(SGB)into(SGB,()=>zw?box(.04,h,w,cx,cy,cz,NIGHT?'#ffd98a':'#9fd3dc',0):box(w,h,.04,cx,cy,cz,NIGHT?'#ffd98a':'#9fd3dc',0));if(zw){box(.07,h,.06,cx,cy,cz,WOODD,0);box(.07,.06,w,cx,cy,cz,WOODD,0);box(.3,.08,w+.2,cx,cy-h/2-.04,cz,WOODL,0)}else{box(.06,h,.07,cx,cy,cz,WOODD,0);box(w,.06,.07,cx,cy,cz,WOODD,0);box(w+.2,.08,.3,cx,cy-h/2-.04,cz,WOODL,0)}},
  wx=(sz,wins)=>{let c=-L/2;const p1=(a,b,y0,y1)=>{if(b-a<.01||y1-y0<.01)return;box(b-a,y1-y0,t,(a+b)/2,Y+(y0+y1)/2,sz*(W/2-t/2),OUT,3);box(b-a,y1-y0,.04,(a+b)/2,Y+(y0+y1)/2,sz*(W/2-t-.03),IN,0)};for(const [a,b,y0,y1] of wins){p1(c,a,0,CH);p1(a,b,0,y0);p1(a,b,y1,CH);c=b;gl(b-a,y1-y0,(a+b)/2,Y+(y0+y1)/2,sz*(W/2-t/2),0)}p1(c,L/2,0,CH)},
  wz=(xc,sx,wins)=>{let c=-W/2+t;const p1=(a,b,y0,y1)=>{if(b-a<.01||y1-y0<.01)return;box(t,y1-y0,b-a,xc,Y+(y0+y1)/2,(a+b)/2,OUT,3);box(.04,y1-y0,b-a,xc+sx*(t/2+.03),Y+(y0+y1)/2,(a+b)/2,IN,0)};for(const [a,b,y0,y1,dr] of wins){p1(c,a,0,CH);p1(a,b,0,y0);p1(a,b,y1,CH);c=b;if(!dr)gl(b-a,y1-y0,xc,Y+(y0+y1)/2,(a+b)/2,1)}p1(c,W/2-t,0,CH)};
 const sw=big?[[-L*.22-.8,-L*.22+.8,.95,2.05],[L*.22-.8,L*.22+.8,.95,2.05]]:[[-.8,.8,.95,2.05]];wx(1,sw);wx(-1,sw);
 const ns=big?5:3,pw=(W-1.4)/ns,st=[];for(let i=0;i<ns;i++){const c=-W/2+.7+pw*(i+.5);st.push([c-pw/2+.14,c+pw/2-.14,.85,2.4])}wz(-L/2+t/2,1,st);
 wz(L/2-t/2,-1,big?[[-W*.3-.5,-W*.3+.5,1.1,2],[dz-.7,dz+.7,0,2.62,1],[W*.33-.45,W*.33+.45,1.1,2]]:[[dz-.6,dz+.6,0,2.62,1]]);
 box(.08,2.58,1.3,L/2+.5,Y+1.29,dz+(big?1.25:1.1),'#2f4a55',3,0,-.5,0);box(.3,.1,1.5,L/2-.1,Y+2.7,dz,GOLD,0);
 box(L-.04,.3,W-.04,0,Y-.142,0,'#b98a52',3); const RX=big?.5:0,RL=big?L*.52:L*.55,RW=W*.5;box(RL,.02,RW,RX,Y+.02,0,'#7c3626',0);box(RL-.4,.02,RW-.4,RX,Y+.03,0,'#a63a2a',0);box(RL-1,.02,RW-1,RX,Y+.04,0,'#d9a441',0);box(RL-1.24,.02,RW-1.24,RX,Y+.05,0,'#2f5a62',0);
 for(let x=-L/2+1;x<L/2-.3;x+=1.7)box(.22,.22,W-.5,x,Y+CH-.11,0,WOODD,3);
 box(.8,.45,W-1.4,-L/2+t+.44,Y+.225,0,WOOD,3);box(.74,.12,W-1.6,-L/2+t+.44,Y+.51,0,'#a63a2a',0);for(const s of[-1,1])box(.5,.34,.5,-L/2+t+.44,Y+.74,s*(W/2-1.2),'#d9a441',0,0,.4,0);
 at(-L/2+2.5,Y,0,0,()=>{box(1.1,.08,2.5,0,.8,0,WOOD,3);for(const sx of[-.45,.45])for(const sz of[-1.15,1.15])box(.1,.8,.1,sx,.4,sz,WOODD,3);box(.95,.46,.7,0,.54,.8,WOODD,3);for(const q of[.42,.64])box(.04,.1,.4,.49,q,.8,GOLD,0);
  box(.5,.04,.72,0,.86,-.25,'#f4ecd8',0);box(.02,.046,.72,0,.862,-.25,'#a63a2a',0);for(let q=0;q<4;q++)box(.16,.006,.5,-.12,.884,-.44+q*.13,'#8a8a80',0);box(.02,.32,.02,.22,1,-.62,'#f4ecd8',0,0,0,.4);cyl(.05,.06,.08,.3,.88,-.62,'#27333a',0,6);
  box(.2,.3,.2,-.25,1.02,.95,LIT(),0);box(.26,.04,.26,-.25,.86,.95,IRON,0);box(.26,.04,.26,-.25,1.18,.95,IRON,0);cyl(.03,.14,.3,.15,.99,.35,GOLD,0,6);put(CUR,new T.SphereGeometry(.22,10,8),'#2f6f9a',0,.15,1.34,.35,0,0,0,0);for(const [a,b,c] of[[.1,.1,.2],[-.12,.05,-.18],[.02,-.1,.21]])put(CUR,new T.IcosahedronGeometry(.07,0),'#6b8f4a',0,.15+a,1.34+b,.35+c,0,0,0,0);
  cyl(.035,.05,.5,-.2,.87,-.9,GOLD,0,6,PI/2,0,.4);candleS(.3,.84,.75)});
 at(-L/2+1.6,Y,0,PI/2,()=>{box(.62,.1,.6,0,.5,0,'#a63a2a',0);box(.66,1.15,.08,0,1.02,-.32,WOODD,3);box(.52,.8,.04,0,1.06,-.27,'#a63a2a',0);for(const sx of[-.27,.27])for(const sz of[-.25,.25])box(.07,.5,.07,sx,.25,sz,WOODD,3);for(const sx of[-.33,.33])box(.07,.07,.5,sx,.78,0,WOODD,3)});
 const tx=big?L*.14:L*.12,tr=big?1.25:.8;at(tx,Y,big?-.3:-.5,0,()=>{cyl(tr,tr,.08,0,.82,0,WOOD,3,10);cyl(.16,.42,.8,0,.4,0,WOODD,3,8);cyl(tr-.2,tr-.2,.012,0,.868,0,'#efe2c4',0,10);for(const [a,b,rr] of[[-.3,.2,.2],[.35,-.1,.26],[.05,.45,.14],[-.2,-.4,.12]])cyl(rr*tr,rr*tr,.008,a*tr,.878,b*tr,'#8fa77a',0,7);box(tr*.9,.006,.03,0,.884,.05,'#a63a2a',0,0,.5,0);box(tr*.5,.006,.03,.2*tr,.884,-.3*tr,'#a63a2a',0,0,-.9,0);
  cyl(.12,.12,.04,-.5*tr,.89,-.5*tr,GOLD,0,10);candleS(.55*tr,.86,.5*tr);candleS(-.6*tr,.86,.4*tr);for(let q=0;q<(big?4:3);q++){const a=q*PI*2/(big?4:3)+.6;cyl(.24,.2,.5,Math.cos(a)*(tr+.5),.25,Math.sin(a)*(tr+.5),WOODD,3,8);cyl(.25,.25,.06,Math.cos(a)*(tr+.5),.53,Math.sin(a)*(tr+.5),'#a63a2a',0,8)}});
 at(big?0:.2,Y,-W/2+t+.58,0,()=>{box(2.2,.5,1,0,.25,0,WOODD,3);box(2.1,.16,.9,0,.58,0,'#f4ecd8',0);box(.5,.14,.7,-.75,.72,0,'#f4ecd8',0);box(1.3,.1,.94,.36,.68,0,'#2f5a62',0);box(1.3,.03,.2,.36,.74,.2,'#d9a441',0);for(const sx of[-1.08,1.08])for(const sz of[-.46,.46])box(.09,2,.09,sx,1,sz,WOODD,3);box(2.25,.09,.09,0,2,.46,WOODD,3);box(.04,1.35,.5,1.06,1.3,.2,'#a63a2a',0);box(.04,1.35,.5,-1.06,1.3,.2,'#a63a2a',0);for(const q of[-.5,.5])box(.7,.04,.3,q,.25,.51,GOLD,0)});
 at(big?1.9:-1.6,Y,-W/2+t+.5,.2,()=>{box(.95,.5,.56,0,.25,0,WOOD,3);put(CUR,new T.CylinderGeometry(.28,.28,.95,8,1,false,0,PI),WOOD,3,0,.5,0,0,0,PI/2,0);for(const q of[-.3,.3])box(.07,.8,.6,q,.4,0,GOLD,0);box(.12,.14,.04,0,.42,.29,GOLD,0)});
 at(L/2-t-.2,Y,big?-W*.3-.1+0:-W*.26,-PI/2,()=>shelfRun(big?2.6:1.5,big?.9:2.3,big?2:5,r,lo));
 if(big){at(L/2-t-.2,Y,W*.33,-PI/2,()=>shelfRun(1.9,.9,2,r,lo));at(.2,Y,W/2-t-.2,PI,()=>{shelfRun(2.9,2.5,6,r,lo)});
  at(-L/2+2.9,Y,W*.32,0,()=>{box(.5,.06,.5,0,.03,0,WOODD,3);box(.07,1.5,.07,0,.75,0,WOODD,3);box(.6,.05,.05,0,1.5,0,WOODD,3);box(.16,.3,.2,.2,1.68,0,'#3f8f5a',0);box(.12,.14,.16,.2,1.9,.04,'#c0392b',0);box(.04,.05,.1,.2,1.88,.16,'#e0b040',0);box(.07,.34,.1,.2,1.42,-.1,'#2f6fb0',0)});
  at(3.4,Y,W/2-t-.45,0,()=>{box(.6,.6,.5,0,.3,0,WOODD,3);box(.56,.04,.46,0,.42,0,'#3a2a1c',0);for(let q=0;q<9;q++)cyl(.06,.06,.02,-.18+(q%3)*.18,.63+Math.floor(q/3)*.012,-.12+Math.floor(q/3)*.1,GOLD,0,6);put(CUR,new T.IcosahedronGeometry(.07,0),'#c0392b',0,.1,.66,.1,0,0,0,0);box(.6,.5,.06,0,.82,-.3,WOODD,3,-.5,0,0)});
  at(-1.9,Y+1.72,-W/2+t+.06,0,()=>{box(1.5,1,.05,0,0,0,GOLD,0);box(1.36,.86,.05,0,0,.012,'#a9cbd3',0);box(1.36,.34,.05,0,-.26,.02,'#2f6f9a',0);box(.5,.1,.05,0,-.12,.03,'#6b4426',0);box(.03,.36,.05,0,.1,.03,'#6b4426',0);tri(.34,.3,.02,-.02,.05,'#f4ecd8')});
  at(L/2-t-.08,Y+1.9,dz+1.5,-PI/2,()=>{cyl(.24,.24,.05,0,0,0,GOLD,0,12,PI/2,0,0);cyl(.19,.19,.06,0,0,0,'#f4ecd8',0,12,PI/2,0,0);box(.02,.16,.07,0,.06,0,'#27333a',0,0,0,.6)})}
 lantern(big?-1.4:-.9,Y+CH-.2,big?1.6:.9,.4);if(big)lantern(2.6,Y+CH-.2,-1.2,.4)}
function hold(len,beam,fb,YF,xh0,xh1,zh0,zh1,big,r,lv){const hw=hullHW(len,beam),H=fb-YF,lo=!lv,x0=-len*.45,x1=len*.4,xb=-len*.262,xf=len*.29,PAN='#b98a5a';
 for(let x=x0+.8;x<x1;x+=2.3){const w=hw(x)-.12,hit=x>xh0-.25&&x<xh1+.25;if(hit)box(.26,.26,w+zh0-.2,x,fb-.16,(zh0-.2-w)/2,WOODD,3);else box(.26,.26,w*2,x,fb-.16,0,WOODD,3);for(const s of[-1,1]){box(.24,H,.3,x,YF+H/2,s*(w-.1),WOODD,3);if(!(hit&&s>0))box(.2,.2,1.1,x,fb-.62,s*(w-.62),WOODD,3,s*.75,0,0)}}
 for(const s of[-1,1])for(const yy of[.42,1.12,1.82,2.52])for(let x=x0+.8;x<x1-2.3;x+=2.3){const a=hw(x)-.1,b=hw(x+2.3)-.1;at(x+1.15,YF+yy,s*(a+b)/2,Math.atan2(-s*(b-a),2.3),()=>box(2.34,.62,.06,0,0,0,yy>1&&yy<2?'#b08a5a':'#a07a4c',3))}
 for(const s of[-1,1])for(let x=x0+.8;x<x1-2.3;x+=2.3){const a=hw(x)-.1,b=hw(x+2.3)-.1;at(x+1.15,YF+H/2,s*((a+b)/2+.07),Math.atan2(-s*(b-a),2.3),()=>box(2.4,H+.3,.05,0,0,0,'#6b4a2c',0))}
 for(const mx of[len*.2,-len*.1])cyl(.32,.38,H,mx,YF+H/2,0,WOODD,3,8);
 {const n=Math.ceil(H/.4),run=xh1-xh0-.3,zm=(zh0+zh1)/2;for(let k=0;k<n;k++)box(run/n+.05,.06,zh1-zh0-.24,xh0+.2+(k+.5)*run/n,fb-(k+1)*H/n+.03,zm,WOODL,3);for(const zs of[zh0+.08,zh1-.08]){box(Math.hypot(run,H)+.2,.34,.08,xh0+.2+run/2,YF+H/2+.1,zs,WOODD,3,0,0,-Math.atan2(H,run));box(Math.hypot(run,H),.06,.06,xh0+.2+run/2,YF+H/2+1,zs,WOODD,0,0,0,-Math.atan2(H,run))}
  for(const [cx,cz,cw,cd] of[[(xh0+xh1)/2,zh0-.08,xh1-xh0+.3,.16],[(xh0+xh1)/2,zh1+.08,xh1-xh0+.3,.16],[xh1+.08,zm,.16,zh1-zh0]])box(cw,.34,cd,cx,fb+.23,cz,WOODD,3);for(const px of[xh0,xh1])for(const pz of[zh0-.08,zh1+.08]){box(.1,1,.1,px,fb+.56,pz,WOODD,0)}for(const pz of[zh0-.08,zh1+.08])box(xh1-xh0,.08,.08,(xh0+xh1)/2,fb+1.04,pz,WOODL,0);box(.08,.08,zh1-zh0+.16,xh1,fb+1.04,zm,WOODL,0)}
 for(let x=x0+2.2;x<x1-1;x+=3.1)lantern(x,fb-.3,x>xh0-1&&x<xh1+1?-1.2:0,.3);
 for(const xbk of[xb,xf]){const w=hw(xbk)-.1;for(const s of[-1,1])box(.14,H,w-.75,xbk,YF+H/2,s*(w+.75)/2,PAN,3);box(.14,H-2.15,1.5,xbk,YF+2.15+(H-2.15)/2,0,PAN,3);box(.2,.12,1.7,xbk,YF+2.2,0,WOODD,3)}
 for(let x=x0+1.1;x<xb-.9;x+=1.3)for(const s of[-1,1]){const w=hw(x)-.9;for(let z=1.25;z<w;z+=1.2){const n=lo?1:1+Math.floor(r()*2.6);if(r()<.2){barrel(x,YF,s*z,1);continue}let yy=YF;for(let q=0;q<n;q++){const sz=1-q*.12;crate(x+(r()-.5)*.1,yy,s*z,sz,(r()-.5)*.3,q===n-1,r);yy+=sz}}}
 at(xb-1.6,YF,0,0,()=>{for(const [a,b,c] of[[0,.9,0],[.5,1.1,.3],[-.5,1,.2]]){const g=new T.IcosahedronGeometry(.5,0);g.scale(1,.6,.8);put(CUR,g,'#d2c6a6',0,a*.9+1,.28,(b-1)*2,0,c,0,0)}});
 at(xb+.28,YF,-(hw(xb)-2.3),PI/2,()=>shelfRun(2.6,H-.5,5,r,lo));at(xb+1.5,YF,-(hw(xb+1.5)-1.7),PI/2+.5,()=>{box(.8,.42,.8,0,.21,0,'#2f5a62',0);box(.8,.8,.16,0,.8,-.34,'#2f5a62',0);for(const q of[-.4,.4])box(.14,.3,.8,q,.55,0,'#274b53',0)});box(1.9,.02,1.9,xb+1.6,YF+.012,-(hw(xb+1.6)-1.8),'#a63a2a',0);lantern(xb+1.2,fb-.3,-(hw(xb)-1.5),.5);
 {const mx=(xh1+xf)/2+.6,mz=-(hw(mx)-2);at(mx,YF,mz,0,()=>{box(3.2,.08,.9,0,.78,0,WOOD,3);for(const sx of[-1.4,1.4])box(.1,.78,.8,sx,.39,0,WOODD,3);for(const sz of[-.75,.75]){box(3,.07,.32,0,.46,sz,WOOD,3);for(const sx of[-1.3,1.3])box(.08,.46,.3,sx,.23,sz,WOODD,3)}
   for(let q=0;q<4;q++){cyl(.16,.16,.02,-1.1+q*.72,.83,q%2?.2:-.2,'#f1e9d6',0,8);cyl(.06,.06,.13,-.9+q*.72,.88,q%2?-.2:.22,'#8a5a3c',0,6)}box(.36,.14,.2,.2,.89,0,'#c9954a',0);candleS(-.2,.82,0)})}
 for(let x=Math.max(xh1+1.2,xb+4.4);x<xf-2.4;x+=2.3){const w=hw(x+1.1)-.5;at(x+1.15,YF,w-.8,0,()=>{box(.9,.05,.74,0,1.12,0,'#e6dcc4',0);for(const s of[-1,1]){box(.72,.05,.7,s*.74,1.3,0,'#e6dcc4',0,0,0,s*.55);box(.5,.02,.02,s*1.02,1.62,0,'#c9b28a',0,0,0,s*.75)}if(r()<.6){box(.8,.08,.6,.1,1.18,0,pick(['#7c3626','#2f5a62','#6b7f4a'],r),0);box(.3,.1,.4,-.6,1.26,0,'#f4ecd8',0)}})}
 for(const s of[-1,1]){const cx=xf-1.2,w=hw(cx)-.9;at(cx,YF,s*w,0,()=>{for(const q of[-.4,.4])box(.12,.3,1.3,q,.15,0,WOODD,3);cyl(.55,.55,1.3,0,.82,0,WOOD,3,10,PI/2,0,0);for(const q of[-.4,.4])cyl(.58,.58,.08,0,.82,q,IRON,0,10,PI/2,0,0)})}
 at(xf-2.6,YF,0,0,()=>{for(let q=0;q<3;q++)put(CUR,new T.TorusGeometry(.5-q*.04,.09,5,12),'#c9b28a',0,-.2,.09+q*.16,hw(xf-2.6)-1.2,PI/2,0,0,0)});
 {const gx=xf+1.6,w=hw(gx)-.2;at(gx,YF,-(w-.75),0,()=>{box(1.7,1,1.1,0,.5,0,'#a85c44',1);box(1.8,.1,1.2,0,1.05,0,IRON,0);box(.7,.42,.06,0,.42,.56,'#27333a',0);box(.5,.26,.07,0,.38,.57,'#ff9a3a',0);cyl(.3,.26,.34,-.35,1.27,0,IRON,0,8);cyl(.2,.2,.1,.45,1.15,.1,IRON,0,8);box(.3,H-1.1,.3,.5,1.1+(H-1.1)/2,-.3,IRON,0)});
  at(gx,YF,w-.6,0,()=>{box(1.6,.08,.7,0,.8,0,WOOD,3);for(const sx of[-.7,.7])box(.08,.8,.6,sx,.4,0,WOODD,3);for(let q=0;q<3;q++){const g=new T.SphereGeometry(.16,8,5);g.scale(1.3,.7,1);put(CUR,g,'#c9954a',0,-.45+q*.45,.92,0,0,0,0,0)}for(let q=0;q<4;q++)cyl(.08,.08,.2,-.5+q*.32,1.56,.25,pick(['#c0453a','#e0b040','#6b8f4a','#efe2c4'],r),0,6);box(1.5,.05,.2,0,1.44,.25,WOOD,3)});
  for(let q=0;q<3;q++)cyl(.16+q*.03,.16+q*.03,.03,gx-.5+q*.45,fb-.8,-(w-.2),IRON,0,8,PI/2,0,0);barrel(gx+1.5,YF,.6,.9);barrel(gx+2.1,YF,-.3,.8)}}
function shipInto(len,set,r,lv,hol){const beam=len*.26,big=len>40,fb=big?4.7:3.5,CH=hol?3:2.2,YF=big?1.2:.4,xh0=-len*.213,xh1=xh0+(big?3.4:2.6),zh0=beam*.18,zh1=zh0+1.5,HC='#5a3a22';
 if(hol){hull(len,beam,-1.6,YF-.1,HC,1,3);hullRing(len,beam,YF-.1,fb,HC,1,3);hullRing(len,beam,fb-.7,fb-.25,'#d9a441',1.015,0,1.04);hullDeck(len,beam,fb,fb+.06,'#c9a878',.96,[[xh0,xh1,zh0,zh1]]);hull(len,beam,YF-.1,YF,'#9a7648',.93,3);hold(len,beam,fb,YF,xh0,xh1,zh0,zh1,big,r,lv)}
 else{hull(len,beam,-1.6,fb,HC,1,3);hull(len,beam,fb-.7,fb-.25,'#d9a441',1.015);hull(len,beam,fb,fb+.06,'#c9a878',.9,3)}
 at(-len*.36,0,0,0,()=>{if(hol)cabin(len*.24,beam*.86,fb+.06,CH-.06,beam*.12,big,r,lv);else{box(len*.24,2.2,beam*.86,0,fb+1.1,0,'#6b4426',3);if(lv>0)for(const s of[-1,0,1])box(.1,.8,1,-len*.12-.06,fb+1.2,s*beam*.25,glass(),0)}
  box(len*.26,.2,beam*.9,0,fb+CH+.1,0,'#c9a878',0);for(const s of[-1,1])box(len*.24,.7,.12,0,fb+CH+.55,s*beam*.43,WOODD,0);box(.12,.7,beam*.86,-len*.12,fb+CH+.55,0,WOODD,0);box(.4,.6,.4,-len*.12-.3,fb+CH+1.2,0,NIGHT?'#ffd98a':GOLD,0)});
 at(len*.34,0,0,0,()=>{box(len*.14,1.2,beam*.6,0,fb+.6,0,'#6b4426',3);box(len*.15,.16,beam*.64,0,fb+1.28,0,'#c9a878',0)});
 cyl(.14,.2,len*.3,len*.56,fb+1.8,0,WOODD,0,6,0,0,-1.25);
 mast(len*.2,len*.6,fb,2,set,r);mast(-len*.1,len*.7,fb,len>24?3:2,set,r);if(len>24)mast(-len*.34,len*.42,fb+CH+.1,1,set,r);
 if(lv>0){const top=fb+len*.7;for(const [ax,ay,bx,by] of[[-len*.1,top,len*.52,fb+2.6],[-len*.1,top,-len*.48,fb+CH+.6],[len*.2,fb+len*.6,len*.52,fb+2.6]])seg(ax,ay,bx,by,.05,.05,0,IRON,0);
  for(const s of[-1,1]){seg(-len*.1,top*.92,-len*.1+1.2,fb,.04,.04,s*beam*.46,IRON,0);seg(len*.2,fb+len*.52,len*.2+1.1,fb,.04,.04,s*beam*.44,IRON,0)}
  cargo(len*.02,fb+.06,-beam*.12,r,3);for(let k=0;k<4;k++)for(const s of[-1,1])cyl(.22,.22,.1,-len*.2+k*len*.13,fb-1.2,s*beam*.5,IRON,0,8,PI/2,0,0)}
 if(big){at(-len*.3,fb+CH+.2,0,0,()=>{cyl(.9,.9,.12,0,1.3,0,WOODD,0,10,0,0,PI/2);for(let k=0;k<8;k++)box(.08,2.2,.08,0,1.3,0,WOODL,0,k*PI/8,0,0);box(.3,1.3,.3,0,.65,0,WOODD,3)});
  for(const hx of[len*.06,-len*.04]){box(3.4,.3,3.4,hx,fb+.2,0,WOODD,3);for(let k=0;k<5;k++)box(3,.06,.14,hx,fb+.38,-1.2+k*.6,IRON,0)}
  cyl(.9,1.05,1.1,len*.27,fb+.6,0,WOODD,3,10);for(let k=0;k<6;k++)box(.1,.1,2.6,len*.27,fb+1,0,WOODL,0,0,k*PI/6,0);
  at(len*.13,fb+.06,-beam*.28,0,()=>{hull(5.2,1.8,.3,1.1,'#7a5434',1,3);hull(5.2,1.8,1.1,1.16,'#efe2c4',1.03)});
  for(const s of[-1,1]){for(let k=0;k<7;k++){pl(1,1,-len*.26+k*len*.085,fb-1.5,s>0?beam*.5+.02:-beam*.5-.02,'#27333a');}for(let k=0;k<12;k++)box(.14,1,.14,-len*.22+k*len*.045,fb+.5,s*beam*.47,WOODD,0);box(len*.52,.14,.2,len*.03,fb+1.05,s*beam*.47,WOODL,0)}
  for(const mx of[len*.2,-len*.1]){cyl(1.5,1.2,.25,mx,fb+len*(mx>0?.42:.5),0,WOODD,3,10);for(let k=0;k<8;k++){const a=k*PI/4;box(.08,.9,.08,mx+Math.cos(a)*1.4,fb+len*(mx>0?.42:.5)+.5,Math.sin(a)*1.4,WOODL,0)}}
  {const ns=Math.round(CH/.44);for(let k=0;k<ns;k++)box(.52,.1,1.6,-len*.24+.3+(ns-1-k)*.5,fb+(k+1)*CH/ns+.05,-beam*.24,WOODL,3)}
  if(!hol)box(1.4,1.9,.12,-len*.36+len*.12+.02,fb+1,beam*.12,'#2f4a55',3,0,PI/2,0);box(.6,.9,.5,len*.5,fb+1.5,0,GOLD,0);box(.9,.14,.7,len*.52,fb+2.2,-.36,GOLD,0,0,0,.3);box(.9,.14,.7,len*.52,fb+2.2,.36,GOLD,0,0,0,.3);
  if(!hol)for(const s of[-1,0,1])pl(1.2,1.3,-len*.48-.02,fb+.9,s*beam*.22,glass());}
 for(const [px,pz,c] of(big?[[len*.1,-beam*.2,'#2f5a62'],[-len*.3,1.6,'#a63a2a'],[len*.3,-1.5,'#d9a441'],[-len*.02,-beam*.3,'#efe2c4'],[len*.18,beam*.1,'#6b7f4a']]:[[len*.1,-beam*.2,'#2f5a62'],[-len*.3,0,'#a63a2a']]))at(px,px<-len*.24?fb+CH+.2:fb+.06,pz,r()*6,()=>{box(.5,.62,.3,0,1.11,0,c,0);for(const s of[-.13,.13])box(.2,.8,.22,s,.4,0,'#3a3a32',0);box(.3,.32,.3,0,1.6,0,'#e0b89a',0);box(.36,.1,.36,0,1.8,0,'#27333a',0)})}
function skiffGeo(){const b=new Batch(),sail=(pts,col)=>{for(const m of[1,-1]){const sh=new T.Shape();sh.moveTo(pts[0][0]*m,pts[0][1]);for(let q=m>0?1:2;q>0&&q<3;q+=m)sh.lineTo(pts[q][0]*m,pts[q][1]);sh.lineTo(pts[0][0]*m,pts[0][1]);put(CUR,new T.ShapeGeometry(sh),col,0,0,0,0,0,m>0?0:PI,0,0)}};
 into(b,()=>{hull(5.8,2,-.35,.55,'#6b4426',1,3);hull(5.8,2,.55,.62,'#2f5a62',1.03);hull(5.8,2,.14,.18,'#c9a878',.82);for(const x of[-1.5,-.3,1.3])box(.3,.08,1.5,x,.44,0,WOODL,0);
  cyl(.07,.1,5.2,.5,2.75,0,WOODD,0,6);box(2.7,.08,.08,-.85,1.25,0,WOODD,0);sail([[.4,1.35],[-2.1,1.35],[.4,5.1]],SAIL);sail([[.62,1.1],[2.6,.75],[.62,4.5]],'#efe2c4');box(.03,3.9,.03,1.62,2.65,0,IRON,0,0,0,.49);
  box(.5,.3,.04,.26,5.2,0,'#a63a2a',0);box(.08,.8,.42,-2.9,.15,0,WOODD,0);box(.9,.06,.06,-2.5,.72,0,WOODD,0);box(.5,.34,.6,1.9,.36,0,WOODL,3);box(.5,.3,.7,-2,.34,0,'#b9c4cc',0);
  for(const s of[-1,1])cyl(.04,.04,2.6,-.3,.62,s*.95,WOODL,0,5,0,0,PI/2-.12);box(.16,.22,.16,-2.6,.86,.5,NIGHT?'#ffd98a':'#f0c060',0);put(CUR,new T.TorusGeometry(.26,.07,4,10),'#c9b28a',0,.9,.24,.3,PI/2,0,0,0)});return geoOf(b,true)}
function figureGeo(p,sit){const b=new Batch();into(b,()=>{if(sit){if(p.skirt){box(.5,.22,.62,0,.97,.2,p.legs,0);box(.5,.5,.26,0,.65,.44,p.legs,0)}else for(const s of[-.13,.13]){box(.2,.2,.56,s,.97,.2,p.legs,0);box(.2,.5,.2,s,.65,.42,p.legs,0);box(.2,.1,.3,s,.45,.47,'#2a2620',0)}}else if(p.skirt)box(.5,.85,.42,0,.43,0,p.legs,0);else for(const s of[-.13,.13])box(.2,.8,.22,s,.4,0,p.legs,0);box(.5,.62,.3,0,1.11,0,p.top,0);for(const s of[-.33,.33])box(.14,.6,.18,s,1.1,0,p.top,0);
 box(.3,.32,.3,0,1.6,0,p.skin,0);if(p.hat){box(.44,.07,.44,0,1.79,0,p.hat,0);box(.28,.16,.28,0,1.9,0,p.hat,0)}else box(.32,.12,.32,0,1.8,0,p.hair,0);if(p.load)box(.5,.4,.4,0,1.2,.36,WOODL,3);if(p.phone){box(.2,.32,.04,0,1.42,.36,'#7fd6ff',0);box(.14,.14,.4,.2,1.3,.2,p.top,0)}if(p.guard){box(.07,2.6,.07,.42,1.3,.1,WOODD,0);box(.1,.3,.1,.42,2.7,.1,'#b8bec4',0);box(.5,.7,.06,0,1.1,-.19,'#a63a2a',0)}});return geoOf(b,true)}
function gullGeo(){const b=new Batch();into(b,()=>{box(.55,.16,.2,0,0,0,'#f4f1e8',0);box(.16,.14,.16,.33,.05,0,'#f4f1e8',0);box(.14,.05,.06,.46,.03,0,'#e0b040',0);for(const s of[-1,1]){box(.3,.04,.62,-.02,.1,s*.38,'#e8e6de',0,s*-.32,0,0);box(.24,.04,.5,-.06,.26,s*.86,'#8f9aa3',0,s*-.12,0,0)}});return geoOf(b,true)}

const PAL0=5;
const PAL=[{top:'#2f5a62',legs:'#3a3a32',skin:'#e0b89a',hat:'#55361f'},{top:'#a63a2a',legs:'#4d5a66',skin:'#c99a78',hair:'#3a2a1a'},{top:'#d9a441',legs:'#7a4f2e',skin:'#8a5a3c',skirt:1,hair:'#27333a'},{top:'#efe2c4',legs:'#2f4a55',skin:'#e0b89a',hat:'#a63a2a',load:1},{top:'#6b7f4a',legs:'#5e1150',skin:'#d4a686',skirt:1,hat:'#efe2c4'},{top:'#4a4a52',legs:'#33333a',skin:'#9db08a',hair:'#2a2a30',phone:1},{top:'#8a8f96',legs:'#4d5a66',skin:'#e0b89a',hat:'#b8bec4',guard:1}];
const ST={walk:[],stand:[],gulls:[],skiffs:[],ships:[],t:0};PORT.state=ST;

function pine(x,y,z,s,r){cyl(.25*s,.38*s,3*s,x,y+1.5*s,z,WOODD,0,6);for(let k=0;k<3;k++)put(CUR,new T.ConeGeometry((3.1-k*.75)*s,4.4*s,7),pick(['#2f4d3c','#365a44','#2a4637'],r),0,x,y+(3.6+k*2.5)*s,z,0,r()*3,0,0)}
function cypress(x,y,z,s){cyl(.16*s,.2*s,1.2*s,x,y+.6*s,z,WOODD,0,5);put(CUR,new T.ConeGeometry(1.15*s,9*s,7),'#2f4d3c',0,x,y+5.4*s,z,0,0,0,0)}
function olive(x,y,z,s,r){box(.5*s,2.2*s,.5*s,x,y+1.1*s,z,'#6b5a44',0,0,r()*3,.12);for(let k=0;k<3;k++){const g=new T.IcosahedronGeometry((1.5+r()*.6)*s,0);put(CUR,g,pick(['#8a9a6a','#7d9060','#96a574'],r),0,x+(r()-.5)*2.2*s,y+(2.8+r()*.9)*s,z+(r()-.5)*2.2*s,0,r()*6,0,0)}}
function logs(x,y,z,ry,n,len){at(x,y,z,ry,()=>{for(let k=0;k<n;k++)for(let j=0;j<n-k;j++)cyl(.34,.34,len,0,.34+k*.6,(j-(n-k-1)/2)*.7,k%2?'#8a6a40':'#7a5434',3,7,0,0,PI/2)})}
function bonfire(x,y,z){cyl(1.9,2.1,.5,x,y+.25,z,STONED,1,10);for(let k=0;k<5;k++)box(.28,.28,2.2,x,y+.75,z,WOODD,3,.5,k*1.26,0);for(const [s,h,c] of[[1,1.9,NIGHT?'#ffb04a':'#e0803a'],[.62,2.6,NIGHT?'#ffd98a':'#f0b040'],[.3,3.1,'#ffe9a8']])put(CUR,new T.ConeGeometry(s,h,6),c,0,x,y+.6+h/2,z,0,s*3,0,0);
 for(let k=0;k<5;k++){const a=k*1.256+.4;at(x+Math.cos(a)*5.2,y,z+Math.sin(a)*5.2,-a+PI/2,()=>{cyl(.36,.36,2.6,0,.36,0,'#7a5434',3,7,0,0,PI/2)})}
 L.land.lights.push([x,y+2,z]);L.land.smoke.push([x,y+3.4,z])}
function well(x,y,z){cyl(1.5,1.6,1,x,y+.5,z,STONE,1,10);cyl(1.2,1.2,.06,x,y+.8,z,'#27424d',0,10);for(const s of[-1,1])box(.2,2.4,.2,x+s*1.4,y+1.9,z,WOODD,0);box(3.2,.2,.2,x,y+3,z,WOODD,0);const g=roofG().clone();g.scale(1.3,3.4,.9);at(x,y,z,PI/2,()=>put(CUR,g,'#c96f43',0,0,3.5,0,-PI/2,0,0,0));box(.05,1.3,.05,x,y+2.3,z,IRON,0);box(.4,.4,.4,x,y+1.5,z,WOOD,3)}
function pergola(x,y,z,ry,r){at(x,y,z,ry,()=>{for(const sx of[-3,0,3])for(const sz of[-1.4,1.4])box(.22,2.7,.22,sx,1.35,sz,'#efe6d2',0);for(let k=0;k<7;k++)box(.12,.12,3.4,-3+k,2.8,0,WOODD,0);for(let k=0;k<5;k++){const g=new T.IcosahedronGeometry(.7,0);put(CUR,g,pick(['#5c8650','#4f7a4a','#6b8f4a'],r),0,-2.6+k*1.3,2.95,(r()-.5)*2,0,r()*6,0,0)}
  box(4.4,.1,1,0,.8,0,WOOD,3);for(const sx of[-1.9,1.9])box(.1,.8,.8,sx,.4,0,WOODD,0);for(const sz of[-1,1])box(4.2,.08,.4,0,.5,sz,WOOD,3)})}
function watchtower(x,y,z,r){for(const sx of[-1,1])for(const sz of[-1,1])box(.4,12,.4,x+sx*1.6,y+6,z+sz*1.6,WOODD,3);for(const yy of[4,8])for(const a of[0,PI/2])box(3.6,.2,.2,x,y+yy,z,WOOD,0,0,a,0);box(5,.3,5,x,y+12,z,WOOD,3);for(const a of[0,PI/2,PI,-PI/2])box(5,.9,.14,x+Math.sin(a)*2.45,y+12.7,z+Math.cos(a)*2.45,WOODD,3,0,a,0);for(const sx of[-1,1])for(const sz of[-1,1])box(.2,2.6,.2,x+sx*2.2,y+13.5,z+sz*2.2,WOODD,0);put(CUR,new T.ConeGeometry(4.2,3,4),'#3d4a3a',0,x,y+16.2,z,0,PI/4,0,0);
 for(let k=0;k<16;k++)box(.9,.08,.12,x+2.1,y+.6+k*.72,z,WOODL,0);for(const s of[-1,1])box(.1,12,.1,x+2.1,y+6,z+s*.45,WOODD,0)}

function people(n,routes,weights,hOf,seed,pal){const pr=rnd(seed),wsum=weights.reduce((a,c)=>a+c,0);for(let i=0;i<n;i++){let q=pr()*wsum,ri=0;while(ri<weights.length-1&&q>weights[ri]){q-=weights[ri];ri++}const pts=routes[ri],cum=[0];for(let k=0;k<pts.length;k++){const a=pts[k],c=pts[(k+1)%pts.length];cum.push(cum[k]+Math.hypot(c[0]-a[0],c[1]-a[1]))}
 const k=ST.walk.length;ST.walk.push({pts,cum,len:cum[cum.length-1],s:pr()*cum[cum.length-1],v:(pal===5?.25+pr()*.2:.9+pr()*.7)*(pr()<.5?-1:1),ph:pr()*6.28,off:(pr()-.5)*1.6,k,hOf,pal:pal==null?k%PAL0:pal})}}
function reader(x,z,y,ry,mode,r){const sit=mode>0,by=sit?1.34:1.2,col=pick(['#a63a2a','#d9a441','#f4ecd8','#5e1150','#c0453a'],r);if(mode===2)crate(x,y,z,.5,ry,0,r);const fy=mode===2?y-.36:y;stand(x,z,fy,ry,sit?{sit:1,keep:1,rd:mode+1}:{keep:1,rd:1});at(x,fy,z,ry,()=>{for(const k of[-1,1]){box(.2,.03,.29,k*.097,by,.47,col,0,-.95,0,k*-.3);box(.18,.03,.26,k*.092,by+.012,.452,'#fbf6e6',0,-.95,0,k*-.3);box(.1,.1,.3,k*.2,by-.1,.34,'#e0b89a',0,-.5,0,0)}})}
function stand(x,z,y,ry,o){o=o||{};const k=ST.stand.length;ST.stand.push({x,z,y,ry,k,sit:o.sit,talk:o.talk,sc:o.sc,keep:o.keep,rd:o.rd,pal:o.pal==null?(k+2)%PAL0:o.pal})}
const circle=(x,z,r,n)=>{const p=[];for(let i=0;i<n;i++){const a=i/n*PI*2;p.push([x+Math.cos(a)*r,z+Math.sin(a)*r])}return p};

function lighthouse(ctx,x,z,lv){const y=ctx.meshH(x,z)-.6,r=rnd(61),H=[];let yy=y+2.2;
 cyl(9,10.5,2.6,x,y+.9,z,STONED,1,14);cyl(9.3,9.3,.3,x,y+2.3,z,'#d2c6a6',2,14);for(let k=0;k<14;k++){const a=k/14*PI*2;if(Math.abs(Math.atan2(Math.sin(a-PI),Math.cos(a-PI)))<.45)continue;box(.3,1.1,.3,x+Math.cos(a)*8.9,y+3,z+Math.sin(a)*8.9,IRON,0)}put(CUR,new T.TorusGeometry(8.9,.07,4,28,PI*1.7),IRON,0,x,y+3.5,z,PI/2,0,PI+.47,0);
 for(let k=0;k<5;k++){const r0=4.3-k*.27,r1=r0-.27;cyl(r1,r0,6.4,x,yy+3.2,z,k%2?'#a63a2a':'#f1e9d6',0,14);H.push([yy+3.2,(r0+r1)/2]);yy+=6.4}
 box(1.7,2.8,.6,x-4.2,y+3.7,z,'#2f4a55',3);box(2.2,.3,.9,x-4.2,y+5.25,z,STONEL,0);for(let k=0;k<4;k++)box(1,.25,2.4-k*.1,x-4.9-k*.5,y+2.3-k*.25+.1,z,STONE,0);
 H.forEach(([hy,hr],k)=>{const a=k*1.9+.6;box(.7,1.2,.3,x+Math.cos(a)*(hr+.02),hy+.4,z+Math.sin(a)*(hr+.02),glass(),0,0,-a+PI/2,0);if(lv>0)box(.95,.14,.4,x+Math.cos(a)*(hr+.05),hy-.3,z+Math.sin(a)*(hr+.05),SILL,0,0,-a+PI/2,0)});
 cyl(4.5,3.2,.7,x,yy+.35,z,STONED,0,14);cyl(4.6,4.6,.16,x,yy+.78,z,IRON,0,14);for(let k=0;k<16;k++){const a=k/16*PI*2;box(.09,1.1,.09,x+Math.cos(a)*4.4,yy+1.4,z+Math.sin(a)*4.4,IRON,0)}put(CUR,new T.TorusGeometry(4.4,.06,4,24),IRON,0,x,yy+1.95,z,PI/2,0,0,0);
 cyl(2.4,2.4,3.2,x,yy+2.4,z,NIGHT?'#ffe9a8':'#f6e3a0',0,10);for(let k=0;k<10;k++){const a=k/10*PI*2;box(.14,3.2,.14,x+Math.cos(a)*2.42,yy+2.4,z+Math.sin(a)*2.42,IRON,0)}cyl(2.7,2.7,.25,x,yy+.9,z,IRON,0,10);cyl(2.8,2.6,.3,x,yy+4.1,z,'#a63a2a',0,10);put(CUR,new T.ConeGeometry(2.9,2.8,10),'#a63a2a',0,x,yy+5.6,z,0,0,0,0);cyl(.3,.3,.5,x,yy+7.2,z,GOLD,0,8);box(.06,1.6,.06,x,yy+8.2,z,IRON,0);
 townhouse(x-13,y+.4,z+9,PI/2,7,8,4.2,r,{lv,wall:'#f1e9d6',roof:'#a63a2a',shutCol:'#2f5a62',plain:1,smoke:1,cross:false});logs(x-14,y+.4,z+16,.3,3,2.2);for(let k=0;k<9;k++)box(.14,1,.14,x-20+k*1.6,y+.9,z+1,SILL,0);box(13,.1,.1,x-13.6,y+1.2,z+1,SILL,0);
 box(.12,7,.12,x-9,y+5.8,z-9,IRON,0);box(2.2,1.3,.06,x-7.9,y+8.5,z-9,'#2f5a62',0);box(.9,.5,.08,x-7.9,y+8.5,z-9,GOLD,0);bench(x+6.5,y+2.45,z+3,-PI/2-.4);barrel(x-6,y+2.45,z-5,1);crate(x-5,y+2.45,z-6.2,.9,.4,true,r);
 L.land.beacon=[x,yy+2.4,z];L.land.lights.push([x,yy+2.4,z]);PORT.light={x,y,z,top:yy+2.4,deck:yy+.86};
 stand(x-6.6,z+1.6,y+2.45,-PI/2,{pal:0,talk:'dray'});stand(x+3.4,z+2.4,yy+.86,.9,{pal:3})}
function beamMesh(ctx){const q=PORT.light,g=new T.Group(),mat=new T.MeshBasicMaterial({color:'#fff0b0',transparent:true,opacity:NIGHT?.2:.045,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
 for(const s of[1]){const c=new T.ConeGeometry(8,150,12,1,true);c.translate(0,-75,0);c.rotateZ(s*PI/2);const m=new T.Mesh(c,mat);m.frustumCulled=false;g.add(m)}
 const lamp=new T.Mesh(new T.SphereGeometry(1.5,10,8),new T.MeshBasicMaterial({color:'#fff6cf'}));g.add(lamp);g.position.set(q.x,q.top,q.z);g.rotation.z=.04;ST.beam=g;ctx.add(g);g.children.forEach(m=>{m.visible=true})}

function pineVillage(ctx,f,lv,info){const [cx,cz,R,y]=f,r=rnd(8101),LOG=['#6b4a30','#7a5434','#5e3f28'],ROOFS=['#3d4a3a','#2f4038','#4a3a2a','#34443c'],sites=[],bf=[cx-36,cz-12],hl=[cx-56,cz-10],saw=[cx-48,cz+29];
 const riv=(x,z)=>{const s=ctx.shape(x,z);return s.dr-s.w};
 const PR=R-20,np=44;for(let k=0;k<np;k++){const a=k/np*PI*2,px=cx+Math.cos(a)*PR,pz=cz+Math.sin(a)*PR;if(riv(px,pz)<9||ctx.roadNear(px,pz)[0]<6.5)continue;at(px,y,pz,-a+PI/2,()=>{box(PR*2*PI/np+.2,3.4,.45,0,1.2,0,k%2?'#6b4a30':'#7a5434',3);for(let j=0;j<4;j++){const xx=-4+j*2.7;cyl(.3,.34,4.6,xx,1.8,.1,'#5e3f28',3,6);put(CUR,new T.ConeGeometry(.34,.9,6),'#8a6a40',0,xx,4.55,.1,0,0,0,0)}})}
 for(const [gx,gz] of[[cx,cz+PR],[cx-29,cz-PR*.92]]){const q=ctx.roadNear(gx,gz);at(gx,y,gz,q[1],()=>{for(const s of[-1,1]){cyl(.5,.6,7.5,0,3.2,s*4.2,'#5e3f28',3,7);put(CUR,new T.ConeGeometry(.6,1.2,7),'#8a6a40',0,0,7.5,s*4.2,0,0,0,0);lamp(1.2,0,s*3.2)}box(.5,.6,9.6,0,6.2,0,'#5e3f28',3);box(.1,1.6,2.2,0,5,0,'#a63a2a',0)})}
 townhouse(hl[0],y,hl[1],PI/2,13,22,6,r,{lv,mat:3,wall:'#6b4a30',roof:'#34443c',flat:1.25,cross:false,plain:1,stone:true,door:2,smoke:1,shutCol:'#a63a2a'});at(hl[0],y,hl[1],PI/2,()=>{for(const sz of[-1,1])for(const s of[-1,1])box(.3,7,.3,s*1.2,6+10.2,sz*11.6,'#8a6a40',3,0,0,s*.55);for(const sx of[-5.5,5.5])cyl(.45,.5,6,sx,3,12.2,'#5e3f28',3,7)});sites.push([hl[0],hl[1],15]);
 bonfire(bf[0],y,bf[1]);sites.push([bf[0],bf[1],9]);
 at(saw[0],y,saw[1],.66,()=>{for(const sx of[-4,4])for(const sz of[-3,3])box(.35,4,.35,sx,2,sz,WOODD,3);const g=roofG().clone();g.scale(4.4,10,3);put(CUR,g,'#4a3a2a',0,0,5.5,0,-PI/2,PI/2,0,0);box(6,.9,1.4,0,.9,0,WOOD,3);cyl(1.3,1.3,.08,0,1.9,0,'#b8bec4',0,14,PI/2,0,0);cyl(.4,.4,5,-.5,1.7,0,'#8a6a40',3,7,0,0,PI/2)});logs(saw[0]-9,y,saw[1]+4,.66,4,5);logs(saw[0]+8,y,saw[1]-7,2.2,3,5);for(let k=0;k<4;k++)box(4,.16,1.2,saw[0]+6,y+.1+k*.18,saw[1]+6,'#c9a878',3,0,.66,0);sites.push([saw[0],saw[1],12]);
 watchtower(cx+9,y,cz+PR-9,r);sites.push([cx+9,cz+PR-9,5]);
 let made=0,tries=0;const want=lv?23:10;while(made<want&&tries<1600){tries++;const a=r()*PI*2,d=14+r()*(PR-24),x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;if(riv(x,z)<13||ctx.roadNear(x,z)[0]<10||sites.some(q=>Math.hypot(x-q[0],z-q[1])<q[2]+6.6))continue;
  const w=6+r()*2.2,dd=7+r()*2.4,h=3.5+r()*1.3,ry=Math.atan2(bf[0]-x,bf[1]-z)+(r()-.5)*.5;townhouse(x,y,z,ry,w,dd,h,r,{lv,mat:3,wall:pick(LOG,r),roof:pick(ROOFS,r),flat:1.18,cross:false,plain:1,stone:false,shutCol:pick(['#a63a2a','#2f5a62','#d9a441'],r),smoke:r()<.6});sites.push([x,z,5.5]);made++;
  if(lv>0){const sx=x+Math.cos(ry)*(w/2+1.2),sz=z-Math.sin(ry)*(w/2+1.2);logs(sx,y,sz,ry+PI/2,3,1.6);if(r()<.5)barrel(x-Math.cos(ry)*(w/2+.8),y,z+Math.sin(ry)*(w/2+.8),1)}}
 let tm=0,tt2=0;const tw=lv?26:10;while(tm<tw&&tt2<600){tt2++;const a=r()*PI*2,d=10+r()*(PR-13),x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;if(riv(x,z)<6||ctx.roadNear(x,z)[0]<6||sites.some(q=>Math.hypot(x-q[0],z-q[1])<q[2]+3))continue;pine(x,y,z,.9+r()*.9,r);sites.push([x,z,1.5]);tm++}
 info.houses+=made+1;const hOf=()=>y;
 people(lv?14:6,[circle(bf[0],bf[1],8,10),[[bf[0]+8,bf[1]],[hl[0]+9,hl[1]-1],[hl[0]+9,hl[1]+1],[bf[0]+8,bf[1]+2]],[[cx-2,cz+PR-8],[cx-2,cz+12],[cx+1.5,cz+12],[cx+1.5,cz+PR-8]],[[saw[0]+3,saw[1]-6],[bf[0],bf[1]+10],[bf[0]+2,bf[1]+10],[saw[0]+5,saw[1]-6]]],[3,2,3,2],hOf,911);
 for(let k=0;k<5;k++){const a=k*1.256+.4;if(k%2||lv)stand(bf[0]+Math.cos(a)*5.2,bf[1]+Math.sin(a)*5.2,y+.28,Math.atan2(-Math.cos(a),-Math.sin(a)),{sit:1})}stand(saw[0]+2,saw[1]+2,y,.66+PI/2,{pal:3});stand(hl[0]+8,hl[1]+2.6,y,PI/2,{pal:0,talk:'yrsa'});stand(cx+9,cz+PR-9,y+12.15,0,{pal:6});stand(cx+3.4,cz+PR-1,y,0,{pal:6});
 PORT.pine={x:cx,z:cz,y,r:PR,bonfire:bf,hall:hl}}

function hillVillage(ctx,f,lv,info){const [cx,cz,,y]=f,R=74,r=rnd(5207),WHITE=['#f4efe2','#efe6d2','#f7f2e6','#eadfc9'],BLUE=['#2f6f9a','#3f6f73','#4f86ad'],pz=[cx+22,cz+4],ch=[cx+24,cz-22],sites=[[pz[0],pz[1],15],[ch[0],ch[1],9]];
 cyl(14,14.3,.3,pz[0],y+.05,pz[1],'#e3d8bb',2,22);well(pz[0]-4,y+.2,pz[1]+3);olive(pz[0]+5,y+.2,pz[1]-2,1.5,r);cyl(2,2.2,.5,pz[0]+5,y+.45,pz[1]-2,STONEL,1,10);pergola(pz[0]+2,y+.2,pz[1]+10.5,0,r);for(const [bx,bz,ba] of[[pz[0]-9,pz[1]-5,1.2],[pz[0]+10,pz[1]+3,-1.6]])bench(bx,y+.2,bz,ba);
 if(lv>0)for(const [sx,sz,k] of[[pz[0]-8,pz[1]+8,'fruit'],[pz[0]+10,pz[1]-8,'fish']])stall(sx,y+.2,sz,Math.atan2(pz[0]-sx,pz[1]-sz),r,k);
 at(ch[0],y,ch[1],0,()=>{box(9,8,12,0,4,0,'#f7f2e6',0);box(9.3,.5,12.3,0,8.2,0,'#f7f2e6',0);put(CUR,new T.SphereGeometry(3.6,14,6,0,PI*2,0,PI/2),'#2f6f9a',0,0,8.4,-1.5,0,0,0,0);cyl(.5,.5,.8,0,12.2,-1.5,'#f7f2e6',0,8);box(.14,1.5,.14,0,13.3,-1.5,GOLD,0);box(.8,.14,.14,0,13.5,-1.5,GOLD,0);
  for(const s of[-1,1])box(1,5,1,s*1.8,10.5,5.4,'#f7f2e6',0);box(4.6,1,1,0,13.4,5.4,'#f7f2e6',0);put(CUR,new T.ConeGeometry(.9,1.2,8),GOLD,0,0,11.4,5.4,0,0,0,0);box(.12,.5,.12,0,12.3,5.4,IRON,0);
  pl(1.8,3,0,1.5,6.03,'#2f6f9a',3);box(2.4,.3,.4,0,3.2,6.1,'#2f6f9a',0);for(const s of[-1,1]){pl(.9,2,s*3,4.6,6.03,glass());at(0,0,0,s*PI/2,()=>{for(const zz of[-3,0,3])pl(.9,2,zz,4.6,4.53,glass())})}for(let k=0;k<3;k++)box(5-k*.5,.22,1.2-k*.3,0,.11+k*.22,6.6+k*.15-.4,'#e3d8bb',0)});
 let made=0,tries=0;const want=lv?34:13;while(made<want&&tries<2600){tries++;const a=r()*PI*2,d=12+Math.sqrt(r())*(R-22),x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d,w=6+r()*3.4,dd=6+r()*3.2,rr=Math.max(w,dd)*.62;if(ctx.roadNear(x,z)[0]<rr+4||sites.some(q=>Math.hypot(x-q[0],z-q[1])<q[2]+rr+.9))continue;
  const two=r()<.5,h=two?6.4+r()*.8:3.5+r()*.5,ry=Math.round(r()*4)*PI/2+(r()-.5)*.3,flatR=r()<.68,wall=pick(WHITE,r),blue=pick(BLUE,r);townhouse(x,y,z,ry,w,dd,h,r,{lv,wall,roof:'#c96f43',flat:.42,flatRoof:flatR,cross:false,plain:1,stone:false,shutCol:blue,doorCol:blue,shop:r()<.12});sites.push([x,z,rr]);made++;
  if(lv>0&&two&&r()<.6)at(x,y,z,ry,()=>{for(let k=0;k<7;k++)box(1.1,.24,.8,w/2+.55,.3+k*.44,dd/2-.6-k*.8,wall,0);box(.16,.9,5.6,w/2+1.02,3.1,dd/2-3,wall,0,-.5,0,0)});
  if(lv>0&&r()<.7)for(let k=0;k<2;k++){const px=x+Math.sin(ry)*(dd/2+.5)+Math.cos(ry)*(k*1.1-w*.3),pzz=z+Math.cos(ry)*(dd/2+.5)-Math.sin(ry)*(k*1.1-w*.3);cyl(.3,.2,.5,px,y+.25,pzz,'#c96f43',0,7);box(.34,.4,.34,px,y+.7,pzz,k?'#c0453a':'#5c8650',0)}}
 let tm=0,t2=0;const tw=lv?30:12;while(tm<tw&&t2<800){t2++;const a=r()*PI*2,d=10+Math.sqrt(r())*(R-14),x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;if(ctx.roadNear(x,z)[0]<5||sites.some(q=>Math.hypot(x-q[0],z-q[1])<q[2]+2.4))continue;if(r()<.62)cypress(x,y,z,.8+r()*.7);else olive(x,y,z,.9+r()*.5,r);sites.push([x,z,1.4]);tm++}
 const vx=cx+80,vz=cz-10;if(lv>0)for(let k=0;k<7;k++){const z=vz+k*4.2;if(sites.some(q=>Math.abs(q[1]-z)<q[2]+2&&q[0]>vx-2&&q[0]<vx+34))continue;box(30,.9,.9,vx+15,y+1.15,z,'#5c8650',0);for(let j=0;j<=6;j++)box(.12,1.5,.12,vx+j*5,y+.75,z,WOODD,0)}
 for(let k=0;k<26;k++){const a=k/26*PI*2,px=cx+Math.cos(a)*(R-8),pzz=cz+Math.sin(a)*(R-8);if(ctx.roadNear(px,pzz)[0]<7)continue;at(px,y,pzz,-a+PI/2,()=>box((R-8)*2*PI/26+.2,1.1,.8,0,.45,0,'#d8cdb4',1))}
 info.houses+=made+1;const hOf=()=>y+.2;
 people(lv?16:6,[circle(pz[0],pz[1],11,12),[[cx-1,cz-40],[cx-10,cz],[cx+2,cz+44],[cx+4.5,cz+44],[cx-7.5,cz],[cx+1.5,cz-40]],[[pz[0],pz[1]+4],[ch[0],ch[1]+9],[ch[0]+2,ch[1]+9],[pz[0]+2,pz[1]+4]]],[4,3,2],hOf,333);
 stand(pz[0]-5.6,pz[1]+4.2,y+.2,PI/2);stand(pz[0]+1,pz[1]+10.5,y+.5,0,{sit:1});stand(pz[0]+3,pz[1]+10.5,y+.5,0,{sit:1});stand(ch[0]+1.4,ch[1]+8,y,0,{talk:'anselm'});
 PORT.hill={x:cx,z:cz,y,r:R,plaza:pz,chapel:ch}}

PORT.build=function(ctx){const P=L.land.port,lv=ctx.low?0:2,y=P.y,qy=y+.35,r=rnd(4407),QX=P.qx,Z0=P.z0,Z1=P.z1,t0=performance.now(),b=new Batch(),WX=403,WN=-150,WS=60,WH=7.5;
 _xf=()=>XF;ST.walk.length=ST.stand.length=ST.gulls.length=ST.skiffs.length=ST.ships.length=0;
 const info={houses:0,stalls:0,lamps:0,people:0,gulls:0,ships:0,skiffs:0},bI=new Batch();PORT.peekQ=[];PKB=/[?&]peek=0/.test(location.search)?null:bI;PORT.rooms=[];PORT.signs=[];PORT.talking=null;const sx0=QX-40,hOf=x=>x<WX-1?ctx.meshH(x,-30):x>QX-40?qy:y;
 into(b,()=>{
  const sw=40,zc=(Z0+Z1)/2,zl=Z1-Z0+4;
  box(sw,qy-.3-(ctx.SEA-5),zl,sx0+sw/2,(qy-.3+ctx.SEA-5)/2,zc,STONED,1);box(sw+.6,.3,zl+.6,sx0+sw/2,qy-.15,zc,'#d2c6a6',2);
  for(let z=Z0+4;z<=Z1-2;z+=9){cyl(.26,.32,.8,QX-1,qy+.4,z,IRON,0,7);cyl(.36,.36,.12,QX-1,qy+.82,z,IRON,0,7)}
  for(let z=Z0+8;z<=Z1-4;z+=22){box(1.2,3.6,.3,QX+.16,qy-2,z,WOODD,3);for(let k=0;k<4;k++)box(.9,.12,.36,QX+.2,qy-.7-k*.8,z,WOODL,0)}
  for(let z=Z0+10;z<=Z1-6;z+=20){if(Math.abs(z+30)<7)continue;lamp(sx0+3,qy,z);info.lamps++}
  const rowZ=(a,c,fn)=>{let z=a;while(z<c-6){const w=Math.min(c-z,7+r()*3.4);fn(z+w/2,w);z+=w+(r()<.2?1.2:.06)}};
  const A=(z,w)=>{const wh=z<-100,h=wh?8.5+r()*2:9+r()*6,d=11;townhouse(sx0-d/2,y,z,PI/2,w,d,h,r,wh?{lv,brick:1,wall:pick(['#b0694a','#a85c44','#c07a52'],r),door:2,hoist:1,noShut:1,plain:1,cross:false,roof:pick(['#4d5a66','#55361f','#3f6f73'],r)}:{lv,shop:r()<.7,cross:r()<.2?true:false});info.houses++};
  rowZ(Z0+2,-104,A);rowZ(-102,-49,A);rowZ(-24,Z1-2,A);
  const row=(xc,d,ry,ranges,o)=>{for(const [a,c] of ranges)rowZ(a,c,(z,w)=>{const h=6+r()*(o.tall||5);townhouse(xc,y,z,ry,w,d,h,r,Object.assign({lv,shop:r()<(o.shop||0)},o));info.houses++})};
  row(451,10,-PI/2,[[Z0+4,-66],[17,37.4]],{shop:.5,tall:6});row(432,10,PI/2,[[Z0+4,-66],[17,37.4]],{shop:.4,tall:5});
  if(lv>0){row(414,9,PI/2,[[Z0-6,-51.2],[-8.8,Z1+6]],{tall:3});for(const [cxx,czz] of[[470,WN+7],[492,WN+7],[468,WS-6]])cargo(cxx,y,czz,r,4)}
  gate(WX,y,-30,lv);
  wallRun(WX,WN,WX,WS,y,WH,[[115,125]]);PORT.gates=[[WX,WN+120,-1,0],[QX+2-62,WN,0,-1]];wallRun(QX+2,WN,WX,WN,y,WH,[[59,65]]);wallRun(WX,WS,QX+18,WS,y,WH,[]);
  [[WX,WN,1],[WX,WS,1],[WX,-104,0],[WX,-68,0],[WX,8,0],[WX,36,0],[434,WN,0],[482,WN,0],[QX+2,WN,1],[440,WS,0],[482,WS,0],[QX+18,WS,1]].forEach(([tx,tz,rf],i)=>{wtower(tx,y,tz,WH+2,rf,r);if(i%2===0||lv>0)stand(tx+.6,tz+.4,y+WH+2+1.55,Math.atan2(WX-60-tx,-30-tz)+i,{pal:6})});
  PORT.town({ctx,lv,y,qy,r,QX,Z0,Z1,WX,WN,WS,WH,sx0,info,bI,hOf});
  if(lv>0)for(let k=0;k<9;k++){const z=Z0+14+k*19+r()*6;if(z>-66&&z<6)continue;tree(422.5+r()*2,y,z,.8+r()*.4,r)}
  for(const z of[-128,-112,-74,-58,-12,22,40]){if(!lv&&r()<.5)continue;cargo(QX-7-r()*4,qy,z,r,lv?5:3)}
  crane(QX-5.5,qy,-126,PI/2,r);crane(QX-5.5,qy,-66,PI/2,r);
  for(const [zz,k] of[[-88,'fish'],[-48,'fish'],[4,'fruit'],[30,'books']]){if(!lv&&k==='fruit')continue;stall(sx0+8,qy,zz,PI/2,r,k);info.stalls++;stand(sx0+6.6,zz,qy,PI/2)}
  for(const z of[-95,-20,36])bench(QX-3.2,qy,z,PI/2);
  pier(-100,QX,QX+52,qy,r,lv);pier(-45,QX,QX+46,qy,r,lv);pier(10,QX,QX+38,qy,r,lv);
  for(const gx of[QX+18,QX+34]){box(1.5,.14,5,gx,qy+.72,-103.6,WOODL,3,.3,0,0);for(const s of[-1,1])box(.08,.9,5,gx+s*.7,qy+1.2,-103.6,WOODD,0,.3,0,0)}
  const my=y-.5;box(74,my-(ctx.SEA-6),7,QX+53,(my+ctx.SEA-6)/2,60,STONED,1);box(74.6,.3,7.6,QX+53,my+.15,60,'#d2c6a6',2);box(7,my-(ctx.SEA-6),40,QX+87,(my+ctx.SEA-6)/2,38,STONED,1);box(7.6,.3,40.6,QX+87,my+.15,38,'#d2c6a6',2);
  cyl(2.2,2.6,1.4,QX+87,my+1,20,STONE,1,10);cyl(1.3,1.7,6,QX+87,my+4.6,20,'#f1e9d6',0,10);cyl(1.5,1.5,.5,QX+87,my+7.6,20,'#a63a2a',0,10);cyl(.9,.9,1.4,QX+87,my+8.5,20,NIGHT?'#ffd98a':GOLD,0,8);put(CUR,new T.ConeGeometry(1.5,1.6,8),'#a63a2a',0,QX+87,my+10,20,0,0,0,0);L.land.lights.push([QX+87,my+8.5,20]);
  if(lv>0)for(let k=0;k<7;k++)cyl(.26,.3,.7,QX+22+k*10,my+.65,57.2,IRON,0,7);
 });
 PKB=null;const fl=L.land.flats,bL=new Batch(),bP=new Batch(),bH=new Batch();if(ctx.light)into(bL,()=>lighthouse(ctx,ctx.light[0],ctx.light[1],lv));into(bP,()=>pineVillage(ctx,fl[2],lv,info));into(bH,()=>hillVillage(ctx,fl[1],lv,info));
 ST.zones=[[b,455,-45,520],[bL,ctx.light?ctx.light[0]:0,ctx.light?ctx.light[1]:0,360],[bP,fl[2][0],fl[2][1],380],[bH,fl[1][0],fl[1][1],380]].filter(q=>q[0].p.length).map(([bb,zx,zz,near])=>{const g=geoOf(bb,true);g.computeBoundingSphere();const m=ctx.add(new T.Mesh(g,toon({batch:1,out:1})));let ink=null;if(lv>1){ink=new T.Mesh(g,inkMat({batch:1}));ink.visible=false;m.add(ink)}return{m,ink,x:zx,z:zz,near,tris:bb.p.length/9}});
 ST.inner=[];ST.py=y;if(bI.p.length){const g=geoOf(bI,true);g.computeBoundingSphere();ST.inner.push(ctx.add(new T.Mesh(g,toon({batch:1,out:1}))));info.inner=bI.p.length/9}if(PORT.after)PORT.after(ctx);
 const BIG={x:QX+27,z:-110,len:46,fb:4.7},ships=[[BIG.x,BIG.z,0,BIG.len,false],[QX+27,-38,PI,26,false],[QX+70,-74,.7,22,true]];
 ships.slice(0,ctx.low?2:3).forEach(([x,z,ry,len,set],i)=>{const sb=new Batch(),hol=i<2;SGB=hol?new Batch():null;into(sb,()=>shipInto(len,set,rnd(90+i),lv,hol));const g=geoOf(sb,true),sm=new T.Mesh(g,toon({batch:1,out:1}));sm.position.set(x,ctx.SEA,z);sm.rotation.y=ry;ctx.add(sm);ST.ships.push({m:sm,i,ry,still:hol});info.ships++;
  if(SGB&&SGB.p.length){const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(SGB.p,3));const gm=new T.Mesh(gg,new T.MeshBasicMaterial({color:NIGHT?'#ffd98a':'#a9dbe4',transparent:true,opacity:NIGHT?.8:.34,side:T.DoubleSide,depthWrite:false}));gm.renderOrder=4;sm.add(gm)}SGB=null;
  if(hol){const beam=len*.26,big=len>40,fb=big?4.7:3.5,YF=big?1.2:.4,CH=3,sg=ry?-1:1,W=(lx,lz)=>[x+sg*lx,z+sg*lz],sfx=i?'2':'',nm=i?'the Marginalia':'the Long Chapter',xh0=-len*.213,xh1=xh0+(big?3.4:2.6),zm=beam*.18+.75,dz=beam*.12,cy=ctx.SEA+fb+.06,hy=ctx.SEA+YF;
   {const a=W(-len*.48+.3,-beam*.43+.3),b=W(-len*.24-.3,beam*.43-.3),d=W(-len*.24,dz),ci=W(-len*.24-1.2,dz),ct=W(-len*.46,0),co=W(-len*.24+2.6,dz);PORT.rooms.push({id:'cabin'+sfx,label:'The captain\'s cabin of '+nm,name:'The captain\'s cabin',x0:Math.min(a[0],b[0]),x1:Math.max(a[0],b[0]),z0:Math.min(a[1],b[1]),z1:Math.max(a[1],b[1]),y:cy,top:cy+CH-.1,door:{x:d[0],z:d[1],half:.8},in:[ci[0],cy+1.62,ci[1],ct[0],cy+1.2,ct[1]],out:[co[0],cy+1.7,co[1],d[0],cy+1.5,d[1]]})}
   {const a=W(-len*.44,-beam*.27),b=W(len*.27,beam*.27),d=W((xh0+xh1)/2,zm),hi=W(xh1+1.3,zm-.6),ht=W(len*.24,-.6),ho=W(xh1+2.4,zm),hl=W(xh0,zm);PORT.rooms.push({id:'hold'+sfx,label:'The lower deck of '+nm,name:'Below decks',x0:Math.min(a[0],b[0]),x1:Math.max(a[0],b[0]),z0:Math.min(a[1],b[1]),z1:Math.max(a[1],b[1]),y:hy,top:ctx.SEA+fb-.2,door:{x:d[0],z:d[1],half:1.2},in:[hi[0],hy+1.62,hi[1],ht[0],hy+1.3,ht[1]],out:[ho[0],cy+1.7,ho[1],hl[0],cy+.4,hl[1]]})}
   const lt=W(-len*.36,0),l2=W(len*.05,0);L.land.lights.push([lt[0],cy+2,lt[1]]);L.land.lights.push([l2[0],hy+2.4,l2[1]]);
   const hw2=beam*.3;for(const [lx,lz,yy,fr,o] of[[-len*.48+1.6,0,cy-.36,PI/2,{sit:1,pal:0,talk:i?null:'tamsin'}],[len*.29+1.6,-hw2*.2,hy,-PI/2,{pal:3,talk:i?null:'pike'}],[(xh1+len*.29)/2+.6-.6,-(hw2*1.4-2)+.75,hy-.36+.06,PI,{sit:1,pal:2}],[(xh1+len*.29)/2+1.4,-(hw2*1.4-2)-.75,hy-.36+.06,0,{sit:1,pal:5}]]){if(!big&&!o.sit)continue;const p=W(lx,lz);stand(p[0],p[1],yy,fr+(ry||0),Object.assign({keep:1},o))}}});
 const bm=BIG.len*.26;PORT.decks=[{x0:BIG.x-BIG.len*.48,x1:BIG.x-BIG.len*.24,z0:BIG.z-bm*.4,z1:BIG.z+bm*.4,y:ctx.SEA+BIG.fb+3.22},{x0:BIG.x-BIG.len*.24,x1:BIG.x+BIG.len*.44,z0:BIG.z-bm*.44,z1:BIG.z+bm*.44,y:ctx.SEA+BIG.fb+.08},{x0:QX,x1:QX+52,z0:-102.5,z1:-97.5,y:qy},{x0:QX,x1:QX+46,z0:-47.5,z1:-42.5,y:qy},{x0:QX,x1:QX+38,z0:7.5,z1:12.5,y:qy},{x0:QX+16,x1:QX+90.5,z0:56.5,z1:63.5,y:y-.5},{x0:QX+83.5,x1:QX+90.5,z0:18,z1:60,y:y-.5}];PORT.big=BIG;PORT.info2={pine:0,hill:0};
 const sk=[[QX+2.4,-132,PI/2],[QX+2.4,-82,PI/2],[QX+2.4,-64,-PI/2],[QX+2.4,-22,PI/2],[QX+2.4,-6,PI/2],[QX+2.4,28,-PI/2],[QX+2.4,41,PI/2],[QX+16,14.2,0],[QX+26,5.8,PI],[QX+38,-49.4,0],[QX+60,40,.5],[QX+74,48,2.6]].slice(0,ctx.low?7:12);
 const skm=new T.InstancedMesh(skiffGeo(),toon({batch:1,out:1}),sk.length);sk.forEach(([x,z,ry],i)=>ST.skiffs.push({x,z,ry,i}));ST.skiffMesh=ctx.add(skm);skm.frustumCulled=false;ST.sea=ctx.SEA;info.skiffs=sk.length;
 const routes=[[[484,-132],[484,42],[486.5,42],[486.5,-132]],[[406,-31.4],[432,-31.4],[440,-37.8],[448,-31.4],[476,-31.4],[476,-28.6],[448,-28.6],[440,-22.2],[432,-28.6],[406,-28.6]],[[431.6,-49.6],[448.6,-49.6],[448.6,-9.6],[431.6,-9.6]],circle(440,-30,7.2,12),[[441.2,-132],[441.2,-70],[442.8,-70],[442.8,-132]],[[441.2,8],[441.2,31],[442.8,31],[442.8,8]],[[458,-130],[458,-70],[459.4,-70],[459.4,-130]],[[QX+2,-101.4],[QX+48,-101.4],[QX+48,-98.6],[QX+2,-98.6]],[[QX+2,-46.4],[QX+42,-46.4],[QX+42,-43.6],[QX+2,-43.6]],[[495.4,-132],[495.4,42],[497.6,42],[497.6,-132]],[[422,-130],[422,-70],[423.6,-70],[423.6,-130]],[[422,10],[422,42],[423.6,42],[423.6,10]],[[421,-139.6],[446,-139.6],[446,-138.2],[421,-138.2]],[[458,8],[458,42],[459.4,42],[459.4,8]]];
 people(ctx.low?34:118,routes,[5,4,5,2.5,2,1.5,1.5,1.4,1,4,1.5,1,1,1],hOf,733);
 const dk=PORT.decks[1];people(ctx.low?2:5,[[[dk.x0+3,dk.z0+1.6],[dk.x1-9,dk.z0+1.6],[dk.x1-9,dk.z1-1.6],[dk.x0+3,dk.z1-1.6]]],[1],()=>dk.y,812);
 {const rr=rnd(4477),sqy=hOf(441),R=[[QX-.7,-72,qy-.42,PI/2,1],[QX-.7,-36,qy-.42,PI/2,1],[QX-.7,4,qy-.42,PI/2,1],[QX-.7,40,qy-.42,PI/2,1],[QX-8,-100,qy,2.2,2],[QX-8.5,-64,qy,.7,2],[QX-7.5,-26,qy,-2.4,2],[QX-9,14,qy,1.9,2],[sx0+10.6,27.4,qy,-PI/2,0],[sx0+10.9,32.8,qy,-PI/2,0],[sx0+11.5,-20,qy,PI/2,0],[QX-14,-44,qy,PI,2],[435,-7,sqy,.9,2],[447.5,-8,sqy,-1,2],[434.5,-19,sqy,2.2,0],[448,-19.5,sqy,-2.3,2],[441,-3.5,sqy,PI,0],[QX-12,48,qy,-.6,2]];const rb=new Batch();into(rb,()=>R.slice(0,ctx.low?6:R.length).forEach(q=>reader(q[0],q[1],q[2],q[3],q[4],rr)));PORT.readerBooks=new T.Mesh(geoOf(rb,true),toon({batch:1,out:1}));PORT.readerBooks.frustumCulled=false;{const rg=new T.Group();rg.add(PORT.readerBooks);ctx.add(rg)}info.readers=ctx.low?6:R.length}
 for(const [x,z,ry] of[[QX-.7,-90,PI/2],[QX-.7,-55,PI/2],[QX-.7,-16,PI/2],[QX-.7,24,PI/2],[QX+50,-100,PI/2],[QX+36,10,PI/2]])stand(x,z,qy-.42,ry,{sit:1});
 for(const [x,z,ry] of[[437.5,-27,1.2],[438.6,-25.8,-2.2],[445,-34.5,-.9],[446.2,-33.6,2.4],[QX-9,-122,.4],[QX-8,-120.6,-2.6],[QX-9,-64,1.9],[441,-50.6,0],[439.4,-7.6,PI]])stand(x,z,hOf(x),ry);
 stand(WX+3.2,-26.2,y,-PI/2,{pal:6});stand(WX+3.2,-33.8,y,-PI/2,{pal:6});stand(BIG.x-BIG.len*.3+1.6,BIG.z,PORT.decks[0].y,PI/2,{pal:0,talk:'okoro'});
 const sc=[];for(let k=0;k<(ctx.low?4:9);k++){const a=r()*6.28,cxx=WX-34-r()*46,czz=-30+(r()-.5)*110;sc.push(circle(cxx,czz,3+r()*6,7))}people(sc.length,sc,sc.map(()=>1),()=>0,271,5);ST.walk.slice(-sc.length).forEach(w=>{w.hOf=(x,z)=>ctx.meshH(x,z)});
 if(ctx.low){let c=0;ST.stand=ST.stand.filter(q=>q.talk||q.keep||c++<26)}ST.talkers=ST.stand.filter(q=>q.talk);
 if(ST.talkers.length){const mm=new T.InstancedMesh(new T.OctahedronGeometry(.17),new T.MeshBasicMaterial({color:'#ffd35a'}),ST.talkers.length);mm.frustumCulled=false;ST.mark=ctx.add(mm)}
 const cnt=PAL.map(()=>0);ST.walk.forEach(w=>cnt[w.pal]++);ST.stand.forEach(s=>cnt[s.pal]++);ST.fig=PAL.map((p,pi)=>{const im=new T.InstancedMesh(figureGeo(p),toon({batch:1,out:1}),Math.max(1,cnt[pi]));im.count=0;im.frustumCulled=false;return ctx.add(im)});ST.figS=PAL.map((p,pi)=>{const im=new T.InstancedMesh(figureGeo(p,1),toon({batch:1,out:1}),Math.max(1,ST.stand.filter(s=>s.sit&&s.pal===pi).length));im.count=0;im.frustumCulled=false;return ctx.add(im)});info.people=ST.walk.length+ST.stand.length;
 const nG=ctx.low?8:22,gr=rnd(515),gm=new T.InstancedMesh(gullGeo(),toon({batch:1,out:1}),nG);gm.frustumCulled=false;for(let i=0;i<nG;i++){const lh=i%5===4&&PORT.light;ST.gulls.push({cx:lh?PORT.light.x:QX-10+gr()*90,cz:lh?PORT.light.z:Z0+20+gr()*(Z1-Z0-30),r:8+gr()*30,y:(lh?PORT.light.top-6:y+9)+gr()*26,a:gr()*6.28,v:(gr()<.5?-1:1)*(.25+gr()*.3),ph:gr()*6.28})}ST.gullMesh=ctx.add(gm);info.gulls=nG;
 if(PORT.light)beamMesh(ctx);
 info.ms=Math.round(performance.now()-t0);info.tris=ST.zones.reduce((a,q)=>a+q.tris,0);PORT.info=info;PORT.routes=routes;PORT.level={y,qy};PORT.wall={x:WX,n:WN,s:WS,h:WH};PORT.step(0)};

PORT.shipGeo=(len,set,lv,seed)=>{const sb=new Batch();into(sb,()=>shipInto(len,set,rnd(seed||90),lv,0));return geoOf(sb,true)};
PORT.kit={pl,tint,tri,disc,archG,win,door,face,sides,roof,chimney,wear,townhouse,lamp,barrel,crate,cargo,bench,tree,stall,fountain,clock,stand,hull,people,circle,rnd,pick,logs,glass,ST,C:{STONE,STONED,STONEL,WOOD,WOODD,WOODL,IRON,SILL,SAIL,GOLD,AWN}};

PORT.step=function(dt){if(!ST.fig)return;ST.t+=dt;const t=ST.t,cnt=PAL.map(()=>0),cp=cam.position;
 for(const q of ST.zones)if(q.ink)q.ink.visible=Math.hypot(cp.x-q.x,cp.z-q.z)<q.near&&cp.y<120;
 const pd=Math.hypot(cp.x-455,cp.z+45);ST.gullMesh.count=pd<900?ST.gulls.length:0;
 const cntS=PAL.map(()=>0),place=(pi,k,x,y,z,ry,rz,sc,sit)=>{const im=(sit?ST.figS:ST.fig)[pi];dummy.position.set(x,y,z);dummy.rotation.set(0,ry,rz||0);dummy.scale.setScalar(sc||1);dummy.updateMatrix();im.setMatrixAt(sit?cntS[pi]++:cnt[pi]++,dummy.matrix)};
 for(const w of ST.walk){if(w.gone)continue;w.s=((w.s+w.v*dt)%w.len+w.len)%w.len;let i=0;while(i<w.pts.length-1&&w.cum[i+1]<w.s)i++;const a=w.pts[i],c=w.pts[(i+1)%w.pts.length],sl=w.cum[i+1]-w.cum[i]||1,f=(w.s-w.cum[i])/sl,dx=(c[0]-a[0])/sl,dz=(c[1]-a[1])/sl,x=a[0]+(c[0]-a[0])*f-dz*w.off,z=a[1]+(c[1]-a[1])*f+dx*w.off,st=t*Math.abs(w.v)*4.2+w.ph;
  place(w.pal,w.k,x,w.hOf(x,z)+Math.abs(Math.sin(st))*.06,z,Math.atan2(dx,dz)+(w.v<0?Math.PI:0),Math.sin(st)*.05,.94+(w.k%5)*.03)}
 for(const s of ST.stand){if(s.gone)continue;const tk=s.talk&&PORT.talking===s.talk;place(s.pal,s.k,s.x,s.y,s.z,tk?Math.atan2(cp.x-s.x,cp.z-s.z):s.ry+Math.sin(t*.5+s.k)*(s.talk||s.sit?.08:.25),s.sit?0:Math.sin(t*.9+s.k*2)*.03,s.sc||.96+(s.k%4)*.03,s.sit)}
 if(ST.mark){ST.talkers.forEach((s,i)=>{dummy.position.set(s.x,s.y+2.4*(s.sc||1)+Math.sin(t*2+i)*.07,s.z);dummy.rotation.set(0,t*1.5+i,0);dummy.scale.setScalar(1);dummy.updateMatrix();ST.mark.setMatrixAt(i,dummy.matrix)});ST.mark.instanceMatrix.needsUpdate=true}
 if(ST.inner&&ST.inner.length){const nr=Math.hypot(cp.x-445,cp.z+35)<240&&cp.y<ST.py+110;for(const m of ST.inner)m.visible=nr}
 ST.fig.forEach((im,i)=>{im.count=cnt[i];im.instanceMatrix.needsUpdate=true});ST.figS.forEach((im,i)=>{im.count=cntS[i];im.instanceMatrix.needsUpdate=true});
 ST.skiffs.forEach(k=>{dummy.position.set(k.x,ST.sea+.12+Math.sin(t*1.1+k.i*1.7)*.09,k.z);dummy.rotation.set(Math.sin(t*.9+k.i)*.06,k.ry,Math.sin(t*.7+k.i*2)*.04);dummy.scale.setScalar(1);dummy.updateMatrix();ST.skiffMesh.setMatrixAt(k.i,dummy.matrix)});ST.skiffMesh.instanceMatrix.needsUpdate=true;
 ST.ships.forEach(s=>{if(s.still)return;s.m.position.y=ST.sea+Math.sin(t*.6+s.i*2)*.12;s.m.rotation.set(Math.sin(t*.5+s.i)*.018,s.ry,Math.sin(t*.42+s.i*1.3)*.012)});
 ST.gulls.forEach((g,i)=>{g.a+=g.v*dt;const x=g.cx+Math.cos(g.a)*g.r,z=g.cz+Math.sin(g.a)*g.r*.8;dummy.position.set(x,g.y+Math.sin(t*.7+g.ph)*1.6,z);dummy.rotation.set(Math.sin(g.a*2+g.ph)*.12-g.v*.5,-g.a+(g.v>0?-Math.PI/2:Math.PI/2),0);dummy.scale.set(1.5,1.5+.5*Math.sin(t*6+g.ph),1.5);dummy.updateMatrix();ST.gullMesh.setMatrixAt(i,dummy.matrix)});ST.gullMesh.instanceMatrix.needsUpdate=true;
 if(ST.beam)ST.beam.rotation.y+=dt*.55};
})();
