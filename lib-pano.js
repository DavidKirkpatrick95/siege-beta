(function(){
const L=window.LIB;
L.PSHIPS=[];
L.lazyTex=function(m,u,url,full,an){m.onBeforeRender=function(){if(m.userData.ld)return;m.userData.ld=1;const tl=new T.TextureLoader(),ok=t=>{t.anisotropy=an||1;if(!renderer.capabilities.isWebGL2){t.generateMipmaps=false;t.minFilter=T.LinearFilter}u.value=t};tl.load((window.ART_BASE||'')+url,ok,undefined,()=>{if(full)tl.load((window.ART_BASE||'')+full,ok)})}};
L.blankTex=function(hex){const c=new T.Color(hex),t=new T.DataTexture(new Uint8Array([c.r*255,c.g*255,c.b*255,255]),1,1);t.needsUpdate=true;return t};
L.buildPano=function(){const R=6400,H=R*(Math.PI/2)/(1584/672),Y=-118-.47*H;
 const add=m=>{m.frustumCulled=false;scene.add(m);L.PANO.push(m);return m};
 const vs='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const fs='uniform sampler2D uMap;uniform vec3 uSky;uniform float uNight;varying vec2 vU;void main(){vec4 t=texture2D(uMap,vec2(1.-vU.x,vU.y));vec3 c=mix(uSky,t.rgb,smoothstep(0.,.1,vU.y));c=mix(c,c*vec3(.42,.5,.72),uNight);float a=(1.-smoothstep(.9,.995,vU.y))*smoothstep(0.,.1,vU.x)*smoothstep(1.,.9,vU.x);gl_FragColor=vec4(c,a);}';
 const ph=L.blankTex('#1d3a3a');[['south',-Math.PI/4],['east',Math.PI/4],['north',3*Math.PI/4],['west',5*Math.PI/4]].forEach(([n,t0])=>{const um={value:ph};
  const g=new T.CylinderGeometry(R,R,H,24,1,true,t0-.17,Math.PI/2+.34),m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uMap:um,uSky:{value:new T.Color('#1d3a3a')},uNight:{value:NIGHT?1:0}},vertexShader:vs,fragmentShader:fs,side:T.BackSide,transparent:true,depthWrite:false}));
  m.position.y=Y+H/2;m.renderOrder=-1;L.lazyTex(m,um,'gen/pano-'+n+'-1k.jpg','gen/pano-'+n+'.jpg',Math.min(4,renderer.capabilities.getMaxAnisotropy()));add(m)});
 {const m=new T.Mesh(new T.CircleGeometry(R+60,48),new T.MeshBasicMaterial({color:NIGHT?'#10241f':'#1d3a3a'}));m.rotation.x=-Math.PI/2;m.position.y=Y+2;add(m)}
 const sb=new Batch();put(sb,new T.BoxGeometry(5,2.2,18),'#5a3a22',0,0,1.1,0,0,0,0,1);put(sb,new T.BoxGeometry(4,1,5),'#7a4f2e',0,0,2.6,-5,0,0,0,1);put(sb,new T.CylinderGeometry(.25,.25,16,5),C.woodD,0,0,9,1,0,0,0,1);put(sb,new T.BoxGeometry(.3,9,8),'#f4ecd8',0,0,10,1,0,Math.PI/2,0,1);put(sb,new T.BoxGeometry(.3,6,6),'#f4ecd8',0,0,8,-5,0,Math.PI/2,0,1);
 let sg2=geoOf(sb,true);if(L.port&&L.port.shipGeo){sg2=L.port.shipGeo(24,true,1,93);sg2.rotateY(-Math.PI/2);sg2.scale(.75,.75,.75)}const n=L.tier==='low'?2:4,im=new T.InstancedMesh(sg2,toon({batch:1,out:1}),n);add(im);L.pShipMesh=im;
 for(let i=0;i<n;i++)L.PSHIPS.push({a:Math.PI/2+(i-1.5)*.16,d:980-i*20,y:Y+H*.43-i*3,sp:(i%2?1:-1)*(.0016+i*.0004),ph:i*1.3})};
L.updatePano=function(){const im=L.pShipMesh;if(!im||!L.pd)return;L.PSHIPS.forEach((s,i)=>{const a=s.a+Math.sin(tt*s.sp*6+s.ph)*.05;dummy.position.set(Math.sin(a)*s.d,s.y+Math.sin(tt*.7+i)*.4,Math.cos(a)*s.d);dummy.rotation.set(0,a+(Math.cos(tt*s.sp*6+s.ph)>0?Math.PI/2:-Math.PI/2),Math.sin(tt*.6+i)*.04);dummy.scale.setScalar(1.6);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix)});im.instanceMatrix.needsUpdate=true};
})();
