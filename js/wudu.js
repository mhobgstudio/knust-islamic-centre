/* Wudu in the ablution rooms of the Islamic Centre. The player, friends and a few other people sit on the seat beside a tap and wash step by step.
   The order and the counts follow Sahih Muslim 226 (Uthman showing how the Prophet, peace be upon him, made wudu), the ears Sunan Abi Dawud 135. KIC.taps (kic.js) holds every tap with its seat. */
const WUDU_STEPS = [
  // id, title, what to do, source, times, seconds for each
  {
    id: 'niyyah',
    t: 'Intention and Bismillah',
    d: 'Intend wudu in your heart and say Bismillah. Then open the tap, only as far as you need.',
    r: 'Jami at-Tirmidhi 25',
    n: 1,
    s: 4
  },
  { id: 'hands', t: 'Wash the hands', d: 'Both hands up to the wrists, and between the fingers.', r: 'Sahih Muslim 226', n: 3, s: 1.7 },
  { id: 'mouth', t: 'Rinse the mouth', d: 'Take water in the right hand, rinse and let it out.', r: 'Sahih Muslim 226', n: 3, s: 2 },
  { id: 'nose', t: 'Clean the nose', d: 'Draw in a little water with the right hand and blow it out with the left.', r: 'Sahih Muslim 226', n: 3, s: 2 },
  { id: 'face', t: 'Wash the face', d: 'From the hairline to the chin, and from ear to ear.', r: 'Quran 5:6, Sahih Muslim 226', n: 3, s: 2.1 },
  { id: 'armR', t: 'Wash the right arm', d: 'From the fingertips up to and with the elbow.', r: 'Quran 5:6, Sahih Muslim 226', n: 3, s: 2 },
  { id: 'armL', t: 'Wash the left arm', d: 'The same way, up to and with the elbow.', r: 'Quran 5:6, Sahih Muslim 226', n: 3, s: 2 },
  {
    id: 'head',
    t: 'Wipe the head',
    d: 'Once, with wet hands: from the front to the back and to the front again. The tap is closed so no water is wasted.',
    r: 'Quran 5:6, Sahih Muslim 226',
    n: 1,
    s: 4
  },
  { id: 'ears', t: 'Wipe the ears', d: 'Once: the index fingers inside, the thumbs behind.', r: 'Sunan Abi Dawud 135', n: 1, s: 3.4 },
  { id: 'footR', t: 'Wash the right foot', d: 'Up to and with the ankle, and between the toes.', r: 'Quran 5:6, Sahih Muslim 226', n: 3, s: 2 },
  { id: 'footL', t: 'Wash the left foot', d: 'The same way, up to and with the ankle.', r: 'Quran 5:6, Sahih Muslim 226', n: 3, s: 2 },
  {
    id: 'dua',
    t: 'Say the testimony',
    ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    d: 'I testify that there is no god but Allah, alone, without partner, and that Muhammad is His servant and messenger.',
    r: 'Sahih Muslim 234',
    n: 1,
    s: 9
  }
];
const WUDU = { on: null, crew: [], env: null, fx: null, ui: null, key: '', t: 0, snd: 0 };
const wuV = Array.from({ length: 10 }, () => new THREE.Vector3());
const wuQ = new THREE.Quaternion();
const wuQ2 = new THREE.Quaternion();
const wuE = new THREE.Euler();
const wuM = new THREE.Matrix4();

/* ---------- the figure ---------- */
// two bones from a joint to a goal, bent towards the pole; sign 1 for a knee, -1 for an elbow
function wuduLimb(o1, o2, from, goal, pole, l1, l2, sign) {
  const [d, a, b, x, y, z] = wuV;
  d.subVectors(goal, from);
  const L = Math.min(l1 + l2 - 0.012, Math.max(0.12, d.length()));
  d.normalize();
  a.copy(pole).addScaledVector(d, -pole.dot(d)).normalize();
  const c = (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L),
    s = Math.sqrt(Math.max(0, 1 - c * c));
  b.copy(d).multiplyScalar(c).addScaledVector(a, s); // b: along the upper bone
  a.copy(d).multiplyScalar(L).addScaledVector(b, -l1).normalize();
  const k = Math.min(1, b.dot(a)),
    w = Math.acos(Math.max(-1, k)); // a: along the lower bone
  if (sign < 0) {
    o1.quaternion.setFromUnitVectors(y.set(0, -1, 0), b);
    o2.quaternion.setFromUnitVectors(y, a.applyQuaternion(wuQ2.copy(o1.quaternion).invert()));
    return;
  } // an arm is not twisted, so the sleeve stays whole
  z.copy(b).multiplyScalar(k).sub(a).multiplyScalar(sign).normalize();
  y.copy(b).negate();
  x.crossVectors(y, z);
  o1.quaternion.setFromRotationMatrix(wuM.makeBasis(x, y, z));
  o2.rotation.set(w * sign, 0, 0);
}

