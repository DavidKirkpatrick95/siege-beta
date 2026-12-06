const ENG = {};
(function () {
  const T = THREE;
  const VS = `varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;vP=position;gl_Position=projectionMatrix*mv;}`;
  const FS = `uniform vec3 base;uniform vec3 L;uniform vec3 ink;uniform vec3 rim;uniform float px;uniform float alpha;uniform float grain;varying vec3 vN;varying vec3 vV;varying vec3 vP;
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(vV);float nl=dot(N,normalize(L));
   vec2 s=gl_FragCoord.xy/px;float n=hs(floor(s*.5))*.08-.04;float t=nl+n;
   float band=t>.55?1.:(t>.15?.78:(t>-.25?.56:.4));
   float a1=abs(fract((s.x+s.y)/4.2)-.5)*2.;float a2=abs(fract((s.x-s.y)/4.2)-.5)*2.;float a3=abs(fract(s.y/3.6)-.5)*2.;
   float w1=smoothstep(.55,.15,t);float w2=smoothstep(.15,-.3,t);
   vec3 c=base*band;
   c=mix(c,ink,.34*w1*smoothstep(.66,.92,a1));
   c=mix(c,ink,.46*w2*smoothstep(.6,.9,a2));
   c=mix(c,ink,.18*w2*smoothstep(.7,.95,a3));
   float r=pow(1.-max(dot(N,V),0.),2.2);c+=rim*r*smoothstep(-.35,.5,nl)*.85;
   float sp=pow(max(dot(reflect(-normalize(L),N),V),0.),18.);c+=rim*sp*.35;
   c*=1.-grain*(hs(s)*.14);
   gl_FragColor=vec4(c,alpha);}`;
  const OVS = `uniform float th;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);mv.xyz+=n*th*(-mv.z)*.0026;gl_Position=projectionMatrix*mv;}`;
  const OFS = `uniform vec3 ink;void main(){gl_FragColor=vec4(ink,1.);}`;
  ENG.INK = '#0f2a33';
  ENG.L = new T.Vector3(0.45, 0.65, 0.6).normalize();
  ENG.mat = (col, o = {}) => new T.ShaderMaterial({
    vertexShader: VS, fragmentShader: FS, side: o.side || T.FrontSide, transparent: o.alpha != null, depthWrite: o.alpha == null,
    uniforms: { base: { value: new T.Color(col) }, L: { value: o.L || ENG.L }, ink: { value: new T.Color(ENG.INK) }, rim: { value: new T.Color(o.rim || '#e8b65a') }, px: { value: Math.min(2, devicePixelRatio) }, alpha: { value: o.alpha == null ? 1 : o.alpha }, grain: { value: 1 } },
  });
  ENG.outline = (th = 1) => new T.ShaderMaterial({ vertexShader: OVS, fragmentShader: OFS, side: T.BackSide, uniforms: { th: { value: th }, ink: { value: new T.Color(ENG.INK) } } });
  ENG.mesh = (geo, col, o = {}) => {
    const m = new T.Mesh(geo, ENG.mat(col, o));
    if (o.line !== false) { const l = new T.Mesh(geo, ENG.outline(o.th || 1)); l.userData.line = true; m.add(l); }
    return m;
  };
  ENG.at = (m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m; };
  ENG.noise = (x, y, z) => { const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return s - Math.floor(s); };
  ENG.rockGeo = (seed, detail = 3, rough = 0.32) => {
    const g = new T.IcosahedronGeometry(1, detail); const p = g.attributes.position; const v = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const d = v.clone().normalize();
      const n = Math.sin(d.x * 3.1 + seed) * Math.cos(d.z * 2.7 + seed * 1.7) * 0.5 + Math.sin(d.y * 5.3 + seed * 2.3 + d.x * 4.1) * 0.3 + Math.sin(d.z * 9.1 + d.x * 7.3 + seed) * 0.2;
      v.copy(d).multiplyScalar(1 + n * rough); if (v.y < -0.15) v.y = -0.15; p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals(); return g;
  };
})();
