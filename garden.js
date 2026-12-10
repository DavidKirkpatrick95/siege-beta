(function () {
  const PERIOD = 8, RUST = 3, GROW = 1.5, KNEE = 0.55, N = 9, HH = 2.6, TH = 0.9;

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function wallKey(a, b) {
    const first = a.y < b.y || (a.y === b.y && a.x <= b.x) ? a : b;
    const second = first === a ? b : a;
    return `${first.x},${first.y}|${second.x},${second.y}`;
  }
  function inside(maze, c) { return c.x >= 0 && c.y >= 0 && c.x < maze.width && c.y < maze.height; }
  function neighbours(maze, c) {
    return [{ x: c.x + 1, y: c.y }, { x: c.x - 1, y: c.y }, { x: c.x, y: c.y + 1 }, { x: c.x, y: c.y - 1 }].filter((n) => inside(maze, n));
  }
  function size(n, fallback) { return typeof n === 'number' && Number.isFinite(n) ? Math.max(2, Math.min(64, Math.floor(n))) : fallback; }
  function closedWalls(maze) {
    const out = [];
    for (let y = 0; y < maze.height; y++) for (let x = 0; x < maze.width; x++) for (const n of [{ x: x + 1, y }, { x, y: y + 1 }]) {
      if (!inside(maze, n)) continue;
      const key = wallKey({ x, y }, n);
      if (!maze.open.has(key)) out.push(key);
    }
    return out;
  }
  function createHedgeMaze(width, height, seed, loops = 0.08) {
    const maze = { width: size(width, 9), height: size(height, 9), open: new Set() };
    const random = mulberry32(Number.isFinite(seed) ? seed : 1);
    const seen = new Set(['0,0']);
    const stack = [{ x: 0, y: 0 }];
    while (stack.length > 0) {
      const current = stack[stack.length - 1];
      const fresh = neighbours(maze, current).filter((n) => !seen.has(`${n.x},${n.y}`));
      if (fresh.length === 0) { stack.pop(); continue; }
      const next = fresh[Math.floor(random() * fresh.length)];
      maze.open.add(wallKey(current, next));
      seen.add(`${next.x},${next.y}`);
      stack.push(next);
    }
    const extra = Math.round(maze.width * maze.height * Math.max(0, Math.min(0.5, loops)));
    for (let i = 0; i < extra; i++) {
      const closed = closedWalls(maze);
      const pick = closed[Math.floor(random() * closed.length)];
      if (pick) maze.open.add(pick);
    }
    return maze;
  }
  function cellsOf(key) {
    return key.split('|').map((p) => { const [x, y] = p.split(',').map(Number); return { x, y }; });
  }
  function reachableCount(maze, from = { x: 0, y: 0 }) {
    const seen = new Set([`${from.x},${from.y}`]);
    const queue = [from];
    while (queue.length > 0) {
      const c = queue.shift();
      for (const n of neighbours(maze, c)) {
        const id = `${n.x},${n.y}`;
        if (!seen.has(id) && maze.open.has(wallKey(c, n))) { seen.add(id); queue.push(n); }
      }
    }
    return seen.size;
  }
  function isConnected(maze) { return reachableCount(maze) === maze.width * maze.height; }
  function nearAnyone(key, occupied) {
    const [a, b] = cellsOf(key);
    return occupied.some((o) => Math.abs(o.x - a.x) + Math.abs(o.y - a.y) <= 1 || Math.abs(o.x - b.x) + Math.abs(o.y - b.y) <= 1);
  }
  function planHedgeShift(maze, occupied, seed) {
    const random = mulberry32(Number.isFinite(seed) ? seed : 1);
    const openable = closedWalls(maze).filter((k) => !nearAnyone(k, occupied));
    const opens = openable.length > 0 ? openable[Math.floor(random() * openable.length)] : null;
    const trial = { width: maze.width, height: maze.height, open: new Set(maze.open) };
    if (opens) trial.open.add(opens);
    const passages = [...trial.open].filter((k) => k !== opens && !nearAnyone(k, occupied));
    for (let i = passages.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      const t = passages[i]; passages[i] = passages[j]; passages[j] = t;
    }
    for (const key of passages) {
      trial.open.delete(key);
      if (isConnected(trial)) return { grows: key, opens };
      trial.open.add(key);
    }
    return { grows: null, opens };
  }
  function applyHedgeShift(maze, shift) {
    const open = new Set(maze.open);
    if (shift.opens) open.add(shift.opens);
    if (shift.grows) open.delete(shift.grows);
    return { width: maze.width, height: maze.height, open };
  }
  const RULES = { mulberry32, wallKey, createHedgeMaze, closedWalls, reachableCount, isConnected, nearAnyone, planHedgeShift, applyHedgeShift, cellsOf };

  const VSI = 'varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.);vN=normalMatrix*mat3(instanceMatrix)*normal;vV=-mv.xyz;vP=position;gl_Position=projectionMatrix*mv;}';
  const OVSI = 'uniform float th;void main(){vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);mv.xyz+=n*th*(-mv.z)*.0026;gl_Position=projectionMatrix*mv;}';
  const WATER_VS = 'varying vec3 vP;varying vec3 vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const WATER_FS = 'uniform float uT;varying vec3 vP;varying vec3 vN;void main(){float r=length(vP.xz);float k;if(abs(vN.y)>.5){k=smoothstep(.55,1.,.5+.5*sin(r*24.-uT*4.));}else{k=smoothstep(.45,1.,.5+.5*sin(vP.y*16.+uT*9.+atan(vP.z,vP.x)*6.));}vec3 c=mix(vec3(.17,.46,.52),vec3(.82,.94,.9),k*.8);gl_FragColor=vec4(c,abs(vN.y)>.5?.9:.35+.4*k);}';
  const PORTAL_VS = 'attribute float aK;varying vec2 vU;varying float vK;void main(){vU=uv;vK=aK;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const PORTAL_FS = 'uniform float uT;varying vec2 vU;varying float vK;void main(){float pulse=.82+.18*sin(uT*2.4);vec3 gold=vec3(.98,.8,.36);vec3 blue=vec3(.2,.42,.86);vec3 deep=vec3(.05,.1,.28);'
    + 'if(vK<.5){vec2 p=vec2(vU.x-.5,(vU.y-.48)*1.35);float r=length(p);float a=atan(p.y,p.x);float s=sin(a*3.-r*20.+uT*3.2);float s2=sin(a*5.+r*12.-uT*2.);vec3 c=mix(deep,blue,smoothstep(-.3,.8,s));c=mix(c,gold,smoothstep(.8,1.,s2)*.75);c+=gold*smoothstep(.32,0.,r)*.6*pulse;float e=min(min(vU.x,1.-vU.x),vU.y);c+=gold*smoothstep(.1,0.,e)*.5;gl_FragColor=vec4(c*pulse,.94);}'
    + 'else{float r=length(vU-.5)*2.;float a=(1.-smoothstep(.1,1.,r))*.6*pulse;gl_FragColor=vec4(mix(blue,gold,.6+.2*sin(uT*2.4)),a);}}';
  const GLOW_VS = 'attribute float aSize;attribute vec3 aCol;attribute float aPh;attribute float aK;uniform float uT;uniform float uScale;uniform float uDusk;varying vec3 vC;varying float vA;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);float f=aK<.5?.85+.15*sin(uT*7.+aPh*9.)*sin(uT*3.1+aPh):max(0.,sin(uT*1.7+aPh*6.28))*uDusk;vA=f;vC=aCol;gl_PointSize=max(1.,aSize*uScale/max(.1,-mv.z)*(aK<.5?1.:(.6+.4*f)));gl_Position=projectionMatrix*mv;}';
  const GLOW_FS = 'varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=1.-smoothstep(0.,1.,d);a*=a;gl_FragColor=vec4(mix(vC,vec3(1.,.98,.9),a*a*.6),a*vA);}';

  function geoKit(T) {
    const V = (x, y, z) => new T.Vector3(x, y, z);
    const mat = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V(sx, sy, sz));
    const bakeM = (g, m) => { const o = g.index ? g.toNonIndexed() : g.clone(); o.applyMatrix4(m); return o; };
    const bake = (g, x, y, z, rx, ry, rz, sx, sy, sz) => bakeM(g, mat(x, y, z, rx, ry, rz, sx, sy, sz));
    const join = (list, extra) => {
      const names = ['position', 'normal'].concat(extra || []);
      let count = 0;
      for (const g of list) count += g.attributes.position.count;
      const out = new T.BufferGeometry();
      for (const nm of names) {
        const src = list.find((g) => g.attributes[nm]);
        const sz = src ? src.attributes[nm].itemSize : 1;
        const arr = new Float32Array(count * sz);
        let off = 0;
        for (const g of list) {
          const a = g.attributes[nm], n = g.attributes.position.count;
          if (a && a.itemSize === sz) arr.set(a.array.subarray(0, n * sz), off);
          off += n * sz;
        }
        out.setAttribute(nm, new T.BufferAttribute(arr, sz));
      }
      return out;
    };
    const segment = (a, b, r, sides = 6) => {
      const A = V(a[0], a[1], a[2]), B = V(b[0], b[1], b[2]), d = B.clone().sub(A), len = d.length();
      const q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
      return bakeM(new T.CylinderGeometry(r, r, len, sides, 1, true), new T.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, V(1, 1, 1)));
    };
    return { V, mat, bakeM, bake, join, segment };
  }

  function hedgeGeo(T, K, L, H, D, seed, bumpsPer) {
    const g = new T.BoxGeometry(L, H, D, Math.max(2, Math.round(L / 0.7)), 3, 1).toNonIndexed();
    g.deleteAttribute('uv');
    g.translate(0, H / 2, 0);
    const p = g.attributes.position, hx = L / 2 - 0.12, hy = H / 2 - 0.12, hz = D / 2 - 0.12, v = new T.Vector3(), d = new T.Vector3();
    const cl = (a, m) => Math.max(-m, Math.min(m, a));
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const cy = v.y - H / 2;
      d.set(v.x - cl(v.x, hx), cy - cl(cy, hy), v.z - cl(v.z, hz));
      if (d.lengthSq() > 0) d.normalize();
      const n = 0.5 + 0.3 * Math.sin(v.x * 2.3 + v.z * 1.1 + seed) * Math.cos(v.y * 1.9 + v.x * 0.7) + 0.2 * Math.sin(v.x * 5.1 + v.y * 4.7 + v.z * 6.3 + seed);
      v.addScaledVector(d, (n - 0.35) * 0.17);
      if (v.y < 0) v.y = 0;
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    const r = mulberry32(seed * 7919 + 3), parts = [g], ico = new T.IcosahedronGeometry(1, 0);
    const nb = Math.max(2, Math.round(L * bumpsPer));
    for (let i = 0; i < nb; i++) {
      const side = r(), s = 0.2 + r() * 0.16;
      let x = (r() - 0.5) * L * 0.86, y, z;
      if (side < 0.45) { y = H - 0.06 + r() * 0.05; z = (r() - 0.5) * D * 0.6; }
      else { y = H * (0.22 + r() * 0.66); z = (side < 0.72 ? 1 : -1) * (D / 2 - 0.03); }
      parts.push(K.bake(ico, x, y, z, r() * 3, r() * 3, r() * 3, s, s * 0.8, s));
    }
    return K.join(parts);
  }

  function portalShaderMaterial(T) {
    return new T.ShaderMaterial({ vertexShader: PORTAL_VS, fragmentShader: PORTAL_FS, uniforms: { uT: { value: 0 } }, transparent: true, depthWrite: false, side: T.DoubleSide });
  }
  function swirlGeo(T, w, h) {
    const r = w / 2, hy = h - r, s = new T.Shape();
    s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, hy); s.absarc(0, hy, r, 0, Math.PI, false); s.lineTo(-r, 0);
    const g = new T.ShapeGeometry(s, 14), p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + r) / w, p.getY(i) / h);
    g.setAttribute('aK', new T.BufferAttribute(new Float32Array(p.count), 1));
    return g;
  }
  function portalPieces(T, K, w, h, m, out) {
    const r = w / 2, legH = h - r, fr = r + 0.15;
    const stone = [
      K.bake(new T.BoxGeometry(0.28, legH, 0.36), -fr, legH / 2, 0),
      K.bake(new T.BoxGeometry(0.28, legH, 0.36), fr, legH / 2, 0),
      K.bake(new T.TorusGeometry(fr, 0.17, 5, 14, Math.PI), 0, legH, 0),
      K.bake(new T.BoxGeometry(w + 0.9, 0.16, 0.9), 0, 0.08, 0),
    ];
    const gold = [
      K.bake(new T.BoxGeometry(0.24, 0.32, 0.44), 0, legH + fr + 0.08, 0),
      K.bake(new T.TorusGeometry(r + 0.01, 0.045, 4, 18, Math.PI), 0, legH, 0),
      K.bake(new T.IcosahedronGeometry(0.11, 0), -fr, legH + 0.05, 0.2),
      K.bake(new T.IcosahedronGeometry(0.11, 0), fr, legH + 0.05, 0.2),
    ];
    const sw = K.bake(swirlGeo(T, w, h), 0, 0.16, 0);
    const pg = new T.PlaneGeometry(2.8, 2.8);
    pg.setAttribute('aK', new T.BufferAttribute(new Float32Array(pg.attributes.position.count).fill(1), 1));
    const ground = K.bake(pg, 0, 0.04, 0, -Math.PI / 2, 0, 0);
    for (const g of stone) out.stone.push(K.bakeM(g, m));
    for (const g of gold) out.gold.push(K.bakeM(g, m));
    out.swirl.push(K.bakeM(sw, m), K.bakeM(ground, m));
  }
  function makePortal(THREE, opts) {
    const T = THREE, E = typeof ENG !== 'undefined' ? ENG : window.ENG, K = geoKit(T), o = opts || {};
    const w = o.width || 1.7, h = o.height || 2.6, out = { stone: [], gold: [], swirl: [] };
    portalPieces(T, K, w, h, new T.Matrix4(), out);
    const group = new T.Group(), material = portalShaderMaterial(T);
    group.add(E.mesh(K.join(out.stone), o.stone || '#b5a588', { side: T.DoubleSide }), E.mesh(K.join(out.gold), '#d9a441', { rim: '#fff3c4' }));
    const sw = new T.Mesh(K.join(out.swirl, ['uv', 'aK']), material);
    sw.renderOrder = 2;
    group.add(sw);
    return { group, material, tick(t) { material.uniforms.uT.value = t; } };
  }

  const AU = { ctx: null, buf: null };
  function audioInit() {
    if (AU.ctx) return;
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      AU.ctx = new C();
      const n = Math.floor(AU.ctx.sampleRate * 2), b = AU.ctx.createBuffer(1, n, AU.ctx.sampleRate), d = b.getChannelData(0);
      let last = 0;
      for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; last = (last + 0.04 * w) / 1.04; d[i] = w * 0.5 + last * 2.5; }
      AU.buf = b;
    } catch (e) { AU.ctx = null; }
  }
  function audioUnlock() { audioInit(); if (AU.ctx && AU.ctx.state === 'suspended') AU.ctx.resume(); }
  function rustleSound(vol, dur, low) {
    const c = AU.ctx;
    if (!c || !AU.buf || c.state !== 'running' || vol < 0.01) return;
    const t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = AU.buf; s.loop = true;
    f.type = low ? 'lowpass' : 'bandpass'; f.frequency.value = low ? 650 : 3000; f.Q.value = low ? 0.7 : 0.6;
    g.gain.setValueAtTime(0, t);
    const steps = Math.max(2, Math.round(dur * 9));
    for (let i = 1; i <= steps; i++) g.gain.linearRampToValueAtTime(vol * Math.sin(Math.PI * i / (steps + 1)) * (0.35 + 0.65 * Math.random()) * (low ? 0.22 : 0.16), t + dur * i / steps);
    g.gain.linearRampToValueAtTime(0, t + dur + 0.1);
    s.connect(f); f.connect(g); g.connect(c.destination);
    s.start(t); s.stop(t + dur + 0.2);
  }

  function build(scene, THREE, opts) {
    const T = THREE, E = typeof ENG !== 'undefined' ? ENG : window.ENG, K = geoKit(T), o = opts || {};
    const seed = Number.isFinite(o.seed) ? o.seed : 1;
    const org = o.origin || {}, O = { x: org.x || 0, y: org.y || 0, z: org.z || 0 };
    const S = Number.isFinite(o.size) && o.size >= 36 ? o.size : 60;
    const half = S / 2, wt = 0.8, wallIn = half - wt, cell = (S * 0.76) / N, mh = cell * N / 2, rp = mh + 1.6, lawnMid = (rp + 0.9 + wallIn) / 2;
    const ENT = { x: Math.floor(N / 2), y: 0 }, CEN = { x: Math.floor(N / 2), y: Math.floor(N / 2) };
    const cc = (i) => -mh + (i + 0.5) * cell;
    const rng = mulberry32((seed ^ 0x5bd1e995) >>> 0);
    const group = new T.Group();
    group.position.set(O.x, O.y, O.z);
    group.name = 'garden';
    scene.add(group);
    if (o.sound !== false) {
      window.addEventListener('pointerdown', audioUnlock, { passive: true });
      window.addEventListener('keydown', audioUnlock);
    }

    let maze = createHedgeMaze(N, N, seed);
    const boxes = [], circles = [];
    const P = { stone: [], iron: [], wood: [], gold: [], leaf: [], rose: [], swirl: [], water: [] };
    const box = (w, h, d) => new T.BoxGeometry(w, h, d);
    const addBox = (x0, x1, z0, z1) => boxes.push({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1) });
    const ico0 = new T.IcosahedronGeometry(1, 0), ico1 = new T.IcosahedronGeometry(1, 1);

    const walls = [], byKey = new Map(), corners = [];
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) corners.push({ x: -mh + i * cell, z: -mh + j * cell, walls: [], h: 0, rust: 0 });
    const ci = (i, j) => corners[i + j * (N + 1)];
    const reach = (cell + TH * 1.14) / 2, thin = TH / 2;
    const addWall = (key, x, z, along, c0, c1, border) => {
      const w = { key, x, z, ry: along === 'z' ? Math.PI / 2 : 0, h: border ? 1 : (maze.open.has(key) ? 0 : 1), rust: 0, ph: rng() * 6.28, border, c0, c1 };
      if (along === 'z') { w.x0 = x - thin; w.x1 = x + thin; w.z0 = z - reach; w.z1 = z + reach; }
      else { w.x0 = x - reach; w.x1 = x + reach; w.z0 = z - thin; w.z1 = z + thin; }
      walls.push(w); c0.walls.push(w); c1.walls.push(w);
      if (key) byKey.set(key, w);
    };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (x + 1 < N) addWall(wallKey({ x, y }, { x: x + 1, y }), -mh + (x + 1) * cell, cc(y), 'z', ci(x + 1, y), ci(x + 1, y + 1), false);
      if (y + 1 < N) addWall(wallKey({ x, y }, { x, y: y + 1 }), cc(x), -mh + (y + 1) * cell, 'x', ci(x, y + 1), ci(x + 1, y + 1), false);
    }
    for (let i = 0; i < N; i++) {
      if (i !== ENT.x) addWall(null, cc(i), -mh, 'x', ci(i, 0), ci(i + 1, 0), true);
      if (i !== ENT.x) addWall(null, cc(i), mh, 'x', ci(i, N), ci(i + 1, N), true);
      addWall(null, -mh, cc(i), 'z', ci(0, i), ci(0, i + 1), true);
      addWall(null, mh, cc(i), 'z', ci(N, i), ci(N, i + 1), true);
    }

    const segGeo = hedgeGeo(T, K, cell - TH * 0.55, HH, TH, 11, 1.9);
    const postGeo = hedgeGeo(T, K, TH * 1.14, HH * 1.06, TH * 1.14, 5, 2.2);
    const HEDGE = o.hedge || '#4f7d3c';
    const instMat = (col) => { const m = E.mat(col); m.vertexShader = VSI; return m; };
    const instLine = () => { const m = E.outline(1); m.vertexShader = OVSI; return m; };
    const seg = new T.InstancedMesh(segGeo, instMat(HEDGE), walls.length);
    const segL = new T.InstancedMesh(segGeo, instLine(), walls.length);
    segL.instanceMatrix = seg.instanceMatrix;
    const post = new T.InstancedMesh(postGeo, instMat('#4a7638'), corners.length);
    const postL = new T.InstancedMesh(postGeo, instLine(), corners.length);
    postL.instanceMatrix = post.instanceMatrix;
    for (const m of [seg, segL, post, postL]) { m.frustumCulled = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); group.add(m); }

    const ground = [];
    ground.push(K.bake(new T.PlaneGeometry(S, S), 0, 0, 0, -Math.PI / 2, 0, 0));
    group.add(E.mesh(K.join(ground), o.lawn || '#86a05c', { line: false }));
    const grav = [
      K.bake(new T.PlaneGeometry(2 * mh + 0.6, 2 * mh + 0.6), 0, 0.02, 0, -Math.PI / 2, 0, 0),
      K.bake(new T.PlaneGeometry(2 * rp + 1.8, 1.8), 0, 0.02, rp, -Math.PI / 2, 0, 0),
      K.bake(new T.PlaneGeometry(2 * rp + 1.8, 1.8), 0, 0.02, -rp, -Math.PI / 2, 0, 0),
      K.bake(new T.PlaneGeometry(1.8, 2 * rp - 1.8), rp, 0.02, 0, -Math.PI / 2, 0, 0),
      K.bake(new T.PlaneGeometry(1.8, 2 * rp - 1.8), -rp, 0.02, 0, -Math.PI / 2, 0, 0),
      K.bake(new T.PlaneGeometry(2.2, half - mh), 0, 0.02, -(mh + (half - mh) / 2), -Math.PI / 2, 0, 0),
      K.bake(new T.PlaneGeometry(2.2, half - mh), 0, 0.02, mh + (half - mh) / 2, -Math.PI / 2, 0, 0),
    ];
    const gravel = E.mesh(K.join(grav), '#d2c3a0', { line: false });
    gravel.material.polygonOffset = true; gravel.material.polygonOffsetFactor = -1; gravel.material.polygonOffsetUnits = -2;
    group.add(gravel);

    const WH = 3.0, gateHalf = 2.0, pier = 1.2;
    const sideLen = half - gateHalf - pier;
    const wallRuns = [
      [-(gateHalf + pier + sideLen / 2), half - wt / 2, sideLen, wt], [gateHalf + pier + sideLen / 2, half - wt / 2, sideLen, wt],
      [half - wt / 2, 0, wt, S], [-(half - wt / 2), 0, wt, S],
      [-(gateHalf + pier + sideLen / 2), -(half - wt / 2), sideLen, wt], [gateHalf + pier + sideLen / 2, -(half - wt / 2), sideLen, wt],
    ].filter((r) => r[2] > 0);
    for (const [x, z, w, d] of wallRuns) {
      P.stone.push(K.bake(box(w, WH, d), x, WH / 2, z), K.bake(box(w + 0.2, 0.22, d + 0.24), x, WH + 0.11, z));
      addBox(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
    }
    const pil = Math.max(4, Math.round(S / 7.5));
    for (let i = 1; i < pil; i++) {
      const s = -half + (S * i) / pil;
      P.stone.push(K.bake(box(1.1, WH + 0.5, 1.1), half - wt / 2, (WH + 0.5) / 2, s), K.bake(box(1.1, WH + 0.5, 1.1), -(half - wt / 2), (WH + 0.5) / 2, s));
      if (Math.abs(s) > gateHalf + pier + 1.2) {
        P.stone.push(K.bake(box(1.1, WH + 0.5, 1.1), s, (WH + 0.5) / 2, -(half - wt / 2)), K.bake(box(1.1, WH + 0.5, 1.1), s, (WH + 0.5) / 2, half - wt / 2));
        P.gold.push(K.bake(ico0, s, WH + 0.62, half - wt / 2, 0, 0, 0, 0.16));
      }
    }
    for (const sx of [-1, 1]) {
      const px = sx * (gateHalf + pier / 2), pz = -(half - wt / 2);
      P.stone.push(K.bake(box(pier, 4.2, pier), px, 2.1, pz), K.bake(box(pier + 0.25, 0.25, pier + 0.25), px, 4.3, pz));
      P.gold.push(K.bake(ico1, px, 4.75, pz, 0, 0, 0, 0.3));
      addBox(px - pier / 2, px + pier / 2, pz - pier / 2, pz + pier / 2);
      const hz = -wallIn + 0.08, theta = sx > 0 ? -0.9 : -(Math.PI - 0.9);
      const lm = K.mat(sx * gateHalf, 0, hz, 0, theta, 0);
      const bars = [K.bake(box(2, 0.08, 0.08), 1, 0.3, 0), K.bake(box(2, 0.08, 0.08), 1, 2.55, 0), K.bake(box(2, 0.06, 0.06), 1, 1.45, 0)];
      const tips = [];
      for (let i = 0; i < 7; i++) {
        const bx = 0.12 + i * 0.29;
        bars.push(K.bake(new T.CylinderGeometry(0.035, 0.035, 2.6, 5, 1, true), bx, 1.45, 0));
        tips.push(K.bake(new T.ConeGeometry(0.07, 0.22, 5), bx, 2.86, 0));
      }
      bars.push(K.bake(new T.TorusGeometry(0.32, 0.03, 4, 12), 1, 1.95, 0));
      for (const b of bars) P.iron.push(K.bakeM(b, lm));
      for (const b of tips) P.gold.push(K.bakeM(b, lm));
      const ex = sx * gateHalf + Math.cos(theta) * 2, ez = hz - Math.sin(theta) * 2;
      addBox(sx * gateHalf, ex + sx * 0.08, hz, ez);
    }
    P.iron.push(K.bake(new T.TorusGeometry(gateHalf + 0.05, 0.07, 5, 18, Math.PI), 0, 4.05, -(half - wt / 2)), K.bake(new T.TorusGeometry(gateHalf - 0.25, 0.045, 4, 16, Math.PI), 0, 4.05, -(half - wt / 2)), K.bake(box(2 * gateHalf + 0.2, 0.09, 0.09), 0, 4.05, -(half - wt / 2)));
    P.gold.push(K.bake(ico1, 0, 4.05 + gateHalf + 0.18, -(half - wt / 2), 0, 0, 0, 0.17));
    const backOpen = typeof location !== 'undefined' && /[?&]explore=1(&|$)/.test(location.search);
    for (const sx of [-1, 1]) {
      const px = sx * (gateHalf + pier / 2), pz = half - wt / 2;
      P.stone.push(K.bake(box(pier, 4.2, pier), px, 2.1, pz), K.bake(box(pier + 0.25, 0.25, pier + 0.25), px, 4.3, pz));
      P.gold.push(K.bake(ico1, px, 4.75, pz, 0, 0, 0, 0.3));
      addBox(px - pier / 2, px + pier / 2, pz - pier / 2, pz + pier / 2);
    }
    P.iron.push(K.bake(new T.TorusGeometry(gateHalf + 0.05, 0.07, 5, 18, Math.PI), 0, 4.05, half - wt / 2), K.bake(new T.TorusGeometry(gateHalf - 0.25, 0.045, 4, 16, Math.PI), 0, 4.05, half - wt / 2), K.bake(box(2 * gateHalf + 0.2, 0.09, 0.09), 0, 4.05, half - wt / 2));
    P.gold.push(K.bake(ico1, 0, 4.05 + gateHalf + 0.18, half - wt / 2, 0, 0, 0, 0.17));
    if (!backOpen) {
      const gz = half - wt / 2;
      P.iron.push(K.bake(box(2 * gateHalf, 0.08, 0.08), 0, 0.3, gz), K.bake(box(2 * gateHalf, 0.08, 0.08), 0, 2.55, gz), K.bake(box(2 * gateHalf, 0.06, 0.06), 0, 1.45, gz));
      for (let i = 0; i < 14; i++) { const bx = -gateHalf + 0.14 + i * 0.285; P.iron.push(K.bake(new T.CylinderGeometry(0.035, 0.035, 2.6, 5, 1, true), bx, 1.45, gz)); P.gold.push(K.bake(new T.ConeGeometry(0.07, 0.22, 5), bx, 2.86, gz)); }
      addBox(-gateHalf, gateHalf, gz - 0.12, gz + 0.12);
    }

    const fb = new T.LatheGeometry([[0, 0], [1.0, 0], [1.06, 0.45], [1.0, 0.56], [0.88, 0.5], [0.86, 0.12], [0, 0.12]].map(([a, b]) => new T.Vector2(a, b)), 20);
    const ub = new T.LatheGeometry([[0, 1.12], [0.5, 1.18], [0.56, 1.33], [0.49, 1.35], [0.47, 1.24], [0, 1.24]].map(([a, b]) => new T.Vector2(a, b)), 16);
    P.stone.push(K.bake(fb, 0, 0, 0), K.bake(ub, 0, 0, 0), K.bake(new T.CylinderGeometry(0.16, 0.24, 1.15, 8), 0, 0.6, 0));
    P.gold.push(K.bake(ico1, 0, 1.6, 0, 0, 0, 0, 0.1), K.bake(new T.CylinderGeometry(0.04, 0.05, 0.3, 6), 0, 1.4, 0));
    P.water.push(
      K.bake(new T.CircleGeometry(0.87, 24), 0, 0.42, 0, -Math.PI / 2, 0, 0),
      K.bake(new T.CircleGeometry(0.48, 18), 0, 1.3, 0, -Math.PI / 2, 0, 0),
      K.bake(new T.CylinderGeometry(0.53, 0.66, 0.86, 18, 1, true), 0, 0.86, 0),
      K.bake(new T.CylinderGeometry(0.025, 0.07, 0.34, 6, 1, true), 0, 1.5, 0),
    );
    circles.push({ x: 0, z: 0, r: 1.08 });

    const openDirs = (m, c) => neighbours(m, c).filter((n) => m.open.has(wallKey(c, n)));
    const dist = new Map([[`${ENT.x},${ENT.y}`, 0]]);
    { const q = [ENT]; while (q.length) { const c = q.shift(), d = dist.get(`${c.x},${c.y}`); for (const n of openDirs(maze, c)) { const id = `${n.x},${n.y}`; if (!dist.has(id)) { dist.set(id, d + 1); q.push(n); } } } }
    const isSpecial = (c) => (c.x === ENT.x && c.y === ENT.y) || (c.x === CEN.x && c.y === CEN.y);
    let far = null, near = null;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const c = { x, y };
      if (isSpecial(c)) continue;
      const d = dist.get(`${x},${y}`), dead = openDirs(maze, c).length === 1;
      if (dead && (!far || d > far.d)) far = { c, d };
      if (y <= 1 && x !== ENT.x && d >= 2 && (!near || (dead && !near.dead) || (dead === near.dead && d < near.d))) near = { c, d, dead };
    }
    if (!near) near = { c: { x: ENT.x - 2, y: 0 } };
    if (!far) far = { c: { x: 0, y: N - 1 } };
    const facing = (c) => { const ds = openDirs(maze, c); const n = ds[0]; return n && n.x !== c.x ? Math.PI / 2 : 0; };
    const portals = [];
    const addPortal = (id, lx, lz, yaw) => {
      portalPieces(T, K, 1.7, 2.6, K.mat(lx, 0, lz, 0, yaw, 0), P);
      const fr = 0.85 + 0.15;
      circles.push({ x: lx + Math.cos(yaw) * fr, z: lz - Math.sin(yaw) * fr, r: 0.22 }, { x: lx - Math.cos(yaw) * fr, z: lz + Math.sin(yaw) * fr, r: 0.22 });
      portals.push({ id, x: O.x + lx, y: O.y, z: O.z + lz, yaw });
    };
    addPortal('garden-centre', cc(CEN.x), cc(CEN.y) + 1.5, 0);
    addPortal('garden-dead-end', cc(far.c.x), cc(far.c.y), facing(far.c));
    addPortal('garden-entrance', cc(near.c.x), cc(near.c.y), facing(near.c));

    const roseArch = (span, x, z, ry, legH) => {
      const m = K.mat(x, 0, z, 0, ry, 0), lr = mulberry32(Math.round(x * 97 + z * 31) + seed), r = span / 2, lf = [], rs = [];
      for (const s of [-1, 1]) {
        lf.push(K.bake(new T.CylinderGeometry(0.08, 0.1, legH, 6, 1, true), s * r, legH / 2, 0));
        for (let i = 0; i < 5; i++) { const k = 0.18 + lr() * 0.12; lf.push(K.bake(ico0, s * r + (lr() - 0.5) * 0.12, legH * (0.15 + i * 0.18), (lr() - 0.5) * 0.12, lr() * 3, lr() * 3, 0, k)); }
        for (let i = 0; i < 3; i++) rs.push(K.bake(ico0, s * r + (lr() - 0.5) * 0.3, legH * (0.3 + lr() * 0.6), (lr() - 0.5) * 0.3, lr() * 3, lr() * 3, 0, 0.09 + lr() * 0.04));
        circles.push({ x: x + Math.cos(ry) * s * r, z: z - Math.sin(ry) * s * r, r: 0.2 });
      }
      lf.push(K.bake(new T.TorusGeometry(r, 0.12, 5, 14, Math.PI), 0, legH, 0));
      for (let i = 0; i <= 10; i++) {
        const a = (Math.PI * i) / 10, k = 0.19 + lr() * 0.1;
        lf.push(K.bake(ico0, Math.cos(a) * r, legH + Math.sin(a) * r, (lr() - 0.5) * 0.15, lr() * 3, lr() * 3, 0, k));
        if (i % 2 === 0 || lr() < 0.4) rs.push(K.bake(ico0, Math.cos(a) * r + (lr() - 0.5) * 0.2, legH + Math.sin(a) * r + 0.12, (lr() - 0.5) * 0.36, lr() * 3, lr() * 3, 0, 0.1 + lr() * 0.05));
      }
      for (const g of lf) P.leaf.push(K.bakeM(g, m));
      for (const g of rs) P.rose.push(K.bakeM(g, m));
    };
    roseArch(2.2, rp, 0, 0, 2.5);
    roseArch(2.2, -rp, 0, 0, 2.5);
    roseArch(cell - TH, 0, mh, 0, 2.8);
    roseArch(2.6, 0, -(mh + (half - mh) * 0.45), 0, 2.5);
    roseArch(cell - TH, 0, -mh, 0, 2.8);

    const bench = (x, z, ry) => {
      const m = K.mat(x, 0, z, 0, ry, 0);
      const wd = [K.bake(box(1.8, 0.08, 0.2), 0, 0.46, 0.13), K.bake(box(1.8, 0.08, 0.2), 0, 0.46, -0.1), K.bake(box(1.8, 0.14, 0.05), 0, 0.72, -0.23), K.bake(box(1.8, 0.14, 0.05), 0, 0.92, -0.23)];
      const st = [K.bake(box(0.14, 0.44, 0.5), -0.75, 0.22, 0), K.bake(box(0.14, 0.44, 0.5), 0.75, 0.22, 0), K.bake(box(0.1, 0.6, 0.08), -0.75, 0.72, -0.23), K.bake(box(0.1, 0.6, 0.08), 0.75, 0.72, -0.23)];
      for (const g of wd) P.wood.push(K.bakeM(g, m));
      for (const g of st) P.stone.push(K.bakeM(g, m));
      const ax = Math.abs(Math.sin(ry)) > 0.5;
      addBox(x - (ax ? 0.3 : 0.95), x + (ax ? 0.3 : 0.95), z - (ax ? 0.95 : 0.3), z + (ax ? 0.95 : 0.3));
    };
    bench(-11, -lawnMid, 0); bench(11, -lawnMid, 0); bench(-11, lawnMid, Math.PI); bench(11, lawnMid, Math.PI);
    bench(lawnMid, -9, -Math.PI / 2); bench(lawnMid, 9, -Math.PI / 2); bench(-lawnMid, -9, Math.PI / 2); bench(-lawnMid, 9, Math.PI / 2);

    const lamps = [];
    const lantern = (x, z) => {
      P.stone.push(K.bake(box(0.36, 0.2, 0.36), x, 0.1, z), K.bake(new T.CylinderGeometry(0.09, 0.12, 1.7, 8), x, 0.95, z));
      P.iron.push(K.bake(box(0.32, 0.38, 0.32), x, 1.98, z), K.bake(box(0.4, 0.05, 0.4), x, 1.78, z));
      P.gold.push(K.bake(new T.ConeGeometry(0.27, 0.24, 4), x, 2.29, z, 0, Math.PI / 4, 0), K.bake(ico0, x, 2.46, z, 0, 0, 0, 0.06));
      circles.push({ x, z, r: 0.22 });
      lamps.push([x, 1.98, z]);
    };
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) lantern(sx * lawnMid, sz * lawnMid);
    lantern(-3.4, -mh - 0.95); lantern(3.4, -mh - 0.95);
    lantern(-4.3, -wallIn + 1.9); lantern(4.3, -wallIn + 1.9);
    lantern(-4.3, wallIn - 1.9); lantern(4.3, wallIn - 1.9); lantern(lawnMid, 0); lantern(-lawnMid, 0);

    {
      const f = [], l = [], S2 = [-1, 1];
      f.push([0, 0.55, -0.25, 0.55, 0.5, 0.6], [0, 0.82, 0, 0.46, 0.45, 0.48], [0, 0.55, -0.82, 0.17, 0.17, 0.2], [0, 0.85, -0.92, 0.16, 0.18, 0.16], [0, 1.1, -0.88, 0.17, 0.17, 0.17]);
      for (const s of S2) f.push([s * 0.2, 0.07, 0.44, 0.13, 0.08, 0.17]);
      f.push([0, 1.1, 0.08, 0.44, 0.62, 0.42]);
      for (const s of S2) { f.push([s * 0.4, 0.11, 0.02, 0.19, 0.11, 0.3]); l.push([[s * 0.2, 0.95, 0.3], [s * 0.2, 0.08, 0.42], 0.12]); }
      const hx = 0, hy = 1.85, hz = 0.3;
      f.push([hx, hy, hz, 0.42, 0.4, 0.42], [hx, hy - 0.12, hz + 0.36, 0.24, 0.2, 0.26], [hx, hy + 0.3, hz - 0.05, 0.3, 0.18, 0.3]);
      for (const s of S2) f.push([hx + s * 0.37, hy - 0.18, hz - 0.04, 0.14, 0.32, 0.2]);
      const dr = mulberry32(seed + 77), parts = [];
      for (const e of f) {
        parts.push(K.bake(ico1, e[0], e[1], e[2], 0, 0, 0, e[3], e[4], e[5]));
        if (Math.min(e[3], e[4], e[5]) < 0.13) continue;
        const n = Math.round((e[3] * e[4] + e[4] * e[5] + e[3] * e[5]) * 30);
        for (let i = 0; i < n; i++) {
          const y = dr() * 2 - 1, ph = dr() * 6.283, q = Math.sqrt(1 - y * y);
          if (y < -0.4) continue;
          const k = 0.1 + dr() * 0.06;
          parts.push(K.bake(ico0, e[0] + q * Math.cos(ph) * e[3] * 0.95, e[1] + y * e[4] * 0.95, e[2] + q * Math.sin(ph) * e[5] * 0.95, dr() * 3, dr() * 3, dr() * 3, k, k * 0.8, k));
        }
      }
      for (const a of l) parts.push(K.segment(a[0], a[1], a[2]));
      const dx = -8.2, dz = -lawnMid, m = K.mat(dx, 0.36, dz, 0, Math.PI / 2 - 0.45, 0, 1.3);
      for (const g of parts) P.leaf.push(K.bakeM(g, m));
      P.stone.push(K.bake(new T.CylinderGeometry(1.05, 1.15, 0.36, 14), dx, 0.18, dz));
      circles.push({ x: dx, z: dz, r: 1.15 });
    }

    const STONE = o.stone || '#b5a588';
    group.add(E.mesh(K.join(P.stone), STONE, { side: T.DoubleSide }));
    group.add(E.mesh(K.join(P.iron), '#2f3a3e', { rim: '#9fb4b0' }));
    group.add(E.mesh(K.join(P.wood), '#8a5a34'));
    group.add(E.mesh(K.join(P.gold), '#d9a441', { rim: '#fff3c4' }));
    group.add(E.mesh(K.join(P.leaf), HEDGE));
    group.add(E.mesh(K.join(P.rose), '#c4505a', { line: false, rim: '#ffd9d0' }));
    const waterMat = new T.ShaderMaterial({ vertexShader: WATER_VS, fragmentShader: WATER_FS, uniforms: { uT: { value: 0 } }, transparent: true, side: T.DoubleSide, depthWrite: false });
    const water = new T.Mesh(K.join(P.water), waterMat);
    water.renderOrder = 1;
    group.add(water);
    const portalMat = portalShaderMaterial(T);
    const swirl = new T.Mesh(K.join(P.swirl, ['uv', 'aK']), portalMat);
    swirl.renderOrder = 2;
    group.add(swirl);

    const FF = 36, nG = lamps.length + FF, gPos = new Float32Array(nG * 3), gSize = new Float32Array(nG), gCol = new Float32Array(nG * 3), gPh = new Float32Array(nG), gK = new Float32Array(nG), ffBase = [];
    lamps.forEach((p, i) => { gPos.set(p, i * 3); gSize[i] = 1.1; gCol.set([1, 0.78, 0.4], i * 3); gPh[i] = rng(); });
    for (let i = 0; i < FF; i++) {
      const k = lamps.length + i, b = [(rng() - 0.5) * 2 * mh, 1 + rng() * 2.6, (rng() - 0.5) * 2 * mh, rng() * 6.28, 0.4 + rng() * 0.6];
      ffBase.push(b); gPos.set(b.slice(0, 3), k * 3); gSize[k] = 0.1; gCol.set([0.96, 0.92, 0.45], k * 3); gPh[k] = rng(); gK[k] = 1;
    }
    const gGeo = new T.BufferGeometry();
    gGeo.setAttribute('position', new T.BufferAttribute(gPos, 3).setUsage(T.DynamicDrawUsage));
    gGeo.setAttribute('aSize', new T.BufferAttribute(gSize, 1));
    gGeo.setAttribute('aCol', new T.BufferAttribute(gCol, 3));
    gGeo.setAttribute('aPh', new T.BufferAttribute(gPh, 1));
    gGeo.setAttribute('aK', new T.BufferAttribute(gK, 1));
    const glowMat = new T.ShaderMaterial({ vertexShader: GLOW_VS, fragmentShader: GLOW_FS, uniforms: { uT: { value: 0 }, uScale: { value: 600 }, uDusk: { value: o.dusk == null ? 0.7 : o.dusk } }, transparent: true, depthWrite: false });
    const glow = new T.Points(gGeo, glowMat);
    glow.frustumCulled = false; glow.renderOrder = 3;
    group.add(glow);

    const LEAF_MAX = 140, leaves = [];
    const leafMesh = new T.InstancedMesh(new T.PlaneGeometry(0.17, 0.1), new T.MeshBasicMaterial({ color: '#41692f', side: T.DoubleSide }), LEAF_MAX);
    leafMesh.frustumCulled = false; leafMesh.count = 0; leafMesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    group.add(leafMesh);
    const spawnLeaf = (w) => {
      if (leaves.length >= LEAF_MAX) return;
      const along = (Math.random() - 0.5) * (cell - 0.4), side = (Math.random() - 0.5) * TH * 1.2;
      leaves.push({ x: w.x + (w.ry ? side : along), y: HH * Math.max(0.3, w.h) + 0.05, z: w.z + (w.ry ? along : side), vx: (Math.random() - 0.5) * 0.7, vz: (Math.random() - 0.5) * 0.7, vy: -0.45 - Math.random() * 0.35, a: Math.random() * 6, b: Math.random() * 6, ph: Math.random() * 6, life: 0 });
    };

    const M4 = new T.Matrix4(), Q = new T.Quaternion(), EU = new T.Euler(), VP = new T.Vector3(), VS = new T.Vector3();
    let time = 0, next = 1, cur = null, dirty = true, lastReaders = [];
    const cellOfLocal = (lx, lz) => {
      const fx = (lx + mh) / cell, fz = (lz + mh) / cell;
      if (fx < -0.6 || fz < -0.6 || fx > N + 0.6 || fz > N + 0.6) return null;
      return { x: Math.max(0, Math.min(N - 1, Math.floor(fx))), y: Math.max(0, Math.min(N - 1, Math.floor(fz))) };
    };
    const occupied = (readers) => {
      const out = [];
      for (const r of readers || []) { if (!r) continue; const c = cellOfLocal(r.x - O.x, r.z - O.z); if (c) out.push(c); }
      return out;
    };
    const listenerVol = (w) => {
      const r = lastReaders[0];
      if (!r) return 0.5;
      const d = Math.hypot(r.x - O.x - w.x, r.z - O.z - w.z);
      const v = Math.max(0, 1 - d / 34);
      return v * v;
    };
    const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
    const startShift = (k, t0) => {
      const shift = planHedgeShift(maze, occupied(lastReaders), seed + k);
      cur = { k, t0, grows: shift.grows, opens: shift.opens, planned: [shift.grows, shift.opens].filter(Boolean), anim: false, fresh: time - t0 < 0.5 };
      const ws = [cur.grows, cur.opens].filter(Boolean).map((key) => byKey.get(key));
      if (cur.fresh && ws.length) rustleSound(Math.max(...ws.map(listenerVol)), RUST, false);
      dirty = true;
    };
    const beginAnim = (c) => {
      const occ = occupied(lastReaders);
      if (c.opens && nearAnyone(c.opens, occ)) c.opens = null;
      if (c.grows && nearAnyone(c.grows, occ)) c.grows = null;
      if (c.grows && !isConnected(applyHedgeShift(maze, { grows: c.grows, opens: c.opens }))) c.grows = null;
      maze = applyHedgeShift(maze, { grows: c.grows, opens: c.opens });
      for (const key of c.planned) if (key !== c.grows && key !== c.opens) { const w = byKey.get(key); w.h = maze.open.has(key) ? 0 : 1; w.rust = 0; }
      c.anim = true;
      c.fresh = time - (c.t0 + RUST) < 0.5;
      const ws = [c.grows, c.opens].filter(Boolean).map((key) => byKey.get(key));
      if (c.fresh && ws.length) rustleSound(Math.max(...ws.map(listenerVol)), GROW + 0.3, true);
      dirty = true;
    };
    const finish = (c) => {
      for (const key of c.planned) { const w = byKey.get(key); w.h = maze.open.has(key) ? 0 : 1; w.rust = 0; }
      dirty = true;
    };
    const advance = () => {
      for (let guard = 0; guard < 100000; guard++) {
        if (cur) {
          if (!cur.anim) { if (time >= cur.t0 + RUST) { beginAnim(cur); continue; } }
          else if (time >= cur.t0 + RUST + GROW) { finish(cur); cur = null; continue; }
        }
        if (!cur && time >= next * PERIOD) { startShift(next, next * PERIOD); next++; continue; }
        break;
      }
    };
    const animateWalls = () => {
      if (!cur) return;
      const gw = cur.grows && byKey.get(cur.grows), ow = cur.opens && byKey.get(cur.opens);
      if (!cur.anim) {
        const e = Math.min(1, (time - cur.t0) / 0.4) * (0.65 + 0.35 * Math.sin(time * 3.1));
        for (const w of [gw, ow]) if (w) w.rust = e;
        if (gw) gw.h = 0.09 * Math.min(1, (time - cur.t0) / RUST);
      } else {
        const p = Math.max(0, Math.min(1, (time - cur.t0 - RUST) / GROW)), e = ease(p);
        if (gw) { gw.h = 0.09 + 0.91 * e; gw.rust = 1 - p; }
        if (ow) { ow.h = 1 - e; ow.rust = 1 - p; }
      }
      dirty = true;
    };
    const writeInstances = () => {
      let n = 0;
      for (const w of walls) {
        if (w.h <= 0.015 && w.rust <= 0.001) continue;
        const rs = w.rust, hv = Math.max(0.02, w.h);
        const wob = rs * (Math.sin(time * 13 + w.ph) * 0.6 + Math.sin(time * 23.7 + w.ph * 2.1) * 0.4);
        EU.set(wob * 0.035, w.ry, Math.cos(time * 11.3 + w.ph * 1.7) * 0.03 * rs);
        Q.setFromEuler(EU);
        VP.set(w.x + Math.sin(time * 17 + w.ph) * 0.035 * rs, 0, w.z + Math.cos(time * 15 + w.ph) * 0.035 * rs);
        const sxz = 0.62 + 0.38 * Math.min(1, w.h);
        VS.set(0.86 + 0.14 * Math.min(1, w.h), hv * (1 + wob * 0.025), sxz);
        M4.compose(VP, Q, VS);
        seg.setMatrixAt(n++, M4);
      }
      seg.count = n; segL.count = n; seg.instanceMatrix.needsUpdate = true;
      let m = 0;
      Q.identity();
      for (const c of corners) {
        let h = 0, rs = 0;
        for (const w of c.walls) { if (w.h > h) h = w.h; if (w.rust > rs) rs = w.rust; }
        if (h <= 0.015) continue;
        const s = 0.62 + 0.38 * h;
        VP.set(c.x, 0, c.z);
        VS.set(s, Math.max(0.02, h) * (1 + Math.sin(time * 19 + c.x) * 0.02 * rs), s);
        M4.compose(VP, Q, VS);
        post.setMatrixAt(m++, M4);
      }
      post.count = m; postL.count = m; post.instanceMatrix.needsUpdate = true;
    };
    const leafAcc = new Map();
    const updateLeaves = (dt) => {
      if (cur && (cur.fresh || cur.anim)) {
        for (const key of [cur.grows, cur.opens]) {
          if (!key) continue;
          const w = byKey.get(key), rate = (cur.anim ? (key === cur.opens ? 26 : 10) : 7) * Math.max(0.2, w.rust || (cur.anim ? 0.6 : 0));
          const acc = (leafAcc.get(key) || 0) + rate * dt;
          let k = Math.floor(acc);
          leafAcc.set(key, acc - k);
          while (k-- > 0) spawnLeaf(w);
        }
      }
      let n = 0;
      for (let i = leaves.length - 1; i >= 0; i--) {
        const L = leaves[i];
        L.life += dt;
        if (L.y > 0.03) {
          L.y += L.vy * dt;
          L.x += (L.vx + Math.sin(L.life * 3 + L.ph) * 0.5) * dt;
          L.z += (L.vz + Math.cos(L.life * 2.6 + L.ph) * 0.5) * dt;
          L.a += dt * 3; L.b += dt * 2.2;
        } else { L.y = 0.03; L.a = -Math.PI / 2; }
        if (L.life > 5) { leaves.splice(i, 1); continue; }
      }
      for (const L of leaves) {
        EU.set(L.a, L.b, 0); Q.setFromEuler(EU); VP.set(L.x, L.y, L.z);
        const s = L.life > 4.3 ? Math.max(0.01, (5 - L.life) / 0.7) : 1;
        VS.set(s, s, s); M4.compose(VP, Q, VS);
        leafMesh.setMatrixAt(n++, M4);
      }
      leafMesh.count = n;
      leafMesh.instanceMatrix.needsUpdate = true;
    };
    const updateGlow = () => {
      glowMat.uniforms.uT.value = time;
      glowMat.uniforms.uScale.value = (window.innerHeight || 800) * Math.min(2, window.devicePixelRatio || 1) * 0.85;
      for (let i = 0; i < FF; i++) {
        const b = ffBase[i], k = (lamps.length + i) * 3;
        gPos[k] = b[0] + Math.sin(time * 0.37 * b[4] + b[3]) * 1.6;
        gPos[k + 1] = b[1] + Math.sin(time * 0.9 * b[4] + b[3] * 2) * 0.35;
        gPos[k + 2] = b[2] + Math.cos(time * 0.29 * b[4] + b[3] * 1.3) * 1.6;
      }
      gGeo.attributes.position.needsUpdate = true;
    };

    writeInstances();
    dirty = false;

    function update(dt, readers) {
      const d = Math.max(0, Math.min(Number.isFinite(dt) ? dt : 0, 600));
      lastReaders = Array.isArray(readers) ? readers : [];
      time += d;
      advance();
      animateWalls();
      if (dirty) { writeInstances(); dirty = !!cur; }
      updateLeaves(Math.min(d, 0.1));
      updateGlow();
      waterMat.uniforms.uT.value = time;
      portalMat.uniforms.uT.value = time;
    }

    function pushBox(st, b, r) {
      if (st.x < b.x0 - r || st.x > b.x1 + r || st.z < b.z0 - r || st.z > b.z1 + r) return false;
      const qx = Math.max(b.x0, Math.min(b.x1, st.x)), qz = Math.max(b.z0, Math.min(b.z1, st.z));
      let dx = st.x - qx, dz = st.z - qz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= r * r) return false;
      if (d2 > 1e-10) { const d = Math.sqrt(d2); st.x += (dx / d) * (r - d); st.z += (dz / d) * (r - d); return true; }
      const pl = st.x - b.x0, pr = b.x1 - st.x, pb = st.z - b.z0, pf = b.z1 - st.z, mn = Math.min(pl, pr, pb, pf);
      if (mn === pl) st.x = b.x0 - r; else if (mn === pr) st.x = b.x1 + r; else if (mn === pb) st.z = b.z0 - r; else st.z = b.z1 + r;
      return true;
    }
    function collide(x, z, r) {
      const rad = Number.isFinite(r) ? r : 0.35, st = { x: x - O.x, z: z - O.z };
      if (st.x < -half - 2 - rad || st.x > half + 2 + rad || st.z < -half - 2 - rad || st.z > half + 2 + rad) return { x, z };
      for (let it = 0; it < 4; it++) {
        let moved = false;
        for (const w of walls) if (w.h * HH > KNEE && pushBox(st, w, rad)) moved = true;
        for (const b of boxes) if (pushBox(st, b, rad)) moved = true;
        for (const c of circles) {
          const dx = st.x - c.x, dz = st.z - c.z, rr = c.r + rad, d2 = dx * dx + dz * dz;
          if (d2 < rr * rr) { if (d2 < 1e-12) { st.z = c.z + rr; } else { const d = Math.sqrt(d2); st.x = c.x + (dx / d) * rr; st.z = c.z + (dz / d) * rr; } moved = true; }
        }
        if (!moved) break;
      }
      return { x: st.x + O.x, z: st.z + O.z };
    }

    const spawn = { x: O.x, y: O.y, z: O.z - wallIn + 2.2, yaw: Math.PI };
    return {
      group, update, portals, spawn, collide,
      shiftNow() {
        if (cur) { if (!cur.anim) beginAnim(cur); finish(cur); cur = null; }
        time = Math.max(time, next * PERIOD);
        advance(); animateWalls(); writeInstances();
      },
      setClock(t) { if (Number.isFinite(t) && t > time) { time = t; advance(); dirty = true; } },
      status() {
        return { time, index: cur ? cur.k : next - 1, phase: cur ? (cur.anim ? 'moving' : 'rustling') : 'waiting', nextIn: cur ? Math.max(0, cur.t0 + (cur.anim ? RUST + GROW : RUST) - time) : next * PERIOD - time, grows: cur ? cur.grows : null, opens: cur ? cur.opens : null };
      },
      maze() { return { width: maze.width, height: maze.height, open: new Set(maze.open) }; },
      wallHeights() { const out = {}; for (const w of walls) if (w.key) out[w.key] = w.h; return out; },
      cellOf(wx, wz) { return cellOfLocal(wx - O.x, wz - O.z); },
      cellCenter(cx, cy) { return { x: O.x + cc(cx), z: O.z + cc(cy) }; },
      solids() { return walls.filter((w) => w.h * HH > KNEE).map((w) => ({ x0: w.x0 + O.x, x1: w.x1 + O.x, z0: w.z0 + O.z, z1: w.z1 + O.z })).concat(boxes.map((b) => ({ x0: b.x0 + O.x, x1: b.x1 + O.x, z0: b.z0 + O.z, z1: b.z1 + O.z }))); },
      info: { N, cell, mazeHalf: mh, size: S, entrance: ENT, centre: CEN, period: PERIOD, rustle: RUST, grow: GROW, hedgeHeight: HH },
    };
  }

  window.GARDEN = { build, makePortal, portalMaterial: portalShaderMaterial, rules: RULES };
})();