// puts the figure into the state kept in R.wu; everything there is in metres from its feet point, x to its left, z forwards
function wuduPose(R) {
  const w = R.wu;
  R.hip.position.set(0, 0.5, 0);
  R.hip.rotation.set(0, 0, 0);
  if (!w) return;
  const v = w.v;
  R.torso.rotation.set(v.lean, v.turn, 0);
  R.head.rotation.set(v.nod, v.look, 0);
  wuQ.setFromEuler(R.torso.rotation).invert();
  const [, , , , , , f, g, p] = wuV;
  for (const [k, n] of [
    ['L', 1],
    ['R', -1]
  ]) {
    f.set(0.198 * n, 0.5, 0);
    g.copy(w['h' + k]);
    g.y -= 0.52;
    g.applyQuaternion(wuQ);
    p.set(n * (0.5 + v.wide), -0.75, -0.45);
    wuduLimb(R['ua' + k], R['fa' + k], f, g, p, 0.28, 0.33, -1);
    f.set(0.1 * n, 0, 0);
    g.copy(w['f' + k]);
    g.y -= 0.5;
    p.set(n * 0.34 - v.away * 0.22, 0.8, 0.5);
    wuduLimb(R['th' + k], R['sh' + k], f, g, p, 0.43, 0.43, 1);
  }
}
const wuA = new THREE.Vector3();
const wuH = new THREE.Vector3();
const wuT = { hL: new THREE.Vector3(), hR: new THREE.Vector3(), fL: new THREE.Vector3(), fR: new THREE.Vector3(), v: {} };

