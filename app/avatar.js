window.AVATAR_KIT = (function () {
  'use strict';
  const T = THREE, E = ENG, PI = Math.PI, TAU = PI * 2;
  const C = {
    ink: '#0f2a33', teal: '#1f5a66', dteal: '#17454f', ivory: '#efe2c4', gold: '#d9a441', red: '#a63a2a', wood: '#7a5233',
    green: '#2f6b55', plum: '#5e1150', steel: '#aebbbd', navy: '#1d4350', linen: '#e0cfa2', straw: '#d8b86a', slate: '#6b4a30',
    leather: '#5c3b22', dark: '#3a271a', khaki: '#8c7444', tan: '#c2a878', feat: '#0b1d24', glow: '#ffd77a', hat: '#22404a',
  };
  const SKINS = ['#f3d3b4', '#e6b98f', '#cf9a6b', '#a9744a', '#7d5236', '#5a3a2b'];
  const HAIR_COLORS = ['#1c2529', '#3b2616', '#5a3a22', '#7a4a2a', '#8a4a2a', '#b5552a', '#d0702c', '#8e1f1c', '#d6ae58', '#ead9a0', '#aebbbd', '#ecebe4', '#1f7a80', '#5e1150', '#d47a8f', '#2f5fa8'];
  const HAIR_COLOR_NAMES = ['Black', 'Dark brown', 'Brown', 'Chestnut', 'Auburn', 'Copper', 'Ginger', 'Deep red', 'Blond', 'Pale blond', 'Silver', 'White', 'Teal', 'Plum', 'Rose', 'Blue'];
  const EYE_COLORS = ['#5a3a22', '#8a5a1e', '#2f6b55', '#3f79a8', '#6f8086', '#1c2529', '#5e3a80'];
  const HAIR_STYLES = [
    { id: 'short', name: 'Short' }, { id: 'crop', name: 'Quiff' }, { id: 'side', name: 'Side sweep' }, { id: 'pixie', name: 'Pixie' }, { id: 'undercut', name: 'Undercut' },
    { id: 'bob', name: 'Bob' }, { id: 'long', name: 'Long' }, { id: 'wavy', name: 'Long wavy' }, { id: 'braid', name: 'Braid' }, { id: 'bun', name: 'Bun' },
    { id: 'topknot', name: 'Top knot' }, { id: 'pony', name: 'Ponytail' }, { id: 'curls', name: 'Curls' }, { id: 'afro', name: 'Afro' },
    { id: 'bangs-bob', name: 'Bob with bangs' }, { id: 'bangs-long', name: 'Long with bangs' }, { id: 'curtain', name: 'Curtain bangs' }, { id: 'lob', name: 'Shoulder length' }, { id: 'half-up', name: 'Half up' },
    { id: 'high-pony', name: 'High ponytail' }, { id: 'pony-bangs', name: 'Ponytail with bangs' }, { id: 'pigtails', name: 'Pigtails' }, { id: 'space-buns', name: 'Two buns' }, { id: 'low-bun', name: 'Low bun' },
    { id: 'buzz', name: 'Buzz cut' }, { id: 'slick', name: 'Slicked back' }, { id: 'mohawk', name: 'Mohawk' }, { id: 'spiky', name: 'Spiky' }, { id: 'man-bun', name: 'Man bun' }, { id: 'bald', name: 'Bald' },
  ];
  const FACE_LIST = [
    { id: 'gentle', name: 'Gentle' }, { id: 'bright', name: 'Bright' }, { id: 'kind', name: 'Kind' }, { id: 'wry', name: 'Wry' }, { id: 'bold', name: 'Bold' }, { id: 'sly', name: 'Sly' }, { id: 'warm', name: 'Warm' },
    { id: 'sleepy', name: 'Dreamy' }, { id: 'serene', name: 'Serene' }, { id: 'stern', name: 'Stern' }, { id: 'rosy', name: 'Rosy' }, { id: 'freckled', name: 'Freckled' },
  ];
  const FACE_SHAPES = [{ id: 'oval', name: 'Oval' }, { id: 'round', name: 'Round' }, { id: 'heart', name: 'Heart' }, { id: 'square', name: 'Square' }, { id: 'long', name: 'Long' }, { id: 'diamond', name: 'Soft diamond' }];
  const BODY_TYPES = [{ id: 'feminine', name: 'Feminine' }, { id: 'neutral', name: 'Neutral' }, { id: 'masculine', name: 'Masculine' }];
  const FACIAL_HAIR = [{ id: 'none', name: 'None' }, { id: 'stubble', name: 'Stubble' }, { id: 'moustache', name: 'Moustache' }, { id: 'short-beard', name: 'Short beard' }, { id: 'full-beard', name: 'Full beard' }];
  const MAKEUP = [{ id: 'none', name: 'None' }, { id: 'light', name: 'Light' }, { id: 'bold', name: 'Bold' }];
  const WALKS = {
    stroll: { name: 'Stroll', cad: 6.2, A: .58, K: .85, arm: .5, el: .28, elS: .25, bob: .02, lean: .05, twist: .09 },
    march: { name: 'March', lift: .95, cad: 7.4, A: .46, K: 1.5, arm: .95, el: .05, elS: 0, bob: .012, lean: -.03, twist: .03, head: -.06, abd: .02 },
    strut: { name: 'Strut', cad: 5.4, A: .5, K: .7, arm: .3, el: .22, elS: .1, bob: .016, lean: -.05, twist: .18, sway: .11, head: -.12, abd: .15 },
    sneak: { name: 'Sneak', lift: .55, cad: 3.7, A: .6, K: 1.2, arm: .1, el: 1.75, elS: .1, bob: .03, lean: .34, twist: .05, head: -.24, crouch: .085, knee0: .5, armX: -.6, look: .55 },
    skip: { name: 'Skip', lift: .85, cad: 5.6, A: .5, K: 1.55, arm: 1, el: .55, elS: .3, bob: 0, hop: .12, lean: 0, twist: .1, head: -.05 },
    hero: { name: 'Hero stride', cad: 5, A: .8, K: .95, arm: .62, el: .42, elS: .2, bob: .028, lean: -.09, twist: .13, head: -.1, abd: .13 },
    shuffle: { name: 'Shuffle', lift: .02, cad: 4.6, A: .2, K: .2, arm: .09, el: .12, elS: 0, bob: .005, lean: .16, twist: .02, head: .24, sway: .03 },
    moonwalk: { name: 'Moonwalk', mode: 'moon', cad: 5 },
    levitate: { name: 'Levitation', mode: 'lev', cad: 2.6, comp: 2 },
    meditate: { name: 'Meditating levitation', mode: 'med', cad: 2, comp: 3 },
    bounce: { name: 'Bounce', lift: .3, cad: 7.2, A: .42, K: .75, arm: .45, el: 1.05, elS: .2, bob: .06, lean: .02, twist: .08, headBob: .09 },
  };
  const WALK_LIST = Object.keys(WALKS).map(id => ({ id, name: WALKS[id].name, period: TAU / WALKS[id].cad }));
  const SLOTS = ['hat', 'top', 'legs', 'feet', 'held', 'extra', 'companion', 'belt', 'back', 'mask', 'familiar'];
  const POSES = ['idle', 'walk', 'cheer', 'read'];
  const RANKS = ['Deckhand', 'Lookout', 'Navigator', 'Captain', 'Admiral', 'Fleet Admiral', 'Sea Legend'];
  const INVITE_DAYS = 3, CIRCLE_CAP = 8, WPM_MIN_COMP = 70;
  const READER = { level: 13, rank: 'Lookout', streak: 12, books: 23, daysRead: 41, speedTests: 1, speedGain: 4, invited: [{ name: 'Maya', days: 2 }, { name: 'Jon', days: 1 }, { name: 'Ana', days: 3 }, { name: 'Tobi', days: 5 }, { name: 'Lee', days: 3 }], circle: 3, vocab: 1400, wpm: 312, wpmComp: 78, readingLevel: 6 };
  READER.invites = READER.invited.filter(f => f.days >= INVITE_DAYS).length;

  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const se = (v, n) => Math.sign(v) * Math.pow(Math.abs(v), 2 / n);
  const M = (g, c, o) => E.mesh(g, c, o);
  const P = (m, x, y, z, rx, ry, rz) => E.at(m, x || 0, y || 0, z || 0, rx || 0, ry || 0, rz || 0);
  const flat = (g, c, op) => new T.Mesh(g, new T.MeshBasicMaterial(op == null ? { color: c } : { color: c, transparent: true, opacity: op, depthWrite: false }));
  const mix = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();
  const disc = (rx, ry, c, op) => { const m = flat(new T.CircleGeometry(1, 22), c, op); m.scale.set(rx, ry, 1); return m; };
  const ftube = (pts, r, c) => flat(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2] || 0))), pts.length * 5, r, 5, false), c);
  const sph = (r, c, o) => M(new T.SphereGeometry(r, 14, 10), c, o);
  const ell = (rx, ry, rz, c, o) => { const m = M(new T.SphereGeometry(1, 16, 12), c, o); m.scale.set(rx, ry, rz); return m; };
  const cyl = (rt, rb, h, c, seg, o) => M(new T.CylinderGeometry(rt, rb, h, seg || 14), c, o);
  const box = (w, h, d, c, o) => M(new T.BoxGeometry(w, h, d), c, o);
  const tor = (R, r, c, arc, o) => M(new T.TorusGeometry(R, r, 7, 24, arc || TAU), c, o);
  const grp = (...kids) => { const g = new T.Group(); for (const k of kids) g.add(k); return g; };
  const shade = (hex, k) => '#' + new T.Color(hex).lerp(new T.Color(C.ink), k).getHexString();

  function geo(pos, idx) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  function dense(rings, n) {
    const out = [], k = rings.length - 1;
    for (let i = 0; i <= n; i++) {
      const f = i / n * k, a = Math.min(k - 1, Math.floor(f)), t = f - a;
      const p0 = rings[Math.max(0, a - 1)], p1 = rings[a], p2 = rings[a + 1], p3 = rings[Math.min(k, a + 2)], r = [];
      for (let c = 0; c < 5; c++) {
        const v0 = p0[c] || 0, v1 = p1[c] || 0, v2 = p2[c] || 0, v3 = p3[c] || 0;
        r.push(.5 * (2 * v1 + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t * t + (-v0 + 3 * v1 - 3 * v2 + v3) * t * t * t));
      }
      r[1] = Math.max(.002, r[1]); r[2] = Math.max(.002, r[2]); out.push(r);
    }
    return out;
  }
  function ringAt(R, y) {
    if (y <= R[0][0]) return R[0];
    for (let i = 1; i < R.length; i++) if (y <= R[i][0]) { const a = R[i - 1], b = R[i], t = (y - a[0]) / ((b[0] - a[0]) || 1); return a.map((v, c) => lerp(v, b[c], t)); }
    return R[R.length - 1];
  }
  const inflate = (R, g) => R.map(r => [r[0], r[1] + g, r[2] + g, r[3], r[4]]);
  function loft(R, o = {}) {
    const seg = o.seg || 20, n = o.n || 2, pos = [], idx = [];
    for (const r of R) for (let j = 0; j < seg; j++) { const a = TAU * j / seg; pos.push((r[4] || 0) + r[1] * se(Math.sin(a), n), r[0], (r[3] || 0) + r[2] * se(Math.cos(a), n)); }
    for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < seg; j++) { const j1 = (j + 1) % seg, a = i * seg + j, b = i * seg + j1, c = (i + 1) * seg + j, d = (i + 1) * seg + j1; idx.push(a, b, c, b, d, c); }
    const top = R[R.length - 1], bot = R[0], ti = pos.length / 3, tb = (R.length - 1) * seg;
    pos.push(top[4] || 0, top[0], top[3] || 0, bot[4] || 0, bot[0], bot[3] || 0);
    for (let j = 0; j < seg; j++) { const j1 = (j + 1) % seg; idx.push(tb + j, tb + j1, ti, j1, j, ti + 1); }
    return geo(pos, idx);
  }
  const turn = (pts, seg) => loft(pts.map(p => [p[1], p[0], p[0]]), { seg: seg || 24 });
  function slab(nu, nv, f, th, wrapU) {
    const W = wrapU ? nu : nu + 1, Pp = [], Q = [], e = .002, a = new T.Vector3(), b = new T.Vector3(), n = new T.Vector3(), last = new T.Vector3(0, 0, 1);
    const cu = u => wrapU ? u : clamp(u, 0, 1);
    for (let j = 0; j <= nv; j++) for (let i = 0; i < W; i++) {
      const u = i / nu, v = j / nv, p = f(u, v), u0 = f(cu(u - e), v), u1 = f(cu(u + e), v), v0 = f(u, clamp(v - e, 0, 1)), v1 = f(u, clamp(v + e, 0, 1));
      a.set(u1[0] - u0[0], u1[1] - u0[1], u1[2] - u0[2]); b.set(v1[0] - v0[0], v1[1] - v0[1], v1[2] - v0[2]); n.crossVectors(a, b);
      if (n.lengthSq() < 1e-16) n.copy(last); else { n.normalize(); last.copy(n); }
      Pp.push(p[0], p[1], p[2]); Q.push(p[0] - n.x * th, p[1] - n.y * th, p[2] - n.z * th);
    }
    const N = Pp.length / 3, idx = [];
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const i1 = wrapU ? (i + 1) % nu : i + 1, A = j * W + i, B = j * W + i1, Cc = (j + 1) * W + i, D = (j + 1) * W + i1;
      idx.push(A, B, Cc, B, D, Cc, N + A, N + Cc, N + B, N + B, N + Cc, N + D);
    }
    for (let i = 0; i < nu; i++) {
      const i1 = wrapU ? (i + 1) % nu : i + 1, A = i, B = i1, Cc = nv * W + i, D = nv * W + i1;
      idx.push(A, N + A, B, B, N + A, N + B, Cc, D, N + Cc, D, N + D, N + Cc);
    }
    if (!wrapU) for (let j = 0; j < nv; j++) {
      const A = j * W, B = A + W, Cc = j * W + nu, D = Cc + W;
      idx.push(A, B, N + A, B, N + B, N + A, Cc, N + Cc, D, D, N + Cc, N + D);
    }
    return geo(Pp.concat(Q), idx);
  }
  function surf(R, y, a, off, n) {
    const r = ringAt(R, y), k = n || 2.4;
    return [(r[4] || 0) + (r[1] + off) * se(Math.sin(a), k), y, (r[3] || 0) + (r[2] + off) * se(Math.cos(a), k)];
  }
  function wrap(R, y0, y1, a0, a1, off, th, o = {}) {
    const f0 = typeof a0 === 'function' ? a0 : () => a0, f1 = typeof a1 === 'function' ? a1 : () => a1;
    return slab(o.nu || 10, o.nv || 8, (u, v) => { const y = lerp(y0, y1, v); return surf(R, y, lerp(f0(v), f1(v), u), off, o.n); }, th);
  }
  function band(R, y0, y1, off, n) {
    const rs = []; for (let i = 0; i <= 3; i++) { const r = ringAt(R, lerp(y0, y1, i / 3)); rs.push([r[0], r[1] + off, r[2] + off, r[3], r[4]]); }
    return loft(rs, { seg: 40, n: n || 2.4 });
  }
  function limb(r0, r1, len, o = {}) {
    const R = [], bu = o.bulge || 0, n = o.n || 6, cb = o.capB == null ? 1 : o.capB, ct = o.capT == null ? 1 : o.capT, sf = o.sf || (() => [1, 0]);
    const rf = o.rf || (t => lerp(r0, r1, t) + bu * Math.sin(PI * t)), rb = rf(1), rt = rf(0), sb = sf(1), st = sf(0);
    for (const a of [1.5, 1.05, .55]) R.push([-len - Math.sin(a) * rb * cb - (cb ? 0 : (1.5 - a) * .0005), Math.cos(a) * rb, Math.cos(a) * rb * sb[0], sb[1]]);
    for (let i = n; i >= 0; i--) { const t = i / n, r = rf(t), q = sf(t); R.push([-len * t, r, r * q[0], q[1]]); }
    for (const a of [.55, 1.05, 1.5]) R.push([Math.sin(a) * rt * ct + (ct ? 0 : (a - .55) * .0005), Math.cos(a) * rt, Math.cos(a) * rt * st[0], st[1]]);
    return loft(R, { seg: o.seg || 12 });
  }
  function feather(len, wid, col) {
    const g = slab(10, 16, (u, v) => {
      const a = Math.abs(u - .5) * 2, nt = 1 - .3 * Math.pow(Math.max(0, Math.sin(v * 26 + (u > .5 ? 1.3 : 0))), 8) * a;
      const w = wid * (Math.pow(Math.sin(PI * Math.min(1, .2 + v * .82)), .7) * (1 - .25 * v) + .03) * (v < .16 ? .12 : 1) * nt;
      return [(u - .5) * w + .05 * len * Math.sin(v * 2.2), v * len, .14 * len * v * v + a * w * .35];
    }, .005);
    const m = M(g, col, { th: .6 }), q = [];
    for (let i = 0; i <= 8; i++) { const v = i / 8; q.push([.05 * len * Math.sin(v * 2.2), v * len, .14 * len * v * v + .004]); }
    m.add(flat(new T.TubeGeometry(new T.CatmullRomCurve3(q.map(p => new T.Vector3(p[0], p[1], p[2]))), 16, .0035, 5, false), mix(col, C.wood, .55)));
    return m;
  }
  function tube(pts, r, col, closed, o) {
    const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2])), !!closed);
    return M(new T.TubeGeometry(c, pts.length * 3, r, 6, !!closed), col, o);
  }

  const SHAPES = {
    oval: { wid: 1, len: 1, chin: 1.1, jawW: .97, chinW: 1.15, temple: .08, cheek: .03 },
    round: { wid: 1.08, len: .95, chin: 1, jawW: 1.1, chinW: 1.6, temple: .02, cheek: .06 },
    heart: { wid: 1.05, len: 1, chin: 1.12, jawW: .9, chinW: .92, temple: -.03, cheek: .04 },
    square: { wid: 1.03, len: .98, chin: 1.03, jawW: 1.17, chinW: 1.95, temple: .02, cheek: 0 },
    long: { wid: .93, len: 1.07, chin: 1.17, jawW: 1, chinW: 1.25, temple: .07, cheek: .01 },
    diamond: { wid: 1, len: 1.02, chin: 1.12, jawW: .93, chinW: .98, temple: .2, cheek: .09 },
  };
  const HD = { rx: .112, ry: .136, rz: .124, cy: .128, cz: .01, chin: 1.1, S: SHAPES.oval, jb: 0 };
  function setHead(shape, bias) {
    const S = SHAPES[shape] || SHAPES.oval; HD.S = S; HD.jb = bias || 0; HD.rx = .112 * S.wid; HD.ry = .136 * S.len; HD.chin = S.chin; HD.cy = HD.ry * S.chin * .9 - .022;
  }
  function hk(uy) {
    const S = HD.S, d = Math.max(0, -uy), u = Math.max(0, uy);
    return (1 - S.temple * u * u + (S.jawW + HD.jb - 1) * Math.exp(-Math.pow((d - .55) / .28, 2)) * sstep(0, .3, d) + (S.chinW + HD.jb * 1.6 - 1) * sstep(.6, .97, d)) * (1 + S.cheek * Math.exp(-Math.pow((uy + .15) / .25, 2)));
  }
  function headPt(ux, uy, uz, s, noJaw) {
    const k = noJaw ? 1 : hk(uy), yk = uy < 0 && !noJaw ? HD.chin : 1, vy = uy < -.8 && !noJaw ? -.8 + (uy + .8) * .5 : uy;
    return [ux * HD.rx * k * s, HD.cy + vy * HD.ry * yk * s, HD.cz + uz * HD.rz * (uz > 0 ? .95 : 1.03) * k * s + (noJaw ? 0 : Math.max(0, -uy) * .014)];
  }
  function faceZ(x, y) {
    const uy = clamp(y >= 0 ? y / HD.ry : y / (HD.ry * HD.chin), -1, 1), k = hk(uy), ux = clamp(x / (HD.rx * k), -1, 1), uz = Math.sqrt(Math.max(0, 1 - ux * ux - uy * uy));
    return HD.cz + uz * HD.rz * .95 * k + Math.max(0, -uy) * .014;
  }
  function onFace(m, x, y, lift) {
    m.position.set(x, HD.cy + y, faceZ(x, y) + (lift || 0)); m.rotation.order = 'YXZ';
    m.rotation.y = Math.asin(clamp(x / HD.rx, -1, 1)) * .9; m.rotation.x = -Math.asin(clamp(y / (HD.ry * (y < 0 ? HD.chin : 1)), -1, 1)) * .8; return m;
  }
  function capGeo(scale, thetaFn, th, noJaw, sf, nu, nv) {
    return slab(nu || 30, nv || 9, (u, v) => {
      const ph = u * TAU, pw = Math.atan2(Math.sin(ph), Math.cos(ph)), th2 = lerp(thetaFn(pw), .03, v), st = Math.sin(th2);
      return headPt(st * Math.sin(ph), Math.cos(th2), st * Math.cos(ph), scale * (sf ? sf(th2, pw) : 1), noJaw);
    }, th, true);
  }
  function jawGeo(scale, topFn, th, A, bulge, drop) {
    return slab(26, 8, (u, v) => {
      const az = lerp(-A, A, u), t2 = lerp(PI - .1, Math.acos(topFn(Math.abs(az))), v), st = Math.sin(t2), uy = Math.cos(t2);
      const cw = Math.exp(-Math.pow(az / .8, 2)) * sstep(-.35, -.9, uy), p = headPt(st * Math.sin(az), uy, st * Math.cos(az), scale * (1 + (bulge || 0) * cw));
      p[1] -= (drop || 0) * cw; return p;
    }, th);
  }
  const beardLine = hi => az => az < .13 ? -.67 : lerp(lerp(-.67, -.46, sstep(.13, .3, az)), hi, Math.pow(sstep(.45, 1.3, az), 1.5));
  const hairLine = (front, side, back) => ph => { const c = Math.cos(ph), f = Math.max(0, c), b = Math.max(0, -c); return side - (side - front) * Math.pow(f, 1.4) + (back - side) * Math.pow(b, 1.2); };

  const BT = {
    neutral: { quad: .009, cB: 1, hB: 1, sh: 1, waist: .96, hip: 1, bust: 0, neck: 1, limb: 1, fore: .005, chest: 1, thigh: 1.06, thighB: .06, sad: .003, calf: .8, seat: .016, lb: .007, slope: .56, ts: .97, stance: .06, sway: 1, jaw: 0, brow: .0036, abd: 0, hand: 1, shB: 0, chB: 0, wB: 1 },
    feminine: { sh: .88, waist: .84, hip: 1.03, bust: .027, neck: .84, limb: .88, fore: .004, chest: .95, thigh: 1.2, thighB: .3, sad: .011, calf: 1.3, quad: .016, cB: .12, hB: .8, seat: .026, lb: .014, slope: .5, ts: .93, stance: .05, sway: 1.8, jaw: -.05, brow: .003, abd: 0, hand: .94, shB: -.012, chB: 0, wB: .26 },
    masculine: { quad: .01, cB: 1, hB: 1, sh: 1.15, waist: .98, hip: .9, bust: 0, neck: 1.22, limb: 1.08, fore: .01, chest: 1.12, thigh: 1.02, thighB: .04, sad: .001, calf: 1.25, seat: .013, lb: .004, slope: .68, ts: 1, stance: .085, sway: .7, jaw: .07, brow: .0046, abd: .035, hand: 1.12, shB: .03, chB: .14, wB: .8 },
  };
  function dims(cfg) {
    const b = clamp(cfg.build, 0, 1), s = clamp(cfg.shoulders, 0, 1), B = BT[cfg.bodyType] || BT.neutral, shW = (lerp(.148, .232, s) + (.02 + B.shB) * b) * B.sh, L = B.limb;
    const D = {
      b, s, shW, bt: B, chestRz: lerp(.09, lerp(.09, .14, B.cB), b) * B.chest * (1 + B.chB * b), waistRx: (lerp(.096, lerp(.096, .192, B.wB), b) + .008 * s) * B.waist, waistRz: lerp(.076, lerp(.076, .162, B.wB), b) * lerp(1, B.waist, .7),
      hipRx: lerp(.128, lerp(.128, .2, B.hB), b) * B.hip, hipRz: lerp(.094, lerp(.094, .156, B.hB), b) * lerp(1, B.hip, .6), quad: B.quad * lerp(.8, 1.5, b),
      thigh: lerp(.066, .104, b) * B.thigh * (1 + B.thighB * b), knee: lerp(.047, .066, b) * L, ankle: lerp(.036, .047, b) * L, armA: lerp(.044, .072, b) * L * (1 + B.chB * b * .6), armB: lerp(.037, .056, b) * L, armC: lerp(.031, .043, b) * L, neck: lerp(.046, .066, b) * B.neck,
      bust: B.bust * lerp(.85, 1.25, b), seat: B.seat * lerp(.85, 1.25, b), lb: B.lb, calf: B.calf * lerp(.8, 1.3, b), sad: B.sad * lerp(.7, 1.4, b), fore: B.fore * lerp(.8, 1.3, b), slope: B.slope, ts: B.ts, stance: B.stance, sway: B.sway, hand: B.hand,
    };
    { const lim = D.hipRx * .54; D.thighDeep = clamp(D.thigh / lim, 1, 1.2); D.thigh = Math.min(D.thigh, lim); }
    D.shX = shW - D.armA * .34; D.chestRx = shW - D.armA * .86; D.legX = Math.max(D.thigh * .96, D.hipRx * .97 - D.thigh);
    D.hipY = HIP_Y + NECK_Y * (1 - D.ts); D.ls = (D.hipY - ANKLE) / (HIP_Y - ANKLE);
    D.abd = Math.max(.07, Math.asin(clamp((Math.max(D.waistRx, D.legX + D.thigh * .75) + .075 - D.shX) / .42, 0, .4))) + B.abd;
    return D;
  }

  const HEAD_K = 1.22, FACE_L = new T.Vector3(.1, .3, .95).normalize(), U_ARM = .28, L_ARM = .25, U_LEG = .43, L_LEG = .42, HIP_Y = .92, WAIST = .06, SH_Y = .375, NECK_Y = .515, ANKLE = .07;

  function context(cfg) {
    const D = dims(cfg), J = {}, x = { cfg, D, J, skin: cfg.skin, hang: [], sway: [], anim: [], flow: [], after: [], pad: 0, bookSwap: null, legSwing: 1, carry: null, tg: .014, lg: .01 };
    const root = new T.Group(), ts = D.ts;
    J.hips = new T.Group(); J.hips.position.y = D.hipY; root.add(J.hips);
    J.torso = new T.Group(); J.torso.position.y = WAIST; J.hips.add(J.torso);
    x.body = new T.Group(); x.body.scale.y = ts; J.torso.add(x.body);
    J.head = new T.Group(); J.head.position.y = NECK_Y * ts; J.torso.add(J.head);
    J.sh = []; J.el = []; J.hand = []; J.leg = []; J.kn = []; J.foot = [];
    for (const s of [1, -1]) {
      const sh = new T.Group(); sh.position.set(s * D.shX, SH_Y * ts, 0); J.torso.add(sh);
      const el = new T.Group(); el.position.y = -U_ARM; sh.add(el);
      const hand = new T.Group(); hand.position.y = -L_ARM; el.add(hand);
      const leg = new T.Group(); leg.position.set(s * D.legX, 0, 0); leg.scale.y = D.ls; J.hips.add(leg);
      const kn = new T.Group(); kn.position.y = -U_LEG; leg.add(kn);
      const foot = new T.Group(); foot.position.y = -L_LEG; foot.scale.y = 1 / D.ls; kn.add(foot);
      J.sh.push(sh); J.el.push(el); J.hand.push(hand); J.leg.push(leg); J.kn.push(kn); J.foot.push(foot);
    }
    x.root = root;
    x.TR = dense([
      [-.09, D.hipRx * .99, D.hipRz * .97 + D.seat * .62, -D.seat * .72], [0, D.waistRx, D.waistRz - D.lb * .3, .004 + .02 * D.b + D.lb],
      [.14, lerp(D.waistRx, D.chestRx, .6), lerp(D.waistRz, D.chestRz, .75), .008 + .008 * D.b + D.lb * .5], [.235, lerp(D.waistRx, D.chestRx, .97), D.chestRz + D.bust * .75, .008 + D.bust * .8], [.305, D.chestRx, D.chestRz + D.bust * .25, .008 + D.bust * .25],
      [.36, D.shW * (.9 + D.slope * .1), D.chestRz * .88, 0], [.402, D.shW * (.74 + D.slope * .2), D.chestRz * .8, 0], [.438, D.shW * D.slope * .92, D.chestRz * .64, 0], [.462, .062, .06, 0],
    ], 32);
    const g2 = (t, c, w) => Math.exp(-Math.pow((t - c) / w, 2));
    x.SEG = {
      ua: { g: J.sh, len: U_ARM, rf: t => lerp(D.armA * .9, D.armB, t) + D.armA * .12 * g2(t, .2, .2) + .004 * g2(t, .55, .25), sf: () => [1, 0] },
      la: { g: J.el, len: L_ARM, rf: t => lerp(D.armB, D.armC, t) + D.fore * g2(t, .25, .24), sf: () => [1, 0] },
      ul: { g: J.leg, len: U_LEG, rf: t => lerp(D.thigh, D.knee * .94, Math.pow(t, .8)) + .005 * Math.sin(PI * t) + .007 * g2(t, 1, .12) + D.sad * g2(t, .2, .2), sf: t => [(1 + (.1 + D.seat * 2.2) * (1 - t) + (.05 + D.quad * 5) * g2(t, .4, .32)) * lerp(D.thighDeep, 1, sstep(.55, 1, t)), D.quad * Math.sin(PI * Math.min(1, t * 1.15)) - D.seat * .62 * (1 - sstep(0, .42, t)) - D.quad * .5 * g2(t, .45, .25)] },
      ll: { g: J.kn, len: L_LEG, rf: t => lerp(D.knee * .94, D.ankle, t) + .007 * g2(t, 0, .1) + .006 * D.calf * g2(t, .3, .22), sf: t => [1 + .2 * D.calf * g2(t, .3, .22), -.011 * D.calf * g2(t, .3, .22) + .004 * g2(t, 0, .12)] },
    };
    {
      const ul = x.SEG.ul, ll = x.SEG.ll, rf0 = ll.rf, sf0 = ll.sf, e = ul.sf(1), dr = ul.rf(1) - rf0(0), bl = t => sstep(0, .3, t);
      ll.rf = t => rf0(t) + dr * (1 - bl(t));
      ll.sf = t => { const q = sf0(t), k = bl(t); return [lerp(e[0], q[0], k), lerp(e[1], q[1], k)]; };
    }
    x.seg = (key, col, g, o = {}) => {
      const S = x.SEG[key], rf = o.rf || (t => S.rf(t) + g);
      for (const j of S.g) j.add(M(limb(0, 0, S.len, Object.assign({ rf, sf: S.sf, n: 10 }, o)), col));
    };
    x.ring = (key, t, off, h, col, o) => {
      const S = x.SEG[key], dt = h / S.len / 2;
      const q = S.sf(t);
      for (const j of S.g) { const m = P(cyl(S.rf(Math.max(0, t - dt)) + off, S.rf(Math.min(1, t + dt)) + off, h, col, 14, o), 0, -S.len * t, q[1]); m.scale.z = q[0]; j.add(m); }
    };
    x.F = (m, yOff, off) => {
      const pa = m.geometry.attributes.position, base = Float32Array.from(pa.array);
      { const ys = yOff ? D.ts : 1; let lo = 0; for (let i = 1; i < base.length; i += 3) lo = Math.min(lo, base[i] * ys + (yOff || 0)); x.hemLow = Math.min(x.hemLow || 0, lo); }
      x.flow.push({ g: m.geometry, base, ys: yOff ? D.ts : 1, yOff: yOff || 0, pad: x.pad, off: off || 0 }); return m;
    };
    x.HF = m => x.F(x.H(m), 0);
    x.HB = m => x.F(x.H(m), 0, .016);
    x.TF = m => x.F(x.T(m), WAIST);
    x.TB = m => x.F(x.T(m), WAIST, .012);
    x.T = m => { x.body.add(m); return m; };
    x.H = m => { J.hips.add(m); return m; };
    x.tb = (y0, y1, off, col, o) => x.T(M(band(x.TR, y0, y1, off), col, o));
    x.tw = (y0, y1, a0, a1, off, col, th, o) => x.T(M(wrap(x.TR, y0, y1, a0, a1, off, th || .008, o), col, Object.assign({ th: .8 }, o)));
    x.pt = (y, a, off) => surf(x.TR, y, a, off);
    x.btn = (a, y, r, col) => { const p = x.pt(y, a, x.tg + .004); return x.T(P(sph(r || .011, col || C.gold, { th: .6 }), p[0], p[1], p[2])); };
    x.collar = (R, r, col) => { const m = tor(R, r, col); m.scale.set(1, .92, 1); return x.T(P(m, 0, .462, 0, PI / 2)); };
    x.skirt = (rings, col, o, wave, raw) => {
      for (const r of rings) if (r[0] <= .03 && !r.seat) { r[2] += D.seat * .5; r[3] = (r[3] || 0) - D.seat * .42; r.seat = 1; }
      const lr = raw ? rings : dense(rings, 34), gm = loft(lr, { seg: 44, n: 2.3 }); if (!x.lapRings) x.lapRings = lr;
      if (wave) { const pa = gm.attributes.position, y0 = rings[0][0]; for (let i = 0; i < pa.count; i++) { const y = pa.getY(i), k = 1 - sstep(y0, y0 + .07, y); if (k > 0) pa.setY(i, y + wave * k * Math.sin(Math.atan2(pa.getX(i), pa.getZ(i)) * 7 + 1)); } gm.computeVertexNormals(); }
      const m = x.HF(M(gm, col, o || undefined)); x.flow[x.flow.length - 1].cols = 44; return m;
    };
    return x;
  }

  function vShirt(x, y0, y1, w0, w1, col, off) { x.tw(y0, y1, v => -(w0 + (w1 - w0) * v), v => w0 + (w1 - w0) * v, x.tg + (off || .002), col, .006); }
  function lapels(x, y0, y1, w, col, off) {
    for (const s of [1, -1]) x.tw(y0, y1, v => s > 0 ? .025 + .05 * v : -(.07 + w * v), v => s > 0 ? .07 + w * v : -(.025 + .05 * v), x.tg + (off || .007), col, .009);
  }
  function belt(x, y, col, buckle) {
    x.tb(y - .02, y + .02, x.tg + .006, col);
    if (buckle) { const p = x.pt(y, 0, x.tg + .012); x.T(P(box(.042, .042, .012, C.gold, { th: .7 }), p[0], p[1], p[2])); }
  }
  function follow(f, main, y0, y1, m0, m1, cols, rows, mRows) {
    const map = [];
    for (let r = 0; r < rows; r++) { const y = lerp(y0, y1, r / (rows - 1)), rv = clamp((y - m0) / (m1 - m0), 0, 1) * (mRows - 1), a = Math.min(mRows - 2, Math.floor(rv)); map.push([a, rv - a, Math.max(0, m0 - y)]); }
    Object.assign(f, { follow: main, fmap: map, fcols: cols, fout: .006, fin: .004 });
  }
  function stick(x, main, keep) {
    const f = x.flow[x.flow.length - 1], mb = main.base, mn = main.g.attributes.normal, seg = main.cols, rows = Math.floor(main.g.attributes.position.count / seg), b = f.base, map = [];
    const ry = r => mb[r * seg * 3 + 1], V = new T.Vector3(), S = new T.Vector3(), N = new T.Vector3();
    const mix4 = (out, get, q) => out.set(0, 0, 0).addScaledVector(get(q[0]), (1 - q[4]) * (1 - q[5])).addScaledVector(get(q[1]), q[4] * (1 - q[5])).addScaledVector(get(q[2]), (1 - q[4]) * q[5]).addScaledVector(get(q[3]), q[4] * q[5]);
    const pb = new T.Vector3(), nb = new T.Vector3(), gp = i => pb.set(mb[i * 3], mb[i * 3 + 1], mb[i * 3 + 2]), gn = i => nb.set(mn.getX(i), mn.getY(i), mn.getZ(i));
    for (let i = 0; i < b.length / 3; i++) {
      V.set(b[i * 3], b[i * 3 + 1], b[i * 3 + 2]);
      let r0 = 0; while (r0 < rows - 2 && ry(r0 + 1) < V.y) r0++;
      const fv = clamp((V.y - ry(r0)) / ((ry(r0 + 1) - ry(r0)) || 1), 0, 1), cu = ((Math.atan2(V.x, V.z) / TAU * seg) % seg + seg) % seg, j0 = Math.floor(cu) % seg, j1 = (j0 + 1) % seg;
      const q = [r0 * seg + j0, r0 * seg + j1, (r0 + 1) * seg + j0, (r0 + 1) * seg + j1, cu - Math.floor(cu), fv];
      mix4(S, gp, q); mix4(N, gn, q); N.normalize();
      const off = Math.max(-.006, V.clone().sub(S).dot(N)), t = V.clone().sub(S).addScaledVector(N, -off);
      q.push(off, t.x, t.y, t.z, keep ? (cu > seg / 2 ? cu - seg : cu) : null, r0); map.push(q);
    }
    Object.assign(f, { sf: main, smap: map, sseg: seg });
  }
  function tails(x, len, col, trim, open) {
    const D = x.D, g = x.tg, R = dense([[-len, D.hipRx + .05, D.hipRz + .06 + D.seat * .5, -.015 - D.seat * .4], [-.22, D.hipRx + .032, D.hipRz + .04 + D.seat * .6, -.01 - D.seat * .5], [0, D.hipRx + g + .008, D.hipRz + g + .008 + D.seat * .3, -D.seat * .35], [.08, D.waistRx + g + .006, D.waistRz + g + .006, .004 + .02 * D.b]], 14);
    for (const q of [[open, PI - .014], [PI + .014, TAU - open]]) {
      x.HB(M(wrap(R, -len, .08, v => q[0] === open ? open : lerp(PI + .014, PI + .001, sstep(.55, 1, v)), v => q[1] === TAU - open ? TAU - open : lerp(PI - .014, PI - .001, sstep(.55, 1, v)), 0, .014, { nu: 18, nv: 20, n: 2.3 }), col)); const main = x.flow[x.flow.length - 1]; Object.assign(main, { cols: 19, layers: 2, tight: 1, capF: .05, lr: R });
      if (trim) { const rh = (len + .08) / 20; x.HB(M(wrap(R, -len - .003, -len + rh, q[0], q[1], .006, .022, { nu: 18, nv: 1, n: 2.3 }), trim, { th: .7 })); Object.assign(x.flow[x.flow.length - 1], { tight: 1, capF: .05, lr: R }); follow(x.flow[x.flow.length - 1], main, -len - .003, -len + rh, -len, .08, 19, 2, 21); }
      x.legSwing = Math.min(x.legSwing, .7);
    }
  }
  function drape(x, len, col, trim, wide) {
    const D = x.D, g = x.tg, k = wide ? 1 : .86;
    const R = dense([[-len, (D.hipRx + (wide ? .13 : .09)) * k, D.hipRz + (wide ? .17 : .13), -.03], [-.12, D.shW * .84 * k, D.hipRz + g + .07, -.01], [.2, D.shW * .82 * k, D.chestRz + g + .045, 0], [.43, D.shW * .74 * k, D.chestRz * .8 + g + .035, 0]], 14);
    const A = v => lerp(1.35, 1.2, v);
    x.TF(M(wrap(R, -len, .43, v => PI - A(v), v => PI + A(v), 0, .014, { nu: 26, nv: 20, n: 2 }), col)); const main = x.flow[x.flow.length - 1]; Object.assign(main, { cols: 27, layers: 2, tight: 1, lr: R, lapSq: .55 });
    if (trim) { const rh = (len + .43) / 20; x.TB(M(wrap(R, -len - .003, -len + rh, PI - 1.35, PI + 1.35, .006, .022, { nu: 26, nv: 1, n: 2 }), trim, { th: .7 })); follow(x.flow[x.flow.length - 1], main, -len - .003, -len + rh, -len, .43, 27, 2, 21); }
    if (len > .6) x.legSwing = Math.min(x.legSwing, .74);
  }
  function mantle(x, col, drop) {
    const D = x.D, g = x.tg;
    x.T(M(loft(dense([[.385 - drop * .5, D.shW - D.armA * .75, D.chestRz + g + .034, 0], [.415, D.shW * .8, D.chestRz * .86 + g + .022, 0], [.455, .092, .088, 0], [.485, .07, .066, 0]], 10), { seg: 24, n: 2.2 }), col));
  }
  function cravat(x, col) {
    const p = x.pt(.42, 0, x.tg + .012); x.T(P(ell(.03, .026, .02, col, { th: .7 }), p[0], p[1], p[2]));
    const q = x.pt(.375, 0, x.tg + .012); x.T(P(ell(.026, .034, .016, col, { th: .7 }), q[0], q[1], q[2]));
  }
  function bigCuffs(x, col, trim) {
    x.ring('la', .84, .022, .075, col);
    if (trim) x.ring('la', .7, .026, .016, trim, { th: .7 });
  }
  function epaulettes(x) {
    const D = x.D, y = SH_Y + D.armA + x.tg + .002;
    for (const s of [1, -1]) {
      x.T(P(cyl(.06, .064, .02, C.gold, 14), s * (D.shW + .004), y, 0, 0, 0, -s * .22));
      x.T(P(tor(.056, .013, C.gold, TAU, { th: .7 }), s * (D.shW + .008), y - .016, 0, PI / 2, -s * .22, 0));
    }
  }

  const TOPS = {
    'white-tee': () => ({ col: '#f4f0e6', g: .014, ua: '#f4f0e6', la: null, deco(x) {
      x.ring('ua', .97, .015, .03, shade('#f4f0e6', .12), { th: .6 }); x.collar(.07, .02, shade('#f4f0e6', .1));
    } }),
    sweater: () => ({ col: C.teal, g: .016, ua: C.teal, la: C.teal, deco(x) {
      x.tb(-.09, -.045, x.tg + .005, C.dteal); x.tb(.2, .236, x.tg + .003, C.ivory, { th: .6 }); x.tb(.25, .264, x.tg + .003, C.gold, { th: .6 });
      x.ring('la', .92, .014, .045, C.dteal); x.collar(.07, .024, C.dteal);
    } }),
    'sailor-shirt': () => ({ col: C.ivory, g: .013, ua: C.ivory, la: C.ivory, deco(x) {
      for (const y of [-.05, .02, .09, .16, .23, .3]) x.tb(y, y + .028, x.tg + .0025, C.teal, { line: false });
      for (const t of [.3, .55, .8]) { x.ring('ua', t, .0145, .026, C.teal, { line: false }); x.ring('la', t, .0145, .026, C.teal, { line: false }); }
      x.collar(.068, .016, C.teal);
      const p = x.pt(.415, 0, x.tg + .012); x.T(P(sph(.02, C.red, { th: .7 }), p[0], p[1], p[2]));
      for (const s of [1, -1]) x.T(P(ell(.014, .035, .01, C.red, { th: .7 }), p[0] + s * .018, p[1] - .04, p[2] + .002, 0, 0, s * .35));
    } }),
    tunic: () => ({ col: C.linen, g: .014, ua: C.linen, la: null, deco(x) {
      vShirt(x, .3, .455, 0, .42, x.skin, .002); belt(x, -.005, C.leather, true);
      x.ring('ua', .97, .017, .03, shade(C.linen, .18), { th: .7 });
      x.after.push(() => {
        const D = x.D, g = x.tg, S = x.SEG.ul, UL = U_LEG * D.ls, rings = [], top = [.06, D.waistRx + g + .002, D.waistRz + g + .002, .004 + .02 * D.b];
        if (x.legRings) {
          const R = dense(x.legRings, 30);
          for (let i = 0; i <= 20; i++) { const y = lerp(-.18, .078, i / 20), r = ringAt(R, y), q = [y, r[1] + .016, r[2] + .016, r[3]]; q.seat = 1; rings.push(q); }
          x.skirt(rings, C.linen, null, .007, true); x.flow[x.flow.length - 1].off = .02; return;
        }
        for (let i = 0; i <= 12; i++) {
          const y = lerp(-.21, .0, i / 12), t = clamp(-y / UL, 0, 1), v = S.sf(t), k = sstep(.02, -.1, y), fl = .022 * Math.pow(sstep(-.02, -.21, y), 1.3), hr = ringAt(x.TR, -.09);
          const q = [y, Math.max(hr[1] + g + .004, lerp(D.hipRx + g + .006, Math.max(D.hipRx * .98, D.legX + S.rf(t) + x.lg) + .012, k)) + fl, lerp(D.hipRz + g + .008, Math.max(D.hipRz, S.rf(t) * v[0] + Math.abs(v[1]) * .5 + x.lg) + .01, k) + fl * 1.1 + D.seat * .62, -D.seat * .62 * (1 - .4 * k)];
          q.seat = 1; rings.push(q);
        }
        { const q = [.03, lerp(D.hipRx, D.waistRx, .5) + g + .004, lerp(D.hipRz, D.waistRz, .5) + g + .004 + D.seat * .3, .002 + .01 * D.b - D.seat * .2]; q.seat = 1; rings.push(q, top); }
        x.skirt(rings, C.linen, null, .008, true);
        const R2 = rings;
        x.HB(M(band(R2, -.21, -.195, .004, 2.3), shade(C.linen, .18), { th: .7 }));
        for (const s of [1, -1]) x.HB(M(wrap(R2, -.21, -.1, s * PI / 2 - .025, s * PI / 2 + .025, .003, .006, { n: 2.3, nu: 2, nv: 6 }), shade(C.linen, .35), { line: false }));
      });
    } }),
    waistcoat: () => ({ col: C.red, g: .016, ua: C.ivory, la: C.ivory, sleeveG: .02, deco(x) {
      vShirt(x, .13, .455, .03, .42, C.ivory, .002);
      for (const y of [.09, .03, -.03]) x.btn(0, y);
      x.ring('la', .93, .012, .04, C.ivory); x.collar(.07, .018, C.ivory);
      for (const s of [1, -1]) x.tw(-.02, .03, s * .5, s * .78, x.tg + .003, shade(C.red, .25), .006);
    } }),
    'explorer-vest': () => ({ col: C.ivory, g: .012, ua: C.ivory, la: null, deco(x) {
      x.tw(-.07, .43, .2, TAU - .2, x.tg + .004, C.khaki, .012, { nu: 26, nv: 10 });
      for (const s of [1, -1]) { x.tw(.2, .27, s * .4, s * .85, x.tg + .014, shade(C.khaki, .22), .008); x.tw(-.03, .06, s * .4, s * .9, x.tg + .014, shade(C.khaki, .22), .008); x.btn(s * .62, .26, .008); x.btn(s * .65, .05, .008); }
      belt(x, -.06, C.leather, true); x.ring('ua', .96, .018, .035, C.ivory, { th: .7 });
      const p = x.pt(.42, 0, x.tg + .012); x.T(P(sph(.022, C.red, { th: .7 }), p[0], p[1], p[2])); x.collar(.07, .017, C.red);
    } }),
    cloak: () => ({ col: C.green, g: .014, ua: C.green, la: C.green, deco(x) {
      belt(x, 0, C.leather, true); mantle(x, C.plum, .07); drape(x, .78, C.plum, C.gold, true);
      const p = x.pt(.4, 0, x.tg + .05); x.T(P(cyl(.024, .024, .012, C.gold, 12, { th: .7 }), p[0], p[1], p[2], PI / 2));
      x.ring('la', .93, .012, .035, shade(C.green, .25));
    } }),
    'navigator-jacket': () => ({ col: C.teal, g: .018, ua: C.teal, la: C.teal, deco(x) {
      vShirt(x, .22, .455, .0, .34, C.ivory, .002); lapels(x, .2, .44, .36, C.ivory);
      for (const s of [1, -1]) for (const y of [.15, .08, .01]) x.btn(s * .24, y);
      x.ring('la', .88, .016, .05, C.gold); x.tb(-.09, -.06, x.tg + .004, C.gold, { th: .7 }); x.collar(.072, .02, C.teal);
      const p = x.pt(.33, 0, x.tg + .008); x.T(P(sph(.014, C.red, { th: .6 }), p[0], p[1] + .07, p[2]));
    } }),
    'scholar-robe': () => ({ col: C.plum, g: .02, ua: C.plum, la: C.plum, flare: .055, deco(x) {
      const D = x.D, g = x.tg;
      const rings = [[-.8, D.hipRx + .15, D.hipRz + .17, 0], [-.4, D.hipRx + .1, D.hipRz + .11, 0], [0, D.hipRx + g + .03, D.hipRz + g + .032, 0], [.07, D.waistRx + g + .002, D.waistRz + g + .002, .004 + .02 * D.b]];
      x.skirt(rings, C.plum); const R = dense(rings, 34), sk = x.flow[x.flow.length - 1];
      x.HB(M(wrap(R, -.8, .06, -.14, .14, .004, .008, { n: 2.3, nu: 4, nv: 40 }), C.gold, { th: .7 })); stick(x, sk, true);
      x.HB(M(band(R, -.8, -.76, .006, 2.3), C.gold, { th: .7 })); stick(x, sk);
      x.tw(-.03, .45, v => -.13 - .06 * v, v => .13 + .06 * v, x.tg + .003, C.gold, .007);
      x.tw(.0, .45, v => -.05 - .03 * v, v => .05 + .03 * v, x.tg + .006, C.ivory, .007);
      x.collar(.074, .022, C.ivory); x.ring('la', .95, .058, .03, C.gold, { th: .7 }); x.legSwing = .5; x.longTop = true;
    } }),
    'captain-coat': () => ({ col: C.red, g: .02, ua: C.red, la: C.red, deco(x) {
      vShirt(x, .12, .455, .02, .36, C.ivory, .002); lapels(x, .1, .44, .4, C.gold, .006); lapels(x, .12, .43, .3, C.ivory, .011);
      for (const s of [1, -1]) for (const y of [.06, 0, -.06]) x.btn(s * .3, y);
      bigCuffs(x, C.ivory, C.gold); cravat(x, C.ivory); tails(x, .5, C.red, C.gold, .62); belt(x, -.02, C.leather, true); x.collar(.076, .02, C.red);
    } }),
    'admiral-coat': () => ({ col: C.navy, g: .021, ua: C.navy, la: C.navy, deco(x) {
      vShirt(x, .16, .455, .0, .2, C.ivory, .002); lapels(x, .02, .44, .44, C.gold, .006);
      for (const s of [1, -1]) for (const y of [.22, .15, .08, .01]) x.btn(s * (.2 + y * .9), y, .012, C.navy);
      bigCuffs(x, C.gold, C.red); cravat(x, C.ivory); tails(x, .6, C.navy, C.gold, .5); epaulettes(x);
      x.tb(.435, .475, .004, C.gold, { th: .7 }); x.tb(-.03, .01, x.tg + .006, C.red, { th: .7 });
      const p = x.pt(-.01, 0, x.tg + .012); x.T(P(cyl(.026, .026, .012, C.gold, 12, { th: .7 }), p[0], p[1], p[2], PI / 2));
    } }),
  };

  const TRACK = '#1d2226', WHITE = '#f4f0e6';
  TOPS['track-jacket'] = () => ({ col: TRACK, g: .019, ua: TRACK, la: TRACK, sleeveG: .017, deco(x) {
    x.tw(-.09, .455, -.014, .014, x.tg + .003, WHITE, .005, { nu: 2, nv: 12 });
    x.tb(.44, .49, .008, TRACK, { th: .7 }); x.tb(.478, .49, .011, WHITE, { line: false }); x.tb(-.09, -.055, x.tg + .004, TRACK, { th: .6 }); x.tb(-.075, -.066, x.tg + .0065, WHITE, { line: false });
    sideStripes(x, 'ua', .0185, WHITE); sideStripes(x, 'la', .0185, WHITE); x.ring('la', .95, .02, .03, TRACK, { th: .6 });
    const p = x.pt(.4, 0, x.tg + .008); x.T(P(box(.012, .022, .006, C.steel, { line: false }), p[0], p[1], p[2]));
    for (const s of [1, -1]) x.tw(-.02, .04, s * .45, s * .8, x.tg + .003, mix(TRACK, '#ffffff', .12), .004, { nu: 4, nv: 2, line: false });
  } });
  const LEGS = {
    'track-trousers': () => ({ col: TRACK, g: .02, lower: TRACK, lowerRf: (rf, t) => rf(t) + .02 + .002 * Math.min(1, t * 5) - .006 * t, deco(x) {
      sideStripes(x, 'ul', .0215, WHITE); sideStripes(x, 'll', .0215, WHITE); x.ring('ll', .965, .019, .03, TRACK, { th: .6 });
    } }),
    'grey-trousers': () => ({ col: '#8b9097', g: .011, lower: '#8b9097', deco(x) { x.ring('ll', .97, .014, .03, shade('#8b9097', .2), { th: .7 }); } }),
    trousers: () => ({ col: C.slate, g: .011, lower: C.slate, deco(x) { x.ring('ll', .97, .014, .03, shade(C.slate, .2), { th: .7 }); } }),
    skirt: () => ({ col: C.teal, g: .008, lower: null, upper: null, deco(x) {
      if (x.longTop) return;
      const D = x.D, rings = [[-.72, D.hipRx + .11, D.hipRz + .11, 0], [-.4, D.hipRx + .06, D.hipRz + .062, 0], [-.2, D.hipRx + .026, D.hipRz + .028, 0], [-.05, D.hipRx + .011, D.hipRz + .011, 0], [.08, D.waistRx + .012, D.waistRz + .012, .004 + .02 * D.b]];
      x.skirt(rings, C.teal); x.legRings = rings; const R = dense(rings, 34), sk = x.flow[x.flow.length - 1];
      x.HB(M(band(R, -.72, -.675, .006, 2.3), C.gold, { th: .7 })); stick(x, sk); x.HB(M(band(R, -.64, -.625, .005, 2.3), C.ivory, { line: false })); stick(x, sk);
      x.legSwing = .5;
    } }),
    'sailor-trousers': () => ({ col: C.ivory, g: .012, lower: C.ivory, lowerRf: (rf, t) => rf(t) + .012 + .04 * Math.pow(t, 2.2), capB: 0, deco(x) {
      for (const s of [1, -1]) for (const y of [.02, -.03]) { const r = ringAt(x.HR, y); x.H(P(sph(.011, C.teal, { th: .6 }), s * .045, y, r[2] + (r[3] || 0) + x.lg + .004)); }
    } }),
    breeches: () => ({ col: C.tan, g: .014, lower: C.ivory, lowerG: .009, deco(x) {
      x.ring('ll', .1, .014, .04, shade(C.tan, .15));
      for (let i = 0; i < 2; i++) x.J.kn[i].add(P(sph(.01, C.gold, { th: .6 }), (i ? -1 : 1) * (x.D.knee + .014), -.04, 0));
    } }),
    pantaloons: () => ({ col: '#8e3b2e', g: .03, lower: '#8e3b2e', lowerRf: (rf, t) => rf(t) + .03 + .004 * Math.min(1, t * 5) - .022 * Math.pow(t, 3), deco(x) {
      for (const t of [.25, .55, .85]) x.ring('ul', t, .033, .034, '#c4a06a', { line: false });
      for (const t of [.2, .5]) x.ring('ll', t, .039 - .01 * t, .034, '#c4a06a', { line: false });
      x.ring('ll', .96, .016, .035, C.gold, { th: .7 });
    } }),
    'robe-hem': () => ({ col: C.plum, g: .008, lower: null, upper: null, deco(x) {
      if (x.longTop) return;
      const D = x.D, rings = [[-.78, D.hipRx + .075, D.hipRz + .09, 0], [-.4, D.hipRx + .05, D.hipRz + .06, 0], [-.05, D.hipRx + .02, D.hipRz + .022, 0], [.08, D.waistRx + .012, D.waistRz + .012, .004 + .02 * D.b]];
      x.skirt(rings, C.plum); x.legRings = rings; const R = dense(rings, 34), sk = x.flow[x.flow.length - 1];
      x.HB(M(band(R, -.78, -.74, .006, 2.3), C.gold, { th: .7 })); stick(x, sk); x.HB(M(band(R, -.7, -.68, .006, 2.3), C.gold, { th: .7 })); stick(x, sk);
      x.HB(M(wrap(R, -.74, .0, -.16, .16, .004, .008, { n: 2.3, nu: 4, nv: 40 }), C.ivory, { th: .7 })); stick(x, sk, true);
      x.HB(M(band(R, .0, .05, .008, 2.3), C.gold, { th: .7 })); stick(x, sk); x.legSwing = .5;
    } }),
  };

  function footGeo(w, h, l) {
    const g = new T.SphereGeometry(1, 16, 12), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let ux = p.getX(i), uy = p.getY(i), uz = p.getZ(i); if (uy < -.5) uy = -.5;
      const k = uz > 0 ? 1 : .8; p.setXYZ(i, ux * w * (uz > 0 ? 1 + .12 * uz : 1), uy * h * (uz > .2 ? 1 - .3 * (uz - .2) : 1), uz * l * k);
    }
    g.computeVertexNormals(); return g;
  }
  function foot(x, col, k, sole) {
    const w = x.D.ankle * 1.5 * k, h = .056 * k;
    for (const f of x.J.foot) {
      f.add(P(M(footGeo(w, h, .118 * k), col), 0, -ANKLE + h * .5, .045));
      if (sole) f.add(P(M(footGeo(w * 1.08, .02, .123 * k), sole, { th: .7 }), 0, -ANKLE + .01, .045));
    }
  }
  function shaft(x, t0, col, off, o) {
    const S = x.SEG.ll, len = S.len * (1 - t0);
    for (const j of S.g) j.add(P(M(limb(0, 0, len, { rf: t => S.rf(lerp(t0, 1, t)) + off, sf: t => S.sf(lerp(t0, 1, t)), capT: 0 }), col, o), 0, -S.len * t0, 0));
  }
  const FEET = {
    bare: x => { foot(x, x.skin, 1); for (const f of x.J.foot) f.add(P(ell(.014, .012, .016, x.skin, { th: .5 }), -.012 * Math.sign(f.parent.parent.position.x), -ANKLE + .016, .16)); },
    shoes: x => foot(x, C.leather, 1.12, C.dark),
    boots: x => { x.shinPad = .036; foot(x, C.dark, 1.16, '#241710'); shaft(x, .45, C.dark, .019); x.ring('ll', .46, .024, .03, C.leather, { th: .7 }); },
    sandals: x => {
      foot(x, x.skin, 1);
      const w = x.D.ankle * 1.5;
      for (const f of x.J.foot) {
        f.add(P(M(footGeo(w * 1.15, .016, .13), C.wood, { th: .7 }), 0, -ANKLE + .008, .045));
        f.add(P(tor(w * 1.02, .008, C.leather, PI, { th: .6 }), 0, -ANKLE + .012, .085)); f.add(P(tor(w * .98, .008, C.leather, PI, { th: .6 }), 0, -ANKLE + .012, .03));
      }
      x.ring('ll', .97, .006, .014, C.leather, { th: .6 });
    },
    'white-trainers': x => {
      foot(x, WHITE, 1.16, '#d9d2c0');
      for (const f of x.J.foot) f.add(P(ell(x.D.ankle * 1.2, .016, .03, '#c9c2b0', { th: .4 }), 0, -ANKLE + .03, .15), P(box(.03, .006, .05, '#aebbbd', { line: false }), 0, -ANKLE + .066, .06, .35));
    },
    'buckled-boots': x => {
      x.shinPad = .075; foot(x, C.leather, 1.18, C.dark); shaft(x, .2, C.leather, .02); x.ring('ll', .24, .036, .075, C.leather); x.ring('ll', .2, .04, .016, C.gold, { th: .7 });
      for (const f of x.J.foot) f.add(P(box(.045, .014, .04, C.gold, { th: .7 }), 0, -ANKLE + .064, .07, .5));
    },
  };

  function hatGroup(x, y) {
    const g = new T.Group(), uy = .052 / HD.ry, q = Math.sqrt(1 - uy * uy) * hk(uy) * 1.09 * (1 + x.hairVol) / (R0 - .006);
    g.position.set(0, HD.cy + (y == null ? .052 : y), HD.cz - .002); g.rotation.x = -.1; g.scale.set(HD.rx * q, 1, HD.rz * q); x.J.head.add(g); return g;
  }
  const R0 = .133;
  function foldBrim(o) {
    const f = (u, v) => {
      const ph = u * TAU, wv = 1 - v, fo = o.k === 3 ? (1 - Math.cos(3 * ph)) / 2 : (1 + Math.cos(2 * ph)) / 2, uu = Math.pow(fo, o.pw || 1.2);
      return [Math.sin(ph) * (o.rin + o.w * wv * (1 - o.pull * uu)), o.w * wv * uu * o.up - (o.droop || 0) * wv * (1 - uu) + .006, Math.cos(ph) * (o.rin + o.w * wv * (1 - o.pull * uu))];
    };
    const pts = []; for (let i = 0; i < 48; i++) { const p = f(i / 48, 0); pts.push([p[0], p[1] + .002, p[2]]); }
    return { geo: slab(48, 5, f, .013, true), edge: pts };
  }
  function tricorn(x, col, trim, big, plume) {
    const g = hatGroup(x), w = big ? .175 : .15, b = foldBrim({ k: 3, rin: R0 - .004, w, up: .78, pull: .6 });
    g.add(M(turn([[R0 - .02, 0], [R0, 0], [R0, .05], [R0 * .84, .095], [0, .106]]), col), M(b.geo, col), tube(b.edge, .0085, trim, true, { th: .6 }));
    if (plume) { const f = feather(.34, .11, C.ivory), pv = new T.Group(); pv.position.set(.1, .06, -.06); pv.add(P(f, 0, 0, 0, -.5, .5, -.5)); g.add(pv); x.sway.push({ p: pv, ax: 'x', k: -.7 }); g.add(P(sph(.02, C.gold, { th: .6 }), .115, .07, .02)); }
  }
  function headCap(x, scale, line, col, th, noJaw) { const m = M(capGeo(scale * (1 + x.hairVol * .6), line, th || .012, noJaw), col); x.J.head.add(m); return m; }

  function sideStripes(x, key, off, col) {
    const S = x.SEG[key], n = 6, t0 = key === 'ul' ? .12 : .04, t1 = .96;
    S.g.forEach((j, i) => {
      const s = i ? -1 : 1;
      for (let k = 0; k < n; k++) {
        const a = lerp(t0, t1, k / n), b = lerp(t0, t1, (k + 1) / n), ra = S.rf(a) + off, rb = S.rf(b) + off, zc = S.sf((a + b) / 2)[1], L = S.len * (b - a);
        for (const z of [-.011, .011]) j.add(P(box(.005, L * 1.08, .01, col, { line: false }), s * (ra + rb) / 2, -S.len * (a + b) / 2, zc + z, 0, 0, s * Math.atan((rb - ra) / L)));
      }
    });
  }
  const HATS = {
    none: null,
    ushanka: x => {
      const fur = '#7a5e42', fur2 = '#9c7c58', h = x.J.head, lump = (t2, ph) => 1 + .03 * Math.sin(ph * 13) * Math.sin(t2 * 11 + 1) + .012 * Math.sin(ph * 29 + t2 * 17);
      h.add(M(capGeo(1.15, hairLine(1.06, 1.38, 1.8), .03, false, lump), fur, { th: 1.1 }));
      h.add(M(slab(10, 4, (u, v) => { const ph = lerp(-.75, .75, u), t2 = lerp(1.1, .72, v); const st = Math.sin(t2); return headPt(st * Math.sin(ph), Math.cos(t2), st * Math.cos(ph), 1.2 * lump(t2 * 2, ph * 2)); }, .022), fur2, { th: 1 }));
      for (const s of [1, -1]) h.add(M(slab(10, 6, (u, v) => { const ph = s * (PI / 2 + .12 + lerp(s > 0 ? -.62 : .62, s > 0 ? .62 : -.62, u) * (1 - .35 * v)), t2 = lerp(1.36, .42, v), st = Math.sin(t2); return headPt(st * Math.sin(ph), Math.cos(t2), st * Math.cos(ph), 1.21 * lump(t2 * 2, ph * 2)); }, .022), fur2, { th: 1 }));
      const top = HD.cy + HD.ry * 1.19, cz = HD.cz - .01;
      h.add(tube([[-HD.rx * .55, top - .03, cz], [-.03, top + .004, cz], [0, top + .008, cz], [.03, top + .004, cz], [HD.rx * .55, top - .03, cz]], .005, C.leather, false, { th: .4 }));
      for (const s of [1, -1]) h.add(P(tor(.014, .004, C.leather, TAU, { th: .3 }), s * .016, top + .014, cz, PI / 2 - .3, 0, s * .5), tube([[0, top + .008, cz], [s * .02, top - .002, cz + .03]], .0035, C.leather, false, { th: .3 }));
      const f = headPt(0, .6, .8, 1.235); h.add(P(cyl(.014, .014, .008, C.gold, 10, { th: .4 }), f[0], f[1], f[2], PI / 2 - .55));
    },
    'sailor-cap': x => {
      const g = hatGroup(x);
      g.add(M(turn([[R0 - .02, 0], [R0 + .002, 0], [R0 + .002, .04], [R0 - .02, .04]]), C.teal));
      g.add(M(turn([[R0 - .03, .036], [R0 + .045, .05], [R0 + .062, .075], [R0 + .04, .1], [0, .112]]), C.ivory));
      g.add(P(sph(.024, C.red), 0, .125, 0));
      for (const s of [1, -1]) g.add(P(box(.022, .09, .006, C.teal, { th: .6 }), s * .02, -.02, -R0 - .012, .25, 0, s * .2));
    },
    bandana: x => {
      headCap(x, 1.115, hairLine(1.02, 1.36, 1.78), C.red);
      const h = x.J.head, k = 1 + x.hairVol * .6;
      h.add(P(sph(.022, C.red, { th: .7 }), -.07 * k, HD.cy + .0, HD.cz - .115 * k));
      h.add(P(ell(.016, .05, .01, C.red, { th: .7 }), -.09 * k, HD.cy - .05, HD.cz - .125 * k, .3, 0, -.35));
      h.add(P(ell(.014, .042, .01, C.red, { th: .7 }), -.055 * k, HD.cy - .048, HD.cz - .135 * k, .4, 0, .15));
      for (const a of [-.5, 0, .5]) { const d = headPt(Math.sin(a) * .82, .56, Math.cos(a) * .82, 1.1 * k); h.add(P(sph(.009, C.ivory, { line: false }), d[0], d[1], d[2])); }
    },
    'straw-hat': x => {
      const g = hatGroup(x);
      g.add(M(turn([[R0 - .02, 0], [.3, -.035], [.306, -.022], [R0 + .006, .016], [R0, .07], [R0 - .025, .104], [0, .114]], 30), C.straw));
      g.add(M(turn([[R0 - .01, .018], [R0 + .008, .018], [R0 + .006, .05], [R0 - .01, .05]]), C.red, { th: .7 }));
      g.add(P(tor(.215, .004, shade(C.straw, .3), TAU, { line: false }), 0, -.008, 0, PI / 2));
    },
    helmet: x => {
      headCap(x, 1.13, () => 1.42, C.gold, .014);
      const h = x.J.head, k = 1 + x.hairVol * .6;
      const b = tor(1, .09, C.gold, TAU, { th: .7 }); b.scale.set(HD.rx * 1.14 * k, HD.rz * 1.14 * k, .12); h.add(P(b, 0, HD.cy + .024, HD.cz, PI / 2));
      const c = M(new T.TorusGeometry(.15, .022, 6, 20, PI * .86), C.red); c.scale.set(1, 1.12, 1.6); h.add(P(c, 0, HD.cy + .012, HD.cz - .01, 0, -PI / 2, 0));
      h.add(P(box(.026, .085, .012, C.gold, { th: .7 }), 0, HD.cy + .0, HD.cz + HD.rz * 1.14 * k, -.05));
      for (const s of [1, -1]) h.add(P(box(.012, .09, .075, C.gold, { th: .7 }), s * HD.rx * 1.12 * k, HD.cy - .03, HD.cz + .03, 0, 0, s * .1));
    },
    tricorn: x => tricorn(x, C.hat, C.gold, false, false),
    hood: x => {
      const k = 1 + x.hairVol * .4;
      const line = ph => lerp(.86, 2.5, sstep(.5, 1.05, Math.abs(ph)));
      x.J.head.add(M(capGeo(1.2 * k, line, .016, true), C.green));
      x.J.head.add(P(M(new T.ConeGeometry(.05, .12, 10), C.green), 0, HD.cy + .15, HD.cz - .12, -1.15));
      const D = x.D, g = x.tg;
      x.T(M(loft(dense([[.385, D.shW * .98 + .02, D.chestRz + g + .03, 0], [.42, D.shW * .8, D.chestRz * .8 + g + .02, 0], [.47, .1, .096, 0], [.5, .085, .08, 0]], 8), { seg: 24, n: 2.2 }), C.green));
      const p = x.pt(.41, 0, g + .042); x.T(P(sph(.016, C.gold, { th: .6 }), p[0], p[1], p[2]));
    },
    'feathered-cap': x => {
      const g = hatGroup(x), cg = turn([[R0 - .02, 0], [R0 + .004, 0], [R0, .05], [R0 * .72, .1], [0, .118]]), p = cg.attributes.position;
      for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i); if (z > 0) { const s = 1 - y / .12; p.setZ(i, z * (1 + .55 * s)); p.setX(i, p.getX(i) * (1 - .25 * s * z / R0)); } }
      cg.computeVertexNormals(); g.add(M(cg, C.green));
      g.add(M(slab(40, 4, (u, v) => {
        const ph = u * TAU, wv = 1 - v, c = Math.max(0, Math.cos(ph)), wd = .05 + .15 * Math.pow(c, 3), r = R0 + wd * wv * (c > .2 ? 1 : .55);
        return [Math.sin(ph) * r * (1 - .3 * Math.pow(c, 3) * wv), .004 + wv * (.065 * (1 - Math.pow(c, 1.5)) - .01 * c), Math.cos(ph) * r];
      }, .012, true), shade(C.green, .18)));
      { const pv = new T.Group(); pv.position.set(R0 + .012, .03, -.01); pv.add(P(feather(.3, .075, C.red), 0, 0, 0, -.75, 0, -.25)); g.add(pv); x.sway.push({ p: pv, ax: 'x', k: -.7 }); }
      g.add(P(sph(.016, C.gold, { th: .6 }), R0 + .012, .035, .01));
    },
    laurel: x => {
      const g = hatGroup(x, .045), R = R0 + .004;
      g.add(P(M(new T.TorusGeometry(R, .006, 5, 30, TAU - .7), C.leather, { line: false }), 0, 0, 0, PI / 2, 0, PI / 2 + .35));
      for (const s of [1, -1]) for (let i = 0; i < 9; i++) {
        const a = s * (.32 + i * .31), lf = ell(.013, .022, .04, i % 2 ? C.green : shade(C.green, .15), { th: .7 });
        const h = new T.Group(); h.position.set(Math.sin(a) * (R + .008), (i % 2 ? .014 : -.01), Math.cos(a) * (R + .008)); h.rotation.y = a + s * (PI / 2 - .25);
        lf.rotation.x = i % 2 ? -.55 : .45; h.add(lf); g.add(h);
      }
      g.add(P(sph(.012, C.gold, { th: .6 }), 0, 0, -R - .01));
    },
    mortarboard: x => {
      headCap(x, 1.11, () => 1.12, C.plum);
      const g = hatGroup(x, .09); g.add(P(box(.33, .016, .33, C.plum, { rim: shade(C.plum, .55) }), 0, .075, 0, 0, PI / 4, 0));
      g.add(P(cyl(.018, .018, .014, C.gold, 10, { th: .6 }), 0, .09, 0));
      g.add(tube([[0, .092, 0], [.08, .088, .06], [.125, .07, .1], [.13, .0, .104]], .005, C.gold, false, { th: .5 }));
      g.add(P(M(new T.ConeGeometry(.018, .06, 8), C.gold, { th: .6 }), .13, -.03, .104));
    },
    'captain-hat': x => tricorn(x, C.red, C.gold, true, true),
    bicorne: x => {
      const g = hatGroup(x), b = foldBrim({ k: 2, rin: R0 - .004, w: .17, up: 1.3, pull: .78, droop: .05, pw: 1.1 });
      g.add(M(turn([[R0 - .02, 0], [R0, 0], [R0, .06], [R0 * .8, .1], [0, .11]]), C.navy), M(b.geo, C.navy), tube(b.edge, .009, C.gold, true, { th: .6 }));
      g.add(P(cyl(.036, .036, .01, C.gold, 14, { th: .7 }), 0, .12, R0 + .038, PI / 2 - .12)); g.add(P(cyl(.018, .018, .014, C.red, 12, { line: false }), 0, .12, R0 + .042, PI / 2 - .12));
    },
    crown: x => {
      const g = hatGroup(x, .1), R = .1;
      g.add(M(turn([[R - .008, 0], [R + .004, 0], [R + .006, .045], [R - .008, .045]]), C.gold));
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * TAU; g.add(P(M(new T.ConeGeometry(.02, .055, 4), C.gold, { th: .7 }), Math.sin(a) * R, .068, Math.cos(a) * R, 0, a + PI / 4, 0));
        g.add(P(sph(.009, C.gold, { th: .5 }), Math.sin(a) * R, .1, Math.cos(a) * R));
        g.add(P(sph(.011, i % 2 ? C.teal : C.red, { th: .5 }), Math.sin(a + .39) * (R + .008), .022, Math.cos(a + .39) * (R + .008)));
      }
    },
  };
  const HAT_HAIR = { none: 'all', laurel: 'all', 'golden-laurel': 'all', hood: 'none', 'templar-helm': 'none', 'knight-helm': 'none' };

  function hair(x) {
    const id = x.cfg.hair, col = x.cfg.hairColor, h = x.J.head, mode = HAT_HAIR[x.cfg.equipped.hat] || 'low';
    x.hairVol = mode !== 'all' || x.cfg.equipped.hat === 'none' ? 0 : id === 'curls' ? .13 : id === 'afro' ? .2 : 0;
    const hatted = mode === 'low';
    if (id === 'bald' || mode === 'none') return;
    const swayP = m => { const pv = new T.Group(); pv.position.set(0, HD.cy + .02, HD.cz - HD.rz * .6); m.position.y -= pv.position.y; m.position.z -= pv.position.z; pv.add(m); h.add(pv); x.sway.push({ p: pv, ax: 'x', k: 1 }); };
    const top = m => { if (mode === 'all') h.add(m); }, low = m => h.add(m), cy = HD.cy, cz = HD.cz, rx = HD.rx, ry = HD.ry, rz = HD.rz;
    const capm = (f, s, b) => low(M(capGeo(1.07, hairLine(f, s, b), .012), col));
    const zb = cz - Math.max(rz * 1.02, (x.D.chestRz * .86 + x.tg + .05) / HEAD_K);
    const helmet = (bottom, flare) => low(M(capGeo(1.075, ph => lerp(.84, bottom, sstep(.6, 1.08, Math.abs(ph))), .014, true, t2 => 1 + flare * sstep(hatted ? 1.5 : 1, 2.1, t2)), col));
    const fall = (len, wave, kk) => {
      const R = [], n = 16, k = kk || 1;
      for (let i = 0; i <= n; i++) {
        const t = i / n, body = 1 - .2 * Math.pow(t, 3), end = t > .78 ? Math.sqrt(Math.max(.03, 1 - Math.pow((t - .78) / .22, 2))) : 1, top = .5 + .5 * sstep(0, .2, t), w = wave ? Math.sin(t * 17) : 0;
        R.unshift([cy + .03 - len * t, .128 * k * body * end * top * (1 + .08 * w), (.05 * k * body * top + .004) * (.6 + .4 * end), lerp(cz - rz * .72, zb, sstep(0, .35, t)) - (k - 1) * .05 + (wave ? .012 * Math.sin(t * 17 + 1.5) : 0)]);
      }
      const gm = loft(R, { seg: 48 }), pp = gm.attributes.position, sd = wave ? 1.3 : 0;
      for (let i = 0; i < pp.count - 2; i++) {
        const r = R[Math.floor(i / 48)], t = clamp((cy + .03 - pp.getY(i)) / len, 0, 1), X = pp.getX(i) - (r[4] || 0), back = pp.getZ(i) < r[3];
        if (back) pp.setZ(i, pp.getZ(i) - .006 * k * (.5 + .5 * Math.cos(X * 88 / k + sd)) * sstep(.08, .3, t));
        pp.setY(i, pp.getY(i) + .028 * k * (.5 - .5 * Math.cos(X * 52 / k + sd)) * sstep(.78, 1, t));
      }
      gm.computeVertexNormals(); swayP(M(gm, col));
    };
    const nape = () => { if (hatted) low(P(ell(rx * 1.04, ry * .62, rz * .7, col), 0, cy - .035, cz - rz * .42)); };
    const mass = (big, amp, fq) => {
      const ln = hairLine(.84, 1.46, 2.0);
      low(M(capGeo(1, ln, .03, true, (t2, ph) => {
        const edge = sstep(0, .45, ln(ph) - t2), tuft = Math.pow(Math.abs(Math.sin(ph * fq * .5 + Math.sin(t2 * 5) * .6) * Math.sin(t2 * fq * .62 + 1)), .7), lump = 1 + amp * (tuft * 2 - .9);
        return hatted ? (1.075 + .1 * sstep(1.3, 1.7, t2) * Math.min(1, edge * 2.5)) * (1 + (lump - 1) * sstep(1.25, 1.45, t2)) : (1.09 + (big - 1.09) * Math.pow(edge, .7)) * lump;
      }, 96, 36), col, { th: .9 }));
    };
    if (id === 'short') capm(.92, 1.5, 2.02);
    if (id === 'crop') { capm(.95, 1.45, 1.95); top(P(ell(.08, .042, .062, col), 0, cy + .115, cz + .058, -.25)); }
    if (id === 'side') { capm(.98, 1.5, 2); top(P(ell(.098, .05, .1, col), .02, cy + .1, cz + .03, -.12, 0, -.3)); top(P(ell(.05, .03, .05, col), -.058, cy + .088, cz + .068, 0, 0, .5)); }
    if (id === 'pixie') {
      capm(.8, 1.42, 1.85); top(P(ell(.085, .03, .05, col), .02, cy + .078, cz + .082, .45, 0, -.32));
      for (const s of [1, -1]) low(M(slab(4, 8, (u, v) => { const uy = lerp(.34, -.16, v), w = .2 * Math.pow(1 - v, .8) + .015, az = s * (1.14 + .05 * v + (u - .5) * w), c = Math.sqrt(Math.max(0, 1 - uy * uy)); return headPt(Math.sin(az) * c, uy, Math.cos(az) * c, 1.035 - .012 * v); }, .006), col, { th: .45 }));
    }
    if (id === 'undercut') {
      low(M(capGeo(1.025, hairLine(.95, 1.5, 2), .006), mix(x.skin, col, .55), { line: false })); capm(.95, 1.02, 1.22);
      top(P(ell(.088, .05, .112, col), .008, cy + .1, cz - .005, -.18, 0, -.12)); top(P(ell(.06, .034, .05, col), .01, cy + .1, cz + .078, -.5));
    }
    if (id === 'bob') { helmet(2.12, .11); top(P(ell(.094, .03, .05, col), 0, cy + .082, cz + .08, .5)); }
    if (id === 'long') { helmet(1.95, .06); nape(); fall(.42, false); fall(.27, false, 1.07); }
    if (id === 'wavy') {
      helmet(2.05, .12); nape(); fall(.5, true); fall(.3, true, 1.07);
      for (const s of [1, -1]) for (let i = 0; i < 3; i++) low(P(sph(.034 - i * .004, col), s * rx * (1.12 - i * .03), cy - .09 - i * .05, cz + .0 + i * .012));
    }
    if (id === 'braid') {
      capm(.9, 1.5, 2); const z0 = cz - rz * 1.06;
      for (let i = 0; i < 8; i++) swayP(P(ell(.03 - i * .0016, .03, .026 - i * .001, col, { th: .7 }), (i % 2 ? .009 : -.009), cy - .01 - i * .043, lerp(z0, Math.min(z0, zb - .005), sstep(0, 3, i)), .25));
      low(P(sph(.016, C.red, { th: .6 }), 0, cy - .345, Math.min(z0, zb - .005))); low(P(ell(.014, .03, .014, col, { th: .6 }), 0, cy - .38, Math.min(z0, zb - .005)));
    }
    if (id === 'bun') { capm(.95, 1.5, 2); top(P(sph(.052, col), 0, cy + .132, cz - .07)); top(P(tor(.03, .008, C.red, TAU, { th: .5 }), 0, cy + .102, cz - .05, 1.1)); }
    if (id === 'topknot') { capm(.95, 1.5, 2); top(P(sph(.042, col), 0, cy + ry + .04, cz - .012)); top(P(tor(.024, .008, C.gold, TAU, { th: .5 }), 0, cy + ry + .008, cz - .012, PI / 2)); }
    if (id === 'pony') {
      capm(.93, 1.5, 1.95); low(P(sph(.022, C.red, { th: .6 }), 0, cy + .01, cz - rz * 1.14));
      swayP(P(M(limb(.03, .01, .24, { bulge: .014 }), col), 0, cy + .005, cz - rz * 1.18, .5));
    }
    if (id === 'curls') { capm(.95, 1.5, 2); mass(1.24, .045, 13); }
    const fringe = (lo, wide, part) => top(M(slab(28, 8, (u, v) => {
      const az = lerp(-wide, wide, u), side = Math.abs(u - .5) * 2, lift = part ? part * Math.pow(1 - side, 1.3) : 0;
      const strand = .035 * Math.abs(Math.sin(u * 15.7)) * (part ? .4 : 1), edge = lo + lift + .1 * Math.pow(side, 3) + strand;
      const uy = lerp(.8, edge, Math.pow(v, .8)), c = Math.sqrt(Math.max(0, 1 - uy * uy));
      return headPt(Math.sin(az) * c, uy, Math.cos(az) * c, 1.07 - .03 * v * v + .012 * Math.sin(v * PI) - .022 * Math.pow(side, 4));
    }, .012), col, { th: .7 }));
    const tail = (px, py, pz, len, tilt, roll, tie) => {
      low(P(sph(.02, tie || C.red, { th: .6 }), px, py, pz));
      swayP(P(M(limb(.03, .01, len, { bulge: .014 }), col), px, py - .004, pz - .012, tilt, 0, roll || 0));
    };
    if (id === 'bangs-bob') { helmet(2.12, .11); fringe(.24, 1.0, 0); }
    if (id === 'bangs-long') { helmet(1.95, .06); nape(); fall(.42, false); fall(.27, false, 1.07); fringe(.23, 1.0, 0); }
    if (id === 'curtain') { helmet(2.0, .09); nape(); fall(.46, true); fall(.28, true, 1.07); fringe(.22, 1.0, .42); }
    if (id === 'lob') { helmet(2.05, .09); nape(); fall(.24, false, 1.05); }
    if (id === 'half-up') { helmet(1.95, .06); nape(); fall(.4, false); fall(.26, false, 1.07); top(P(sph(.04, col), 0, cy + .1, cz - .1)); top(P(tor(.024, .007, C.red, TAU, { th: .5 }), 0, cy + .08, cz - .078, 1)); }
    if (id === 'high-pony') { capm(.93, 1.5, 1.95); if (hatted) tail(0, cy + .01, cz - rz * 1.14, .28, .5); else tail(0, cy + ry * .62, cz - rz * .86, .3, .5); }
    if (id === 'pony-bangs') { capm(.9, 1.5, 1.95); tail(0, cy + .01, cz - rz * 1.14, .26, .5); fringe(.24, 1.0, 0); }
    if (id === 'pigtails') { capm(.92, 1.5, 1.95); for (const sd of [1, -1]) tail(sd * rx * 1.04, cy - .045, cz - rz * .3, .2, .12, sd * .32); }
    if (id === 'space-buns') { capm(.93, 1.5, 2); for (const sd of [1, -1]) { top(P(sph(.044, col), sd * rx * .62, cy + ry * .98, cz - .01)); top(P(tor(.026, .007, C.red, TAU, { th: .5 }), sd * rx * .54, cy + ry * .78, cz - .01, PI / 2, 0, sd * .5)); } }
    if (id === 'low-bun') { capm(.93, 1.5, 2); low(P(sph(.046, col), 0, cy - .05, cz - rz * 1.12)); low(P(tor(.028, .007, C.red, TAU, { th: .5 }), 0, cy - .042, cz - rz * .96, 0)); }
    if (id === 'buzz') low(M(capGeo(1.03, hairLine(.93, 1.48, 1.98), .007), mix(x.skin, col, .62), { line: false }));
    if (id === 'slick') { capm(1.0, 1.5, 2.08); top(P(ell(.096, .04, .12, col), 0, cy + .086, cz - .02, -.22)); }
    if (id === 'mohawk') {
      low(M(capGeo(1.025, hairLine(.95, 1.5, 2), .006), mix(x.skin, col, .55), { line: false }));
      for (let i = 0; i < 7; i++) { const a = lerp(.75, -1.25, i / 6); top(P(ell(.02, .05 - Math.abs(i - 3) * .004, .034, col), 0, cy + Math.cos(a) * (ry + .03), cz + Math.sin(a) * (rz + .03), a)); }
    }
    if (id === 'spiky') {
      capm(.95, 1.5, 2);
      for (let i = 0; i < 5; i++) for (let j = -1; j <= 1; j++) { const a = lerp(.75, -.95, i / 4), sx = j * .05 + (i % 2 ? .012 : -.012), k = 1 - .16 * Math.abs(j); top(P(ell(.02, .05, .02, col), sx, cy + Math.cos(a) * (ry + .012) * k, cz + Math.sin(a) * (rz + .012), a * .8, 0, -j * .4)); }
    }
    if (id === 'man-bun') { capm(.98, 1.5, 2.02); top(P(sph(.04, col), 0, cy + ry * .55, cz - rz * 1.02)); top(P(tor(.022, .006, C.ink || C.red, TAU, { th: .5 }), 0, cy + ry * .5, cz - rz * .88, .9)); }
    if (id === 'afro') { capm(.95, 1.5, 2); mass(1.55, .06, 12); }
  }

  const FACES = {
    gentle: { open: .94, brow: [0, 0], arch: .004, mouth: 'smile' },
    bright: { open: 1.14, size: 1.08, iris: 1.3, brow: [.002, .002], arch: .007, by: .004, mouth: 'grin' },
    kind: { open: .98, brow: [.005, .005], arch: .002, mouth: 'bigsmile', blush: .32 },
    wry: { open: .9, brow: [-.004, .008], arch: .004, mouth: 'smirk' },
    bold: { open: .9, brow: [-.004, -.004], arch: .007, mouth: 'halfgrin' },
    warm: { open: .5, size: 1.1, iris: 1.05, brow: [.002, .002], arch: .003, by: .002, mouth: 'grin' },
    sly: { open: .66, brow: [-.004, .005], arch: .003, mouth: 'smirk', look: .0035 },
    sleepy: { open: .6, brow: [.003, .003], arch: .003, by: .004, mouth: 'small', look: .001 },
    serene: { eye: 'closed', brow: [.002, .002], arch: .003, mouth: 'small', blush: .25 },
    stern: { open: .76, brow: [-.008, -.008], arch: .001, by: -.004, mouth: 'line' },
    rosy: { eye: 'happy', brow: [.002, .002], arch: .005, by: .003, mouth: 'bigsmile', blush: .55 },
    freckled: { open: 1, brow: [.001, .001], arch: .005, mouth: 'smile', blush: .3, freckles: true },
  };
  function arcM(R, tube, len, mid, col, px, py, pz) { const m = flat(new T.TorusGeometry(R, tube, 5, 14, len), col); m.position.set(px || 0, py || 0, pz || 0); m.rotation.z = mid - len / 2; return m; }
  function head(x) {
    const h = x.J.head, cfg = x.cfg, skin = x.skin, F = FACES[cfg.face] || FACES.gentle, D = x.D, wid = HD.S.wid, ch = HD.chin;
    const mk = cfg.makeup === 'bold' ? 2 : cfg.makeup === 'light' ? 1 : 0;
    const g = new T.SphereGeometry(1, 32, 24), p = g.attributes.position, nn = g.attributes.normal, v = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      const ux = p.getX(i), uy = p.getY(i), uz = p.getZ(i), q = headPt(ux, uy, uz, 1); p.setXYZ(i, q[0], q[1], q[2]);
      v.set(ux / HD.rx, uy / HD.ry, uz / HD.rz).normalize(); if (uz > 0) { v.z += .7 * sstep(0, .5, uz); v.normalize(); } nn.setXYZ(i, v.x, v.y, v.z);
    }
    h.add(M(g, skin, { L: FACE_L }));
    x.T(P(cyl(D.neck, D.neck * 1.12, .13, skin, 12), 0, .5, 0));
    for (const s of [1, -1]) { const e = headPt(s * .995, -.1, -.1, .97); h.add(P(ell(.012, .027, .019, skin, { th: .5, L: FACE_L }), e[0], e[1], e[2], 0, -s * .35, 0));
      h.add(P(disc(.011, .017, mix(skin, '#7a3a2a', .22)), e[0] + s * .0105, e[1] - .001, e[2] + .004, 0, s * (PI / 2 - .35), 0), P(disc(.005, .009, mix(skin, '#5a2a22', .4)), e[0] + s * .0112, e[1] - .003, e[2] + .007, 0, s * (PI / 2 - .35), 0)); }
    const lipC = mix(skin, '#b0303c', [.36, .52, .8][mk]), lineC = mix(lipC, C.feat, new T.Color(skin).getHSL({ h: 0, s: 0, l: 0 }).l < .36 ? .85 : .62), browC = shade(cfg.hairColor, .22), white = '#fbf6ea';
    const ex0 = .05 * Math.min(1.04, wid), ey = -.004;
    onFaceAdd(h, P(ell(.0095, .011, .011, mix(skin, '#8a4a3a', .1), { line: false, L: FACE_L })), 0, -.037 * ch, -.003);
    onFaceAdd(h, disc(.0075, .0022, mix(skin, '#5a2a22', .3), .5), 0, -.0485 * ch, .0012);
    if (!F.eye) { x.lids = new T.Group(); x.lids.visible = false; h.add(x.lids); }
    [1, -1].forEach((s, i) => {
      const e = new T.Group(); onFace(e, s * ex0, ey, .0012); h.add(e);
      if (!F.eye) { const ld = new T.Group(), q = []; onFace(ld, s * ex0, ey, .0115); for (let k = 0; k <= 8; k++) { const a = lerp(.3, PI - .3, k / 8); q.push([s * Math.cos(a) * .0225, -(Math.sin(a) - .55) * .015 + .004, .002]); } ld.add(P(disc(.034, .0285, skin), 0, -.001, 0), ftube(q, .0044, new T.Color(skin).getHSL({ h: 0, s: 0, l: 0 }).l < .36 ? mix(skin, '#fff3dc', .62) : C.feat)); x.lids.add(ld); }
      const sz = F.size || 1, w = .0245 * sz, hh = .0205 * sz * (F.open || 1), isDark = new T.Color(skin).getHSL({ h: 0, s: 0, l: 0 }).l < .36, dark = isDark ? 1.12 : 1, lineE = isDark ? mix(skin, '#fff3dc', .62) : C.feat, lr = [.0042, .005, .0058][mk] * (D.bt.brow > .004 ? .9 : 1) * dark;
      const top = (a, k) => [s * Math.cos(a) * (w + (k || 0)), Math.sin(a) * (hh + (k || 0))];
      if (!F.eye) {
        const r = Math.min(.0158 * sz * (F.iris || 1), hh * .99), iy = (hh - r) * .6, ix = F.look || 0;
        e.add(disc(w, hh, white));
        e.add(P(disc(r * 1.1, r * 1.1, mix(cfg.eyeColor, C.feat, .6)), ix, iy, .0006), P(disc(r, r, cfg.eyeColor), ix, iy, .0011), P(disc(r * .72, r * .5, mix(cfg.eyeColor, '#ffffff', .28), .8), ix, iy - r * .34, .0015));
        e.add(P(disc(r * .46, r * .46, C.feat), ix, iy + r * .04, .002), P(disc(r * .26, r * .26, '#ffffff'), ix + r * .36, iy + r * .38, .0026), P(disc(r * .12, r * .12, '#ffffff', .8), ix - r * .32, iy - r * .3, .0026));
        const cov = [], lash = []; for (let k = 0; k <= 8; k++) { const a = lerp(-.12, PI + .05, k / 8), q = top(a, lr + .0058), l = top(lerp(-.2, PI - .3, k / 8), .0006); cov.push([q[0], q[1], .003]); lash.push([l[0], l[1], .0036]); }
        e.add(ftube(cov, .0064, skin));
        if (mk) { e.add(P(disc(w * 1.05, hh * .7, mk > 1 ? mix(skin, C.plum, .45) : mix(skin, '#8a4a3a', .3), .5), 0, hh + .004, .0033)); lash.unshift([s * (w + .009), hh * .2 + .004, .0036]); }
        e.add(ftube(lash, lr, C.feat));
        if (mk > 1) e.add(ftube([[s * w * .9, -hh * .45, .003], [s * w * .3, -hh * 1.02, .003], [-s * w * .3, -hh * .98, .003]], .0012, C.feat));
      } else {
        const up = F.eye === 'happy', pts = [];
        for (let k = 0; k <= 8; k++) { const a = lerp(.3, PI - .3, k / 8); pts.push([s * Math.cos(a) * w * .92, (up ? 1 : -1) * (Math.sin(a) - .55) * .015, .002]); }
        if (mk || !up) pts.unshift([s * (w + .005), up ? -.007 : -.001, .002]);
        e.add(ftube(pts, lr + .0004, lineE));
      }
      const by = (F.eye ? .015 : hh) + .0115 + (F.by || 0), bi = (F.brow[i] || 0) * 1.5, ar = F.arch || 0, br = D.bt.brow * (mk ? .85 : 1);
      e.add(ftube([[-s * .02, by + bi, .002], [-s * .004, by + ar * .8 + bi * .5, .002], [s * .014, by + ar, .002], [s * .031, by + ar * .1 - .003, .002]], br * 1.5, browC));
      const bl = Math.max(F.blush || .14, mk * .2);
      onFaceAdd(h, disc(.018, .012, mix(skin, '#d8473c', .6), bl), s * .064 * wid, -.04 * ch, .001);
      if (F.freckles) for (let k = 0; k < 6; k++) onFaceAdd(h, disc(.0037, .0037, mix(skin, '#6e3a22', .6), .85), s * (.032 + (k % 3) * .014 + (k > 2 ? .006 : 0)), (-.03 - (k > 2 ? .011 : 0)) * ch, .0016);
    });
    if (F.freckles) for (const fx of [-.006, .007]) onFaceAdd(h, disc(.0034, .0034, mix(skin, '#6e3a22', .6), .85), fx, -.028 * ch, .011);
    const m = new T.Group(); onFace(m, 0, -.077 * ch, .0022); m.scale.setScalar(1.36); h.add(m);
    const lips = (hw, ly, sx) => {
      m.add(P(disc(hw * .64, .0058, lipC), sx || 0, ly - .0064, 0));
      for (const q of [1, -1]) m.add(P(disc(hw * .42, .0036, lipC), (sx || 0) + q * hw * .3, ly + .0034, 0));
    };
    const line = (R, len, mid, sx) => m.add(arcM(R, .0032, len, mid, lineC, sx || 0, R, .0012));
    if (F.mouth === 'smile') { lips(.021, 0); line(.04, 1.1, -PI / 2); }
    if (F.mouth === 'bigsmile') { lips(.025, 0); line(.036, 1.5, -PI / 2); }
    if (F.mouth === 'small') { lips(.015, 0); line(.03, .8, -PI / 2); }
    if (F.mouth === 'smirk') { lips(.019, 0, .002); line(.04, 1.05, -PI / 2 + .26, -.004); }
    if (F.mouth === 'halfgrin') { lips(.022, 0, .003); line(.036, 1.35, -PI / 2 + .2, -.004); m.add(P(disc(.0045, .0045, lineC), .024, .0058, .001)); }
    if (F.mouth === 'line') { lips(.018, .001); m.add(ftube([[-.018, .0006, .0012], [0, .0002, .0012], [.018, .0006, .0012]], .0032, lineC)); }
    if (F.mouth === 'grin') {
      const o = flat(new T.CircleGeometry(.025, 18, PI, PI), '#4a1518'); o.scale.y = .72; m.add(P(o, 0, .006, .0004));
      m.add(P(flat(new T.PlaneGeometry(.038, .0068), white), 0, .0022, .0009), P(disc(.011, .005, '#c4555a'), 0, -.0078, .0009));
      const lp = []; for (let k = 0; k <= 8; k++) { const a = PI + PI * k / 8; lp.push([Math.cos(a) * .0255, .006 + Math.sin(a) * .0185, .0014]); }
      m.add(ftube(lp, .0032, lipC), ftube([[-.0275, .0062, .0016], [0, .0052, .0016], [.0275, .0062, .0016]], .0028, lipC));
    }
    const fh = cfg.facialHair, hc = cfg.hairColor;
    if (fh === 'stubble') h.add(flat(jawGeo(1.012, beardLine(-.05), .002, 1.78), mix(skin, hc, .6), .34));
    if (fh === 'moustache' || fh === 'short-beard' || fh === 'full-beard') {
      for (const s of [1, -1]) onFaceAdd(h, P(ell(.017, .0062, .006, hc, { th: .4, L: FACE_L }), 0, 0, 0, 0, 0, -s * .3), s * .0145, -.061 * ch, .003);
    }
    if (fh === 'short-beard') h.add(M(jawGeo(1.03, beardLine(-.06), .016, 1.8, .035, .004), hc, { L: FACE_L, th: .6 }));
    if (fh === 'full-beard') h.add(M(jawGeo(1.05, beardLine(-.02), .03, 1.82, .16, .05), hc, { L: FACE_L, th: .7 }));
  }
  function onFaceAdd(h, m, x, y, lift) {
    const g = new T.Group(); g.add(m); onFace(g, x, y, lift); h.add(g); return g;
  }

  function inHand(x, i) { const g = new T.Group(); g.position.set(0, -.055, .012); x.J.hand[i == null ? 1 : i].add(g); return g; }
  const HELD = {
    none: null,
    book: x => {
      const g = inHand(x); x.carry = { sx: -.05, el: -.2, sz: 0 };
      const closed = grp(P(box(.04, .17, .22, C.red, { th: .5 }), 0, -.03, .03), P(box(.03, .15, .212, C.ivory, { line: false }), .004, -.036, .034), P(box(.042, .03, .222, C.gold, { line: false }), 0, .02, .03), P(box(.044, .05, .05, C.gold, { line: false }), -.002, -.03, .03));
      closed.position.x = .03;
      const open = new T.Group();
      for (const s of [1, -1]) {
        open.add(P(box(.15, .2, .012, C.red, { th: .5 }), s * .074, 0, -.004, 0, -s * .22, 0));
        open.add(P(box(.138, .186, .016, C.ivory, { th: .4 }), s * .07, 0, .008, 0, -s * .22, 0));
        for (let k = 0; k < 5; k++) open.add(P(flat(new T.BoxGeometry(.1, .006, .002), '#8a7a5c'), s * .072, .06 - k * .03, .0175 - .0002, 0, -s * .22, 0));
      }
      open.add(P(box(.014, .2, .02, C.gold, { th: .6 }), 0, 0, -.018));
      open.position.set(.1, -.03, .03); open.rotation.z = PI;
      g.add(closed, open); x.bookSwap = { closed, open };
    },
    sword: x => {
      const g = inHand(x); x.carry = { sx: -.25, el: -1.0, sz: -.12 };
      const b = new T.BoxGeometry(.045, .012, .52, 1, 1, 6), p = b.attributes.position;
      for (let i = 0; i < p.count; i++) { const z = p.getZ(i); if (z > .17) p.setX(i, p.getX(i) * Math.max(0, 1 - (z - .17) / .09)); }
      b.computeVertexNormals();
      g.add(P(M(b, C.steel, { rim: '#ffffff' }), 0, 0, .36), P(box(.17, .026, .03, C.gold), 0, 0, .085), P(cyl(.016, .016, .13, C.red, 8), 0, 0, 0, PI / 2), P(sph(.024, C.gold), 0, 0, -.075));
    },
    lantern: x => {
      const g = inHand(x); x.carry = { sx: -.5, el: -.75, sz: -.1 };
      const l = new T.Group(); g.add(l); x.hang.push(l);
      l.add(P(tor(.035, .006, C.gold, TAU, { th: .6 }), 0, -.035, 0), P(cyl(.02, .05, .03, C.gold, 8), 0, -.085, 0), P(flat(new T.CylinderGeometry(.042, .042, .1, 8), C.glow), 0, -.15, 0), P(cyl(.056, .056, .02, C.gold, 8), 0, -.105, 0), P(cyl(.056, .05, .028, C.gold, 8), 0, -.212, 0));
      for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; l.add(P(box(.008, .1, .008, C.ink, { line: false }), Math.sin(a) * .046, -.15, Math.cos(a) * .046)); }
      l.add(P(flat(new T.SphereGeometry(.018, 8, 6), '#fff3c4'), 0, -.16, 0));
    },
    quill: x => {
      const g = inHand(x); x.carry = { sx: -.35, el: -1.25, sz: -.05 };
      g.add(P(feather(.36, .1, '#fbf6ea'), 0, 0, .0, PI / 2 - .15, 0, 0), P(M(new T.ConeGeometry(.007, .05, 6), C.gold, { th: .4 }), 0, 0, -.022, -PI / 2));
    },
    'map-scroll': x => {
      const g = inHand(x); x.carry = { sx: -.15, el: -.85, sz: 0, sy: .3 };
      const m = new T.Group(); m.position.set(.1, -.05, .03); g.add(m);
      m.add(P(box(.26, .2, .006, C.ivory, { th: .7 })), P(cyl(.016, .016, .29, C.ivory, 10), 0, .105, .008, 0, 0, PI / 2), P(cyl(.016, .016, .29, C.ivory, 10), 0, -.105, .008, 0, 0, PI / 2));
      for (const s of [1, -1]) for (const y of [.105, -.105]) m.add(P(sph(.014, C.wood, { th: .6 }), s * .15, y, .008));
      m.add(tube([[-.09, -.05, .006], [-.04, .0, .006], [.0, -.03, .006], [.05, .04, .006]], .004, C.teal, false, { line: false }));
      m.add(P(flat(new T.BoxGeometry(.04, .008, .002), C.red), .07, .045, .005, 0, 0, .78), P(flat(new T.BoxGeometry(.04, .008, .002), C.red), .07, .045, .005, 0, 0, -.78));
      m.add(P(flat(new T.CircleGeometry(.014, 10), C.green), -.06, .05, .0045));
    },
    compass: x => {
      const g = inHand(x); x.carry = { sx: -.45, el: -1.15, sz: 0, sy: .2 };
      const c = new T.Group(); c.position.set(.0, -.02, .045); c.rotation.x = PI / 2; g.add(c);
      c.add(cyl(.062, .058, .028, C.gold, 20), P(flat(new T.CylinderGeometry(.05, .05, .004, 20), C.ivory), 0, .0155, 0));
      c.add(P(flat(new T.ConeGeometry(.012, .042, 4), C.red), 0, .02, -.021, -PI / 2), P(flat(new T.ConeGeometry(.012, .042, 4), C.ink), 0, .02, .021, PI / 2));
      c.add(P(tor(.016, .005, C.gold, TAU, { th: .5 }), 0, 0, -.075, PI / 2));
    },
    spyglass: x => {
      const g = inHand(x); x.carry = { sx: -.3, el: -1.0, sz: -.08 };
      g.add(P(cyl(.03, .03, .16, C.teal, 12), 0, 0, .02, PI / 2), P(cyl(.024, .024, .14, C.gold, 12), 0, 0, .16, PI / 2), P(cyl(.019, .019, .12, C.teal, 12), 0, 0, .28, PI / 2));
      for (const z of [-.06, .095, .225, .34]) g.add(P(tor(z < 0 ? .031 : z > .3 ? .02 : .027, .006, C.gold, TAU, { th: .5 }), 0, 0, z));
    },
    staff: x => {
      const g = inHand(x); x.carry = { sx: -.3, el: -1.27, sz: -.12 };
      const c = new T.Group(), c0 = new T.Group(); g.add(c); c.add(c0); c.userData.len = 1.05; c.userData.top = .7; x.hang.push(c); x.anim.push((t, p, cad, real) => { c0.userData.base = real === 'cheer' ? -.5 : 0; });
      c0.add(P(cyl(.016, .02, 1.64, C.wood, 8), 0, -.21, 0), P(tor(.05, .012, C.gold, PI * 1.5, { th: .7 }), 0, .66, 0, 0, 0, -PI * .25), P(sph(.03, C.teal, { rim: '#ffffff' }), 0, .66, 0), P(cyl(.024, .024, .03, C.gold, 8, { th: .6 }), 0, .58, 0));
    },
  };
  HELD.tome = x => {
    HELD.book(x); const g = x.J.hand[1].children[x.J.hand[1].children.length - 1], red = new T.Color(C.red); g.scale.setScalar(1.42);
    g.traverse(m => { if (m.material && m.material.uniforms && m.material.uniforms.base && m.material.uniforms.base.value.equals(red)) m.material.uniforms.base.value.set(C.plum); });
    x.carry = { sx: -.1, el: -.32, sz: -.04 };
  };
  HELD.books = x => {
    const g = inHand(x); x.carry = { sx: -.32, el: -1.25, sz: 0, sy: .4 };
    [[C.red, .17, .21, 0], [C.teal, .15, .19, .18], [C.gold, .13, .17, -.12]].forEach((b, i) => {
      const k = new T.Group(); k.position.set(.035, .01, .034 + i * .042); k.rotation.z = b[3];
      k.add(box(b[1], b[2], .04, b[0], { th: .5 }), P(box(b[1] - .012, b[2] + .004, .028, C.ivory, { line: false }), .008, 0, 0)); g.add(k);
    });
  };
  HELD.scroll = x => {
    const g = inHand(x); x.carry = { sx: -.28, el: -1, sz: -.1 };
    g.add(P(cyl(.03, .03, .26, C.ivory, 14), 0, 0, .06, PI / 2), P(cyl(.036, .036, .03, C.red, 14, { th: .6 }), 0, 0, .06, PI / 2), P(cyl(.018, .018, .012, C.gold, 10, { th: .5 }), 0, .034, .06));
    for (const z of [-.085, .205]) g.add(P(cyl(.012, .012, .03, C.wood, 8, { th: .5 }), 0, 0, z, PI / 2), P(sph(.018, C.wood, { th: .5 }), 0, 0, z + (z < 0 ? -.018 : .018)));
    g.add(tube([[0, .03, .06], [.02, .0, .04], [.03, -.05, .03]], .006, C.red, false, { th: .5 }));
  };
  HELD.cane = x => {
    const g = inHand(x); x.carry = { sx: -.22, el: -.45, sz: -.1, tap: .32 };
    const c0 = new T.Group(), c = new T.Group(); g.add(c0); c0.add(c); c0.userData.len = .8; c0.userData.top = .05; x.hang.push(c0);
    c.add(P(cyl(.011, .009, .77, C.dark, 8), 0, -.385, 0), P(sph(.027, C.gold, { th: .6 }), 0, .012, 0), P(cyl(.014, .014, .03, C.gold, 8, { th: .5 }), 0, -.02, 0), P(cyl(.011, .011, .03, C.gold, 8, { th: .5 }), 0, -.765, 0));
  };
  HELD.club = x => {
    const g = inHand(x); x.carry = { sx: -.25, el: -1, sz: -.14 };
    g.add(P(cyl(.05, .02, .4, C.wood, 10), 0, 0, .19, PI / 2), P(ell(.05, .05, .034, C.wood), 0, 0, .39), P(cyl(.023, .023, .05, C.leather, 10, { th: .6 }), 0, 0, -.03, PI / 2), P(sph(.026, C.leather, { th: .6 }), 0, 0, -.07));
    for (let i = 0; i < 6; i++) { const a = i * 2.1, z = .24 + (i % 3) * .055; g.add(P(M(new T.ConeGeometry(.012, .026, 5), C.steel, { th: .5 }), Math.sin(a) * .046, Math.cos(a) * .046, z, 0, 0, -a).rotateX(0)); }
  };
  HELD['mini-ship'] = x => {
    const g = inHand(x); x.carry = { sx: -.42, el: -1.12, sz: 0, sy: .42, both: true };
    const b = new T.Group(); b.position.set(.15, -.03, .05); b.rotation.x = PI / 2; b.scale.setScalar(1.75); g.add(b);
    const hg = new T.SphereGeometry(1, 18, 12), hp = hg.attributes.position;
    for (let i = 0; i < hp.count; i++) { const y = hp.getY(i), X = hp.getX(i); hp.setXYZ(i, X * .12 + (X > .6 ? (X - .6) * .03 : 0), Math.min(.32, y) * .07 + (Math.abs(X) > .55 ? (Math.abs(X) - .55) * .05 : 0), hp.getZ(i) * .045 * (1 - .55 * X * X)); }
    hg.computeVertexNormals(); b.add(P(M(hg, C.wood), 0, .035, 0), P(box(.2, .01, .086, mix(C.wood, C.ivory, .45), { line: false }), 0, .054, 0), P(box(.05, .03, .07, C.wood, { th: .5 }), -.085, .07, 0), P(box(.19, .012, .004, C.gold, { line: false }), 0, .04, .043), P(box(.19, .012, .004, C.gold, { line: false }), 0, .04, -.043));
    b.add(P(cyl(.005, .005, .23, C.leather, 6, { th: .4 }), .02, .165, 0), P(cyl(.004, .004, .15, C.leather, 6, { th: .4 }), -.055, .125, 0), tube([[.11, .058, 0], [.185, .085, 0]], .004, C.leather, false, { th: .4 }));
    const sail = (w, h2, px, py) => b.add(P(M(slab(5, 5, (u, v) => [(u - .5) * w * (.8 + .2 * (1 - v)), (v - .5) * h2, .028 * Math.sin(PI * u) * (.5 + .5 * Math.sin(PI * v))], .005), C.ivory, { th: .5 }), px, py, 0, 0, PI / 2 - .3, 0));
    sail(.12, .09, .02, .215); sail(.14, .08, .02, .12); sail(.09, .08, -.055, .145);
    b.add(P(M(slab(2, 4, (u, v) => [.11 + v * .07, .06 + v * .025 + u * .09 * (1 - v), 0], .004), C.ivory, { th: .4 })), P(box(.045, .024, .003, C.red, { th: .4 }), .0, .295, 0));
    for (const z of [.046, -.046]) for (const px of [-.03, .02, .07]) b.add(P(flat(new T.CircleGeometry(.006, 8), C.feat), px, .03, z, 0, z > 0 ? 0 : PI, 0));
  };
  const DBEYT_ART = 'data:image/jpeg;base64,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TI2yWpstE246rFB9q3fib8r/AMArtKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAMPXvBOheJry1vdR0uC41C0Vltr9V2XVuG+95Uy4ePPfawrgfCHw/8O+BPjRcQ+F9OhsvN0OS41nLtJJ5kt3utpAzsSDKy35kI5cxxlydqV61Xkniq08T+HfHk9r4J1OxbVfFMq391FremyXcFhFBHBBJMJI54iI9qoFg5Z5ZGYMqCVkAPW6K5P4eeEtZ8J6ddLr3iq88W6ldTebJd3EKQRpwBtjiXIReM4yetdZQAUUUUAFFFFABRRRQAVySqLr4sSMetjoigf9t52z/6TCutrkomW3+LFyp+/d6JER9Ip5M/+jxQBH8NkaSLxLeP9+6128J+kbCAfpCK7GuN+HBMEvi2wb71nr1wD/21WO5H6TiuyoAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK5fxV4UvtR1nTdd0XUI9O1qwjkt8XMJmtrm3kZGkikQMpzmNCrg5Qg8MrMjdRRQBgeDvEVz4isLoahYppuqWN09nd2scxlRHXDKVcqpZWR0cEqOGrfrj/AAbd58X+PbORfKmTU7e4RCfmkhextlWUD+6XimQH1ib0rsKACiisXxL4y0TwfHbtrGpwWMl0/lWsDtumunxnZDEMvK/+ygJPpQBtUV5L8N/FHij4ieML3xGyXukeDI5bqwsrC/hSCS48p1j84wFTMjNIs+TK0ZVUjTyAS8jetUAFFFFABXF+JGXTvif4Lv5Zdsd1b6ho0cf9+aRYbpfyjsZvzrtK4r4vN/Z3gyXX1+STw7PFrRkC5YQwtuuVX/ae3M8Y/wCulACeHyNH+KfivTRD5cOqW1praTN/y2n2m1nVfZI7azJ/67Cu2riPiDt0PV/DXi4ECPTrg6feuF3H7FdtHG2OcKFnS0lZz92OGT1rt6ACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDnPEngey8QXsWpR3N5o+twRNDDqumyBJ0Rv4WVg0cqg8hJUdQeQAeaq/2D4vhby4PFtpLbjo97o4ec/Vo5Y0/KMV1tFAHISeA72/eUan4w168tZRhrO3khskX/ckgiSdf+/tafh7wRoPhSa4n0rSra0u7kAXF4E3XNxjoZZmy8h92YmtyigDiPha8llaa9oVzkXulaxebvl2q0M8zXVuy/3h5U6IW/vxyDtXb1xHiaFfDvj7QPEUY2QagBoWpsMBdrFntJHPU7Zt0KD1vWrt6ACiiigAqJ41njZW+dG7VLRQB558PtPt9Q8F6v4F1uAX0WjNLoNxDclpBdWJjH2cuzcyF7WSISN0MglHatD4aaxeGxu/Deszy3Gv6A62s89wR5l7bnP2a84Az5qL8xACiVJ0H+rNVfGq/wDCG+KLHxpGgWxeJdL15+my03M0FyxxnbbyO+7lVWO5nkY/uxV3xx4b1CW6tfEnhvy/+El02No1t5n2Q6jbsQXtZTg7clQySAZjcA8o0qSAHYUVh+EvF9h4z06S6svMhlt5mtbyxuk2XNncKAWhmT+FgGVh1DK6OpZGVm3KACuP+IMt/eS6BoNhdSWK6vetFe3dvL5c8VqkMkknlNjIZ2SOLcMMqys6kMoNdhXFfEydtG/4RzxC0hjstH1RJb7bjm3mjktmLE8BI2nSZj2WE0AE/wAHvC4th9gsn0XUVwV1jTJWhv8AcBwzz8tN6kS71b+INVz4fa5f6ppl9Y6w8cut6PePp17LEoVJmCrJFKFBIUyQywyFf4S5XtW1rut2XhvRrzVNRnW1sbSIyzTN0RR1NYXw20y9tdDuNS1S2Nnq+t3cmp3Vs2N0G4KsML4LLvjgSGNipKlo2I4NAHWUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQBxvxieO1+GXiHUZRu/sm2/thB/00tGFyn/AI9CtdlVa7tIdQtZra5ijuLeVTG8bruV1PBUiuXg+E+g28SxRy64kKfdhXxDqHlqOwCefgAdgBgUAdjVa81G106PfdXMVunrK4UfrXMt8IvBs0ZS68OWGpL/ANROP7X/AOjd1S6Z8J/BGiS+Zp3g7w/YSf37XS4Iz+aqKAK918aPh7YzeVc+O/DNvL/cl1i3VvyL08/Frwk6b7bWY9ST10yKS8/9Eq1dXDEkSbUTyx6VJQBwt38VvDd3BJbT6b4iureZSjofCepyxup4KnFsQR7GuI8HfGPSvA15H4V1iPxIuleYtv4e1K98PamGuEKkrZO0kO554lUgM2TKgBy7rKR7jVHWdD07xFpk+narY22pWFwu2a1uolkikHoysCDQBydxofh34kTr4h0PVpLHW7X/AEP+2dIkVLmLblvs86MpVwvmMfJnRtpfcFVsMAax498ORMNR0Kx8XxIBi58PzLZ3Eh9Psty/lqB6/aTn+6K6fRPD1h4ct5YdPg8kTy+dNI7tJLM+1V3SSOSzttRFBYkhVVeigDToA4z/AIWUYeLvwp4ms5P7n9n+f/49Czr+tVtS8Uar4jtbnTbb4fahfW11C8bPrs1tbWMikYKSrvkmCkHH+oYc13lFAHh/hzSbzw34l0jSviXqcl/BbyxJ4YnLu2nu2f3UdxI5LS38ZO0SSkLKFjkiRZfNVPcKp6ppdnrum3FhqNpDe2NzG0U9rcxrJHKhGCrKcgg+hrlI/AOq+Hy3/CL+KLmxtyRt03W421O0iH8RTLpOpxgBfOMa9koA7eiuQa98fW5CDRvDl8O851e4tv8AyH9mk/8AQqZJpvjjWPln1rSvD1u4KummWjXVyno0c8xEYP8AvW7CgDqL2/ttMspru7njtrWFDJJNI+1VUdya5JPi7o2qL/xTtrqfi0su6KTRbNntZh/sXb7LY/8Af2rFn8LPD8d9FqGpQS+I9UikE0d7rcpu2hk/vwo37uA/9cUQe1dfQByVv4n8T38PmQ+DJrH/AKZatqUEcn/kAzL/AOPVDP491XS5tup+CdbitlGZL7TzBewp9I45PPb/AIDCa7OigDhz8cfh7Edl3400PTLkcPZ6nfR2dzEf7skMpV0b2ZQaK7iigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAorA8fQa/P4H1+PwncQWnidrGf+y5rhA8S3Ww+VvB4K79ufbNfPnh/9ofX/AB34u0iPQ9VgGheP7y1m8HCSw2zwWVi6/wBufaN3QkKVjJH3pk9KAPqKivnHwn8cPFur+J/BGlXOlX0FjqPxA8SaDPrMgs/sl1a2n9teRDGqzGZXX7FBktGufKfk556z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';
  let DBEYT = null, ART = 0;
  const DBEYT_IMG = new Image(); DBEYT_IMG.onload = () => { ART++; if (DBEYT) dbeytPaint(); window.dispatchEvent(new Event('avatar-art')); }; DBEYT_IMG.src = DBEYT_ART;
  function dbeytPaint() { const g = DBEYT.image.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 384, 564); g.drawImage(DBEYT_IMG, 0, 0, DBEYT_IMG.width, DBEYT_IMG.height, 0, 0, 384, 564); DBEYT.needsUpdate = true; }
  function dbeytCover() {
    if (DBEYT) return DBEYT;
    const c = document.createElement('canvas'); c.width = 384; c.height = 564; const g = c.getContext('2d');
    g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, 384, 564); g.strokeStyle = '#d9d5cb'; g.lineWidth = 6; g.strokeRect(3, 3, 378, 558);
    g.strokeStyle = '#16181a'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(150, 86);
    for (let i = 0; i <= 60; i++) { const a = i * .55, r = 30 - i * .38; g.lineTo(192 + Math.cos(a) * r * 1.5, 82 + Math.sin(a * 1.3) * r * .8); }
    g.stroke();
    g.fillStyle = '#16181a'; g.textAlign = 'center'; g.font = '800 58px Helvetica Neue, Helvetica, Arial, sans-serif';
    ["DON'T", 'BELIEVE', 'EVERYTHING', 'YOU THINK'].forEach((w, i) => g.fillText(w, 192, 196 + i * 66, 340));
    g.font = '500 19px Helvetica Neue, Helvetica, Arial, sans-serif'; g.fillStyle = '#4a4d50';
    g.fillText('Why your thinking is the beginning', 192, 444, 340); g.fillText('and end of suffering', 192, 468, 340);
    g.font = '700 26px Helvetica Neue, Helvetica, Arial, sans-serif'; g.fillStyle = '#16181a'; g.fillText('JOSEPH NGUYEN', 192, 528, 340);
    DBEYT = new T.CanvasTexture(c); DBEYT.anisotropy = 4;
    if (ART) dbeytPaint();
    return DBEYT;
  }
  HELD.dbeyt = x => {
    const g = inHand(x); x.carry = { sx: -.5, el: -1.1, sz: 0, sy: .42, both: true };
    const b = new T.Group(); b.position.set(.15, -.03, .07); b.rotation.set(PI / 2, 0, .27, 'XYZ'); g.add(b);
    const turn = new T.Group(); b.add(turn); x.cover = turn;
    turn.add(P(box(.226, .362, .034, '#f6f3ea', { th: .5 }), 0, .125, 0));
    turn.add(P(new T.Mesh(new T.PlaneGeometry(.22, .352), new T.MeshBasicMaterial({ map: dbeytCover() })), 0, .125, .0176));
  };
  HELD['dragon-egg'] = x => {
    const g = inHand(x); x.carry = { sx: -.4, el: -1.2, sz: 0, sy: .45, both: true };
    const e = new T.Group(); e.position.set(.16, -.035, .095); e.rotation.x = PI / 2; g.add(e);
    const eg = new T.SphereGeometry(1, 18, 14), ep = eg.attributes.position;
    for (let i = 0; i < ep.count; i++) { const y = ep.getY(i), k = y > 0 ? 1 - .22 * y * y : 1; ep.setXYZ(i, ep.getX(i) * .078 * k, y * .1, ep.getZ(i) * .078 * k); }
    eg.computeVertexNormals(); e.add(M(eg, C.green, { rim: C.glow }));
    for (let i = 0; i < 14; i++) { const uy = .75 - i / 13 * 1.4, r = Math.sqrt(1 - uy * uy), a = i * 2.4, k = uy > 0 ? 1 - .22 * uy * uy : 1; e.add(P(ell(.014, .011, .014, i % 3 ? C.gold : C.glow, { th: .35 }), Math.sin(a) * r * .078 * k, uy * .1, Math.cos(a) * r * .078 * k)); }
    e.add(flat(new T.SphereGeometry(.12, 12, 10), C.glow, .1));
    x.anim.push((t, pose, cad) => { const u = pose === 'walk' ? t * cad * 2 : t * 2.2; e.rotation.z = Math.sin(u) * .06; });
  };
  const EXTRAS = {
    none: null,
    glasses: x => {
      const h = x.J.head, z = faceZ(.046, .006) + .014;
      for (const s of [1, -1]) {
        h.add(P(flat(new T.TorusGeometry(.027, .0036, 5, 18), C.feat), s * .046, HD.cy + .004, z, 0, s * .2, 0));
        const k = 1 + x.hairVol * .6, a = headPt(s * .93, .07, .37, 1.035 * k), b = headPt(s * .985, .03, -.05, 1.06 * k);
        h.add(ftube([[s * .072, HD.cy + .006, z - .002], [a[0], a[1], Math.min(a[2], z - .012)], [b[0], b[1], b[2]]], .0028, C.feat));
      }
      h.add(P(flat(new T.BoxGeometry(.032, .005, .004), C.feat), 0, HD.cy + .008, z + .004));
    },
    'wire-glasses': x => {
      const h = x.J.head, z = faceZ(.046, .006) + .014, col = '#b8935a';
      for (const s of [1, -1]) {
        h.add(P(flat(new T.TorusGeometry(.031, .0022, 5, 24), col), s * .047, HD.cy + .004, z, 0, s * .2, 0));
        h.add(P(flat(new T.CircleGeometry(.03, 20), '#ffffff', .1), s * .047, HD.cy + .004, z - .001, 0, s * .2, 0));
        const k = 1 + x.hairVol * .6, a = headPt(s * .93, .07, .37, 1.035 * k), b = headPt(s * .985, .03, -.05, 1.06 * k);
        h.add(ftube([[s * .078, HD.cy + .006, z - .002], [a[0], a[1], Math.min(a[2], z - .012)], [b[0], b[1], b[2]]], .0018, col));
      }
      h.add(P(flat(new T.BoxGeometry(.03, .0028, .003), col), 0, HD.cy + .01, z + .004));
    },
    scarf: x => {
      const m = tor(.078, .032, C.red); m.scale.set(1, .95, .75); x.T(P(m, 0, .472, .004, PI / 2));
      { const m = x.tw(.2, .45, v => .1 + .04 * v, v => .3 + .1 * v, x.tg + .014, C.red, .014), pv = new T.Group(); pv.position.set(.1, .45, 0); m.position.set(-.1, -.45, 0); m.parent.add(pv); pv.add(m); x.sway.push({ p: pv, ax: 'z', k: 1.6 }); }
      x.tw(.2, .225, .1, .3, x.tg + .018, C.ivory, .012, { th: .6 });
      const p = x.pt(.445, .22, x.tg + .022); x.T(P(sph(.03, C.red, { th: .7 }), p[0], p[1], p[2]));
    },
    'shoulder-bag': x => {
      const pts = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; pts.push(x.pt(.18 - .245 * Math.sin(a), a, x.tg + .011)); }
      x.T(tube(pts, .011, C.leather, true, { th: .7 }));
      const a = .95, p = x.pt(-.09, a, x.tg + .04), b = new T.Group(); b.position.set(p[0], p[1], p[2]); b.rotation.y = a; x.T(b);
      b.add(box(.15, .13, .055, C.wood), P(box(.154, .07, .06, C.leather, { th: .7 }), 0, .034, .002), P(box(.03, .03, .012, C.gold, { th: .6 }), 0, .0, .034));
    },
    medal: x => {
      const a = .42, y = .27, p = x.pt(y, a, x.tg + .012), g = new T.Group(); g.position.set(p[0], p[1], p[2]); g.rotation.y = a * .8; x.T(g);
      g.add(P(box(.03, .05, .006, C.red, { th: .6 }), 0, .03, 0), P(cyl(.027, .027, .01, C.gold, 14, { th: .7 }), 0, -.012, .004, PI / 2), P(flat(new T.CylinderGeometry(.013, .013, .012, 5), shade(C.gold, .25)), 0, -.012, .005, PI / 2));
    },
    sash: x => {
      x.tb(-.055, .05, x.tg + .009, C.red);
      const a = .95, k = x.pt(-.002, a, x.tg + .026), rad = p => Math.hypot(p[0], p[2]);
      x.T(P(ell(.034, .03, .026, C.red, { th: .7 }), k[0], k[1], k[2], 0, a, 0));
      for (const [da, len, w, tilt] of [[-.07, .2, .046, .1], [.1, .16, .04, -.12]]) {
        const lo = x.pt(-.09, a + da, x.tg + .03), top = x.pt(-.002, a + da, x.tg + .022), g = new T.Group();
        const ln = Math.atan2(Math.max(0, rad(lo) - rad(top)) + .006, .088), L1 = .088 / Math.cos(ln), L2 = Math.max(.03, len - L1), g2 = new T.Group();
        g.position.set(top[0], top[1], top[2]); g.rotation.set(-ln, a + da, tilt * .3, 'YXZ'); x.T(g);
        g.add(P(box(w, L1 + .01, .012, C.red, { th: .7 }), 0, -L1 / 2, .007)); g2.position.set(0, -L1, .007); g2.rotation.set(ln * .85, 0, tilt); g.add(g2);
        g2.add(P(box(w, L2, .012, C.red, { th: .7 }), 0, -L2 / 2, 0), P(box(w + .003, .02, .015, C.gold, { th: .6 }), 0, -L2 + .008, 0));
      }
    },
    eyepatch: x => {
      const h = x.J.head, pts = [];
      for (let i = 0; i < 24; i++) { const ph = i / 24 * TAU, uy = .2 + .26 * Math.sin(ph + .25), r = Math.sqrt(1 - uy * uy); pts.push(headPt(Math.sin(ph) * r, uy, Math.cos(ph) * r, 1.085 * (1 + x.hairVol * .5))); }
      const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2])), true); h.add(flat(new T.TubeGeometry(c, 60, .0042, 5, true), C.feat));
      const e = onFace(flat(new T.SphereGeometry(1, 14, 10), C.feat), -.045, .004, .004); e.scale.set(.03, .032, .009); h.add(e);
    },
    'legend-cape': x => {
      drape(x, .78, C.plum, C.gold, true); mantle(x, C.gold, .05);
      const p = x.pt(.4, 0, x.tg + .034); x.T(P(cyl(.028, .028, .014, C.gold, 12, { th: .6 }), p[0], p[1], p[2], PI / 2)); x.T(P(sph(.014, C.red, { th: .4 }), p[0], p[1], p[2] + .008));
      for (const s of [1, -1]) x.T(P(sph(.022, C.gold, { th: .5 }), s * (x.D.shW - x.D.armA * .5), .43, .02));
    },
    cape: x => {
      drape(x, .46, C.red, C.gold, false); mantle(x, C.red, .0);
      const p = x.pt(.415, 0, x.tg + .03); x.T(P(cyl(.02, .02, .012, C.gold, 12, { th: .6 }), p[0], p[1], p[2], PI / 2));
    },
  };

  const EC = { soot: '#2a2522', sootL: '#3d3530', gold: '#d9a441', brass: '#b8873a', ember: '#ff8a3a', hot: '#ffd27a' };
  function emberLantern(g, k) {
    g.add(P(tor(.03 * k, .005 * k, EC.brass, TAU, { th: .6 }), 0, -.03 * k, 0), P(cyl(.018 * k, .046 * k, .028 * k, EC.soot, 8), 0, -.074 * k, 0), P(flat(new T.CylinderGeometry(.038 * k, .038 * k, .085 * k, 8), EC.ember), 0, -.13 * k, 0));
    g.add(P(cyl(.05 * k, .05 * k, .016 * k, EC.brass, 8), 0, -.092 * k, 0), P(cyl(.05 * k, .044 * k, .024 * k, EC.soot, 8), 0, -.182 * k, 0), P(flat(new T.SphereGeometry(.016 * k, 8, 6), EC.hot), 0, -.135 * k, 0));
    for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; g.add(P(box(.007 * k, .086 * k, .007 * k, EC.soot, { line: false }), Math.sin(a) * .041 * k, -.13 * k, Math.cos(a) * .041 * k)); }
    g.add(P(glowBall(.06 * k, .16), 0, -.13 * k, 0));
  }
  function burnerMask(x) {
    const h = x.J.head, sh = new T.Shape();
    sh.moveTo(-.112, .03); sh.quadraticCurveTo(-.1, .062, -.05, .056); sh.quadraticCurveTo(-.012, .052, 0, .04); sh.quadraticCurveTo(.012, .052, .05, .056); sh.quadraticCurveTo(.1, .062, .112, .03);
    sh.quadraticCurveTo(.1, -.026, .062, -.034); sh.quadraticCurveTo(.03, -.036, .014, -.012); sh.lineTo(-.014, -.012); sh.quadraticCurveTo(-.03, -.036, -.062, -.034); sh.quadraticCurveTo(-.1, -.026, -.112, .03);
    for (const s of [1, -1]) { const e = new T.Path(); e.absellipse(s * .046, .006, .025, .017, 0, TAU, false, s * -.12); sh.holes.push(e); }
    const g = new T.ExtrudeGeometry(sh, { depth: .007, bevelEnabled: false, curveSegments: 14 }), pa = g.attributes.position;
    for (let i = 0; i < pa.count; i++) { const px = pa.getX(i), py = pa.getY(i), pz = pa.getZ(i); pa.setXYZ(i, px * 1.04, HD.cy + py, faceZ(px, py) + .012 + pz * .8); }
    g.computeVertexNormals(); h.add(M(g, EC.brass, { th: .7 }));
    const soot = onFace(flat(new T.CircleGeometry(1, 14), EC.sootL), .07, -.018, .0205); soot.scale.set(.022, .012, 1); h.add(soot);
    for (const s of [1, -1]) {
      const e = onFace(flat(new T.RingGeometry(.84, 1, 22), EC.ember), s * .046, .006, .0205); e.scale.set(.027, .019, 1); h.add(e);
    }
    const pts = []; for (let i = 0; i < 24; i++) { const ph = i / 24 * TAU, uy = .12, r = Math.sqrt(1 - uy * uy); pts.push(headPt(Math.sin(ph) * r, uy, Math.cos(ph) * r, 1.075 * (1 + x.hairVol * .5))); }
    h.add(flat(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2])), true), 48, .0045, 5, true), EC.soot));
  }
  const EMBER_WEAR = {
    none: null,
    'ember-lantern': x => {
      x.tb(-.06, -.025, x.tg + .007, EC.soot); { const b = x.pt(-.043, 0, x.tg + .012); x.T(P(box(.036, .036, .01, EC.gold, { th: .7 }), b[0], b[1], b[2])); }
      const p = x.pt(-.05, 1.25, x.tg + .045), h = new T.Group(); h.position.set(p[0], p[1], p[2]); x.T(h); x.hang.push(h); emberLantern(h, 1.05);
    },
    'soot-gold-cloak': x => {
      drape(x, .66, EC.soot, EC.gold, true); mantle(x, EC.gold, .04);
      const p = x.pt(.41, 0, x.tg + .034); x.T(P(cyl(.024, .024, .012, EC.gold, 12, { th: .6 }), p[0], p[1], p[2], PI / 2)); x.T(P(sph(.012, EC.ember, { th: .4 }), p[0], p[1], p[2] + .008));
      for (const s of [1, -1]) x.T(P(sph(.016, EC.gold, { th: .5 }), s * (x.D.shW - x.D.armA * .5), .43, .02));
    },
    'burner-mask': x => burnerMask(x),
  };
  function familiar() {
    const g = new T.Group(), body = new T.Group(); body.scale.setScalar(1.7); g.add(body);
    const coverG = new T.BoxGeometry(.11, .008, .15), pageG = new T.BoxGeometry(.1, .016, .14), hinges = [], pages = [];
    body.add(P(cyl(.01, .01, .15, EC.soot, 8), 0, 0, 0, PI / 2));
    for (const s of [1, -1]) {
      const h = new T.Group(); body.add(h); h.add(P(M(coverG, '#7a2a1e', { th: .7 }), s * .056, 0, 0), P(box(.012, .01, .15, EC.gold, { th: .5 }), s * .108, 0, 0)); hinges.push(h);
      const q = new T.Group(); body.add(q); q.add(P(M(pageG, C.ivory, { th: .45 }), s * .05, -.01, 0)); pages.push(q);
    }
    for (const s of [1, -1]) body.add(P(disc(.009, .009, EC.hot), s * .014, .006, .076));
    const tail = new T.Group(); tail.position.set(0, -.006, -.07); body.add(tail); tail.add(P(box(.012, .004, .09, C.red, { line: false }), 0, 0, -.045));
    let t = Math.random() * 6, beat = 1;
    return {
      group: g,
      setPose() {},
      setBeat(v) { beat = clamp(+v || 0, 0, 2); },
      update(dt) {
        t += clamp(+dt || 0, 0, .25); const f = Math.sin(t * (5 + beat * 5)), a = .62 + .45 * f * Math.min(1, .35 + beat * .65);
        hinges[0].rotation.z = a; hinges[1].rotation.z = -a; pages[0].rotation.z = a * .55; pages[1].rotation.z = -a * .55;
        body.position.y = Math.sin(t * 2.3) * .03 - f * .01; body.rotation.x = -.18 + Math.sin(t * 1.3) * .05; tail.rotation.x = Math.sin(t * 3.1) * .25;
      },
    };
  }

  const shoulder = x => [x.D.shX * .74, SH_Y + x.D.armA * .7 + x.tg + .028, -.005];
  function wingGeo() {
    const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(.2, .11); sh.lineTo(.17, -.01); sh.lineTo(.115, .012); sh.lineTo(.1, -.055); sh.lineTo(.05, -.02); sh.lineTo(.02, -.05); sh.lineTo(0, 0);
    return new T.ExtrudeGeometry(sh, { depth: .008, bevelEnabled: false });
  }
  const glowBall = (r, op) => flat(new T.SphereGeometry(r, 14, 10), C.glow, op);
  function furBall(rx, ry, rz, col, amp, fq, o) {
    const g = new T.SphereGeometry(1, 24, 18), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const ux = p.getX(i), uy = p.getY(i), uz = p.getZ(i), k = 1 + amp * (Math.sin(ux * fq + 1.3) * Math.sin(uy * fq * 1.2 + .7) * Math.sin(uz * fq * .9 + 2.1) + .5 * Math.sin((ux + uz) * fq * 1.9) * Math.sin(uy * fq * 2.1 + 1));
      p.setXYZ(i, ux * rx * k, uy * ry * k, uz * rz * k);
    }
    g.computeVertexNormals(); return M(g, col, o);
  }
  function quadruped(x, o) {
    const g = new T.Group(); g.position.set(x.D.hipRx + (o.dx || .44), .014, .08); g.scale.setScalar(o.k); x.compQuad = true; x.compTop = o.k * (o.h + o.r * (o.long ? 2.5 : 1.25) + o.hr * 1.25) + .02; const gx0 = g.position.x; x.anim.push(() => { g.position.x = gx0 + (x.compShift || 0); }); x.root.add(g);
    const body = new T.Group(); body.position.y = o.h; g.add(body);
    const sn = o.snout || 1, sw = o.snoutW || 1, fur = o.fur, fa = o.furAmp || .07, fq = o.furFq || 8, ro = o.rim ? { rim: o.rim } : {}, fo = Object.assign({ th: .7 }, ro);
    if (o.sight) {
      body.add(P(ell(o.r, o.r * 1.55, o.len * .56, o.col, ro), 0, -o.r * .3, o.len * .42, .14), P(ell(o.r * .62, o.r * .7, o.len * .62, o.col, ro), 0, o.r * .28, -o.len * .4, -.22), P(ell(o.r * .78, o.r * .95, o.len * .5, o.col, { line: false }), 0, o.r * .12, 0, -.12));
      body.add(P(ell(o.r * .7, o.r * .5, o.len * .4, o.patch, { line: false }), 0, o.r * .55, -o.len * .3, -.22), P(furBall(o.r * .62, o.r * 1.2, o.r * .5, o.belly, .1, 9, { th: .5 }), 0, -o.r * .5, o.len * .82, .25));
    } else {
      body.add(ell(o.r, o.r * 1.02, o.len, o.col, ro), P(ell(o.r * .78, o.r * .7, o.len * .62, o.belly, { line: false }), 0, -o.r * .42, .012), P(ell(o.r * .7, o.r * .8, o.r * .7, o.chest || o.belly, { line: false }), 0, -o.r * .1, o.len * .68));
      if (fur) body.add(furBall(o.r * 1.22, o.r * 1.2, o.len * 1.1, fur, fa, fq, fo));
    }
    const head = new T.Group(); head.position.set(0, o.r * (o.long ? 2.15 : 1.25), o.len * (o.long ? 1.38 : 1)); body.add(head);
    if (o.long) body.add(P(ell(o.r * .46, o.r * 1.5, o.r * .5, o.col, ro), 0, o.r * 1.1, o.len * .98, .95));
    else body.add(P(ell(o.r * .62, o.r * .8, o.r * .7, o.headCol || o.col, { th: .6 }), 0, o.r * .62, o.len * .78, .7));
    if (o.mane) { body.add(P(furBall(o.r * 1.02, o.r * 1.08, o.r * .66, o.mane, .12, 9, fo), 0, o.r * .55, o.len * .82, .5)); }
    const sz = o.hr * (.62 + .25 * sn);
    if (o.long) {
      head.add(ell(o.hr * .7, o.hr * .74, o.hr * 1.05, o.col, ro), P(ell(o.hr * .36, o.hr * .4, o.hr * 1.3, o.col, { th: .6 }), 0, -o.hr * .16, o.hr * 1.5, .16), P(ell(o.hr * .3, o.hr * .2, o.hr * .5, o.col, { line: false }), 0, o.hr * .16, o.hr * 1.3, .3), P(sph(o.hr * .17, C.feat, { line: false }), 0, -o.hr * .36, o.hr * 2.72), P(ell(o.hr * .5, o.hr * .4, o.hr * .6, o.patch, { line: false }), o.hr * .3, o.hr * .3, -o.hr * .3));
    } else {
      head.add(ell(o.hr, o.hr * .93, o.hr * .95, o.headCol || o.col, ro));
      if (o.beak) head.add(P(M(new T.ConeGeometry(o.hr * .3, o.hr * .9, 8), o.beak, { th: .5, rim: '#ffffff' }), 0, -o.hr * .12, o.hr * 1.18, PI / 2 + .45), P(sph(o.hr * .16, o.beak, { th: .4 }), 0, -o.hr * .5, o.hr * 1.42));
      else head.add(P(ell(o.hr * .52 * sw, o.hr * .42 * sw, o.hr * .62 * sn, o.muzzle || o.belly, { th: .5 }), 0, -o.hr * .3, sz), P(sph(o.hr * .17, C.feat, { line: false }), 0, -o.hr * .16, sz + o.hr * .56 * sn));
      if (fur && !o.cat) head.add(o.sleekHead ? P(furBall(o.hr * 1.26, o.hr * .96, o.hr * .72, fur, fa, fq, fo), 0, -o.hr * .22, -o.hr * .3) : P(furBall(o.hr * 1.16, o.hr * 1.12, o.hr * .84, fur, fa, fq, fo), 0, o.hr * .1, -o.hr * .22));
    }
    if (o.mask) head.add(P(ell(o.hr * .7, o.hr * .62, o.hr * .5, o.mask, { line: false }), 0, -o.hr * .12, o.hr * .56), P(ell(o.hr * .2, o.hr * .5, o.hr * .3, o.col, { line: false }), 0, o.hr * .42, o.hr * .78));
    if (o.smile) head.add(P(flat(new T.TorusGeometry(o.hr * .22, o.hr * .04, 4, 10, PI), C.feat), 0, -o.hr * .34, sz + o.hr * .4 * sn, 0, 0, PI));
    for (const s of [1, -1]) {
      const ez = o.long ? o.hr * .7 : o.hr * .84, ex = o.long ? o.hr * .5 : o.hr * .43;
      head.add(P(flat(new T.SphereGeometry(o.hr * .135, 8, 6), o.eye || C.feat), s * ex, o.hr * .2, ez), P(flat(new T.SphereGeometry(o.hr * .05, 6, 5), '#ffffff'), s * ex * .94, o.hr * .26, ez + o.hr * .12));
      if (o.eye && o.eye !== C.feat) head.add(P(flat(new T.SphereGeometry(o.hr * .06, 6, 5), C.feat), s * ex * 1.02, o.hr * .2, ez + o.hr * .105));
      if (o.round) head.add(P(sph(o.hr * .34, o.col, { th: .6 }), s * o.hr * .7, o.hr * .8, -o.hr * .05), P(flat(new T.SphereGeometry(o.hr * .17, 8, 6), o.muzzle), s * o.hr * .7, o.hr * .8, o.hr * .2));
      else if (o.point) head.add(P(M(new T.ConeGeometry(o.hr * .36, o.hr * (o.fox ? .9 : .72), 4), o.ear || o.col, { th: .6 }), s * o.hr * .55, o.hr * .98, -o.hr * .05, 0, PI / 4, -s * .25));
      else if (o.long) head.add(P(ell(o.hr * .16, o.hr * .2, o.hr * .42, o.patch, { th: .5 }), s * o.hr * .6, o.hr * .36, -o.hr * .7, .3, 0, 0));
      else head.add(P(fur ? furBall(o.hr * .3, o.hr * .74, o.hr * .46, o.ear, fa, fq, fo) : ell(o.hr * .27, o.hr * .72, o.hr * .44, o.ear, { th: .6 }), s * o.hr * .98, -o.hr * .05, -o.hr * .05, 0, 0, s * .22));
      if (fur && o.cat) head.add(P(M(new T.ConeGeometry(o.hr * .3, o.hr * .6, 4), fur, { th: .5 }), s * o.hr * .95, -o.hr * .25, o.hr * .2, 0, 0, -s * 1.9));
    }
    if (o.beard) head.add(P(furBall(o.hr * .56, o.hr * .66, o.hr * .5, o.beard, .12, 9, { th: .6 }), 0, -o.hr * .74, sz + o.hr * .1), P(furBall(o.hr * .66, o.hr * .26, o.hr * .4, o.beard, .1, 9, { th: .5 }), 0, -o.hr * .2, sz + o.hr * .3), P(furBall(o.hr * .62, o.hr * .3, o.hr * .44, o.col, .12, 9, fo), -o.hr * .34, o.hr * .36, o.hr * .76, .3));
    if (o.ruff) body.add(P(furBall(o.r * 1.12, o.r * 1.16, o.r * .62, fur, fa * 1.3, fq, fo), 0, o.r * .28, o.len * .76, .45));
    if (o.collar) body.add(P(tor(o.hr * .74, o.hr * .14, o.collar, TAU, { th: .5 }), 0, o.r * .78, o.len * .82, 1.0), P(sph(o.hr * .15, C.gold, { th: .4 }), 0, o.r * .3, o.len * 1.02));
    const tail = new T.Group(); tail.position.set(0, o.r * .5, -o.len * .92); body.add(tail);
    if (o.tail === 'cat') tail.add(tube([[0, 0, 0], [0, .05, -.05], [0, .14, -.06], [0, .2, -.02], [0, .22, .03]], o.r * (fur ? .42 : .22), fur || o.col));
    else if (o.tail === 'bush') tail.add(P(M(limb(o.r * .3, o.r * .62, o.len * 1.25, { seg: 8, bulge: o.r * .25 }), o.col), 0, 0, 0, 1.9), P(ell(o.r * .56, o.r * .56, o.r * .62, o.belly, { th: .6 }), 0, o.len * .42, -o.len * 1.2));
    else if (o.tail === 'curl') tail.add(tube([[0, 0, 0], [0, o.r * .9, -o.r * .5], [0, o.r * 1.5, -o.r * .1], [0, o.r * 1.35, o.r * .7], [0, o.r * .75, o.r * .75]], o.r * .34, fur || o.col), fur ? P(furBall(o.r * .62, o.r * .7, o.r * .9, fur, fa * 1.4, fq, fo), 0, o.r * 1.2, o.r * .35) : P(sph(o.r * .46, o.tip || o.col, { th: .5 }), 0, o.r * .7, o.r * .75));
    else if (o.tail === 'feather') tail.add(tube([[0, 0, 0], [0, -o.r * 1.2, -o.r * .8], [0, -o.r * 3, -o.r * 1.1], [0, -o.r * 4, -o.r * .5]], o.r * .17, o.col), P(furBall(o.r * .12, o.r * 1.5, o.r * .55, o.belly, .14, 9, { th: .4 }), 0, -o.r * 2.4, -o.r * 1.35, -.12));
    else if (o.tail === 'tuft') { const L = o.len * 1.15; tail.add(P(M(limb(o.r * .2, o.r * .13, L, { seg: 8 }), o.col, ro), 0, 0, 0, 2.3), P(furBall(o.r * .3, o.r * .42, o.r * .3, o.tuft || o.col, .14, 9, { th: .5 }), 0, -L * Math.cos(2.3), -L * Math.sin(2.3))); }
    else if (o.tail !== 'none') tail.add(fur ? P(furBall(o.r * .36, o.r * .36, o.len * .5, fur, fa, fq, fo), 0, o.len * .34, -o.len * .3, -.8) : P(M(limb(o.r * .26, o.r * .12, o.len * .9, { seg: 8 }), o.col), 0, 0, 0, 2.3));
    else tail.add(P(sph(o.r * .3, o.col, { th: .5 }), 0, -o.r * .1, -o.r * .1));
    const legs = [], ll = o.h - o.r * .35, lr = o.legR || .36;
    for (const z of [1, -1]) for (const s of [1, -1]) {
      if (o.sight) {
        const fr = z > 0, a0 = fr ? -.1 : .42, b0 = fr ? .16 : -.86, top = fr ? -o.r * .7 : o.r * .1, L = o.h + top, U = L * (fr ? .52 : .5), Lw = (L - U * Math.cos(a0) - o.r * .16) / Math.cos(a0 + b0);
        const l = new T.Group(); l.position.set(s * o.r * (fr ? .5 : .46), top, fr ? o.len * .56 : -o.len * .62); body.add(l);
        const kn = new T.Group(); kn.position.y = -U; l.add(kn);
        l.add(M(limb(o.r * (fr ? .34 : .5), o.r * .2, U, { seg: 8, bulge: o.r * (fr ? .04 : .1) }), o.col, ro), P(furBall(o.r * .09, U * .42, o.r * .3, o.belly, .16, 9, { th: .4 }), 0, -U * .55, -o.r * (fr ? .3 : .42)));
        kn.add(M(limb(o.r * .19, o.r * .13, Lw, { seg: 8 }), o.col, ro), P(furBall(o.r * .07, Lw * .36, o.r * .22, o.belly, .16, 9, { th: .4 }), 0, -Lw * .45, -o.r * .2), P(ell(o.r * .2, o.r * .14, o.r * .34, o.paw || o.belly, { th: .5 }), 0, -Lw - o.r * .04, o.r * .14, -(a0 + b0)));
        legs.push({ l, kn, a0, b0, front: fr, ph: (z > 0) === (s > 0) ? 0 : PI }); continue;
      }
      const l = new T.Group(); l.position.set(s * o.r * .55, -o.r * .35, z * o.len * .62); body.add(l);
      l.add(M(limb(o.r * lr, o.r * lr * .78, ll - o.r * .28, { seg: 8 }), o.col, ro), P(ell(o.r * lr, o.r * .22, o.r * lr * 1.3, o.paw || o.belly, { th: .6 }), 0, -ll + o.r * .2, o.r * .12));
      if (fur && !o.cat) l.add(P(furBall(o.r * (lr + .13), ll * .44, o.r * (lr + .15), fur, fa, fq, fo), 0, -ll * .36, 0));
      legs.push({ l, front: z > 0, ph: (z > 0) === (s > 0) ? 0 : PI });
    }
    if (o.glow) body.add(glowBall(o.len * 1.9, .1), P(glowBall(o.hr * 1.5, .12), 0, o.r * 1.25, o.len));
    if (o.mane) head.add(P(furBall(o.hr * 1.22, o.hr * 1.18, o.hr * .62, o.mane, .12, 9, fo), 0, o.hr * .02, -o.hr * .32));
    if (o.post) o.post(body, head, tail);
    x.anim.push((t, pose, cad) => {
      const w = pose === 'walk', p = t * cad * 2, up = o.bear && !w ? sstep(.55, .8, Math.sin(t * .55)) : 0;
      for (const q of legs) {
        if (q.kn) { const sp = Math.sin(p + q.ph), lift = Math.max(0, Math.cos(p + q.ph)); q.l.rotation.x = q.a0 + (w ? sp * .5 - lift * (q.front ? .25 : 0) : 0); q.kn.rotation.x = q.b0 + (w ? lift * (q.front ? .95 : -.55) + (q.front ? 0 : Math.max(0, sp) * .35) : 0); }
        else q.l.rotation.x = w ? Math.sin(p + q.ph) * (o.gait || .6) : up * (q.front ? -.5 : 1.25);
      }
      body.position.y = o.h + (w ? Math.abs(Math.sin(p)) * .012 : Math.sin(t * 2.2) * .003) + up * o.len * .62; body.position.z = -up * o.len * .5; body.rotation.x = w ? Math.sin(p * 2) * .03 : -up * 1.25;
      head.rotation.set((w ? Math.sin(p) * .06 : Math.sin(t * .9) * .1 - .05) + up * 1.0 + (o.long ? .18 : 0), w ? 0 : (-.5 + Math.sin(t * .6) * .25) * (1 - up) * (o.long ? .5 : 1), w ? 0 : Math.sin(t * .45) * .12);
      if (o.tail === 'cat') { tail.rotation.z = Math.sin(w ? p * .5 : t * 2.4) * .35; tail.rotation.x = w ? -.2 : 0; } else tail.rotation.y = Math.sin(w ? p * 2 : t * 9) * (o.tail === 'bush' || o.tail === 'curl' || o.tail === 'feather' ? .2 : .55);
      const r = x.petRoll || 0, hz = Math.min(1, x.petHeat || 0);
      if (hz > 0) { tail.rotation.y = Math.sin(t * (9 + 16 * hz)) * .65; body.position.y += Math.abs(Math.sin(t * 9)) * .02 * hz * (1 - r); }
      g.rotation.z = r * 2.9; g.rotation.y = r * Math.sin(t * 6) * .16; g.position.y = .014 + r * o.k * (o.h * .97 + o.r * 1.15);
      if (r > .001) {
        for (const q of legs) { const kick = Math.sin(t * 15 + q.ph * 1.3 + (q.front ? .8 : 0)) * .8; if (q.kn) { q.l.rotation.x = q.a0 * (1 - r) + kick * r; q.kn.rotation.x = q.b0 * (1 - r) + Math.max(0, kick) * .9 * r; } else q.l.rotation.x = q.l.rotation.x * (1 - r) + kick * r; }
        head.rotation.x += r * .35; head.rotation.z += r * Math.sin(t * 5) * .3; tail.rotation.y = Math.sin(t * 20) * .7;
      }
    });
  }
  function parrotLike(x, glow) {
    const sp = shoulder(x), g = new T.Group(); g.position.set(sp[0], sp[1], sp[2]); g.rotation.y = -.35; x.T(g);
    const hd = new T.Group(); hd.position.set(0, .13, .012); g.add(hd);
    g.add(P(ell(.04, .06, .046, C.green), 0, .06, 0, .2));
    hd.add(sph(.035, C.green), P(ell(.03, .02, .012, C.ivory, { line: false }), 0, .004, .026), P(M(new T.ConeGeometry(.016, .04, 6), C.gold, { th: .6 }), 0, -.008, .042, 2.2), P(ell(.02, .016, .03, C.red, { th: .6 }), 0, .034, -.014));
    const wings = [];
    for (const s of [1, -1]) {
      hd.add(P(flat(new T.SphereGeometry(.006, 6, 5), C.feat), s * .02, .012, .028));
      const w = new T.Group(); w.position.set(s * .034, .09, -.004); w.add(P(ell(.012, .05, .034, C.teal, { th: .7 }), s * .004, -.034, 0, .35)); g.add(w); wings.push({ w, s });
      g.add(P(cyl(.006, .006, .03, C.gold, 5, { line: false }), s * .014, .008, .012));
    }
    g.add(P(box(.03, .13, .012, C.red, { th: .7 }), 0, -.01, -.058, .5));
    if (glow) g.add(P(glowBall(.13, .13), 0, .08, 0), P(glowBall(.075, .16), 0, .09, 0));
    x.anim.push((t, pose, cad) => {
      const w = pose === 'walk', u = w ? t * cad : t; hd.rotation.set(Math.sin(w ? u : t * 3.1) * .12, Math.sin(w ? u : t * 1.3) * (w ? .2 : .5), Math.sin(w ? u * 2 : t * 2.2) * .1); g.position.y = sp[1] + (w ? Math.abs(Math.sin(u)) * .008 : 0);
      const f = w ? .5 + .5 * Math.sin(u * 3) : Math.max(0, Math.sin(t * 1.1) - .8) * 4; for (const q of wings) q.w.rotation.z = q.s * f * .9;
    });
  }
  function dragonLike(x, o) {
    const g = new T.Group(), sp = shoulder(x), home = o.perch ? [sp[0] + .005, sp[1] + .05, sp[2]] : [x.D.shW + (o.dx == null ? .34 : o.dx), o.y || 1.22, o.z == null ? .04 : o.z];
    g.position.set(home[0], home[1], home[2]); g.scale.setScalar(o.s); (o.perch ? x.body : x.root).add(g);
    const b = new T.Group(); b.rotation.y = -.5; g.add(b);
    const bo = o.gold ? { rim: '#ffffff' } : {};
    b.add(ell(.06, .07, .1, o.col, bo), P(ell(.042, .05, .075, o.belly, { line: false }), 0, -.022, .012), P(ell(.036, .06, .04, o.col, bo), 0, .07, .085, .7));
    const hd = new T.Group(); hd.position.set(0, .125, .13); b.add(hd);
    hd.add(ell(.044, .04, .05, o.col, bo), P(ell(.03, .024, .04, o.col, bo), 0, -.008, .05), P(ell(.022, .008, .03, o.belly, { line: false }), 0, -.026, .052));
    for (const s of [1, -1]) {
      hd.add(P(disc(.009, .011, o.eye || C.glow), s * .034, .012, .03, 0, s * 1.0, 0), P(disc(.003, .008, C.feat), s * .0355, .012, .031, 0, s * 1.0, 0), P(M(new T.ConeGeometry(.01, .045, 5), o.horn, { th: .5 }), s * .022, .045, -.02, -.5, 0, -s * .2), P(sph(.005, C.feat, { line: false }), s * .012, .002, .086));
      if (o.gold) hd.add(P(M(new T.ConeGeometry(.008, .06, 5), o.horn, { th: .4 }), s * .036, .04, -.035, -.9, 0, -s * .55), P(M(new T.ConeGeometry(.006, .03, 5), o.horn, { th: .4 }), s * .03, -.01, -.03, -1.5, 0, -s * .9));
      b.add(P(ell(.018, .03, .022, o.col, { th: .6 }), s * .04, -.062, .045), P(ell(.02, .034, .026, o.col, { th: .6 }), s * .045, -.058, -.05));
    }
    b.add(tube([[0, -.01, -.08], [0, -.05, -.16], [.03, -.1, -.2], [.07, -.1, -.17], [.085, -.07, -.13]], .018, o.col), P(M(new T.ConeGeometry(.026, .05, 4), o.wing, { th: .6 }), .095, -.05, -.11, .9, 0, -.6));
    for (let i = 0; i < (o.gold ? 6 : 4); i++) b.add(P(M(new T.ConeGeometry(.012, o.gold ? .042 : .03, 4), o.wing, { th: .5 }), 0, .07 - i * .011, .04 - i * .036, -.3));
    const wings = [], ws = o.ws || 1;
    for (const s of [1, -1]) { const w = new T.Group(); w.position.set(s * .03, .05, -.01); w.rotation.y = s > 0 ? -.35 : PI + .35; const m = M(wingGeo(), o.wing, { th: .7 }); m.scale.setScalar(ws); w.add(m); if (o.gold) for (const q of [[.2, .11], [.115, .012], [.05, -.02]]) m.add(P(M(new T.ConeGeometry(.007, .03, 4), o.horn, { th: .4 }), q[0], q[1], .004, 0, 0, -1.1)); b.add(w); wings.push(m); }
    const sparks = [];
    if (o.gold) {
      b.add(glowBall(.2, .09), glowBall(.13, .12), P(sph(.014, C.red, { th: .4, rim: '#ffffff' }), 0, .0, .1), P(tor(.04, .008, o.horn, TAU, { th: .4 }), 0, .09, .075, 1.2));
      for (let i = 0; i < 7; i++) { const m = flat(new T.SphereGeometry(.008, 6, 5), '#fff6dc'); b.add(m); sparks.push(m); }
    }
    x.anim.push((t, pose, cad) => {
      const w = pose === 'walk', u = t * cad, f = o.perch ? Math.max(0, Math.sin(w ? u * 2 : t * 1.4) - .5) : Math.sin(w ? u * 2 : t * 9);
      for (const m of wings) m.rotation.z = (o.perch ? -.2 : .25) + f * .6;
      if (!o.perch) { g.position.set(home[0] + Math.sin(w ? u : t * .8) * .02, home[1] + Math.sin(w ? u : t * 2.6) * .03 - f * .012, home[2] + (w ? .06 : 0)); b.rotation.x = w ? .2 : Math.sin(t * 1.3) * .08; }
      hd.rotation.y = w ? .3 : .3 + Math.sin(t * .7) * .35;
      sparks.forEach((m, i) => { const a = (w ? u : t * 1.6) + i * TAU / 7; m.position.set(Math.cos(a) * .2, Math.sin(a * 2 + i) * .09 + .02, Math.sin(a) * .2); });
    });
  }
  const DOG = { k: 1.2, h: .27, r: .078, len: .16, hr: .082, col: '#b98a55', belly: C.ivory, ear: '#7a5233', collar: C.red, snout: 1.15 };
  const COMPANIONS = {
    none: null,
    parrot: x => parrotLike(x, false),
    'golden-parrot': x => parrotLike(x, true),
    owl: x => {
      const sp = shoulder(x), g = new T.Group(), br = '#7a5a3a'; g.position.set(sp[0], sp[1], sp[2]); g.rotation.y = -.25; x.T(g);
      const hd = new T.Group(); hd.position.set(0, .122, .006); g.add(hd);
      g.add(P(ell(.046, .062, .046, br), 0, .058, 0), P(ell(.032, .044, .02, C.ivory, { line: false }), 0, .05, .032));
      hd.add(ell(.048, .042, .044, br), P(M(new T.ConeGeometry(.01, .022, 4), C.gold, { th: .5 }), 0, -.008, .046, 2.6));
      for (const s of [1, -1]) {
        hd.add(P(disc(.017, .017, C.ivory), s * .019, .006, .0405, 0, s * .3, 0), P(disc(.0085, .0085, C.feat), s * .019, .006, .0425, 0, s * .3, 0), P(disc(.003, .003, '#ffffff'), s * .016, .01, .0435, 0, s * .3, 0));
        hd.add(P(M(new T.ConeGeometry(.012, .03, 4), br, { th: .5 }), s * .03, .042, 0, 0, 0, -s * .35));
        g.add(P(ell(.012, .046, .034, shade(br, .25), { th: .6 }), s * .042, .056, -.004, .2, 0, -s * .1), P(cyl(.006, .006, .02, C.gold, 5, { line: false }), s * .014, .004, .014));
      }
      x.anim.push((t, pose, cad) => { const w = pose === 'walk', u = t * cad; hd.rotation.y = w ? Math.sin(u) * .4 : Math.sin(t * .7) * .7 + Math.sin(t * 2.3) * .1; hd.rotation.z = Math.sin(w ? u : t * .9) * .12; g.position.y = sp[1] + (w ? Math.abs(Math.sin(u)) * .008 : Math.sin(t * 1.7) * .002); });
    },
    hatchling: x => dragonLike(x, { perch: true, s: .62, col: C.green, belly: C.gold, wing: C.red, horn: C.gold, ws: .7 }),
    dragon: x => dragonLike(x, { s: 1.5, col: C.green, belly: C.gold, wing: C.red, horn: C.gold }),
    'silver-dragon': x => dragonLike(x, { s: 1.85, dx: .29, y: 1.3, col: C.steel, belly: '#fbf6ea', wing: C.teal, horn: '#fbf6ea', eye: '#8fd8e8', ws: 1.1 }),
    'golden-dragon': x => dragonLike(x, { gold: true, s: 1.7, dx: .3, y: 1.5, z: -.2, col: '#e0b040', belly: '#fff0b8', wing: '#f6cf62', horn: '#fff6dc', eye: C.red, ws: 1.22 }),
    dog: x => quadruped(x, DOG),
    samoyed: x => quadruped(x, { k: 1.42, h: .27, r: .08, len: .15, hr: .078, col: '#fbf6ea', fur: '#f6f1e4', furAmp: .06, furFq: 9, belly: '#fbf6ea', paw: '#f3eee0', ear: '#fbf6ea', point: true, sleekHead: true, ruff: true, tail: 'curl', smile: true, snout: 1.05, snoutW: .82, legR: .36 }),
    husky: x => quadruped(x, { k: 1.38, h: .29, r: .074, len: .16, hr: .078, col: '#6f7a80', belly: '#fbf6ea', mask: '#fbf6ea', muzzle: '#fbf6ea', ear: '#6f7a80', point: true, eye: '#8fd8e8', tail: 'curl', tip: '#fbf6ea', collar: C.red, snout: 1.2 }),
    borzoi: x => quadruped(x, { k: 1.7, h: .33, r: .058, len: .19, hr: .05, col: '#f6f0e2', belly: '#fbf6ea', patch: '#b98a55', sight: true, long: true, tail: 'feather', legR: .24, gait: .75, dx: .52 }),
    'black-terrier': x => quadruped(x, { k: 1.68, h: .3, r: .084, len: .165, hr: .086, col: '#2a3238', fur: '#2f383e', furAmp: .1, furFq: 12, rim: '#9fb4c0', belly: '#2a3238', muzzle: '#515d65', paw: '#20262a', ear: '#1c2226', beard: '#515d65', snout: 1, snoutW: 1.35, dx: .54 }),
    'siberian-cat': x => quadruped(x, { k: 1.55, h: .19, r: .064, len: .12, hr: .064, col: '#8a7560', fur: '#9a866e', furAmp: .07, furFq: 9, belly: '#efe2c4', muzzle: '#efe2c4', point: true, cat: true, ruff: true, tail: 'cat', eye: C.gold, snout: .62, legR: .42 }),
    'russian-blue': x => quadruped(x, { k: 1.12, h: .185, r: .046, len: .115, hr: .054, col: '#6d8296', belly: '#8296a8', muzzle: '#8296a8', paw: '#6d8296', point: true, cat: true, tail: 'cat', eye: '#3fa66a', snout: .6, legR: .3 }),
    'bear-cub': x => quadruped(x, { k: 1.15, h: .2, r: .1, len: .15, hr: .092, col: '#6b4a2c', fur: '#6b4a2c', furAmp: .045, furFq: 10, sleekHead: true, belly: '#7d5a38', muzzle: '#c9a878', paw: '#4a3220', round: true, bear: true, tail: 'none', snout: .8, snoutW: 1.1, legR: .46, gait: .45 }),
    'golden-hound': x => quadruped(x, Object.assign({}, DOG, { col: '#e0b040', belly: '#fff0b8', ear: '#c08e2e', collar: '#fbf6ea', glow: true })),
    goldendoodle: x => quadruped(x, { k: 1.7, h: .29, r: .08, len: .165, hr: .084, col: '#8a5a34', fur: '#9a6a40', furAmp: .085, furFq: 13, belly: '#a87848', paw: '#9a6a40', ear: '#8a5a34', collar: C.teal, snout: .9, dx: .54 }),
    fox: x => quadruped(x, { k: 1.02, h: .22, r: .06, len: .15, hr: .064, col: '#b5552a', belly: '#fbf6ea', paw: '#3a271a', ear: '#b5552a', point: true, fox: true, snout: 1.5, tail: 'bush' }),
    cat: x => quadruped(x, { k: 1.2, h: .17, r: .055, len: .11, hr: .058, col: '#4a565c', belly: '#d9d2c0', point: true, cat: true, tail: 'cat', eye: C.gold, collar: C.teal, snout: .62 }),
    squirrel: x => {
      const g = new T.Group(), col = '#9a5a2c'; g.position.set(x.D.hipRx + .36, 0, .12); g.scale.setScalar(1.35); g.rotation.y = -.5; x.root.add(g);
      const b = new T.Group(); g.add(b);
      b.add(P(ell(.042, .06, .046, col), 0, .07, 0, .25), P(ell(.028, .04, .02, C.ivory, { line: false }), 0, .068, .034, .25), P(ell(.03, .022, .04, col, { th: .5 }), 0, .02, .03));
      const hd = new T.Group(); hd.position.set(0, .145, .03); b.add(hd);
      hd.add(ell(.04, .036, .04, col), P(ell(.022, .016, .02, C.ivory, { line: false }), 0, -.012, .028), P(sph(.006, C.feat, { line: false }), 0, -.004, .044));
      for (const s of [1, -1]) { hd.add(P(flat(new T.SphereGeometry(.006, 6, 5), C.feat), s * .018, .008, .034), P(M(new T.ConeGeometry(.012, .03, 4), col, { th: .5 }), s * .022, .04, -.004, 0, 0, -s * .2)); b.add(P(ell(.01, .024, .012, col, { th: .4 }), s * .024, .085, .04, -.9)); }
      b.add(P(sph(.016, C.gold, { th: .4 }), 0, .092, .058), P(ell(.012, .007, .012, C.wood, { line: false }), 0, .104, .058));
      const tail = new T.Group(); tail.position.set(0, .03, -.035); b.add(tail);
      tail.add(tube([[0, 0, 0], [0, .05, -.07], [0, .15, -.085], [0, .21, -.04], [0, .2, .01]], .034, col, false), P(sph(.04, col), 0, .2, .01));
      x.anim.push((t, pose, cad) => {
        const w = pose === 'walk', p = t * cad * 2, fl = w ? Math.sin(p) : Math.pow(Math.max(0, Math.sin(t * 2.6)), 6);
        tail.rotation.x = fl * .3; b.position.y = .022 + (w ? Math.abs(Math.sin(p)) * .05 : 0); b.rotation.x = w ? .35 + Math.sin(p) * .15 : 0; hd.rotation.y = w ? 0 : Math.sin(t * 1.1) * .5;
      });
    },
    fish: x => {
      const g = new T.Group(), body = '#e8922a', fin = '#c9502a'; g.position.set(Math.min(x.D.hipRx, .15) + .46, 0, .06); g.scale.setScalar(2.05); x.root.add(g);
      const f = new T.Group(); f.position.y = .15; g.add(f);
      const bs = new T.Shape(); bs.moveTo(.16, 0); bs.quadraticCurveTo(.1, .085, -.02, .07); bs.quadraticCurveTo(-.1, .05, -.14, .012); bs.lineTo(-.14, -.012); bs.quadraticCurveTo(-.1, -.05, -.02, -.07); bs.quadraticCurveTo(.1, -.085, .16, 0);
      f.add(P(M(new T.ExtrudeGeometry(bs, { depth: .03, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelSegments: 3, curveSegments: 10 }), body), 0, 0, -.015), P(ell(.1, .028, .03, '#f6e6c0', { line: false }), .02, -.045, 0));
      const tl = new T.Group(); tl.position.x = -.14; f.add(tl);
      const tf = new T.Shape(); tf.moveTo(.012, 0); tf.lineTo(-.11, .1); tf.lineTo(-.085, .03); tf.lineTo(-.06, 0); tf.lineTo(-.085, -.03); tf.lineTo(-.11, -.1); tf.lineTo(.012, 0);
      tl.add(P(M(new T.ExtrudeGeometry(tf, { depth: .012, bevelEnabled: false }), fin, { th: .7 }), 0, 0, -.006));
      const df = new T.Shape(); df.moveTo(-.08, 0); df.lineTo(-.05, .06); df.lineTo(.0, .045); df.lineTo(.06, 0); df.lineTo(-.08, 0);
      f.add(P(M(new T.ExtrudeGeometry(df, { depth: .01, bevelEnabled: false }), fin, { th: .6 }), 0, .066, -.005), P(M(new T.ExtrudeGeometry(df, { depth: .008, bevelEnabled: false }), fin, { th: .5 }), .02, -.062, -.004, PI, 0, 0));
      const pf = new T.Group(); pf.position.set(.04, -.015, .03); pf.add(P(ell(.035, .018, .006, fin, { th: .5 }), -.03, 0, 0)); f.add(pf);
      for (const z of [1, -1]) {
        f.add(P(disc(.022, .022, '#fbf6ea'), .1, .02, z * .0285, 0, z > 0 ? 0 : PI, 0), P(disc(.011, .011, C.feat), .104, .018, z * .029, 0, z > 0 ? 0 : PI, 0), P(disc(.004, .004, '#ffffff'), .1, .025, z * .0295, 0, z > 0 ? 0 : PI, 0));
        f.add(P(flat(new T.TorusGeometry(.03, .003, 4, 12, 1.6), mix(body, C.ink, .5)), .1, 0, z * .0285, 0, 0, PI - .8));
        for (let i = 0; i < 9; i++) f.add(P(flat(new T.TorusGeometry(.016, .0026, 4, 10, PI), mix(body, C.ink, .42)), .035 - (i % 3) * .042 - (i > 5 ? .02 : 0), .032 - Math.floor(i / 3) * .03, z * .0285, 0, 0, -PI / 2));
      }
      f.add(P(flat(new T.TorusGeometry(.012, .004, 5, 12), C.feat), .156, -.008, 0, 0, PI / 2, 0));
      const pud = flat(new T.CircleGeometry(.17, 24), '#8fd0dc', .42); pud.rotation.x = -PI / 2; pud.position.y = .004; pud.scale.set(1.25, .8, 1); g.add(pud);
      const drops = [0, 1, 2].map(() => { const d = flat(new T.SphereGeometry(.009, 6, 5), '#bfe3ea'); g.add(d); return d; }), q = new T.Quaternion(), e = new T.Euler();
      x.anim.push((t, pose, cad) => {
        const w = pose === 'walk', p = w ? t * cad * 2 : t * 4.4, sn = Math.sin(p), hop = Math.pow(Math.max(0, sn), 1.4);
        if (x.root.parent) { x.root.parent.updateWorldMatrix(true, false); x.root.parent.getWorldQuaternion(q); e.setFromQuaternion(q, 'YXZ'); g.rotation.y = -e.y; }
        f.position.set(Math.cos(p) * .03, .15 + hop * (w ? .17 : .12), 0); f.rotation.set(-.5 + sn * .3, 0, Math.cos(p) * .26); tl.rotation.y = Math.sin(p * 2 + .6) * .9; pf.rotation.y = -.4 + Math.sin(p * 2) * .6;
        drops.forEach((d, i) => { const a = i * 2.1 + 1; d.position.set(Math.cos(a) * (.1 + hop * .08), .02 + hop * (.1 + i * .04), Math.sin(a) * .06 + .04); d.visible = hop > .2; });
      });
    },
    crocodile: x => {
      const g = new T.Group(), col = '#3f6b3a', bel = '#cdbb7a'; g.position.set(Math.min(x.D.hipRx, .15) + .46, .012, .0); g.scale.setScalar(1.35); x.root.add(g);
      const b = new T.Group(); b.position.y = .075; g.add(b);
      b.add(ell(.075, .048, .2, col), P(ell(.06, .03, .18, bel, { line: false }), 0, -.026, 0));
      const hd = new T.Group(); hd.position.set(0, .005, .19); b.add(hd);
      hd.add(ell(.062, .04, .075, col), P(ell(.044, .022, .12, col), 0, -.002, .12));
      const jw = new T.Group(); jw.position.set(0, -.018, .04); hd.add(jw); jw.add(P(ell(.04, .012, .115, bel, { th: .5 }), 0, 0, .085));
      for (const s of [1, -1]) {
        hd.add(P(sph(.016, col, { th: .5 }), s * .032, .036, .01), P(disc(.008, .01, C.glow), s * .04, .04, .018, 0, s * .9, 0), P(disc(.0025, .008, C.feat), s * .0415, .04, .019, 0, s * .9, 0), P(sph(.006, col, { th: .3 }), s * .014, .022, .225));
        for (let i = 0; i < 5; i++) { hd.add(P(M(new T.ConeGeometry(.006, .016, 4), '#fbf6ea', { th: .3 }), s * (.04 - i * .003), -.014, .07 + i * .034, PI)); jw.add(P(M(new T.ConeGeometry(.005, .013, 4), '#fbf6ea', { th: .3 }), s * (.034 - i * .003), .012, .045 + i * .034)); }
      }
      const tail = new T.Group(); tail.position.set(0, 0, -.17); b.add(tail);
      tail.add(P(M(limb(.055, .008, .34, { seg: 8, capT: 0 }), col), 0, 0, 0, PI / 2));
      for (let i = 0; i < 6; i++) { b.add(P(M(new T.ConeGeometry(.014, .03, 4), mix(col, C.ink, .25), { th: .4 }), 0, .05, .13 - i * .055)); tail.add(P(M(new T.ConeGeometry(.012 - i * .001, .026 - i * .002, 4), mix(col, C.ink, .25), { th: .4 }), 0, .045 - i * .006, -.04 - i * .05)); }
      const legs = [];
      for (const z of [1, -1]) for (const s of [1, -1]) { const l = new T.Group(); l.position.set(s * .065, -.02, z * .12); l.add(P(ell(.022, .04, .026, col, { th: .5 }), s * .02, -.022, 0, 0, 0, s * .7), P(ell(.026, .012, .034, col, { th: .5 }), s * .042, -.047, .012)); b.add(l); legs.push({ l, ph: (z > 0) === (s > 0) ? 0 : PI }); }
      x.anim.push((t, pose, cad) => {
        const w = pose === 'walk', p = w ? t * cad * 2 : t * 1.4;
        for (const q of legs) q.l.rotation.x = w ? Math.sin(p + q.ph) * .55 : 0;
        b.rotation.y = w ? Math.sin(p) * .1 : 0; tail.rotation.y = Math.sin(w ? p : t * 1.4) * (w ? .5 : .25); g.position.x = Math.min(x.D.hipRx, .15) + .46 + (w ? Math.sin(p) * .012 : 0);
        const yawn = w ? 0 : Math.pow(Math.max(0, Math.sin(t * .9)), 4); jw.rotation.x = w ? .08 + Math.sin(p) * .05 : yawn * .12; hd.rotation.x = -yawn * .4; hd.rotation.y = w ? -Math.sin(p) * .08 : Math.sin(t * .6) * .2;
      });
    },
    crab: x => {
      const g = new T.Group(), hx = x.D.hipRx + .38; g.position.set(hx, 0, .12); x.root.add(g);
      const b = new T.Group(); b.position.y = .055; g.scale.setScalar(1.3); g.add(b);
      b.add(ell(.075, .036, .05, C.red), P(ell(.05, .012, .034, mix(C.red, C.ivory, .35), { line: false }), 0, .028, 0));
      const legs = [], claws = [];
      for (const s of [1, -1]) {
        b.add(P(cyl(.005, .005, .035, C.red, 5, { line: false }), s * .024, .045, .036), P(sph(.011, C.ivory, { th: .5 }), s * .024, .066, .036), P(flat(new T.SphereGeometry(.005, 6, 5), C.feat), s * .024, .068, .045));
        const c = new T.Group(); c.position.set(s * .07, .012, .04); c.add(P(cyl(.01, .012, .05, C.red, 6, { th: .6 }), s * .02, .02, .01, 0, 0, -s * .8), P(ell(.03, .022, .02, C.red, { th: .7 }), s * .05, .05, .016), P(ell(.02, .009, .012, C.red, { th: .5 }), s * .056, .078, .016, 0, 0, s * .4)); b.add(c); claws.push({ c, s });
        for (let i = 0; i < 3; i++) { const l = new T.Group(); l.position.set(s * .06, -.005, .02 - i * .028); l.add(P(box(.07, .012, .012, C.red, { th: .5 }), s * .03, -.012, 0, 0, 0, -s * .55)); b.add(l); legs.push({ l, s, i }); }
      }
      x.anim.push((t, pose, cad) => {
        const w = pose === 'walk', p = w ? t * cad * 2 : t * 3;
        for (const q of legs) q.l.rotation.z = q.s * Math.sin(p + q.i * 2.1) * (w ? .45 : .08);
        for (const q of claws) q.c.rotation.z = q.s * (.1 + Math.max(0, Math.sin((w ? p * .5 : t * 2.3) + q.s)) * .35);
        g.position.x = hx + (w ? Math.sin(p * .5) * .05 : 0); b.position.y = .055 + (w ? Math.abs(Math.sin(p)) * .008 : Math.sin(t * 2) * .003); b.rotation.z = w ? Math.sin(p) * .08 : 0;
      });
    },
  };

  const MAIL = '#8d9a9c', MAILD = '#5d6f76', PLATE = '#c3ccce', IRON = '#4f5d63';
  function bladeGeo(len, w, th, tip, curve) {
    const b = new T.BoxGeometry(w, th, len, 1, 1, 14), p = b.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const z = p.getZ(i) + len / 2, X0 = p.getX(i); let X = X0;
      if (z > len - tip) X *= Math.max(0, (len - z) / tip);
      if (curve) X += curve * Math.pow(z / len, 2);
      p.setXYZ(i, X, p.getY(i) * (Math.abs(X0) > w * .3 ? .35 : 1), p.getZ(i));
    }
    b.computeVertexNormals(); return b;
  }
  const grip = (g, len, col, z) => g.add(P(cyl(.016, .016, len, col, 8), 0, 0, z || 0, PI / 2));
  const SWORD_CARRY = () => ({ sx: -.25, el: -1.0, sz: -.12 });
  HELD.cutlass = x => {
    const g = inHand(x); x.carry = SWORD_CARRY();
    g.add(P(M(bladeGeo(.5, .06, .012, .12, .07), C.steel, { rim: '#ffffff' }), 0, 0, .33));
    const sh = cyl(.05, .05, .012, C.gold, 16); sh.scale.set(1, 1, .7); g.add(P(sh, 0, 0, .08, PI / 2));
    g.add(tube([[0, -.048, .08], [0, -.066, .02], [0, -.05, -.05], [0, -.012, -.085]], .006, C.gold, false, { th: .5 }));
    grip(g, .13, C.wood); g.add(P(sph(.022, C.gold), 0, 0, -.08));
  };
  HELD.rapier = x => {
    const g = inHand(x); x.carry = SWORD_CARRY();
    g.add(P(M(bladeGeo(.68, .022, .009, .12), C.steel, { rim: '#ffffff' }), 0, 0, .41));
    g.add(P(M(new T.SphereGeometry(.046, 16, 8, 0, TAU, 0, PI / 2), C.gold, { side: T.DoubleSide }), 0, 0, .05, PI / 2));
    g.add(P(cyl(.007, .007, .24, C.gold, 8), 0, 0, .075, 0, 0, PI / 2));
    for (const s of [1, -1]) g.add(P(sph(.013, C.gold, { th: .5 }), s * .12, 0, .075));
    g.add(tube([[.09, 0, .075], [.07, -.05, .02], [.03, -.055, -.05], [0, -.014, -.085]], .005, C.gold, false, { th: .5 }));
    grip(g, .13, C.leather); for (const z of [-.04, 0, .04]) g.add(P(tor(.018, .003, C.gold, TAU, { line: false }), 0, 0, z));
    g.add(P(ell(.022, .022, .03, C.gold), 0, 0, -.085));
  };
  HELD.longsword = x => {
    const g = inHand(x); x.carry = SWORD_CARRY();
    g.add(P(M(bladeGeo(.72, .05, .012, .1), C.steel, { rim: '#ffffff' }), 0, 0, .46), P(box(.008, .016, .52, mix(C.steel, C.ink, .35), { line: false }), 0, 0, .38));
    g.add(P(box(.25, .026, .03, C.steel), 0, 0, .09));
    for (const s of [1, -1]) g.add(P(sph(.017, C.steel, { th: .5 }), s * .125, 0, .09));
    grip(g, .2, C.leather, -.01); g.add(P(ell(.026, .026, .034, C.steel), 0, 0, -.13));
  };
  HELD.broadsword = x => {
    const g = inHand(x); x.carry = SWORD_CARRY();
    g.add(P(M(bladeGeo(.56, .078, .014, .08), C.steel, { rim: '#ffffff' }), 0, 0, .37), P(box(.012, .018, .36, mix(C.steel, C.ink, .35), { line: false }), 0, 0, .3));
    g.add(P(box(.15, .03, .03, C.gold), 0, 0, .085));
    for (const a of [-.9, -.3, .3, .9]) g.add(tube([[Math.sin(a) * .05, Math.cos(a) * .01, .085], [Math.sin(a) * .055, -Math.cos(a) * .05 - .01, .02], [Math.sin(a) * .03, -Math.cos(a) * .04, -.05], [0, 0, -.085]], .005, C.gold, false, { th: .5 }));
    grip(g, .13, C.red); g.add(P(sph(.026, C.gold), 0, 0, -.085), P(sph(.012, C.red, { th: .4, rim: '#ffffff' }), 0, .02, -.085));
  };
  HELD['templar-sword'] = x => {
    const g = inHand(x); x.carry = SWORD_CARRY();
    g.add(P(M(bladeGeo(.64, .052, .012, .1), C.steel, { rim: '#ffffff' }), 0, 0, .42), P(box(.008, .016, .46, mix(C.steel, C.ink, .35), { line: false }), 0, 0, .35));
    g.add(P(box(.23, .028, .032, C.gold), 0, 0, .088));
    grip(g, .15, WHITE);
    g.add(P(cyl(.038, .038, .024, C.gold, 18), 0, 0, -.1));
    for (const s of [1, -1]) g.add(P(box(.05, .004, .013, C.red, { line: false }), 0, s * .0135, -.1), P(box(.013, .004, .05, C.red, { line: false }), 0, s * .0135, -.1));
  };
  HELD['war-hammer'] = x => {
    const g = inHand(x); x.carry = { sx: -.25, el: -1.0, sz: -.12 };
    g.add(P(cyl(.014, .016, .6, C.wood, 8), 0, 0, .18, PI / 2), P(cyl(.019, .019, .12, C.leather, 8), 0, 0, -.01, PI / 2));
    g.add(P(box(.05, .1, .05, C.steel), 0, 0, .45), P(box(.064, .04, .064, C.steel), 0, .07, .45), P(M(new T.ConeGeometry(.022, .08, 4), C.steel, { th: .6 }), 0, -.09, .45, PI));
    g.add(P(M(new T.ConeGeometry(.016, .07, 4), C.steel, { th: .6 }), 0, 0, .51, PI / 2), P(box(.054, .006, .054, C.gold, { line: false }), 0, .092, .45));
    for (const z of [.39, .51]) g.add(P(tor(.02, .004, C.gold, TAU, { line: false }), 0, 0, z === .51 ? .475 : z));
  };
  HELD['flanged-mace'] = x => {
    const g = inHand(x); x.carry = { sx: -.25, el: -1.0, sz: -.12 };
    g.add(P(cyl(.013, .015, .44, C.steel, 8), 0, 0, .14, PI / 2), P(cyl(.018, .018, .12, C.leather, 8), 0, 0, -.01, PI / 2), P(sph(.02, C.gold), 0, 0, -.08));
    g.add(P(cyl(.028, .034, .1, IRON, 10), 0, 0, .4, PI / 2));
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, f = new T.Group(); f.position.set(0, 0, .4); f.rotation.z = a; f.add(P(box(.05, .007, .1, C.steel, { th: .6 }), .045, 0, 0)); g.add(f); }
    g.add(P(M(new T.ConeGeometry(.02, .05, 7), C.steel, { th: .6 }), 0, 0, .47, PI / 2), P(tor(.03, .005, C.gold, TAU, { line: false }), 0, 0, .345));
  };
  HELD['boarding-axe'] = x => {
    const g = inHand(x); x.carry = { sx: -.25, el: -1.0, sz: -.12 };
    g.add(P(cyl(.014, .016, .54, C.wood, 8), 0, 0, .17, PI / 2), P(cyl(.018, .018, .1, C.leather, 8), 0, 0, -.02, PI / 2));
    const sh = new T.Shape(); sh.moveTo(0, -.026); sh.lineTo(.05, -.05); sh.quadraticCurveTo(.08, -.08, .1, -.075); sh.quadraticCurveTo(.115, 0, .1, .075); sh.quadraticCurveTo(.08, .08, .05, .05); sh.lineTo(0, .026); sh.lineTo(0, -.026);
    const ax = new T.ExtrudeGeometry(sh, { depth: .012, bevelEnabled: true, bevelThickness: .003, bevelSize: .003, bevelSegments: 1 });
    g.add(P(M(ax, C.steel, { rim: '#ffffff' }), 0, -.006, .4, PI / 2));
    g.add(P(box(.03, .03, .05, IRON), 0, 0, .4), P(M(new T.ConeGeometry(.014, .07, 4), IRON, { th: .6 }), -.05, 0, .4, 0, 0, PI / 2));
  };
  function polearm(x, len, top) {
    const g = inHand(x); x.carry = { sx: -.3, el: -1.27, sz: -.12 };
    const c = new T.Group(), c0 = new T.Group(); g.add(c); c.add(c0); c.userData.len = 1.05; c.userData.top = len; x.hang.push(c); x.anim.push((t, p, cad, real) => { c0.userData.base = real === 'cheer' ? -.5 : 0; });
    top(c0); return c0;
  }
  HELD.trident = x => polearm(x, .7, c0 => {
    c0.add(P(cyl(.016, .02, 1.6, C.wood, 8), 0, -.2, 0), P(cyl(.022, .022, .05, C.gold, 8, { th: .6 }), 0, .58, 0), P(box(.15, .022, .022, C.gold), 0, .62, 0));
    for (const xx of [-.07, 0, .07]) {
      const h = xx ? .14 : .2; c0.add(P(cyl(.008, .009, h, C.gold, 6), xx, .62 + h / 2, 0), P(M(new T.ConeGeometry(.018, .05, 4), C.gold, { th: .5, rim: '#ffffff' }), xx, .62 + h + .02, 0));
      if (xx) c0.add(P(M(new T.ConeGeometry(.01, .03, 4), C.gold, { th: .4 }), xx + Math.sign(xx) * .012, .62 + h - .02, 0, 0, 0, Math.sign(xx) * 2.6));
    }
  });
  HELD['crew-banner'] = x => polearm(x, 1.16, c0 => {
    c0.add(P(cyl(.016, .02, 2.1, C.wood, 8), 0, .05, 0), P(sph(.03, C.gold, { th: .6 }), 0, 1.13, 0), P(cyl(.008, .008, .3, C.gold, 6), 0, 1.07, .02, 0, 0, PI / 2));
    const f = new T.Group(); f.position.set(0, 1.07, .03); c0.add(f);
    const cloth = slab(8, 8, (u, v) => { const w = .28, h = .3, tail = v > .78 ? Math.abs(u - .5) * 2 : 1, yy = -v * h * (v > .78 ? lerp(1, .82, (1 - tail)) : 1); return [(u - .5) * w, yy - (v > .78 ? (1 - Math.abs(u - .5) * 2) * 0 : 0), .012 * Math.sin(u * 5 + v * 3)]; }, .005);
    const flag = M(cloth, C.teal, { th: .6 }); f.add(flag);
    f.add(P(box(.29, .025, .008, C.gold, { th: .5 }), 0, -.012, .004), P(box(.29, .02, .008, C.gold, { line: false }), 0, -.24, .006));
    for (const s of [1, -1]) f.add(P(box(.07, .1, .006, C.ivory, { th: .4 }), s * .036, -.13, .012, 0, -s * .3, 0));
    f.add(P(box(.012, .11, .008, C.red, { th: .4 }), 0, -.13, .016));
    x.anim.push((t, pose, cad) => { const w = pose === 'walk'; f.rotation.x = .05 + Math.sin(w ? t * cad : t * 1.3) * (w ? .12 : .05); f.rotation.y = Math.sin(t * 1.7) * .1; });
  });
  function forearmGroup(x) { const g = new T.Group(); g.position.set(x.D.armB + .03, -.13, 0); x.J.el[0].add(g); return g; }
  EXTRAS['round-shield'] = x => {
    const g = forearmGroup(x);
    g.add(P(cyl(.17, .17, .022, C.wood, 28), .01, 0, 0, 0, 0, PI / 2), P(tor(.17, .012, IRON, TAU, { th: .6 }), .01, 0, 0, 0, PI / 2, 0));
    for (const y of [-.085, 0, .085]) g.add(P(box(.004, .004, Math.sqrt(Math.max(0, .17 * .17 - y * y)) * 1.95, shade(C.wood, .3), { line: false }), .023, y + .042, 0));
    g.add(P(sph(.045, C.gold, { rim: '#ffffff' }), .02, 0, 0), P(tor(.06, .007, IRON, TAU, { line: false }), .024, 0, 0, 0, PI / 2, 0));
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.add(P(sph(.009, C.gold, { th: .4 }), .024, Math.sin(a) * .145, Math.cos(a) * .145)); }
  };
  function kite(x, field, trim, cross) {
    const g = forearmGroup(x), sh = new T.Shape();
    sh.moveTo(-.13, .17); sh.quadraticCurveTo(0, .22, .13, .17); sh.lineTo(.13, .03); sh.quadraticCurveTo(.11, -.17, 0, -.32); sh.quadraticCurveTo(-.11, -.17, -.13, .03); sh.lineTo(-.13, .17);
    const k = new T.Group(); k.rotation.y = PI / 2; k.position.y = .04; g.add(k);
    k.add(P(M(new T.ExtrudeGeometry(sh, { depth: .016, bevelEnabled: true, bevelThickness: .005, bevelSize: .005, bevelSegments: 2, curveSegments: 10 }), field), 0, 0, -.004));
    k.add(tube(sh.getPoints(10).map(p => [p.x * .985, p.y * .985 - .002, .02]), .008, trim, true, { th: .5 }));
    if (cross) k.add(P(box(.045, .44, .006, C.red, { th: .4 }), 0, -.05, .024), P(box(.23, .045, .006, C.red, { th: .4 }), 0, .07, .024));
    else { k.add(P(sph(.035, trim, { rim: '#ffffff' }), 0, .03, .022)); for (const s of [1, -1]) k.add(P(box(.022, .2, .006, trim, { th: .4 }), s * .055, -.02, .023, 0, 0, s * .5)); }
  }
  EXTRAS['kite-shield'] = x => kite(x, C.teal, C.gold, false);
  EXTRAS['templar-shield'] = x => kite(x, WHITE, C.gold, true);
  EXTRAS['hook-hand'] = x => {
    const hd = x.hands[0]; hd.hook = true; hd.busy = true;
    for (const q of [hd.shut, hd.open]) while (q.children.length) q.remove(q.children[0]);
    const h = x.J.hand[0];
    h.add(P(cyl(.036, .03, .06, C.leather, 12), 0, -.015, 0), P(tor(.033, .006, C.gold, TAU, { line: false }), 0, -.04, 0, PI / 2), P(cyl(.007, .007, .05, C.steel, 8), 0, -.065, 0));
    h.add(P(cyl(.008, .008, .03, C.steel, 8), 0, -.095, 0), P(tor(.038, .009, C.steel, PI * 1.3, { rim: '#ffffff' }), 0, -.148, 0, 0, PI / 2, PI / 2), P(M(new T.ConeGeometry(.01, .026, 6), C.steel, { th: .4 }), 0, -.17, .03, -.6));
  };
  function helmRings(o) {
    const cy = HD.cy, rx = HD.rx * o.wx, rz = HD.rz * o.wz, cz = HD.cz + (o.dz || 0);
    return o.rows.map(r => [cy + r[0] * HD.ry, rx * r[1], rz * r[1], cz + (r[2] || 0)]);
  }
  HATS['templar-helm'] = x => {
    const h = x.J.head, N = 2.7, R = helmRings({ wx: 1.32, wz: 1.27, dz: .004, rows: [[-1.42, .95], [-.6, 1], [.4, 1], [1.08, .98], [1.16, .93]] }), y0 = R[0][0], y1 = R[R.length - 1][0], sy = HD.cy + .012;
    h.add(M(loft(R, { seg: 36, n: N }), C.steel, { rim: '#ffffff' }));
    const W = (a, b, a0, a1, off, col, o) => h.add(M(wrap(R, a, b, a0, a1, off, .005, { n: N, nu: 18, nv: 3 }), col, o || { th: .6 }));
    W(sy - .008, sy + .008, -1.0, 1.0, .002, C.feat, { line: false });
    W(sy + .012, sy + .036, -.95, .95, .003, C.red);
    W(y0 + .012, sy - .012, -.09, .09, .003, C.red);
    W(sy + .036, y1 - .02, -.09, .09, .003, C.red);
    h.add(M(band(R, y0, y0 + .016, .004, N), C.gold, { th: .6 }), M(band(R, y1 - .016, y1 - .002, .004, N), C.gold, { th: .6 }));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const p = surf(R, y0 + .03 + j * .02, .28 + i * .09, .004, N); h.add(P(sph(.0045, C.feat, { line: false }), p[0], p[1], p[2])); }
  };
  HATS['knight-helm'] = x => {
    const h = x.J.head, N = 2.2, R = dense(helmRings({ wx: 1.3, wz: 1.27, dz: .004, rows: [[-1.42, .93], [-.6, 1], [.3, 1], [.85, .9], [1.12, .62], [1.24, .2], [1.26, .02]] }), 20), y0 = R[0][0], cy = HD.cy;
    h.add(M(loft(R, { seg: 34, n: N }), C.steel, { rim: '#ffffff' }));
    h.add(M(wrap(R, cy - .075, cy + .04, -1.05, 1.05, .007, .006, { n: N, nu: 22, nv: 6 }), PLATE, { th: .7 }));
    for (const y of [cy + .012, cy - .006]) h.add(M(wrap(R, y - .004, y + .004, -.85, .85, .014, .004, { n: N, nu: 16, nv: 1 }), C.feat, { line: false }));
    for (let i = -2; i <= 2; i++) for (let j = 0; j < 2; j++) { const p = surf(R, cy - .04 - j * .018, i * .16, .015, N); h.add(P(sph(.004, C.feat, { line: false }), p[0], p[1], p[2])); }
    for (const s of [1, -1]) { const p = surf(R, cy - .015, s * 1.3, .01, N); h.add(P(sph(.011, C.gold, { th: .5 }), p[0], p[1], p[2])); }
    h.add(M(band(R, y0, y0 + .02, .005, N), C.gold, { th: .6 }), M(wrap(R, cy + .05, cy + HD.ry * 1.2, -.05, .05, .004, .006, { n: N, nu: 2, nv: 6 }), C.gold, { th: .5 }));
    const top = surf(R, cy + HD.ry * 1.1, PI, .0, N), pv = new T.Group(); pv.position.set(top[0], top[1], top[2]); h.add(pv);
    pv.add(P(cyl(.012, .016, .03, C.gold, 8, { th: .5 }), 0, .01, 0), P(feather(.34, .11, C.red), 0, .02, 0, -.9, 0, .2), P(feather(.3, .09, C.ivory), 0, .02, 0, -1.05, 0, -.25));
    x.sway.push({ p: pv, ax: 'x', k: -.7 });
  };
  HATS['nasal-helm'] = x => {
    const h = x.J.head, k = 1 + x.hairVol * .6;
    h.add(M(capGeo(1.13 * k, () => 1.3, .014, false, t2 => 1 + .2 * Math.pow(Math.max(0, 1 - t2 / .9), 2)), C.steel, { rim: '#ffffff' }));
    const b = tor(1, .09, MAILD, TAU, { th: .7 }); b.scale.set(HD.rx * 1.15 * k, HD.rz * 1.15 * k, .12); h.add(P(b, 0, HD.cy + .03, HD.cz, PI / 2));
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + .3; h.add(P(sph(.0055, C.gold, { th: .4 }), Math.sin(a) * HD.rx * 1.17 * k, HD.cy + .03, HD.cz + Math.cos(a) * HD.rz * 1.17 * k)); }
    h.add(P(box(.02, .085, .012, C.steel, { th: .7 }), 0, HD.cy - .005, faceZ(0, -.005) + .022, -.12));
    const c = M(new T.TorusGeometry(.15, .01, 5, 20, PI * .9), MAILD, { line: false }); c.scale.set(.62, 1.05, 1.45); h.add(P(c, 0, HD.cy + .03, HD.cz - .005, 0, -PI / 2, 0));
  };
  function hemSkirt(x, col, trim, low) {
    const D = x.D, g = x.tg, S = x.SEG.ul, UL = U_LEG * D.ls, rings = [], top = [.06, D.waistRx + g + .002, D.waistRz + g + .002, .004 + .02 * D.b];
    if (x.legRings) {
      const R = dense(x.legRings, 30);
      for (let i = 0; i <= 20; i++) { const y = lerp(low + .03, .078, i / 20), r = ringAt(R, y), q = [y, r[1] + .016, r[2] + .016, r[3]]; q.seat = 1; rings.push(q); }
      x.skirt(rings, col, null, .007, true); x.flow[x.flow.length - 1].off = .02; return;
    }
    for (let i = 0; i <= 12; i++) {
      const y = lerp(low, .0, i / 12), t = clamp(-y / UL, 0, 1), v = S.sf(t), kk = sstep(.02, -.1, y), fl = .022 * Math.pow(sstep(-.02, low, y), 1.3), hr = ringAt(x.TR, -.09);
      const q = [y, Math.max(hr[1] + g + .004, lerp(D.hipRx + g + .006, Math.max(D.hipRx * .98, D.legX + S.rf(t) + x.lg) + .012, kk)) + fl, lerp(D.hipRz + g + .008, Math.max(D.hipRz, S.rf(t) * v[0] + Math.abs(v[1]) * .5 + x.lg) + .01, kk) + fl * 1.1 + D.seat * .62, -D.seat * .62 * (1 - .4 * kk)];
      q.seat = 1; rings.push(q);
    }
    { const q = [.03, lerp(D.hipRx, D.waistRx, .5) + g + .004, lerp(D.hipRz, D.waistRz, .5) + g + .004 + D.seat * .3, .002 + .01 * D.b - D.seat * .2]; q.seat = 1; rings.push(q, top); }
    x.skirt(rings, col, null, .008, true);
    if (trim) { x.HB(M(band(rings, low, low + .016, .004, 2.3), trim, { th: .7 })); stick(x, x.flow[x.flow.length - 2]); }
  }
  function mailRows(x, keys) {
    for (const key of keys) for (const t of [.12, .27, .42, .57, .72, .87]) x.ring(key, t, .015, .005, MAILD, { line: false });
  }
  TOPS.chainmail = () => ({ col: MAIL, g: .016, ua: MAIL, la: MAIL, deco(x) {
    for (let y = -.07; y < .43; y += .032) x.tb(y, y + .005, x.tg + .0015, MAILD, { line: false });
    mailRows(x, ['ua', 'la']); x.ring('la', .95, .017, .035, MAILD); x.collar(.074, .024, MAIL); belt(x, -.015, C.leather, true);
    x.after.push(() => hemSkirt(x, MAIL, MAILD, -.24));
  } });
  TOPS['knight-plate'] = () => ({ col: PLATE, g: .024, ua: MAIL, la: PLATE, sleeveG: .018, deco(x) {
    const D = x.D; mailRows(x, ['ua']);
    x.tw(-.02, .44, -.018, .018, x.tg + .003, C.gold, .005, { nu: 2, nv: 10 });
    x.tb(-.075, -.02, x.tg + .006, PLATE, { th: .7 }); x.tb(-.03, -.018, x.tg + .009, C.gold, { th: .5 }); x.tb(.4, .44, x.tg + .004, C.gold, { th: .5 });
    x.collar(.082, .028, PLATE); belt(x, -.085, C.leather, true);
    x.J.sh.forEach((j, i) => {
      const s = i ? -1 : 1, a = D.armA;
      j.add(P(ell(a * 1.55 + .012, a * 1.15 + .01, a * 1.5 + .012, PLATE, { rim: '#ffffff' }), s * .006, .006, 0), P(ell(a * 1.45 + .012, a * .7, a * 1.4 + .012, PLATE), s * .01, -.04, 0), P(ell(a * 1.35 + .012, a * .6, a * 1.3 + .012, PLATE), s * .012, -.075, 0));
      j.add(P(tor(a * 1.48 + .012, .004, C.gold, TAU, { line: false }), s * .01, -.045, 0, PI / 2));
    });
    x.J.el.forEach(j => j.add(P(sph(x.D.armB + .026, PLATE, { th: .7 }), 0, 0, 0), P(sph(.016, C.gold, { th: .4 }), 0, 0, x.D.armB + .03)));
    x.ring('la', .96, .022, .035, C.gold, { th: .6 });
    x.after.push(() => hemSkirt(x, MAIL, PLATE, -.22));
  } });
  TOPS['templar-surcoat'] = () => ({ col: WHITE, g: .022, ua: MAIL, la: MAIL, sleeveG: .016, deco(x) {
    const D = x.D, g = x.tg; mailRows(x, ['ua', 'la']); x.ring('la', .95, .017, .035, MAILD); x.collar(.076, .026, MAIL);
    x.tw(.02, .41, -.075, .075, g + .003, C.red, .005, { nu: 3, nv: 10 }); x.tw(.235, .305, -.62, .62, g + .004, C.red, .005, { nu: 12, nv: 2 });
    belt(x, -.02, C.leather, true);
    const rings = [[-.5, D.hipRx + .09, D.hipRz + .1, 0], [-.25, D.hipRx + .05, D.hipRz + .06, 0], [0, D.hipRx + g + .02, D.hipRz + g + .022, 0], [.07, D.waistRx + g + .002, D.waistRz + g + .002, .004 + .02 * D.b]];
    x.skirt(rings, WHITE); const R = dense(rings, 34), sk = x.flow[x.flow.length - 1];
    x.HB(M(band(R, -.5, -.48, .006, 2.3), C.red, { th: .6 })); stick(x, sk);
    x.legSwing = Math.min(x.legSwing, .65);
  } });
  TOPS['pirate-shirt'] = () => ({ col: C.ivory, g: .022, ua: C.ivory, la: C.ivory, sleeveG: .03, deco(x) {
    vShirt(x, .24, .455, 0, .32, x.skin, .002);
    x.tw(-.08, .43, .32, TAU - .32, x.tg + .006, '#2b2a30', .01, { nu: 26, nv: 10 });
    for (const y of [.3, .34, .38]) { const p = x.pt(y, 0, x.tg + .004); x.T(P(box(.05, .004, .004, C.leather, { line: false }), p[0], p[1], p[2], 0, 0, y === .34 ? -.4 : .4)); }
    EXTRAS.sash(x);
    x.ring('la', .88, .036, .06, C.ivory); x.ring('la', .95, .02, .02, C.leather, { th: .6 });
  } });
  LEGS['peg-leg'] = D => Object.assign(LEGS.pantaloons(D), { peg: true });
  function pegLeg(x, col) {
    const kn = x.J.kn[1], D = x.D, L = L_LEG + ANKLE / D.ls, r0 = x.SEG.ll.rf(0);
    for (const c of kn.children) c.visible = false;
    const p = new T.Group(); kn.add(p);
    p.add(P(cyl(r0 + .034, r0 + .028, .08, col, 14), 0, -.035, 0), P(cyl(r0 + .036, r0 + .036, .016, C.gold, 14, { th: .6 }), 0, -.075, 0));
    p.add(P(cyl(.03, .024, .06, C.leather, 10), 0, -.1, 0), P(cyl(.021, .013, L - .13, C.wood, 10), 0, -.13 - (L - .13) / 2, 0));
    p.add(P(cyl(.024, .024, .012, C.gold, 10, { th: .5 }), 0, -.15, 0), P(cyl(.016, .017, .016, IRON, 10), 0, -L + .008, 0));
  }
  function wingFan(n, len, wid, cols) {
    const w = new T.Group();
    for (let i = 0; i < n; i++) w.add(P(feather(len * (1 - i * .09), wid, cols[i % cols.length]), 0, 0, -i * .002, 0, 0, -(PI / 2 - .25 - i * .2)));
    return w;
  }
  function griffinWings(body, x, o) {
    const ws = [];
    for (const s of [1, -1]) {
      const pv = new T.Group(); pv.position.set(s * o.r * .62, o.r * .7, o.len * .35); pv.rotation.set(-.75, s > 0 ? 0 : PI, 0); body.add(pv);
      const f = wingFan(6, o.r * 3.4, o.r * 1.3, ['#fbf6ea', '#d9a441', '#c8964a']); pv.add(f); ws.push({ f, s });
    }
    x.anim.push((t, pose, cad) => { const w = pose === 'walk', fl = w ? .5 + .5 * Math.sin(t * cad * 2) : Math.pow(Math.max(0, Math.sin(t * .9)), 8); for (const q of ws) q.f.rotation.z = .7 + fl * .5 + (x.petRoll || 0) * .4; });
  }
  function phoenixLike(x) {
    const g = new T.Group(), home = [x.D.shW + .36, 1.32, .02]; g.position.set(home[0], home[1], home[2]); g.scale.setScalar(1.7); x.root.add(g);
    const RD = '#d0482a', OR = '#f0a030', YE = '#ffd77a', b = new T.Group(); b.rotation.y = -.5; g.add(b);
    b.add(ell(.042, .048, .075, RD, { rim: '#ffffff' }), P(ell(.03, .034, .056, OR, { line: false }), 0, -.016, .016));
    const hd = new T.Group(); hd.position.set(0, .065, .07); b.add(hd);
    hd.add(ell(.03, .03, .034, RD, { rim: '#ffffff' }), P(M(new T.ConeGeometry(.011, .036, 6), C.gold, { th: .5 }), 0, -.008, .042, PI / 2 + .5));
    for (const s of [1, -1]) hd.add(P(disc(.008, .008, YE), s * .022, .008, .02, 0, s * 1.0, 0), P(disc(.0035, .0035, C.feat), s * .0228, .008, .021, 0, s * 1.0, 0));
    for (let i = 0; i < 3; i++) hd.add(P(feather(.07 - i * .01, .022, i ? OR : YE), 0, .022, -.004 - i * .01, -.5 - i * .35, 0, 0));
    const wings = [];
    for (const s of [1, -1]) { const pv = new T.Group(); pv.position.set(s * .03, .03, 0); pv.rotation.y = s > 0 ? -.15 : PI + .15; b.add(pv); const f = wingFan(6, .2, .065, [YE, OR, OR, RD]); pv.add(f); wings.push(f); }
    const tail = new T.Group(); tail.position.set(0, -.012, -.07); tail.rotation.x = -2.5; b.add(tail);
    for (const [zr, col, l] of [[0, YE, .3], [.22, OR, .26], [-.22, OR, .26], [.42, RD, .2], [-.42, RD, .2]]) tail.add(P(feather(l, .05, col), 0, 0, 0, 0, 0, zr));
    b.add(glowBall(.2, .1), glowBall(.12, .14));
    const embers = []; for (let i = 0; i < 9; i++) { const m = flat(new T.SphereGeometry(.007, 6, 5), i % 2 ? YE : OR); g.add(m); embers.push(m); }
    x.anim.push((t, pose, cad) => {
      const w = pose === 'walk', u = t * cad, f = Math.sin(w ? u * 2 : t * 5);
      for (const m of wings) m.rotation.z = .15 + f * .55;
      g.position.set(home[0] + Math.sin(w ? u : t * .8) * .02, home[1] + Math.sin(w ? u : t * 2.2) * .03 - f * .01, home[2] + (w ? .05 : 0));
      b.rotation.x = w ? .2 : Math.sin(t * 1.2) * .06; hd.rotation.y = Math.sin(t * .7) * .4; tail.rotation.z = Math.sin(t * 1.6) * .12;
      embers.forEach((m, i) => { const k = ((t * .45) + i / embers.length) % 1, a = i * 2.4; m.position.set(Math.cos(a) * .05 + Math.sin(t * 2 + i) * .01, -.06 - k * .12 + k * k * .3, -.06 + Math.sin(a) * .04); m.scale.setScalar(1 - k); });
    });
  }
  const WOLF = { k: 1.6, h: .3, r: .074, len: .17, hr: .074, col: '#6c767b', fur: '#77828a', furAmp: .06, furFq: 10, belly: '#cfc9bc', muzzle: '#ddd7ca', paw: '#5a6368', ear: '#545d62', point: true, sleekHead: true, ruff: true, eye: C.gold, tail: 'bush', snout: 1.45, snoutW: .9, legR: .34, gait: .65, dx: .54 };
  COMPANIONS.wolf = x => quadruped(x, WOLF);
  COMPANIONS['mini-horse'] = x => quadruped(x, {
    k: 1.5, h: .225, r: .098, len: .165, hr: .07, col: '#a9683a', belly: '#b97a48', paw: '#33241b', tail: 'none', legR: .42, gait: .5, dx: .52,
    post(body, head, tail) {
      const c = '#a9683a', m = '#f3e2bd', r = .098, len = .165, hr = .07, f = { th: .6 };
      while (head.children.length) head.remove(head.children[0]);
      head.position.set(0, r * 2.25, len * 1.22);
      body.add(P(ell(r * .56, r * 1.25, r * .66, c), 0, r * 1.15, len * .9, .5));
      head.add(P(ell(hr * .78, hr * .82, hr * .95, c), 0, 0, 0), P(ell(hr * .6, hr * .58, hr * 1.15, c, { th: .6 }), 0, -hr * .5, hr * .95, .55), P(ell(hr * .5, hr * .46, hr * .5, '#e9d3b0', { th: .5 }), 0, -hr * 1.0, hr * 1.7, .55));
      head.add(P(ell(hr * .16, hr * .1, hr * .7, '#fbf6ea', { line: false }), 0, hr * .08, hr * .98, .55));
      for (const s of [1, -1]) {
        head.add(P(flat(new T.SphereGeometry(hr * .15, 8, 6), C.feat), s * hr * .66, hr * .16, hr * .42), P(flat(new T.SphereGeometry(hr * .05, 6, 5), '#ffffff'), s * hr * .72, hr * .22, hr * .5));
        head.add(P(flat(new T.SphereGeometry(hr * .07, 6, 5), C.feat), s * hr * .24, -hr * 1.02, hr * 2.08));
        head.add(P(M(new T.ConeGeometry(hr * .22, hr * .62, 6), c, { th: .6 }), s * hr * .46, hr * .95, -hr * .2, -.15, 0, -s * .25));
      }
      head.add(P(furBall(hr * .42, hr * .34, hr * .5, m, .16, 9, f), 0, hr * .78, hr * .32, .5));
      for (let i = 0; i < 5; i++) { const k = i / 4; body.add(P(furBall(r * .22, r * .5, r * .36, m, .14, 9, f), 0, r * (2.3 - k * 1.2), len * (1.0 - k * .42), .5)); }
      tail.add(tube([[0, 0, 0], [0, -r * .1, -r * .5], [0, -r * 1.1, -r * .8], [0, -r * 2.1, -r * .62]], r * .2, m), P(ell(r * .26, r * .7, r * .28, m, { th: .5 }), 0, -r * 1.5, -r * .74, -.12));
    },
  });
  COMPANIONS['white-lion'] = x => quadruped(x, { k: 1.35, h: .2, r: .088, len: .15, hr: .088, col: '#f1ebdd', belly: '#fbf6ea', muzzle: '#fbf6ea', paw: '#ece3cf', round: true, tail: 'tuft', tuft: '#d8c9a8', mane: '#e8dcc2', eye: '#6fb6d8', snout: .85, snoutW: 1.15, legR: .42, gait: .5, dx: .5, smile: true });
  COMPANIONS.griffin = x => { const o = { k: 1.5, h: .25, r: .078, len: .16, hr: .068, col: '#c8964a', headCol: '#fbf6ea', belly: '#e6c890', paw: C.gold, ear: '#fbf6ea', point: true, beak: C.gold, eye: C.gold, tail: 'tuft', tuft: '#8a5a2a', legR: .38, gait: .6, dx: .56 }; o.post = body => griffinWings(body, x, o); quadruped(x, o); };
  COMPANIONS.phoenix = x => phoenixLike(x);

  const TIERS = [
    { id: 'common', name: 'Common', color: '#8a7a5c' }, { id: 'uncommon', name: 'Uncommon', color: '#2f6b55' }, { id: 'rare', name: 'Rare', color: '#1f5a66' },
    { id: 'epic', name: 'Epic', color: '#5e1150' }, { id: 'legendary', name: 'Legendary', color: '#d9a441' }, { id: 'mythic', name: 'Mythic', color: '#f2cf6a' },
  ];
  const fmtN = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const plural = (n, w) => fmtN(n) + ' ' + w + (n === 1 ? '' : 's');
  function reqInfo(q, r) {
    const k = q[0], n = q[1];
    if (k === 'rank') return { how: 'Rank: ' + n, short: 'rank ' + n, label: 'Rank ' + n, have: RANKS.indexOf(r.rank) + 1, need: RANKS.indexOf(n) + 1 };
    if (k === 'level') { const v = n === 500 ? 'the fifth voyage' : n === 1000 ? 'the tenth voyage' : null; return { how: v ? 'Finish ' + v : 'Won on the Level ' + n + ' island', short: v || 'the Level ' + n + ' island', label: 'Path level', have: r.level, need: n }; }
    if (k === 'streak') return { how: 'For a ' + n + ' day streak', short: 'a ' + n + ' day streak', label: 'Day streak', have: r.streak, need: n };
    if (k === 'books') return { how: 'Finish ' + plural(n, 'book'), short: plural(n, 'book') + ' finished', label: 'Books finished', have: r.books, need: n };
    if (k === 'days') return { how: 'Read on ' + plural(n, 'day'), short: plural(n, 'day') + ' read', label: 'Days read', have: r.daysRead, need: n };
    if (k === 'tests') return { how: 'Take your first speed test', short: 'a first speed test', label: 'Speed tests', have: r.speedTests, need: n };
    if (k === 'invites') {
      const inv = r.invited || [], counted = inv.filter(f => f.days >= INVITE_DAYS).length, wait = inv.filter(f => f.days < INVITE_DAYS), txt = n === 1 ? '1 friend joined (reads on ' + INVITE_DAYS + ' days)' : fmtN(n) + ' friends joined (each reads on ' + INVITE_DAYS + ' days)';
      const note = Math.min(counted, n) + ' of ' + fmtN(n) + ' counted.' + (counted < n && wait.length ? ' ' + wait.length + (wait.length === 1 ? ' more is' : ' more are') + ' reading: ' + wait.map(f => f.name + ' ' + f.days + ' of ' + INVITE_DAYS + ' days').join(', ') + '.' : '');
      return { how: txt, short: txt, label: 'Friends who joined', have: counted, need: n, note, segs: { counted, waiting: wait.length } };
    }
    if (k === 'circle') { const m = Math.min(n, CIRCLE_CAP); return { how: 'Read with a circle of ' + m, short: 'a circle of ' + m, label: 'People in your circle', have: Math.min(r.circle, CIRCLE_CAP), need: m }; }
    if (k === 'vocab') return { how: 'Know ' + fmtN(n) + ' word families', short: fmtN(n) + ' word families', label: 'Word families known', have: r.vocab, need: n };
    if (k === 'wpm') return { how: 'Read at ' + fmtN(n) + ' words a minute with ' + WPM_MIN_COMP + '% understood', short: fmtN(n) + ' words a minute', label: 'Best speed, ' + WPM_MIN_COMP + '% understood', have: r.wpmComp >= WPM_MIN_COMP ? r.wpm : 0, need: n };
    if (k === 'rlevel') return { how: 'Reach reading level ' + n, short: 'reading level ' + n, label: 'Reading level', have: r.readingLevel, need: n };
    return { how: 'Read ' + n + '% faster than your first test', short: n + '% faster reading', label: 'Faster than your first test (%)', have: r.speedGain, need: n };
  }
  function resolve(reqs, r) {
    if (!reqs.length) return { how: 'Starter', needs: [], unlocked: true };
    const I = reqs.map(q => reqInfo(q, r)), sh = I.map(i => i.short), how = I.length === 1 ? I[0].how : sh.slice(0, -1).join(', ') + ' and ' + sh[sh.length - 1];
    return { how: how[0].toUpperCase() + how.slice(1), needs: I.map(i => Object.assign({ label: i.label, have: i.have, need: i.need }, i.note ? { note: i.note, segs: i.segs } : {})), unlocked: I.every(i => i.have >= i.need) };
  }
  const GROUPS = { dog: 'Dogs', goldendoodle: 'Dogs', samoyed: 'Dogs', husky: 'Dogs', borzoi: 'Dogs', 'black-terrier': 'Dogs', 'golden-hound': 'Dogs', cat: 'Cats', 'russian-blue': 'Cats', 'siberian-cat': 'Cats', parrot: 'Birds', owl: 'Birds', macaw: 'Birds', 'golden-parrot': 'Birds', hatchling: 'Dragons', dragon: 'Dragons', 'silver-dragon': 'Dragons', 'golden-dragon': 'Dragons', 'mini-horse': 'Horses', wolf: 'Legends', griffin: 'Legends', phoenix: 'Legends', 'white-lion': 'Legends' };
  const item = (id, slot, name, tier, color, ...reqs) => Object.assign({ id, slot, name, tier, color, reqs }, slot === 'companion' && id !== 'none' ? { group: GROUPS[id] || 'Wild' } : {}, resolve(reqs, READER));
  const GOLD = '#e0b040';
  const catalogue = [
    item('none', 'hat', 'No hat', 'common', null),
    item('sailor-cap', 'hat', 'Sailor cap', 'common', C.ivory, ['rank', 'Deckhand']),
    item('bandana', 'hat', 'Bandana', 'common', C.red, ['rank', 'Deckhand']),
    item('straw-hat', 'hat', 'Straw hat', 'common', C.straw, ['days', 10]),
    item('helmet', 'hat', 'Helmet', 'uncommon', C.gold, ['level', 10]),
    item('tricorn', 'hat', 'Tricorn', 'uncommon', C.hat, ['level', 15]),
    item('hood', 'hat', 'Hood', 'uncommon', C.green, ['level', 20]),
    item('ushanka', 'hat', 'Fur hat (ushanka)', 'uncommon', '#9c7c58', ['level', 20]),
    item('feathered-cap', 'hat', 'Feathered cap', 'rare', C.green, ['gain', 15]),
    item('laurel', 'hat', 'Laurel wreath', 'rare', C.green, ['streak', 30]),
    item('mortarboard', 'hat', "Scholar's cap", 'rare', C.plum, ['rlevel', 8]),
    item('captain-hat', 'hat', "Captain's hat", 'epic', C.red, ['rank', 'Captain']),
    item('crown', 'hat', 'Crown', 'epic', C.gold, ['level', 100]),
    item('bicorne', 'hat', "Admiral's bicorne", 'legendary', C.navy, ['rank', 'Admiral']),
    item('golden-laurel', 'hat', 'Golden laurel', 'legendary', GOLD, ['streak', 365]),
    item('nasal-helm', 'hat', 'Nasal helm', 'uncommon', C.steel, ['streak', 10]),
    item('skull-bandana', 'hat', 'Skull and bones bandana', 'uncommon', '#1d2226', ['level', 25]),
    item('knight-helm', 'hat', "Knight's plumed helm", 'legendary', C.steel, ['wpm', 500]),
    item('templar-helm', 'hat', 'Templar great helm', 'legendary', '#f4f0e6', ['invites', 30]),
    item('golden-crown', 'hat', 'Golden crown', 'mythic', GOLD, ['level', 1000]),
    item('sweater', 'top', 'Reading sweater', 'common', C.teal),
    item('white-tee', 'top', 'White tee', 'common', '#f4f0e6'),
    item('sailor-shirt', 'top', 'Striped sailor shirt', 'common', C.ivory, ['rank', 'Deckhand']),
    item('tunic', 'top', 'Linen tunic', 'common', C.linen, ['streak', 7]),
    item('explorer-vest', 'top', "Explorer's vest", 'common', C.khaki, ['tests', 1]),
    item('track-jacket', 'top', 'Track jacket', 'uncommon', '#1d2226', ['wpm', 250]),
    item('waistcoat', 'top', 'Waistcoat and shirt', 'uncommon', C.red, ['level', 20]),
    item('cloak', 'top', 'Cloak', 'uncommon', C.plum, ['streak', 21]),
    item('navigator-jacket', 'top', "Navigator's jacket", 'rare', C.teal, ['rank', 'Navigator']),
    item('scholar-robe', 'top', "Scholar's robe", 'epic', C.plum, ['books', 50]),
    item('captain-coat', 'top', "Captain's coat", 'epic', C.red, ['rank', 'Captain']),
    item('admiral-coat', 'top', "Admiral's dress coat", 'legendary', C.navy, ['rank', 'Admiral']),
    item('braided-coat', 'top', 'Gold-braided coat', 'legendary', C.ivory, ['rank', 'Fleet Admiral']),
    item('pirate-shirt', 'top', 'Pirate shirt and sash', 'uncommon', C.ivory, ['level', 25]),
    item('chainmail', 'top', 'Chainmail hauberk', 'rare', C.steel, ['days', 100]),
    item('knight-plate', 'top', 'Knight plate armour', 'epic', C.steel, ['wpm', 400]),
    item('templar-surcoat', 'top', 'Templar surcoat', 'epic', '#f4f0e6', ['invites', 15]),
    item('pirate-coat', 'top', "Pirate captain's coat", 'epic', '#2b2a30', ['circle', 8]),
    item('golden-robe', 'top', "Golden scholar's robe", 'mythic', GOLD, ['books', 200]),
    item('trousers', 'legs', 'Trousers', 'common', C.slate),
    item('grey-trousers', 'legs', 'Grey trousers', 'common', '#8b9097'),
    item('skirt', 'legs', 'Long skirt', 'common', C.teal),
    item('sailor-trousers', 'legs', 'Sailor trousers', 'common', C.ivory, ['rank', 'Lookout']),
    item('track-trousers', 'legs', 'Track trousers', 'uncommon', '#1d2226', ['gain', 10]),
    item('breeches', 'legs', 'Breeches', 'uncommon', C.tan, ['level', 25]),
    item('robe-hem', 'legs', 'Robe hem', 'rare', C.plum, ['books', 25]),
    item('pantaloons', 'legs', 'Striped pantaloons', 'rare', C.red, ['level', 40]),
    item('peg-leg', 'legs', 'Peg leg', 'rare', C.wood, ['level', 45]),
    item('bare', 'feet', 'Bare feet', 'common', null),
    item('shoes', 'feet', 'Shoes', 'common', C.leather),
    item('white-trainers', 'feet', 'White trainers', 'common', '#f4f0e6', ['days', 10]),
    item('boots', 'feet', 'Boots', 'common', C.dark, ['rank', 'Lookout']),
    item('sandals', 'feet', 'Sandals', 'uncommon', C.wood, ['streak', 21]),
    item('buckled-boots', 'feet', 'Buckled boots', 'epic', C.leather, ['rank', 'Captain']),
    item('none', 'held', 'Empty hands', 'common', null),
    item('book', 'held', 'Book', 'common', C.red),
    item('dbeyt', 'held', "Don't Believe Everything You Think", 'common', '#f6f3ea'),
    item('scroll', 'held', 'Scroll', 'common', C.ivory, ['streak', 3]),
    item('books', 'held', 'Stack of books', 'common', C.teal, ['books', 3]),
    item('sword', 'held', 'Sword', 'common', C.steel, ['level', 5]),
    item('cane', 'held', 'Cane', 'uncommon', C.dark, ['rlevel', 4]),
    item('map-scroll', 'held', 'Map scroll', 'uncommon', C.ivory, ['level', 15]),
    item('quill', 'held', 'Quill', 'rare', C.ivory, ['books', 25]),
    item('dragon-egg', 'held', 'Dragon egg', 'rare', C.green, ['streak', 30]),
    item('club', 'held', 'Club', 'rare', C.wood, ['level', 30]),
    item('lantern', 'held', 'Lantern', 'rare', C.glow, ['vocab', 1000]),
    item('compass', 'held', 'Compass', 'rare', C.gold, ['rank', 'Navigator']),
    item('staff', 'held', 'Staff', 'rare', C.wood, ['level', 50]),
    item('mini-ship', 'held', 'Model ship', 'rare', C.wood, ['level', 50]),
    item('tome', 'held', 'Great book', 'epic', C.plum, ['vocab', 3500]),
    item('spyglass', 'held', 'Spyglass', 'epic', C.teal, ['rank', 'Captain']),
    item('cutlass', 'held', 'Cutlass', 'uncommon', C.steel, ['days', 40]),
    item('boarding-axe', 'held', 'Boarding axe', 'uncommon', C.wood, ['circle', 3]),
    item('rapier', 'held', 'Rapier', 'rare', C.steel, ['vocab', 2000]),
    item('flanged-mace', 'held', 'Flanged mace', 'rare', C.steel, ['invites', 3]),
    item('broadsword', 'held', 'Broadsword', 'rare', C.steel, ['wpm', 350]),
    item('crew-banner', 'held', 'Crew banner', 'rare', C.teal, ['circle', 5]),
    item('longsword', 'held', 'Longsword', 'epic', C.steel, ['gain', 25]),
    item('war-hammer', 'held', 'War hammer', 'epic', C.steel, ['rlevel', 10]),
    item('trident', 'held', 'Trident', 'epic', C.gold, ['invites', 10]),
    item('templar-sword', 'held', 'Templar sword', 'legendary', '#f4f0e6', ['vocab', 5000]),
    item('golden-ship', 'held', 'Golden model ship', 'mythic', GOLD, ['level', 500]),
    item('none', 'extra', 'Nothing extra', 'common', null),
    item('glasses', 'extra', 'Reading glasses', 'common', C.ink, ['books', 1]),
    item('wire-glasses', 'extra', 'Round wire glasses', 'common', '#b8935a'),
    item('medal', 'extra', 'Medal', 'uncommon', C.gold, ['books', 10]),
    item('scarf', 'extra', 'Scarf', 'uncommon', C.red, ['streak', 14]),
    item('shoulder-bag', 'extra', 'Shoulder bag', 'uncommon', C.wood, ['days', 25]),
    item('eyepatch', 'extra', 'Eyepatch', 'uncommon', C.ink, ['level', 15]),
    item('sash', 'extra', 'Crew sash', 'rare', C.red, ['circle', 5]),
    item('cape', 'extra', 'Cape', 'rare', C.red, ['level', 45]),
    item('round-shield', 'extra', 'Round shield', 'uncommon', C.wood, ['level', 20]),
    item('kite-shield', 'extra', 'Kite shield', 'rare', C.teal, ['days', 60]),
    item('hook-hand', 'extra', 'Hook hand', 'rare', C.steel, ['level', 40]),
    item('templar-shield', 'extra', 'Templar kite shield', 'epic', '#f4f0e6', ['invites', 10]),
    item('legend-cape', 'extra', 'Legend cape', 'mythic', C.plum, ['rank', 'Sea Legend']),
    item('none', 'companion', 'No companion', 'common', null),
    item('crab', 'companion', 'Crab', 'uncommon', C.red, ['level', 10]),
    item('dog', 'companion', 'Dog', 'uncommon', '#b98a55', ['invites', 1]),
    item('cat', 'companion', 'Cat', 'uncommon', '#4a565c', ['days', 50]),
    item('squirrel', 'companion', 'Squirrel', 'uncommon', '#9a5a2c', ['days', 50]),
    item('russian-blue', 'companion', 'Russian blue', 'uncommon', '#6d8296', ['circle', 2]),
    item('siberian-cat', 'companion', 'Siberian cat', 'rare', '#8a7560', ['books', 20]),
    item('husky', 'companion', 'Siberian husky', 'rare', '#6f7a80', ['level', 35]),
    item('samoyed', 'companion', 'Samoyed', 'rare', '#fbf6ea', ['streak', 45]),
    item('borzoi', 'companion', 'Borzoi', 'epic', '#f1e9d6', ['rank', 'Captain']),
    item('mini-horse', 'companion', 'Mini horse', 'common', '#a9683a'),
    item('black-terrier', 'companion', 'Black Russian terrier', 'epic', '#20262a', ['level', 60]),
    item('bear-cub', 'companion', 'Bear cub', 'legendary', '#6b4a2c', ['days', 300]),
    item('fish', 'companion', 'Fish out of water', 'uncommon', C.teal, ['streak', 21]),
    item('goldendoodle', 'companion', 'Goldendoodle', 'rare', '#8a5a34', ['books', 15]),
    item('fox', 'companion', 'Fox', 'rare', '#b5552a', ['level', 30]),
    item('parrot', 'companion', 'Parrot', 'rare', C.green, ['streak', 60]),
    item('hatchling', 'companion', 'Dragon hatchling', 'rare', C.green, ['days', 100]),
    item('crocodile', 'companion', 'Crocodile', 'epic', '#3f6b3a', ['level', 75]),
    item('owl', 'companion', 'Owl', 'epic', '#7a5a3a', ['streak', 100]),
    item('dragon', 'companion', 'Dragon', 'epic', C.green, ['level', 100]),
    item('macaw', 'companion', 'Scarlet macaw', 'legendary', C.red, ['streak', 200]),
    item('silver-dragon', 'companion', 'Silver dragon', 'legendary', C.steel, ['rank', 'Admiral'], ['days', 500]),
    item('wolf', 'companion', 'Grey wolf', 'epic', '#6c767b', ['invites', 5]),
    item('griffin', 'companion', 'Griffin', 'legendary', '#c8964a', ['invites', 15]),
    item('phoenix', 'companion', 'Phoenix', 'legendary', '#f0a030', ['invites', 30]),
    item('white-lion', 'companion', 'White lion cub', 'legendary', '#f3ede0', ['circle', 8], ['invites', 10]),
    item('golden-parrot', 'companion', 'Golden parrot', 'mythic', GOLD, ['streak', 500]),
    item('golden-hound', 'companion', 'Golden hound', 'mythic', GOLD, ['days', 1000]),
    item('golden-dragon', 'companion', 'Golden dragon', 'mythic', GOLD, ['streak', 365], ['books', 100], ['level', 500], ['rank', 'Fleet Admiral']),
  ];
  const RELIC_SET_ITEMS={'giant-tree':'squirrel','doodle-park':'goldendoodle','lighthouse':'spyglass','volcano':'broadsword','temple-ruins':'staff','stone-fort':'kite-shield','jungle-waterfall':'parrot','rock-arch':'lantern','shipwreck':'hook-hand','twin-peaks':'ushanka','observatory':'compass','windmill':'straw-hat','pagoda':'quill','skull-rock':'skull-bandana','ice':'samoyed','library-tower':'tome','colossus':'laurel','market-harbour':'shoulder-bag','stone-circle':'cloak','treasure':'map-scroll'};
  const RELIC_ISLANDS = { 'giant-tree': 'Elder Tree', 'doodle-park': 'Doodle Park', lighthouse: 'Lighthouse Rock', volcano: 'Ember Peak', 'temple-ruins': 'Sunken Temple', 'stone-fort': 'Fort Vellum', 'jungle-waterfall': 'Mistfall Isle', 'rock-arch': 'Needle Eye', shipwreck: 'Wreck Reef', 'twin-peaks': 'Two Sisters', observatory: 'Stargazer Hill', windmill: "Miller's Rest", pagoda: 'Crane Crag', 'skull-rock': 'Skull Rock', ice: 'Frostglass Isle', 'library-tower': 'Last Library', colossus: 'Reader of Bronze', 'market-harbour': 'Lantern Harbour', 'stone-circle': 'Standing Pages', treasure: 'Treasure Island' };
  const ownedRelics = (() => { try { const v = typeof localStorage === 'undefined' ? [] : JSON.parse(localStorage.getItem('rm-relics') || '[]'); return Array.isArray(v) ? v.filter(k => typeof k === 'string') : []; } catch (e) { return []; } })();
  for (const isl in RELIC_SET_ITEMS) {
    const it = catalogue.find(i => i.id === RELIC_SET_ITEMS[isl]); if (!it) continue;
    const have = new Set(ownedRelics.filter(k => k.split(':')[0] === isl).map(k => k.split(':')[1]).filter(n => /^[0-2]$/.test(n))).size, name = RELIC_ISLANDS[isl];
    it.relicSet = isl; it.needs = [{ label: name + ' relics', have, need: 3 }].concat(it.unlocked ? [] : it.needs);
    it.how = 'Complete the ' + name + ' relic set, or ' + it.how[0].toLowerCase() + it.how.slice(1);
    if (have >= 3) it.unlocked = true;
  }
  const EMBER_ITEMS=[{id:'ember-lantern',slot:'belt',name:'Ember lantern',tier:'rare'},{id:'soot-gold-cloak',slot:'back',name:'Soot-gold cloak',tier:'epic'},{id:'burner-mask',slot:'mask',name:"Burner's mask",tier:'epic'},{id:'book-familiar',slot:'familiar',name:'Book familiar',tier:'legendary'}];
  const EMBER_SOURCE="Found in the Burners' furnace";
  const EMBER_COLORS = { 'ember-lantern': '#ff8a3a', 'soot-gold-cloak': '#2a2522', 'burner-mask': '#b8873a', 'book-familiar': '#7a2a1e' };
  const EMBER_TEST = (() => { try { return typeof location !== 'undefined' && new URLSearchParams(location.search).get('ember') === 'all'; } catch (e) { return false; } })();
  const emberOwned = new Set();
  const isEmber = id => EMBER_ITEMS.some(e => e.id === id);
  function readEmberOwned() { try { const v = typeof localStorage === 'undefined' ? null : JSON.parse(localStorage.getItem('rm-ember') || 'null'); return v && Array.isArray(v.owned) ? v.owned.filter(isEmber) : []; } catch (e) { return []; } }
  for (const s of ['belt', 'back', 'mask', 'familiar']) catalogue.push(item('none', s, s === 'familiar' ? 'No familiar' : s === 'back' ? 'No cloak' : s === 'mask' ? 'No mask' : 'Nothing on the belt', 'common', null));
  EMBER_ITEMS.forEach((e, i) => catalogue.push({ id: e.id, slot: e.slot, name: e.name, tier: e.tier, color: EMBER_COLORS[e.id], reqs: [], ember: true, order: i, source: EMBER_SOURCE, how: EMBER_SOURCE, needs: [], unlocked: false }));
  function setEmberOwned(list) {
    emberOwned.clear(); for (const id of EMBER_TEST ? EMBER_ITEMS.map(e => e.id) : Array.isArray(list) ? list : []) if (isEmber(id)) emberOwned.add(id);
    const n = emberOwned.size;
    for (const it of catalogue) {
      if (!it.ember) continue; const have = emberOwned.has(it.id);
      it.unlocked = have;
      it.how = have ? EMBER_SOURCE + '. Yours to keep.' : EMBER_SOURCE + '. Ember item ' + (it.order + 1) + ' of ' + EMBER_ITEMS.length + '.';
      it.needs = have ? [] : [{ label: 'Ember items earned', have: Math.min(n, it.order + 1), need: it.order + 1, note: 'The furnace is in a vault under the castle library. Each win there keeps the next Ember item, in order, one a day at most.' }];
    }
    return [...emberOwned];
  }
  setEmberOwned(readEmberOwned());
  const WALK_RULES = { moonwalk: ['epic', ['level', 80]], levitate: ['legendary', ['days', 500]], meditate: ['legendary', ['streak', 200], ['books', 60]], stroll: ['common'], shuffle: ['common'], bounce: ['common'], sneak: ['uncommon', ['level', 20]], skip: ['rare', ['gain', 10]], hero: ['legendary', ['days', 365]], strut: ['epic', ['rank', 'Captain']], march: ['legendary', ['rank', 'Fleet Admiral']] };
  for (const w of WALK_LIST) { const q = WALK_RULES[w.id]; Object.assign(w, { tier: q[0], reqs: q.slice(1) }, resolve(q.slice(1), READER)); }
  function braid(x) {
    for (const y of [.3, .23, .16, .09]) for (const s of [1, -1]) { x.tw(y, y + .018, s > 0 ? .06 : -.34 + y * .3, s > 0 ? .34 - y * .3 : -.06, x.tg + .012, C.gold, .006, { nu: 6, nv: 2 }); x.btn(s * (.34 - y * .3), y + .009, .01); }
    x.tb(-.09, -.06, x.tg + .004, C.gold, { th: .6 });
  }
  const VARIANTS = {
    'golden-laurel': { base: 'laurel', pal: { green: GOLD, leather: '#c08e2e', gold: '#fff0b8' } },
    'golden-crown': { base: 'crown', pal: { gold: '#f0c24e', red: '#ffd77a', teal: '#fbf6ea' }, post: x => { x.J.head.add(P(glowBall(.13, .12), 0, HD.cy + HD.ry + .04, HD.cz), P(flat(new T.TorusGeometry(.12, .006, 5, 30), C.glow, .7), 0, HD.cy + HD.ry + .075, HD.cz, PI / 2 - .1)); } },
    'braided-coat': { base: 'admiral-coat', pal: { navy: '#efe2c4', red: '#5e1150' }, post: braid },
    'golden-robe': { base: 'scholar-robe', pal: { plum: GOLD, gold: '#fff0b8', ivory: '#5e1150' } },
    'golden-ship': { base: 'mini-ship', pal: { wood: GOLD, ivory: '#fff0b8', leather: '#c08e2e', red: '#fbf6ea' }, post: x => { const h = x.J.hand[1].children[x.J.hand[1].children.length - 1]; h.add(P(glowBall(.22, .1), .15, -.03, .2), P(glowBall(.13, .12), .15, -.03, .2)); } },
    macaw: { base: 'parrot', pal: { green: '#a63a2a', teal: '#2f5fa8', red: '#d9a441' } },
    'golden-parrot': { base: 'golden-parrot', pal: { green: GOLD, teal: '#c08e2e', red: '#fff0b8', ivory: '#fff6dc' } },
    'pirate-coat': { base: 'captain-coat', pal: { red: '#2b2a30' } },
    'skull-bandana': { base: 'bandana', pal: { red: '#1d2226' }, post: x => {
      const h = x.J.head, k = 1 + x.hairVol * .6, p = headPt(0, .5, .86, 1.13 * k), g = new T.Group(); g.position.set(p[0], p[1], p[2]); g.rotation.x = -.45; h.add(g);
      for (const s of [1, -1]) g.add(P(cyl(.0035, .0035, .056, C.ivory, 6, { th: .4 }), 0, -.006, -.002, 0, 0, s * .8), P(sph(.005, C.ivory, { line: false }), s * .02, -.026, -.002), P(sph(.005, C.ivory, { line: false }), s * .02, .014, -.002));
      g.add(P(ell(.017, .015, .007, C.ivory, { th: .4 }), 0, .002, .002), P(ell(.01, .006, .005, C.ivory, { line: false }), 0, -.012, .002));
      for (const s of [1, -1]) g.add(P(disc(.0045, .005, C.feat), s * .0065, .002, .0095));
    } },
  };
  function run(table, id, fallback, fn) {
    const v = VARIANTS[id], b = table[v ? v.base : id] || (fallback ? table[fallback] : null); if (!b) return null;
    if (!v) return fn(b);
    const keep = {}; for (const k in v.pal) { keep[k] = C[k]; C[k] = v.pal[k]; }
    try { return fn(b); } finally { for (const k in keep) C[k] = keep[k]; }
  }

  function defaults() {
    return {
      height: 1, build: .4, shoulders: .5, bodyType: 'neutral', skin: SKINS[1], hair: 'side', hairColor: HAIR_COLORS[2], face: 'gentle', faceShape: 'oval', eyeColor: EYE_COLORS[0], facialHair: 'none', makeup: 'none', walk: 'stroll',
      equipped: { hat: 'none', top: 'sweater', legs: 'trousers', feet: 'shoes', held: 'book', extra: 'none', companion: 'none', belt: 'none', back: 'none', mask: 'none', familiar: 'none' },
    };
  }
  const IDS = { hair: HAIR_STYLES, face: FACE_LIST, faceShape: FACE_SHAPES, bodyType: BODY_TYPES, facialHair: FACIAL_HAIR, makeup: MAKEUP, walk: WALK_LIST }, VALID = {};
  for (const it of catalogue) (VALID[it.slot] || (VALID[it.slot] = {}))[it.id] = 1;
  const isHex = v => typeof v === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v);
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const num = (v, a, b) => { const n = typeof v === 'number' || typeof v === 'string' ? parseFloat(v) : NaN; return isFinite(n) ? clamp(n, a, b) : null; };
  const first = (...v) => { for (const q of v) if (q != null) return q; };
  function merge(base, cfg) {
    const d = defaults(), c = isObj(cfg) ? cfg : {}, b = isObj(base) ? base : d, out = {};
    out.height = first(num(c.height, .85, 1.15), num(b.height, .85, 1.15), d.height); out.build = first(num(c.build, 0, 1), num(b.build, 0, 1), d.build); out.shoulders = first(num(c.shoulders, 0, 1), num(b.shoulders, 0, 1), d.shoulders);
    for (const k of ['skin', 'hairColor', 'eyeColor']) out[k] = isHex(c[k]) ? c[k] : isHex(b[k]) ? b[k] : d[k];
    for (const k in IDS) { const ok = v => typeof v === 'string' && IDS[k].some(o => o.id === v); out[k] = ok(c[k]) ? c[k] : ok(b[k]) ? b[k] : d[k]; }
    const ce = Object.assign({}, isObj(c.equipped) ? c.equipped : {}), be = isObj(b.equipped) ? b.equipped : {};
    if (ce.extra === 'parrot') { ce.extra = 'none'; if (ce.companion == null || ce.companion === 'none') ce.companion = 'parrot'; }
    out.equipped = {};
    const trial = typeof c.trial === 'string' ? c.trial : null;
    for (const sl of SLOTS) { const ok = v => typeof v === 'string' && VALID[sl][v] === 1 && (!isEmber(v) || emberOwned.has(v) || v === trial); out.equipped[sl] = ok(ce[sl]) ? ce[sl] : ok(be[sl]) ? be[sl] : d.equipped[sl]; }
    const res = {}; for (const k in d) res[k] = out[k];
    return res;
  }

  function build(cfg) {
    setHead(cfg.faceShape, (BT[cfg.bodyType] || BT.neutral).jaw);
    const x = context(cfg), D = x.D, J = x.J, eq = cfg.equipped;
    const top = run(TOPS, eq.top, 'sweater', b => b(D)), legs = (LEGS[eq.legs] || LEGS.trousers)(D);
    x.tg = top.g; x.lg = legs.g;
    {
      const S = x.SEG.ul, m = .004 - top.g; let X = 0, F = 0, B = 0;
      for (let i = 0; i <= 10; i++) { const t = i / 40, q = S.sf(t), r = S.rf(t) + legs.g; X = Math.max(X, D.legX + r); F = Math.max(F, r * q[0] + q[1]); B = Math.max(B, r * q[0] - q[1]); }
      B = Math.max(B, D.hipRz * .9 + D.seat * 1.4 + legs.g - .006);
      for (const r of x.TR) {
        const k = sstep(.01, -.09, r[0]); if (!k) continue;
        const fr = r[2] + r[3], bk = r[2] - r[3], nf = Math.max(fr, lerp(fr, F + m, k)), nb = Math.max(bk, lerp(bk, B + m, k));
        r[1] = Math.max(r[1], lerp(r[1], X + m, k)); r[2] = (nf + nb) / 2; r[3] = (nf - nb) / 2;
      }
      const top0 = ringAt(x.TR, .235), cb = top0[2] - top0[3], hb = ringAt(x.TR, -.09), hbk = hb[2] - hb[3];
      for (const r of x.TR) {
        if (r[0] <= -.09 || r[0] >= .235) continue;
        const u = (r[0] + .09) / .325, fr = r[2] + r[3], bk = Math.max(r[2] - r[3], lerp(hbk, cb, u) - .008 * Math.sin(PI * u));
        r[2] = (fr + bk) / 2; r[3] = (fr - bk) / 2;
      }
    }
    x.T(M(loft(inflate(x.TR, top.g), { seg: 26, n: 2.4 }), top.col));
    const sg = top.sleeveG || top.g * .8;
    if (top.ua) x.seg('ua', top.ua, sg); else x.seg('ua', x.skin, 0);
    if (top.la) x.seg('la', top.la, sg, top.flare ? { rf: t => x.SEG.la.rf(t) + sg + top.flare * Math.pow(t, 1.6), capB: 0 } : {}); else x.seg('la', x.skin, 0);
    const hs = lerp(1.1, 1.26, D.b) * D.hand;
    x.hands = [];
    J.hand.forEach((h, i) => {
      const s = i ? -1 : 1, shut = new T.Group(), open = new T.Group(); h.add(shut, open); open.visible = false; x.hands.push({ shut, open });
      shut.add(P(ell(.03 * hs, .046 * hs, .023 * hs, x.skin, { th: .55 }), 0, -.036, 0), P(ell(.011 * hs, .024 * hs, .012 * hs, x.skin, { th: .35 }), -s * .012, -.03, .024, .3, 0, 0));
      open.add(P(ell(.032 * hs, .034 * hs, .011 * hs, x.skin, { th: .5 }), 0, -.03, 0), P(ell(.028 * hs, .03 * hs, .01 * hs, x.skin, { th: .45 }), 0, -.074, .006, -.35), P(ell(.01 * hs, .024 * hs, .009 * hs, x.skin, { th: .35 }), -s * .036 * hs, -.03, .004, 0, 0, -s * .7));
    });
    const hemR = ringAt(x.TR, -.09)[1] + top.g - .005, hr = (yt, d) => { const r = ringAt(x.TR, yt); return [yt * D.ts + WAIST, r[1] + top.g - d, r[2] + top.g - d, r[3]]; }, lg = legs.g;
    x.HR = dense([[-.135, D.legX * .55, D.hipRz * .55 + D.seat * .3 + lg, -D.seat * .5], [-.09, D.legX + D.thigh * .55, D.hipRz * .9 + D.seat * .62 + lg, -D.seat * .78], [-.05, Math.min(hemR + .004, D.legX + D.thigh * .9 + lg), D.hipRz * .97 + D.seat * .5 + lg, -D.seat * .62], hr(-.09, .006), hr(-.055, .008), hr(-.02, .008)], 16);
    x.H(M(loft(x.HR, { seg: 22, n: 2.3 }), legs.col));
    const capR = Math.min(hemR, ringAt(x.TR, (.035 - WAIST) / D.ts)[1] + top.g - .004) - D.legX;
    const ulr = g => t => { const r = x.SEG.ul.rf(t) + g; return lerp(Math.min(r, lerp(capR, hemR - D.legX, sstep(0, .05, t))), r, sstep(.05, .16, t)); };
    if (legs.upper === null) { x.softThigh = true; x.seg('ul', legs.col, .003, { rf: ulr(.003), capT: .45 }); } else x.seg('ul', legs.col, legs.g, { rf: ulr(legs.g), capT: .45 });
    if (legs.lower) x.seg('ll', legs.lower, legs.lowerG == null ? legs.g : legs.lowerG, legs.lowerRf ? { rf: t => legs.lowerRf(x.SEG.ll.rf, t), capB: legs.capB } : {}); else x.seg('ll', x.skin, 0);
    hair(x); head(x);
    x.pad = .01; run(TOPS, eq.top, 'sweater', () => top.deco(x)); x.pad = 0; legs.deco(x); x.pad = .004; for (const f of x.after) f(); x.pad = .03;
    (FEET[eq.feet] || FEET.bare)(x);
    for (const q of [[HATS, eq.hat], [HELD, eq.held], [EXTRAS, eq.back !== 'none' && /cape$/.test(eq.extra) ? 'none' : eq.extra], [EMBER_WEAR, eq.belt], [EMBER_WEAR, eq.back], [EMBER_WEAR, eq.mask]]) run(q[0], q[1], null, b => b(x));
    { const seen = new Set(); x.root.traverse(o => seen.add(o)); run(COMPANIONS, eq.companion, null, b => b(x)); const parts = []; x.root.traverse(o => { if (!seen.has(o) && seen.has(o.parent)) parts.push(o); }); x.compParts = parts; }
    for (const id of [eq.top, eq.hat, eq.held, eq.extra, eq.companion]) if (VARIANTS[id] && VARIANTS[id].post) VARIANTS[id].post(x);
    if (legs.peg) pegLeg(x, legs.col);
    if (x.carry) (x.carry.both ? [0, 1] : [1]).filter(i => !x.hands[i].hook).forEach(i => { x.hands[i].busy = true; J.hand[i].add(P(ell(.031 * hs, .027 * hs, .03 * hs, x.skin, { th: .5 }), 0, -.058, .024), P(ell(.012 * hs, .02 * hs, .014 * hs, x.skin, { th: .35 }), (i ? 1 : -1) * .02, -.05, .03, 0, 0, (i ? 1 : -1) * .9)); });
    {
      const g = new T.Group(), sh = flat(new T.SphereGeometry(1, 20, 10), '#0a1c22', .5), gl = flat(new T.SphereGeometry(1, 20, 10), C.glow, .25), motes = [];
      sh.position.y = .022; gl.position.y = .16; g.add(sh, gl);
      for (let i = 0; i < 7; i++) { const m = flat(new T.SphereGeometry(.04, 8, 6), '#fff3c4'); g.add(m); motes.push(m); }
      g.visible = false; x.root.add(g); x.aura = { g, sh, gl, motes };
    }
    x.root.scale.setScalar(cfg.height); J.head.scale.setScalar(HEAD_K * Math.pow(cfg.height, -.45));
    return x;
  }
  function dispose(o) { o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); }

  const KEYS = ['hipY', 'hipRz', 'hipRy', 'tRx', 'tRy', 'tRz', 'br', 'hRx', 'hRy', 'hRz', 'sLx', 'sLy', 'sLz', 'eL', 'sRx', 'sRy', 'sRz', 'eR', 'lLx', 'lRx', 'lLz', 'lRz', 'kL', 'kR', 'lLy', 'lRy', 'kLy', 'kRy', 'fL', 'fR', 'lev'];
  function target(pose, t, x) {
    const D = x.D, c = x.carry, sw = x.legSwing, br = Math.sin(t * 1.7), o = {};
    for (const k of KEYS) o[k] = 0;
    o.sLz = D.abd; o.sRz = -D.abd; o.eL = -.14; o.eR = -.14; o.br = br; o.lLz = .03; o.lRz = -.03;
    const W0 = pose === 'walk' ? WALKS[x.cfg.walk] || WALKS.stroll : null;
    if (W0 && W0.mode) {
      const p = t * W0.cad, s = Math.sin(p), cs = Math.cos(p), hat = x.cfg.equipped.hat, tall = /bicorne|captain-hat|crown|mortarboard|straw/.test(hat) ? .05 : 0, hk2 = (x.cfg.height - .85) / .3;
      o.br = Math.sin(p * 2) * .5;
      const carry = () => { if (c) { o.sRx = c.sx; o.eR = c.el; o.sRz = -D.abd + (c.sz || 0); o.sRy = c.sy || 0; if (c.both) { o.sLx = c.sx; o.eL = c.el; o.sLz = D.abd - (c.sz || 0); o.sLy = -(c.sy || 0); } } };
      if (W0.mode === 'moon') {
        const k2 = Math.min(1, sw + .3), zf = .2 * k2, zb = -.34 * k2, H = Math.sqrt(.85 * .85 - zb * zb) - .004, ez = v => v * v * (3 - 2 * v);
        const ik = q => {
          const u = ((q / TAU) % 1 + 1) % 1, sl = u < .7, v = sl ? u / .7 : (u - .7) / .3, z = sl ? lerp(zf, zb, v) : lerp(zb, zf, ez(v)), f = sl ? 0 : .75 * Math.pow(Math.sin(PI * v), .6), ay = sl ? 0 : .19 * Math.sin(f) + .012 * Math.sin(PI * v);
          const dy = H - ay, Dd = Math.min(U_LEG + L_LEG - .002, Math.sqrt(dy * dy + z * z)), kn = PI - Math.acos(clamp((U_LEG * U_LEG + L_LEG * L_LEG - Dd * Dd) / (2 * U_LEG * L_LEG), -1, 1));
          const th = Math.atan2(-z, dy) - Math.acos(clamp((U_LEG * U_LEG + Dd * Dd - L_LEG * L_LEG) / (2 * U_LEG * Dd), -1, 1));
          return [th, kn, f - (th + kn) * .15];
        };
        const L = ik(p), R = ik(p + PI);
        o.lLx = L[0]; o.kL = L[1]; o.fL = L[2]; o.lRx = R[0]; o.kR = R[1]; o.fR = R[2]; o.lLz = .02; o.lRz = -.02;
        o.hipY = -(.85 - H) * D.ls + .014; o.tRx = .07; o.hRx = .07; o.tRy = .07 * s; o.hipRy = -.04 * s; o.hipRz = cs * .015;
        o.sLx = .12 + .04 * s; o.sRx = .12 - .04 * s; o.eL = -.3; o.eR = -.3; o.sLz = D.abd + .03; o.sRz = -D.abd - .03;
        if (c) { carry(); if (!c.both) { o.sRz = -D.abd * .4; o.sRy = (c.sy || 0) + .3; } } else if (hat !== 'none' && hat !== 'hood') { o.sRx = -2.05; o.sRz = -.5; o.sRy = .5; o.eR = -1.75; o.hRx = .14; }
      } else if (W0.mode === 'lev') {
        o.lev = 1; o.hipY = lerp(.25, .17, hk2) - tall * (.4 + .8 * hk2) + .03 * s;
        o.lLx = .03 + .015 * cs; o.lRx = -.03 - .015 * cs; o.kL = .1 + .3 * hk2 + .04 * s; o.kR = .2 + .3 * hk2 - .04 * s; o.lLz = .012; o.lRz = -.012; o.fL = .8 - .35 * hk2; o.fR = .85 - .35 * hk2;
        o.tRx = .05 + .012 * cs; o.hRx = -.03; o.hRy = cs * .05; o.tRz = s * .012;
        o.sLx = .04; o.sRx = .04; o.sLz = D.abd + .42 + .05 * s; o.sRz = -D.abd - .42 - .05 * s; o.eL = -.22; o.eR = -.22; o.sLy = -.9; o.sRy = .9;
        carry();
      } else {
        const hem = x.hemLow || 0, hemC = (x.lapRings && (x.softThigh || x.longTop)) || x.flow.some(f => f.lr) ? Math.max(hem, -.24) : hem < -.12 ? -.12 + (hem + .12) * .36 : hem, hatH = /bicorne|captain-hat|crown|mortarboard/.test(hat) ? .32 : hat === 'none' ? .04 : .14;
        const want = Math.max(-.3, .1 - hemC - D.hipY, (x.compTop || 0) + .3 - D.hipY - Math.min(0, hemC + .16)), cap = 2.42 / x.cfg.height - 1.84 - hatH;
        o.lev = 1; o.hipY = Math.min(want, Math.max(cap, -.3)) + .03 * s;
        o.lLx = -1.36; o.lRx = -1.36; o.lLy = 1.12; o.lRy = -1.12; o.kL = 2.5; o.kR = 2.38; o.kLy = 1.5; o.kRy = -1.5; o.fL = -.2; o.fR = -.2; o.lLz = 0; o.lRz = 0;
        o.tRx = .03 + .008 * cs; o.hRx = .02; o.hRy = s * .14; o.hRz = cs * .02;
        o.sLx = -.36; o.sRx = -.36; o.sLz = .5; o.sRz = -.5; o.eL = -.1; o.eR = -.1; o.sLy = 0; o.sRy = 0;
        if (x.bookSwap) { o.sLx = o.sRx = -.22; o.sLy = -.5; o.sRy = .5; o.eL = o.eR = -1.22; o.sLz = .04; o.sRz = -.04; o.hRx = .3; }
        else carry();
      }
    } else if (pose === 'walk') {
      const W = WALKS[x.cfg.walk] || WALKS.stroll, p = t * W.cad, s = Math.sin(p), cs = Math.cos(p), A = W.A * sw, k0 = W.knee0 || 0, ax = W.armX || 0, ab = W.abd || 0;
      const lf = (W.lift == null ? .15 : W.lift) * sw; o.lLx = -s * A - k0 * .55 - lf * Math.max(0, cs); o.lRx = s * A - k0 * .55 - lf * Math.max(0, -cs); o.kL = k0 + .08 + W.K * sw * Math.max(0, cs); o.kR = k0 + .08 + W.K * sw * Math.max(0, -cs);
      o.hipY = -.014 + W.bob * Math.abs(cs) - (W.crouch || 0) + (W.hop || 0) * Math.abs(s);
      o.tRy = s * W.twist; o.hipRy = -s * W.twist * .55; o.hipRz = s * (W.sway || 0); o.tRz = -s * (W.sway || 0) * .8; o.tRx = W.lean;
      o.hRx = (W.head || 0) - W.lean * .5 + (W.headBob || 0) * Math.abs(cs); o.hRy = -s * W.twist * .45 + (W.look ? Math.sin(p + .8) * W.look : 0); o.br = Math.sin(p * 2) * .5;
      o.sLx = ax + s * W.arm; o.sRx = ax - s * W.arm; o.eL = -(W.el + W.elS * Math.max(0, -s)); o.eR = -(W.el + W.elS * Math.max(0, s)); o.sLz = D.abd + ab; o.sRz = -D.abd - ab;
      if (c) { o.sRx = c.sx - s * .08; o.eR = c.el - (c.tap || 0) * Math.max(0, s); o.sRz = -D.abd + (c.sz || 0); o.sRy = c.sy || 0; if (c.both) { o.sLx = c.sx - s * .08; o.eL = c.el; o.sLz = D.abd - (c.sz || 0); o.sLy = -(c.sy || 0); } }
    } else if (pose === 'cheer') {
      const h = Math.max(0, Math.sin(t * 7.5)), q = 1 - h;
      o.hipY = h * .09 - .03 * q; o.kL = o.kR = .5 * q; o.lLx = o.lRx = -.25 * q; o.tRx = -.06 + .05 * q; o.hRx = -.2;
      o.sLx = -2.72 + .12 * Math.sin(t * 7.5); o.sRx = -2.72 - .12 * Math.sin(t * 7.5 + .6); o.sLz = .34; o.sRz = -.34; o.eL = -.3 - .2 * h; o.eR = -.3 - .2 * h; o.lLz = .06; o.lRz = -.06; o.br = Math.sin(t * 7.5);
    } else if (pose === 'read') {
      o.sLx = -.5 + .01 * br; o.sRx = -.5 + .01 * br; o.sLy = -.3; o.sRy = .3; o.eL = -1.5; o.eR = -1.5; o.sLz = .04; o.sRz = -.04;
      o.hRx = .36 + .02 * Math.sin(t * .6); o.hRy = Math.sin(t * .45) * .05; o.tRx = .05; o.hipRz = Math.sin(t * .6) * .01;
    } else {
      const sy = Math.sin(t * .7) * D.sway;
      o.hipY = br * .004; o.hipRz = .028 + sy * .022; o.tRz = -.034 - sy * .03; o.tRx = .008 * br; o.lLz = D.stance - .028; o.lRz = -D.stance - .028; o.kR = .14; o.lRx = -.07;
      o.hRy = Math.sin(t * .5) * .14; o.hRx = Math.sin(t * .37) * .04; o.hRz = sy * .02;
      o.sLx = Math.sin(t * .7) * .04; o.sRx = -Math.sin(t * .7) * .04; o.sLz = D.abd + .012 * br; o.sRz = -D.abd - .012 * br;
      if (c) { o.sRx = c.sx + .015 * br; o.eR = c.el + .02 * br; o.sRz = -D.abd + (c.sz || 0); o.sRy = c.sy || 0; if (c.both) { o.sLx = o.sRx; o.eL = o.eR; o.sLz = D.abd - (c.sz || 0); o.sLy = -(c.sy || 0); } }
    }
    return o;
  }

  let HEART = null;
  function heartTex() {
    if (HEART) return HEART;
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.beginPath(); g.moveTo(64, 112); g.bezierCurveTo(10, 72, 6, 30, 36, 22); g.bezierCurveTo(52, 18, 62, 30, 64, 40); g.bezierCurveTo(66, 30, 76, 18, 92, 22); g.bezierCurveTo(122, 30, 118, 72, 64, 112); g.closePath();
    g.fillStyle = '#e0526b'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#0f2a33'; g.stroke();
    g.beginPath(); g.ellipse(44, 42, 10, 7, -.6, 0, TAU); g.fillStyle = 'rgba(255,255,255,.8)'; g.fill();
    HEART = new T.CanvasTexture(c); return HEART;
  }
  function create(config) {
    const group = new T.Group(); let cfg = merge(defaults(), config), x = null, pose = 'idle', t = 0; const cur = {};
    const pet = { taps: [], heat: 0, roll: 0, hearts: [] };
    function petTop() {
      if (!x || !x.compParts || !x.compParts.length) return null;
      group.updateMatrixWorld(true); const b = new T.Box3(); for (const p of x.compParts) b.expandByObject(p);
      if (b.isEmpty()) return null; const cy = (b.min.y + b.max.y) / 2; return group.worldToLocal(new T.Vector3((b.min.x + b.max.x) / 2, Math.min(b.max.y, cy + .1), (b.min.z + b.max.z) / 2));
    }
    function hearts(n, big) {
      const top = petTop(); if (!top) return;
      for (let i = 0; i < n && pet.hearts.length < 70; i++) {
        const m = new T.SpriteMaterial({ map: heartTex(), transparent: true, depthWrite: false, color: i % 3 === 2 ? '#ffc6d4' : '#ffffff' }), s = new T.Sprite(m), sz = (.06 + Math.random() * .05) * big;
        s.position.set(top.x + (Math.random() - .5) * .24, top.y + .02 + Math.random() * .06, top.z + (Math.random() - .5) * .24); s.scale.set(.001, .001, 1); s.renderOrder = 20; s.visible = false;
        s.userData = { life: 0, max: 1.1 + Math.random() * .7, vx: (Math.random() - .5) * .2, vy: .3 + Math.random() * .3, sz, wait: i * .045 };
        group.add(s); pet.hearts.push(s);
      }
    }
    function petStep(dt) {
      pet.heat = Math.max(0, pet.heat - dt * .32);
      const quad = !!(x && x.compQuad), want = quad && (pet.heat > .62 || (pet.roll > .5 && pet.heat > .3)) ? 1 : 0;
      pet.roll += (want - pet.roll) * (1 - Math.exp(-dt * (want ? 5 : 3)));
      if (x) { x.petHeat = pet.heat; x.petRoll = pet.roll; }
      if (pet.roll > .8 && Math.random() < dt * 4) hearts(1, 1.1);
      for (let i = pet.hearts.length - 1; i >= 0; i--) {
        const s = pet.hearts[i], u = s.userData;
        if (u.wait > 0) { u.wait -= dt; continue; }
        s.visible = true; u.life += dt; const k = u.life / u.max, pop = Math.min(1, u.life * 7), sc = u.sz * (.4 + .6 * pop) * (1 + .2 * Math.sin(u.life * 9));
        s.position.x += u.vx * dt + Math.sin(u.life * 6 + i) * .002; s.position.y += u.vy * dt; s.scale.set(sc, sc, 1);
        s.material.opacity = k < .6 ? 1 : Math.max(0, 1 - (k - .6) / .4);
        if (k >= 1) { group.remove(s); s.material.dispose(); pet.hearts.splice(i, 1); }
      }
    }
    const q1 = new T.Quaternion(), q2 = new T.Quaternion(), vW = new T.Vector3();
    function apply() {
      const J = x.J, c = cur;
      J.hips.position.y = x.D.hipY + c.hipY; J.hips.rotation.set(0, c.hipRy, c.hipRz);
      J.torso.rotation.set(c.tRx, c.tRy, c.tRz); J.torso.scale.set(1, 1, 1 + .018 * c.br);
      J.head.rotation.set(c.hRx, c.hRy, c.hRz);
      J.sh[0].rotation.set(c.sLx, c.sLy, c.sLz); J.sh[1].rotation.set(c.sRx, c.sRy, c.sRz);
      J.el[0].rotation.x = c.eL; J.el[1].rotation.x = c.eR;
      const Wc = WALKS[cfg.walk] || WALKS.stroll, mode = pose === 'walk' ? Wc.mode : null, lv = clamp(c.lev, 0, 1), fl = 1 - lv;
      J.leg[0].rotation.set(c.lLx, c.lLy, c.lLz, 'YXZ'); J.leg[1].rotation.set(c.lRx, c.lRy, c.lRz, 'YXZ');
      J.kn[0].rotation.set(c.kL, c.kLy, 0, 'YXZ'); J.kn[1].rotation.set(c.kR, c.kRy, 0, 'YXZ');
      J.foot[0].rotation.set(-(c.lLx + c.kL) * .85 * fl + c.fL, .22, 0); J.foot[1].rotation.set(-(c.lRx + c.kR) * .85 * fl + c.fR, -.22, 0);
      if (x.bookSwap) { const r = pose === 'read' || mode === 'med'; x.bookSwap.open.visible = r; x.bookSwap.closed.visible = !r; }
      if (x.lids) x.lids.visible = mode === 'med';
      x.hands.forEach((hd, i) => { const op = (mode === 'med' || mode === 'lev') && !hd.busy && lv > .5, s = i ? -1 : 1, kneel = mode === 'med' && op && !x.bookSwap; hd.open.visible = op; hd.shut.visible = !op; J.hand[i].rotation.set(kneel ? -1.15 : 0, kneel ? -s * .5 : op ? s * 1.2 : 0, 0); });
      x.compShift = 0;
      if (mode === 'med' && x.compTop && x.D.hipY + c.hipY - .2 < x.compTop) x.compShift = .26;
      for (const q of x.sway) { const v = lv * (q.ax === 'x' ? .2 + .06 * Math.sin(t * Wc.cad - .8) : .12 * Math.sin(t * Wc.cad - .5)) * q.k; q.p.rotation[q.ax] = v; }
      { const hideLegs = mode === 'med' && (x.softThigh || x.longTop) && lv > .5; J.leg[0].visible = J.leg[1].visible = !hideLegs; }
      if (x.aura) {
        const A = x.aura, on = lv > .02, hgt = Math.max(0, c.hipY + (mode === 'med' ? .62 : 0)), k = clamp(1 - hgt * 1.6, .35, 1), cad = Wc.cad;
        A.g.visible = on; A.sh.scale.set(.62 * k * lv + .001, .02, .36 * k * lv + .001); A.sh.material.opacity = .66 * k; A.gl.scale.set(.5 * lv + .001, .14 * lv + .001, .32 * lv + .001); A.gl.material.opacity = .24 + .08 * Math.sin(t * cad);
        A.motes.forEach((m, i) => { let u = ((t * cad / TAU) + i / A.motes.length) % 1; if (u > .9995 || u < .0005) u = 0; const a = i * 2.4; m.position.set(Math.cos(a) * .26, .06 + u * (.2 + hgt * .9), Math.sin(a) * .16); m.scale.setScalar((1 - u) * lv + .001); });
      }
      for (const f of x.anim) f(t, pose === 'cheer' ? 'walk' : pose, pose === 'cheer' ? 7.5 : Wc.cad * (mode && Wc.comp ? Wc.comp : 1), pose);
      const walk0 = pose === 'walk';
      if (x.flow.length) {
        const fk = walk0 ? 'w' + t + cfg.walk : [c.lLx, c.lRx, c.kL, c.kR, c.lLz, c.lRz, c.tRx, c.tRy, c.tRz].map(v => v.toFixed(3)).join();
        if (fk !== x.flowKey) { x.flowKey = fk;
        const D = x.D, segs = [], UL = U_LEG * D.ls, LL = L_LEG * D.ls, walk = pose === 'walk', W = WALKS[cfg.walk] || WALKS.stroll;
        const v3 = new T.Vector3(), e3 = new T.Euler();
        const legs = (o, k) => {
          [[o.lLx, o.kL, 1, o.lLz, o.lLy, o.kLy], [o.lRx, o.kR, -1, o.lRz, o.lRy, o.kRy]].forEach(q => {
            if (Math.abs(q[4] || 0) > .05) {
              const x0 = q[2] * D.legX, th = v3.set(0, -UL, 0).applyEuler(e3.set(q[0], q[4], 0, 'YXZ')).clone(), sh = v3.set(0, -LL, 0).applyEuler(e3.set(q[1], q[5], 0, 'YXZ')).applyEuler(e3.set(q[0], q[4], 0, 'YXZ')).clone();
              for (let i2 = 0; i2 <= 5; i2++) { const u = i2 / 5, r = lerp(D.thigh, D.knee, u) + .03; segs.push([th.y * u + r * .8, th.z * u, r, th.y * u - r * .8, th.z * u, r, x0 + th.x * u, x0 + th.x * u, k]); }
              for (let i2 = 1; i2 <= 6; i2++) { const u = i2 / 5, r = (u > 1 ? .085 : lerp(D.knee, D.ankle, u)) + .03, py = th.y + sh.y * u, pz = th.z + sh.z * u, px = x0 + th.x + sh.x * u; segs.push([py + r * .8, pz, r, py - r * .8, pz, r, px, px, k]); }
              return;
            }
            const yk = -Math.cos(q[0]) * UL, zk = -Math.sin(q[0]) * UL, ya = yk - Math.cos(q[0] + q[1]) * LL, za = zk - Math.sin(q[0] + q[1]) * LL, x0 = q[2] * D.legX, sl = Math.sin(q[3] || 0);
            const pt = (S, len, a0, y0, z0, tt) => { const v = S.sf(tt), ca = Math.cos(a0), sa = Math.sin(a0); return [y0 - ca * len * tt + sa * v[1], z0 - sa * len * tt + ca * v[1], (S.rf(tt) * v[0] + .013) / Math.max(.6, Math.abs(ca))]; };
            const A = [0, .25, .5, .75, 1].map(tt => { const v = pt(x.SEG.ul, UL, q[0], 0, 0, tt); if (x.softThigh) v[2] = Math.min(v[2], lerp(D.hipRz + .02, v[2], sstep(.3, .8, tt))); return v; }), Bq = [0, .3, .6, 1].map(tt => { const v = pt(x.SEG.ll, LL, q[0] + q[1], yk, zk, tt); v[2] += x.shinPad || 0; return v; }), xs = yy => x0 - sl * yy;
            for (const P2 of [A, Bq]) for (let i2 = 0; i2 < P2.length - 1; i2++) segs.push([P2[i2][0], P2[i2][1], P2[i2][2], P2[i2 + 1][0], P2[i2 + 1][1], P2[i2 + 1][2], xs(P2[i2][0]), xs(P2[i2 + 1][0]), k]);
            segs.push([ya + .06, za + .01, .13, ya - ANKLE - .03, za + .01, .13, x0 - sl * ya, x0 - sl * ya, k]);
          });
        };
        legs(c, 1);
        if (walk && !W.mode) { legs(target(pose, t, x), 1); legs(target(pose, t - .09, x), .55); }
        const medK = walk && W.mode === 'med' ? clamp(c.lev, 0, 1) : 0;
        const trail = walk && (W.mode === 'lev' || W.mode === 'med') ? .09 + .025 * Math.sin(t * W.cad - .6) : 0;
        segs.push([.02, -D.seat * .4, D.hipRz * .9 + D.seat * .5 + .014, -.15, -D.seat * .8, D.hipRz * .88 + D.seat * .75 + .014, 0, 0, 1, D.hipRx * 1.1]);
        const sw = walk ? Math.sin(t * W.cad - .9) : 0, sw2 = walk ? Math.sin(t * W.cad * 2 - 1.2) : 0, E = .03, soft = v => Math.max(0, .5 * (v + Math.sqrt(v * v + E * E)) - .5 * E);
        const re = new T.Matrix4().makeRotationFromEuler(e3.set(c.tRx, c.tRy, c.tRz)).elements;
        const hid = x.softThigh || x.longTop, yF = .01, bmp = hid ? .055 : .1, thn = a => Math.exp(-Math.pow((a - 1.2) / .5, 2));
        const rimK = [[0, .34], [.75, .44], [1.22, .555], [1.62, .46], [2.1, .26], [2.7, D.hipRz + D.seat + .05], [PI, D.hipRz + D.seat + .05]];
        const rimAt = a => { for (let i = 1; i < rimK.length; i++) if (a <= rimK[i][0]) { const u = (a - rimK[i - 1][0]) / (rimK[i][0] - rimK[i - 1][0]); return lerp(rimK[i - 1][1], rimK[i][1], (1 - Math.cos(PI * u)) / 2); } return rimK[rimK.length - 1][1]; };
        const rN = (LR, a, yy) => { const r = ringAt(LR, yy); return Math.hypot((r[4] || 0) + r[1] * Math.sin(a), (r[3] || 0) + r[2] * Math.cos(a)); };
        const lapPt = (LR, bx, yy, bz, out, ex) => {
          const ang = Math.atan2(bx, bz), a = Math.abs(ang), o = Math.hypot(bx, bz) - rN(LR, ang, yy) + ex, r0 = rN(LR, ang, yF), rim = Math.max(rimAt(a) + (hid ? 0 : .045 * thn(a)), r0 + .03);
          const ry = lerp(-.02, -.035, sstep(0, 1.1, a)) + .045 * sstep(1.7, 2.6, a) + (hid ? 0 : .06 * thn(a)), H = lerp(lerp(.075, .135, sstep(.2, 1.15, a)), .12, sstep(1.7, 2.5, a));
          const Lx = rim - r0, Ly = ry - yF, Lp = Math.hypot(Lx, Ly), s = Math.max(0, yF - yy) * 1.08; let R, Y, nR, nY;
          if (s <= Lp) { const u = s / Lp, w = sstep(0, .25, u); R = r0 + Lx * u; Y = yF + Ly * u + bmp * thn(a) * Math.sin(PI * Math.min(1, u * 1.1)); nR = lerp(1, -Ly / Lp, w); nY = lerp(0, Lx / Lp, w); }
          else { const d = s - Lp; if (d <= H) { const fo = d / H, w = sstep(0, .25, fo); R = rim + .014 * Math.sin(PI * .5 * fo) + .012 * fo * Math.sin(ang * 11 + 1.3) * sstep(.25, .9, a); Y = ry - d + .012 * fo * Math.cos(ang * 11 + 1.3); nR = lerp(-Ly / Lp, 1, w); nY = lerp(Lx / Lp, 0, w); } else { const e = d - H, fw = .012 * sstep(.25, .9, a), w = sstep(0, .04, e); R = Math.max(rim * .3, rim + .014 + fw * Math.sin(ang * 11 + 1.3) - e * .9); Y = ry - H + .012 * Math.cos(ang * 11 + 1.3) - .012 * sstep(0, .04, e) + Math.max(0, e - .04) * .1; nR = lerp(1, .07, w); nY = lerp(0, -1, w); } }
          { const nl = Math.hypot(nR, nY) || 1; R += o * nR / nl; Y += o * nY / nl; } out[0] = Math.sin(ang) * R; out[1] = Y; out[2] = Math.cos(ang) * R; return sstep(yF + .03, yF - .01, yy);
        };
        const lp = [0, 0, 0];
        for (const f of x.flow) {
          const pa = f.g.attributes.position, b = f.base, dz = new Float32Array(pa.count), tor = !!f.yOff;
          const dX = tor ? re[2] : 0, dY = tor ? re[6] / f.ys : 0, dZ = tor ? re[10] : 1, LR = medK ? f.lr || (hid && !f.tight && !tor ? x.lapRings : null) : null, useLap = !!LR, lapTop = useLap && medK > .99 ? yF + .03 : -9;
          if (f.sf) {
            const mp = f.sf.g.attributes.position, mn = f.sf.g.attributes.normal, S = new T.Vector3(), N = new T.Vector3();
            const acc = (out, A, q) => { out.set(0, 0, 0); const w = [(1 - q[4]) * (1 - q[5]), q[4] * (1 - q[5]), (1 - q[4]) * q[5], q[4] * q[5]]; for (let k = 0; k < 4; k++) out.x += A.getX(q[k]) * w[k], out.y += A.getY(q[k]) * w[k], out.z += A.getZ(q[k]) * w[k]; return out; };
            const sg = f.sseg, mb = f.sf.base, wid = (r, cur) => { const a = r * sg + 1, c = r * sg + sg - 1; return cur ? Math.hypot(mp.getX(a) - mp.getX(c), mp.getY(a) - mp.getY(c), mp.getZ(a) - mp.getZ(c)) : Math.hypot(mb[a * 3] - mb[c * 3], mb[a * 3 + 1] - mb[c * 3 + 1], mb[a * 3 + 2] - mb[c * 3 + 2]); };
            for (let i = 0; i < pa.count; i++) {
              let q = f.smap[i];
              if (q[10] != null) { const r = q[11], k = Math.max(1, lerp(wid(r, 1), wid(r + 1, 1), q[5]) / Math.max(1e-5, lerp(wid(r, 0), wid(r + 1, 0), q[5]))), cu = ((q[10] / k) % sg + sg) % sg, j0 = Math.floor(cu) % sg, j1 = (j0 + 1) % sg; q = [r * sg + j0, r * sg + j1, (r + 1) * sg + j0, (r + 1) * sg + j1, cu - Math.floor(cu), q[5], q[6], q[7], q[8], q[9]]; }
              acc(S, mp, q); acc(N, mn, q).normalize(); pa.setXYZ(i, S.x + N.x * q[6] + q[7], S.y + N.y * q[6] + q[8], S.z + N.z * q[6] + q[9]); }
            pa.needsUpdate = true; f.g.computeVertexNormals(); continue;
          }
          if (f.follow) {
            const mp = f.follow.g.attributes.position, mn = f.follow.g.attributes.normal, C2 = f.fcols, Nt = pa.count / 2, Nm = mp.count / 2, v = new T.Vector3(), w = new T.Vector3(), n = new T.Vector3(), o3 = new T.Vector3(), dn = new T.Vector3();
            const at = (out, attr, i0, i1, k) => out.set(lerp(attr.getX(i0), attr.getX(i1), k), lerp(attr.getY(i0), attr.getY(i1), k), lerp(attr.getZ(i0), attr.getZ(i1), k));
            for (let i = 0; i < pa.count; i++) {
              const l = i >= Nt ? 1 : 0, k = i - l * Nt, q = f.fmap[Math.floor(k / C2)], j = k % C2, i0 = q[0] * C2 + j, i1 = i0 + C2;
              at(v, mp, i0, i1, q[1]); at(w, mp, Nm + i0, Nm + i1, q[1]); at(n, mn, i0, i1, q[1]); o3.subVectors(v, w);
              if (n.lengthSq() < 1e-12) n.copy(o3); n.normalize(); if (n.dot(o3) < 0) n.negate();
              if (q[2]) { dn.set(mp.getX(i0) - mp.getX(i1), mp.getY(i0) - mp.getY(i1), mp.getZ(i0) - mp.getZ(i1)).normalize().multiplyScalar(q[2] / f.ys); v.add(dn); w.add(dn); }
              if (l) w.addScaledVector(n, -f.fin); else v.addScaledVector(n, f.fout);
              const p = l ? w : v; pa.setXYZ(i, p.x, p.y, p.z);
            }
            pa.needsUpdate = true; f.g.computeVertexNormals(); continue;
          }
          for (let i = 0; i < pa.count; i++) {
            const lx = b[i * 3], ly = b[i * 3 + 1] * f.ys, lz = b[i * 3 + 2], bx = tor ? re[0] * lx + re[4] * ly + re[8] * lz : lx, y = tor ? re[1] * lx + re[5] * ly + re[9] * lz + f.yOff : ly + f.yOff, bz = tor ? re[2] * lx + re[6] * ly + re[10] * lz : lz, zr = lz > 0 ? bz - f.off : bz + f.off; let pf = -1, pb = -1;
            if (y < .12 && y >= lapTop) for (const g of segs) {
              if (f.tight && g[8] < 1) continue;
              const lo = Math.min(g[0], g[3]) - .04, hi = Math.max(g[0], g[3]) + .04; if (y < lo || y > hi) continue;
              const u = clamp((y - g[0]) / ((g[3] - g[0]) || 1e-6), 0, 1), r = lerp(g[2], g[5], u) + f.pad, hw = g[9] || (f.tight === 2 ? r * 1.5 + .025 : r * 2.6 + .05), d = (bx - lerp(g[6], g[7], u)) / hw; if (d * d >= 1) continue;
              const zc = lerp(g[1], g[4], u), q2 = 1 - d * d, bump = (r + (f.tight === 2 ? .009 : f.tight ? .014 : .017)) * q2 * (2 - q2), ed = sstep(0, .04, Math.min(y - lo, hi - y)) * (g[9] ? 1 : f.tight ? sstep(.12, .07, y) : sstep(.03, -.14, y));
              const fwd = lz > 0, v2 = (fwd ? zc + bump - zr : zr - (zc - bump)) * g[8] * ed; if (fwd) { if (v2 > pf) pf = v2; } else if (v2 > pb) pb = v2;
            }
            { const a = f.capF ? Math.min(f.capF, soft(pf)) : soft(pf), b2 = soft(pb); dz[i] = a >= b2 ? a : -b2; }
          }
          if (f.cols) {
            const C2 = f.cols, L = f.layers || 1, N = Math.floor(pa.count / L), R2 = Math.floor(N / C2), wr = L === 1;
            for (let pass = 0; pass < (f.tight ? 3 : 5); pass++) for (let l = 0; l < L; l++) for (let r = 0; r < R2; r++) for (let j = 0; j < C2; j++) {
              const o2 = l * N, i = o2 + r * C2 + j, jl = wr ? (j + C2 - 1) % C2 : Math.max(0, j - 1), jr = wr ? (j + 1) % C2 : Math.min(C2 - 1, j + 1);
              const a = (dz[o2 + r * C2 + jl] + dz[o2 + r * C2 + jr] + dz[o2 + Math.max(0, r - 1) * C2 + j] + dz[o2 + Math.min(R2 - 1, r + 1) * C2 + j]) / 4;
              if (Math.abs(a) > Math.abs(dz[i]) && a * b[i * 3 + 2] >= 0) dz[i] = lerp(dz[i], a, .9);
            }
          }
          if (f.layers === 2) { const N2 = pa.count / 2; for (let i = 0; i < N2; i++) { const a = dz[i], b2 = dz[i + N2], v = Math.abs(a) >= Math.abs(b2) ? a : b2; dz[i] = dz[i + N2] = v; } }
          for (let i = 0; i < pa.count; i++) {
            const bx = b[i * 3], by = b[i * 3 + 1], bz = b[i * 3 + 2], y = by * f.ys + f.yOff, dep = sstep(0, -.7, y), mk = !useLap && medK && y < -.12 ? medK : 0, ang = Math.atan2(bx, bz), tp = (mk ? (1 - .3 * mk * sstep(-.12, -.7, y)) * (1 + .05 * mk * Math.sin(ang * 7 + y * 9) * sstep(-.12, -.3, y)) : 1), d = dz[i];
            let X = bx * tp * (1 + Math.min(.06, Math.abs(d) * .4)) + d * dX * tp + sw * .014 * dep * dep, Y = (mk ? by + (y + .12) * (.36 - 1) * mk / f.ys : by) + d * dY, Z = (bz + d * dZ) * tp + sw2 * .01 * dep * dep - trail * dep * (bz > 0 ? .35 : 1);
            if (useLap && y < yF + .03) { let qx = bx, qz = bz; if (f.lapSq) { const rr = Math.hypot(bx, bz), a0 = Math.atan2(bx, bz), k = lerp(1, f.lapSq, sstep(yF + .03, yF - .12, y)), a2 = Math.sign(a0) * (PI - (PI - Math.abs(a0)) * k); const sc = rr * rN(LR, a2, y) / Math.max(1e-4, rN(LR, a0, y)); qx = Math.sin(a2) * sc; qz = Math.cos(a2) * sc; } const w = lapPt(LR, qx, y, qz, lp, f.lr ? .012 : 0) * medK; X = lerp(X, lp[0], w); Y = lerp(Y, (lp[1] - f.yOff) / f.ys, w); Z = lerp(Z, lp[2], w); }
            pa.setXYZ(i, X, Y, Z);
          }
          pa.needsUpdate = true; f.g.computeVertexNormals();
        }
        }
      }
      if (x.hang.length) {
        group.updateWorldMatrix(true, true); group.getWorldQuaternion(q2);
        const gy = group.getWorldPosition(vW).y;
        for (const h of x.hang) {
          h.parent.getWorldQuaternion(q1); h.quaternion.copy(q1.invert()).multiply(q2);
          if (h.userData.len) { const hy = (h.getWorldPosition(vW).y - gy) / cfg.height, k = h.children[0]; const lo = h.userData.len - hy; k.position.y = Math.max(lo, Math.max(k.userData.base || 0, lo) - Math.max(0, hy + h.userData.top - 2.04)); }
        }
      }
    }
    function rebuild() {
      if (x) { group.remove(x.root); dispose(x.root); }
      x = build(cfg); group.add(x.root);
      const tg = target(pose, t, x); for (const k of KEYS) if (cur[k] == null) cur[k] = tg[k];
      apply();
    }
    rebuild();
    return {
      group,
      get config() { return cfg; },
      get pose() { return pose; },
      get cover() { return x.cover || null; },
      setConfig(c) { cfg = merge(cfg, c); rebuild(); return cfg; },
      setPose(name) { if (POSES.indexOf(name) >= 0) pose = name; return pose; },
      update(dt) {
        dt = isFinite(dt) ? clamp(+dt, 0, .25) : 0; t += dt; const tg = target(pose, t, x), a = 1 - Math.exp(-dt * 11);
        for (const k of KEYS) cur[k] += (tg[k] - cur[k]) * a;
        apply(); petStep(dt);
      },
      get hasPet() { return !!(x && x.compParts && x.compParts.length); },
      anchors() {
        if (!x) return { headY: 1.45, pet: null };
        group.updateMatrixWorld(true); const hp = group.worldToLocal(x.J.head.getWorldPosition(new T.Vector3())); let box = null;
        if (x.compParts && x.compParts.length) {
          const b = new T.Box3(); for (const p of x.compParts) b.expandByObject(p);
          if (!b.isEmpty()) { const c = group.worldToLocal(b.getCenter(new T.Vector3())), s = b.getSize(new T.Vector3()); box = { x: c.x, y: c.y, z: c.z, width: Math.max(s.x, s.z), height: s.y }; }
        }
        return { headY: hp.y, pet: box };
      },
      get petLegs() { return !!(x && x.compQuad); },
      setPetPose(roll, heat) { pet.roll = clamp(+roll || 0, 0, 1); pet.heat = clamp(+heat || 0, 0, 1.6); if (x) { x.petRoll = pet.roll; x.petHeat = pet.heat; } },
      hitPet(ray) { return !!(x && x.compParts && x.compParts.length && ray && ray.intersectObjects(x.compParts, true).length); },
      pet() {
        const now = performance.now() / 1000; pet.taps = pet.taps.filter(v => now - v < 1.3); pet.taps.push(now); const rate = pet.taps.length;
        pet.heat = Math.min(1.6, pet.heat + .16 + .06 * rate); hearts(Math.min(16, 2 + rate * 2), 1 + Math.min(1.2, rate * .12));
        return { rate, heat: +pet.heat.toFixed(2), rolling: pet.roll > .5 };
      },
      seek(time) { t = isFinite(+time) ? +time : 0; const tg = target(pose, t, x); for (const k of KEYS) cur[k] = tg[k]; apply(); },
    };
  }

  let PR = null;
  function portrait(config, size, opts) {
    const o = {}, oi = isObj(opts) ? opts : {}; for (const k of ['yaw', 'phase', 'frame', 'frames', 'zoom', 'y', 'x']) { const v = parseFloat(oi[k]); if (isFinite(v)) o[k] = v; }
    if (!(o.zoom > 0)) delete o.zoom; if (!(o.frames > 0)) delete o.frames; o.wide = !!oi.wide; if (POSES.indexOf(oi.pose) >= 0) o.pose = oi.pose;
    const sz = parseFloat(size), h = clamp(Math.round(isFinite(sz) && sz > 0 ? sz : 256), 32, 2048), w = Math.round(h * (o.wide ? 1 : .62)), cfg = merge(defaults(), config);
    if (!PR) { PR = { r: new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), s: new T.Scene(), c: new T.OrthographicCamera(-1, 1, 1, -1, .1, 30) }; PR.r.setClearColor(0, 0); }
    const a = create(cfg), hh = (o.pose === 'cheer' ? 1.5 : 1.27) / (o.zoom || 1), cy = o.zoom ? (o.y == null ? 1.6 : o.y) : hh - .04;
    if (o.pose) a.setPose(o.pose);
    { const pr = parseFloat(oi.petRoll); if (isFinite(pr) && pr > 0) a.setPetPose(pr, 1); }
    a.group.rotation.y = o.yaw || 0;
    a.seek(o.frames ? (o.frame || 0) / o.frames * (o.pose === 'walk' ? TAU / (WALKS[cfg.walk] || WALKS.stroll).cad : o.pose === 'cheer' ? TAU / 7.5 : 4) : o.phase || 0);
    a.group.rotation.y = o.yaw || 0;
    if (a.cover) a.cover.rotation.y = -(o.yaw || 0) * .8;
    PR.r.setPixelRatio(1); PR.r.setSize(w, h, false);
    PR.c.top = hh; PR.c.bottom = -hh; PR.c.right = hh * w / h; PR.c.left = -PR.c.right; PR.c.position.set(o.x || 0, cy, 4.2); PR.c.lookAt(o.x || 0, cy, 0); PR.c.updateProjectionMatrix();
    PR.s.add(a.group); PR.r.render(PR.s, PR.c); PR.s.remove(a.group);
    const out = document.createElement('canvas'); out.width = w; out.height = h; out.getContext('2d').drawImage(PR.r.domElement, 0, 0);
    dispose(a.group); return out;
  }

  return { get art() { return ART; }, catalogue, defaults, create, portrait, reader: READER, ranks: RANKS, slots: SLOTS, poses: POSES, skins: SKINS, hairColors: HAIR_COLORS, hairColorNames: HAIR_COLOR_NAMES, hairStyles: HAIR_STYLES, faces: FACE_LIST, faceShapes: FACE_SHAPES, eyeColors: EYE_COLORS, bodyTypes: BODY_TYPES, facialHair: FACIAL_HAIR, makeup: MAKEUP, walks: WALK_LIST, tiers: TIERS, ember: { items: EMBER_ITEMS, source: EMBER_SOURCE, test: EMBER_TEST, owned: () => [...emberOwned], setOwned: setEmberOwned, read: readEmberOwned }, familiar, companionGroups: ['Dogs', 'Cats', 'Birds', 'Wild', 'Dragons', 'Legends'], palette: C };
})();