// a point of the head (from its middle) for the body as it leans now
function wuduHead(R, x, y, z, out) {
  const v = R.wu.v;
  out.set(x, y, z).applyEuler(wuE.set(v.nod, v.look, 0));
  out.y += 0.72;
  out.applyEuler(wuE.set(v.lean, v.turn, 0));
  out.y += 0.52;
  return out;
}
const wuS = (a, b, x) => {
  x = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
function wuduStart(R, tap) {
  // the tap as the seated figure sees it
  const dx = tap.x - tap.sx,
    dz = tap.z - tap.sz,
    c = Math.cos(tap.yaw),
    s = Math.sin(tap.yaw),
    x = dx * c - dz * s,
    z = dx * s + dz * c,
    k = R.d?.h || 1;
  R.wu = {
    tap,
    x: x / k,
    z: z / k,
    y: (tap.y - tap.sy) / k,
    side: Math.sign(x) || 1,
    wet: 0,
    splash: 0,
    hL: new THREE.Vector3(0.12, 0.62, 0.3),
    hR: new THREE.Vector3(-0.12, 0.62, 0.3),
    fL: new THREE.Vector3(0.1, 0.2, 0.4),
    fR: new THREE.Vector3(-0.1, 0.2, 0.4),
    v: { lean: 0.2, turn: 0, nod: 0.1, look: 0, wide: 0, away: 0 },
    hit: new THREE.Vector3(),
    drip: new THREE.Vector3()
  };
}

// one moment of a step: p runs from 0 to 1 in each repetition
function wuduMove(R, id, p, t, dt) {
  const w = R.wu,
    { hL, hR, fL, fR, v } = wuT,
    { x, y, z, side } = w,
    a = p * 6.28318,
    rub = Math.sin(a * 3) * 0.035,
    N = side > 0 ? hL : hR;
  let on = 1,
    hit = 0.58,
    drip = 0;
  const floor = 0.11,
    mid = x - side * 0.2;
  v.lean = 0.42;
  v.turn = side * 0.22;
  v.nod = 0.22;
  v.look = side * 0.12;
  v.wide = 0;
  v.away = side;
  fL.set(mid + 0.1, 0.2, z + 0.02);
  fR.set(mid - 0.1, 0.2, z + 0.02);
  if (side > 0) fL.x -= 0.02;
  else fR.x += 0.02;
  const under = (h, dx = 0, dy = 0, dz = 0) => h.set(x + dx, y - 0.13 + dy, z + dz),
    scoop = (h, k) => {
      under(h, 0, -0.01, -0.02);
      return h.lerp(k, wuS(0.3, 0.52, p) * (1 - wuS(0.82, 1, p)));
    },
    rest = () => {
      hL.set(mid + 0.14, 0.66, z - 0.1);
      hR.set(mid - 0.14, 0.66, z - 0.1);
    },
    H = (px, py, pz) => wuduHead(R, px, py, pz, wuA);
  rest();
  const up = wuS(0.42, 0.55, p) * (1 - wuS(0.8, 0.95, p));
  if (id === 'niyyah') {
    on = p > 0.8 ? 1 : 0;
    v.lean = 0.22;
    v.nod = 0.3;
    if (p > 0.62) N.lerp(wuH.set(x, y + 0.1, z + 0.02), wuS(0.62, 0.78, p) * (1 - wuS(0.88, 1, p)));
    hit = floor;
  } else if (id === 'hands') {
    under(hL, 0.03, 0.01, rub);
    under(hR, -0.03, -0.02, -rub);
    hit = y - 0.1;
  } else if (id === 'mouth') {
    scoop(hR, H(-0.01, -0.085, 0.155));
    v.nod = 0.3 - 0.1 * up;
    hit = p < 0.36 ? y - 0.1 : floor;
    drip = p > 0.6 && p < 0.9;
  } else if (id === 'nose') {
    scoop(hR, H(-0.015, -0.045, 0.165));
    if (p > 0.55) hL.lerp(H(0.02, -0.045, 0.165), wuS(0.58, 0.7, p) * (1 - wuS(0.88, 1, p)));
    v.nod = 0.3;
    hit = p < 0.36 ? y - 0.1 : floor;
    drip = p > 0.66 && p < 0.92;
  } else if (id === 'face') {
    const s = wuS(0.46, 0.8, p),
      fy = 0.075 - s * 0.16;
    scoop(hL, H(0.055, fy, 0.135));
    scoop(hR, H(-0.055, fy, 0.135));
    hL.x += 0.03 * (1 - up);
    hR.x -= 0.03 * (1 - up);
    v.nod = 0.3;
    hit = p < 0.36 ? y - 0.1 : floor;
    drip = p > 0.5 && p < 0.95;
  } else if (id === 'armR' || id === 'armL') {
    const r = id === 'armR',
      A = r ? hR : hL,
      B = r ? hL : hR,
      near = (r ? -1 : 1) === side,
      s = 0.5 - 0.5 * Math.cos(a); // the washed arm lies under the tap, the other hand strokes it from the fingers to the elbow
    A.set(x + (near ? 0.0 : side * 0.1), y - 0.15 + 0.05 * s, z + 0.17 - 0.06 * s);
    v.turn = side * (near ? 0.12 : 0.42);
    v.lean = 0.46;
    wuH.set((r ? -1 : 1) * 0.3, 0.66, 0.16);
    B.copy(A).lerp(wuH, 0.1 + 0.62 * s);
    B.y += 0.045;
    B.z += 0.02;
    v.wide = near ? 0.5 : 0.1;
    hit = y - 0.11;
  } else if (id === 'head') {
    on = 0;
    const s = p < 0.5 ? wuS(0.08, 0.46, p) : 1 - wuS(0.54, 0.92, p),
      q = -0.5 + s * 2.35,
      hy = Math.cos(q) * 0.15,
      hz = -Math.sin(q) * 0.15 + 0.01;
    hL.copy(H(0.05, hy, hz));
    hR.copy(H(-0.05, hy, hz));
    v.lean = 0.25;
    v.nod = 0.3;
    v.wide = 1.5;
  } else if (id === 'ears') {
    on = 0;
    const s = Math.sin(a * 3) * 0.02;
    hL.copy(H(0.115, 0.0 + s, -0.005 + s * 0.6));
    hR.copy(H(-0.115, 0.0 + s, -0.005 + s * 0.6));
    v.lean = 0.22;
    v.nod = 0.22;
    v.wide = 1.2;
  } else if (id === 'footR' || id === 'footL') {
    const F = id === 'footR' ? fR : fL,
      O = id === 'footR' ? fL : fR,
      s = Math.sin(a);
    O.x = mid - side * 0.08;
    O.z = z - 0.06;
    F.set(x - side * 0.015, 0.27, z - 0.13);
    v.lean = 0.86;
    v.nod = -0.12;
    v.turn = side * 0.2;
    v.away = side * 1.4;
    hL.set(F.x + 0.055, 0.31 + 0.03 * s, F.z + 0.08 + 0.07 * s);
    hR.set(F.x - 0.055, 0.31 - 0.03 * s, F.z + 0.08 - 0.07 * s);
    v.wide = 0.35;
    hit = 0.27;
  } else {
    on = 0;
    v.lean = 0.1;
    v.nod = -0.12;
    v.turn = v.look = 0;
    v.away = 0;
  } // the testimony: sitting up, hands on the knees
  const k = 1 - Math.exp(-dt * 11);
  for (const n of ['hL', 'hR', 'fL', 'fR']) w[n].lerp(wuT[n], k);
  for (const n in v) w.v[n] += (v[n] - w.v[n]) * k;
  w.on = on;
  w.hit.set(x, hit, z);
  w.drip.copy(wuduHead(R, 0, -0.1, 0.1, wuA));
  w.dripOn = drip;
}

/* ---------- running water ---------- */
const WU_FIG = 14;
const WU_DROPS = 34;
function wuduFx(scene) {
  if (WUDU.fx) return WUDU.fx;
  const mk = (g, m, n) => {
      const I = new THREE.InstancedMesh(g, m, n);
      I.frustumCulled = false;
      I.count = 0;
      I.renderOrder = 3;
      scene.add(I);
      return I;
    },
    P = { transparent: true, depthWrite: false, roughness: 0.08, metalness: 0.1 };
  const jet = new THREE.CylinderGeometry(0.0105, 0.0145, 1, 10, 8, true);
  jet.translate(0, -0.5, 0);
  {
    const p = jet.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const h = p.getY(i),
        q = 1 + 0.22 * Math.sin(h * 40) * -h;
      p.setX(i, p.getX(i) * q);
      p.setZ(i, p.getZ(i) * q);
    }
    jet.computeVertexNormals();
  }
  const ring = new THREE.RingGeometry(0.8, 1, 28);
  ring.rotateX(-Math.PI / 2);
  const pool = new THREE.CircleGeometry(1, 24);
  pool.rotateX(-Math.PI / 2);
  return (WUDU.fx = {
    jet: mk(jet, new THREE.MeshStandardMaterial({ ...P, color: 0xa9d3ee, emissive: 0x24384a, opacity: 0.72 }), WU_FIG),
    drop: mk(new THREE.SphereGeometry(1, 6, 5), new THREE.MeshStandardMaterial({ ...P, color: 0xc4e2f4, emissive: 0x30444f, opacity: 0.85 }), WU_FIG * WU_DROPS),
    ring: mk(ring, new THREE.MeshBasicMaterial({ color: 0xf4fbff, transparent: true, opacity: 0.3, depthWrite: false }), WU_FIG * 3),
    pool: mk(pool, new THREE.MeshStandardMaterial({ ...P, color: 0x5d6a70, opacity: 0.34 }), WU_FIG)
  });
}
function wuduWater(list, t) {
  // list: figures at a tap
  const F = WUDU.fx;
  if (!F) return;
  const put = (I, x, y, z, a, b = a, c = a) => {
    if (I.count >= I.instanceMatrix.count) return;
    wuM.makeScale(a, b, c).setPosition(x, y, z);
    I.setMatrixAt(I.count++, wuM);
  };
  for (const k in F) F[k].count = 0;
  const fr = v => v - Math.floor(v);
  list.forEach((R, n) => {
    const w = R.wu,
      T = w.tap,
      k = R.d?.h || 1,
      c = Math.cos(T.yaw),
      s = Math.sin(T.yaw),
      base = T.fy + 0.012,
      at = q => [T.sx + (q.x * c + q.z * s) * k, T.sy + q.y * k, T.sz + (-q.x * s + q.z * c) * k];
    w.pool = Math.min(1, Math.max(0, (w.pool || 0) + (w.on ? 0.006 : -0.002)));
    if (w.pool > 0) put(F.pool, T.x, base - 0.004, T.z, 0.15 * w.pool + 0.02);
    const burst = (x, y, z, m, v, sp, id) => {
      for (let j = 0; j < m; j++) {
        const r = fr(Math.sin((j + 1) * 12.9898 + id * 7.7) * 43758.5),
          g = j * 2.39996 + r,
          u = fr(t * (1.7 + r * 0.5) + j * 0.618),
          e = u * 0.42,
          h = y + v * (0.4 + r * 0.6) * e - 4.9 * e * e;
        if (h > base) put(F.drop, x + Math.cos(g) * sp * u * (0.4 + r), h, z + Math.sin(g) * sp * u * (0.4 + r), 0.003 + 0.0042 * r, 0.004 + 0.006 * r);
      }
    };
    if (w.on) {
      const [, hy] = at(w.hit),
        y = Math.max(base, hy);
      put(F.jet, T.x, T.y, T.z, 1, T.y - y, 1);
      const hand = y > base + 0.05;
      burst(T.x, y, T.z, 18, 0.9, 0.11, n);
      if (hand)
        for (let j = 0; j < 10; j++) {
          const u = fr(t * 2.1 + j * 0.37),
            g = j * 2.4,
            r = 0.02 + 0.035 * fr(j * 0.73);
          put(F.drop, T.x + Math.cos(g) * r, y - (y - base) * u * u, T.z + Math.sin(g) * r, 0.0042, 0.011, 0.0042);
        }
      for (let j = 0; j < 3; j++) {
        const u = fr(t * 1.3 + j / 3);
        put(F.ring, T.x + (j - 1) * 0.025, base, T.z, 0.02 + 0.1 * u, 1, 0.02 + 0.1 * u);
      }
    }
    if (w.dripOn) {
      const [x, y, z] = at(w.drip);
      burst(x, y, z, 6, 0.1, 0.05, n + 40);
    }
  });
  for (const k in F) F[k].instanceMatrix.needsUpdate = true;
}

/* ---------- the player ---------- */
const wuduFree = T => T !== WUDU.on?.tap && !WUDU.crew.some(c => c.show && c.tap === T) && !WUDU.busy?.has(T);
function wuduTap(P) {
  let b = null,
    d = 1.25;
  for (const T of KIC.taps || []) {
    if (Math.abs(T.fl - P.y) > 0.7) continue;
    const e = Math.min(Math.hypot(T.x - P.x, T.z - P.z), Math.hypot(T.ox - P.x, T.oz - P.z));
    if (e < d && wuduFree(T)) {
      d = e;
      b = T;
    }
  }
  return b;
}
function wuduActs(acts) {
  // returns true while washing: then nothing else can be chosen
  const e = WUDU.env,
    P = e?.P;
  if (!e) return false;
  if (WUDU.on) {
    acts.push(['E', WUDU.on.st === WUDU_STEPS.length - 1 ? 'Finish' : 'Next step', wuduNext], ['X', 'Stop', e.standUp]);
    return true;
  }
  if (P.sitting) return false;
  const T = wuduTap(P);
  if (T) acts.push(['E', 'Make wudu', () => wuduBegin(T)]);
  return false;
}
function wuduBegin(T) {
  const e = WUDU.env,
    P = e.P,
    fem = e.fem();
  if (WUDU.on || !wuduFree(T)) return;
  if (T.fem !== fem)
    return e.toast(
      T.fem ? 'This room is for the sisters' : 'This room is for the brothers',
      T.fem ? 'The brothers make wudu on the ground floor.' : 'The sisters make wudu on the first floor.',
      4
    );
  e.audio();
  P.v = 0;
  WUDU.on = { tap: T, st: 0, t: 0 };
  e.sit({ x: T.sx, z: T.sz, top: T.top, yaw: T.yaw });
  e.redress();
  wuduStart(e.rigs[0], T);
  e.view(T);
  wuduCard();
  if (!e.quiet()) e.say('Bismillah.');
}
function wuduNext() {
  const o = WUDU.on;
  if (!o) return;
  if (++o.st >= WUDU_STEPS.length) return wuduEnd(1);
  o.t = 0;
  wuduCard();
  if (WUDU_STEPS[o.st].id === 'dua' && !WUDU.env.quiet()) WUDU.env.say('Ash hadu an la ilaha illallah, wahdahu la sharika lah, wa ash hadu anna Muhammadan abduhu wa rasuluh.');
}
function wuduEnd(done) {
  const e = WUDU.env;
  if (!WUDU.on) return;
  WUDU.on = null;
  e.P.sitting && e.standUp();
  e.rigs[0].wu = null;
  e.redress();
  wuduCard();
  if (done) e.done();
  else e.toast('Wudu not finished', 'Sit at a tap again to start over.', 3);
}
function wuduCard() {
  const o = WUDU.on;
  let u = WUDU.ui;
  if (!o) {
    if (u) u.hidden = true;
    return;
  }
  if (!u) {
    u = WUDU.ui = document.createElement('div');
    u.id = 'wudu';
    u.setAttribute('role', 'status');
    u.style.cssText =
      'position:absolute;left:16px;top:calc(84px + env(safe-area-inset-top));width:min(320px,58vw);box-sizing:border-box;background:rgba(8,40,26,.9);color:#fff;border-radius:12px;padding:11px 16px 12px;text-shadow:none;z-index:3;pointer-events:none;font-size:15px;line-height:1.4';
    document.querySelector('#hud').append(u);
  }
  const s = WUDU_STEPS[o.st],
    k = Math.min(s.n, Math.floor(o.t / s.s) + 1),
    mk = (t, x, c) => {
      const n = document.createElement(t);
      n.textContent = x;
      if (c) n.style.cssText = c;
      return n;
    },
    l = [
      mk(
        'div',
        'Wudu, step ' + (o.st + 1) + ' of ' + WUDU_STEPS.length + (s.n > 1 ? ': ' + k + ' of ' + s.n + ' times' : ''),
        'font-size:13px;color:#ffd97a;font-variant-numeric:tabular-nums'
      ),
      mk('b', s.t, 'display:block;font-size:19px;margin:1px 0 3px')
    ];
  if (s.ar) {
    const a = mk('p', s.ar, 'margin:4px 0 6px;font-size:21px;line-height:1.8;text-align:right');
    a.lang = 'ar';
    a.dir = 'rtl';
    l.push(a);
  }
  l.push(mk('div', s.d), mk('div', s.r, 'font-size:12.5px;opacity:.8;margin-top:4px'));
  u.replaceChildren(...l);
  u.hidden = false;
  WUDU.key = o.st + '_' + k;
}

/* ---------- everybody, once for each frame ---------- */
const wuduLen = WUDU_STEPS.reduce((a, s) => a + s.n * s.s, 0);
function wuduAt(t) {
  for (let i = 0; ; i = (i + 1) % WUDU_STEPS.length) {
    const s = WUDU_STEPS[i],
      l = s.n * s.s;
    if (t < l) return [i, (t % s.s) / s.s];
    t -= l;
  }
}
function wuduTick(dt) {
  const e = WUDU.env,
    taps = KIC.taps;
  if (!e || !taps?.length) return;
  WUDU.t += dt;
  const P = e.P,
    list = [],
    near = Math.hypot(taps[0].x - P.x, taps[0].z - P.z) < 26;
  let loud = 0;
  const o = WUDU.on;
  if (o) {
    if (!P.sitting) wuduEnd(0);
    else {
      const s = WUDU_STEPS[o.st];
      o.t += dt;
      if (o.t >= s.s * s.n) wuduNext();
      else if (WUDU.key !== o.st + '_' + (Math.floor(o.t / s.s) + 1)) wuduCard();
      if (WUDU.on) {
        const q = WUDU_STEPS[o.st],
          R = e.rigs[0];
        wuduMove(R, q.id, (o.t % q.s) / q.s, WUDU.t, dt);
        list.push(R);
        loud = R.wu.on ? 1 : 0;
      }
    }
  }
  // other people, on whichever floor the player is: brothers in the basement and on the ground floor, sisters upstairs
  const here = near && taps.find(T => Math.abs(T.fl - P.y) < 1.2),
    fl = here ? here.fl : null;
  WUDU.crew.forEach((c, k) => {
    if (fl !== c.fl) {
      c.fl = fl;
      c.show = false;
      if (!here) e.hide(c.i);
      else {
        const l = taps.filter(T => T.fl === fl),
          T = l[[0, 5, 7][k] % l.length];
        if (T !== o?.tap) {
          c.tap = T;
          c.show = true;
          e.dress(c.i, k, here.fem);
          wuduStart(e.rigs[c.i], T);
          c.t = (0.13 + k * 0.31) * wuduLen;
        }
      }
    }
    if (!c.show) return;
    c.t += dt;
    const [st, p] = wuduAt(c.t % wuduLen),
      R = e.rigs[c.i],
      T = c.tap;
    if (!R.wu) wuduStart(R, T);
    wuduMove(R, WUDU_STEPS[st].id, p, WUDU.t, dt);
    e.pose(R, T.sx, T.sy, T.sz, T.yaw);
    e.commit(c.i);
    list.push(R);
    if (R.wu.on) loud = Math.max(loud, 0.5 / Math.max(1, Math.hypot(T.x - P.x, T.z - P.z) * 0.7));
  });
  WUDU.busy = new Set();
  for (const [R, st] of e.peers?.() || []) {
    const x = R.root.position,
      T = taps.find(q => Math.hypot(q.sx - x.x, q.sz - x.z) < 0.45 && Math.abs(q.sy - x.y) < 0.6);
    if (!T) continue;
    WUDU.busy.add(T);
    if (R.wu?.tap !== T) wuduStart(R, T);
    const s = WUDU_STEPS[Math.min(WUDU_STEPS.length - 1, Math.max(0, st | 0))];
    wuduMove(R, s.id, (WUDU.t % s.s) / s.s, WUDU.t, dt);
    list.push(R);
    if (R.wu.on) loud = Math.max(loud, 0.4);
  }
  if (list.length || WUDU.fx?.jet.count || WUDU.fx?.pool.count) {
    wuduFx(e.scene);
    wuduWater(list.slice(0, WU_FIG), WUDU.t);
  }
  if (loud > 0.04 && (WUDU.snd -= dt) <= 0) {
    WUDU.snd = 0.16;
    e.hiss(1500 + Math.random() * 1300, 0.7, 0.13 * loud, 0.42, 'bandpass', 900 + Math.random() * 500);
    if (Math.random() < 0.4) e.hiss(3200 + Math.random() * 1500, 3, 0.05 * loud, 0.09);
  }
}

// what a man wears at the tap: outer robe off, short sleeves, trousers rolled up. Women stay covered
const wuduWear = d => (d.fem ? d : { ...d, robe: 0, hs: 0, cut: 0, hasBag: false, sk: false, roll: true, shirt: 0xf4f1ea, legs: 0x33486e, shoe: d.skin });
function wuduCrewDress(k, fem) {
  const skin = SKIN[(k * 2 + 1) % 5];
  return fem
    ? {
        fem,
        sk: false,
        hs: 1,
        face: 0,
        cut: 0,
        h: 0.94,
        skin,
        shirt: KIC_ROBE[k + 1],
        legs: KIC_ROBE[k + 1],
        shoe: skin,
        hair: KIC_SCARF[k + 1],
        bag: 0,
        hasBag: false,
        robe: 'abaya',
        robeC: KIC_ROBE[k + 1],
        scarfC: KIC_SCARF[k + 1]
      }
    : {
        ...wuduWear({ skin, face: k % 2, h: 0.98 + k * 0.015, hair: 0x17120f, bag: 0 }),
        shirt: [0x2f6a45, 0xf4f1ea, 0x3b4a66][k % 3],
        legs: [0x2c3a55, 0x24262c, 0x5b5346][k % 3]
      };
}
function wuduInit(env) {
  WUDU.env = env;
  WUDU.crew = env.crew.map(i => ({ i, fl: null, show: false, tap: null, t: 0 }));
}
