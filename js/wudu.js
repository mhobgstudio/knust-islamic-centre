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
  list.push(...((typeof DAY === 'object' && DAY.wet) || [])); // the visitors of a normal day (kicday.js)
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

/* A normal day at the Islamic Centre. Seven people who know a lot sit where visitors look for help: the Imam's office, the GMSA office, the library,
   the lobby and the sisters' floor. Eight others, four men and four women, come and go: they walk in from the road, take off their shoes, use the
   washroom, make wudu, pray two rakahs, say dhikr, read the Quran and leave again. Their rounds are spread evenly, so somebody is always busy with one of these.
   During Jummah none of them is there. All of them are made up. Their words and lives stand in KICFOLK (kicminds.js) under q0 to q14. */
const DAY_SIT = [
  // who, x, z, floor, facing (0 looks at the front doors), pose, where that is
  [0, 3.9, -13.33, 'B', 0, 9, 'in the Imam’s office in the basement'],
  [1, 1.55, -13.33, 'B', 0, 9, 'in the GMSA office in the basement'],
  [2, -3.05, -10.9, 'B', Math.PI, 9, 'in the library in the basement'],
  [3, -2.15, -14.5, 'B', 0, 9, 'in the library in the basement'],
  [4, -6.8, -12.28, 'B', -Math.PI / 2, 9, 'at the long table in the basement'],
  [5, 5.6, 0.4, 'F2', -Math.PI / 2, 5, 'on the sisters’ floor, behind the glass'],
  [6, 1.2, 10.6, 'G', 0, 0, 'in the lobby, by the front doors']
];

/* the ways, in the building's own frame [x, z, height]; checked against the walls with tools/daycheck.json */
const DAY_G = 0.72;
const DAY_F = 4.22;
const DAY_WC = {
  m: [
    [6.2, 12.4, DAY_G],
    [6.2, 4.4, DAY_G],
    [6.4, -3.6, DAY_G],
    [11, -8.2, DAY_G],
    [12.8, -8.6, DAY_G],
    [13.4, -9.4, DAY_G]
  ],
  f: [
    [6.2, 12.4, DAY_G],
    [6.2, 4.4, DAY_G],
    [6.4, -3.6, DAY_G],
    [8.8, -9.6, DAY_G],
    [9.6, -12.6, 2.47],
    [10.2, -12.6, 2.47],
    [10.2, -9.2, DAY_F],
    [11, -8.6, DAY_F],
    [12.6, -8.4, DAY_F],
    [13.4, -9.4, DAY_F]
  ]
};
const DAY_TAP = [
  [2, [14, -5.8]],
  [3, [14, -5.2]],
  [4, [13.6, -5.6]],
  [6, [11.6, -6.4], [11.8, -5.4]]
];
const DAY_PRAY = {
  m: [
    [
      [11.2, -6.6],
      [5.4, -5.4],
      [-2.6, -6.4],
      [-3.4, -7.2]
    ],
    [
      [11.4, -6.6],
      [7, -6.2],
      [6, -5.4],
      [-0.8, -6.4],
      [-1.6, -7.2]
    ],
    [
      [11.2, -6.6],
      [5.4, -5.4],
      [0.8, -6.6],
      [0.2, -7.2]
    ],
    [
      [11.4, -6.6],
      [7, -6.2],
      [6, -5.4],
      [3.6, -5.6],
      [2, -7.2]
    ]
  ],
  f: [
    [-3.9, 0.2],
    [-2, 0.2],
    [0.8, 0.2],
    [3.4, 0.2]
  ].map((q, k) => [
    [11.3, -6.6],
    [10.8, -6.6],
    [10.8, 1.4],
    [9.8, 2.2],
    ...(k < 2
      ? [
          [1.8, 2.2],
          [q[0] + 1, 1.2]
        ]
      : [[q[0] + 1, 1.2]]),
    q
  ])
};
const DAY_OUT = {
  m: [
    [
      [-3.4, 0.8],
      [-2.4, 3.8],
      [5.6, 11.8]
    ],
    [
      [-1.2, 0.8],
      [-0.4, 5.8]
    ],
    [
      [-1, 0.2],
      [-0.8, 5.4]
    ],
    [
      [0.4, -1.6],
      [-1, 0.2],
      [-0.8, 5.4]
    ]
  ].map(l => l.map(q => [...q, DAY_G])),
  f: q => [
    [q[0], 1.2, DAY_F],
    [-7.6, 1.2, DAY_F],
    [-10.8, 3.4, DAY_F],
    [-10.8, 11.4, DAY_F],
    [-9.8, 12.6, 3.52],
    [-7.8, 12.6, 3.34],
    [-5, 12.6, 1.77],
    [-4, 10.2, DAY_G],
    [4, 10.2, DAY_G]
  ]
};
const DAY_SALAH = [
  // two rakahs, each movement on its own: pose, seconds, what
  ['up', 3],
  [8, 13],
  [11, 5],
  [0, 3],
  [6, 5],
  [12, 3],
  [6, 5],
  [0, 2],
  [8, 10],
  [11, 5],
  [0, 3],
  [6, 5],
  [12, 3],
  [6, 5],
  [12, 15],
  ['right', 3],
  ['left', 3]
];
const DAY = { t: null, l: [], sit: [], env: null, len: 0, props: null, sp: 1.2 };
function dayPlan(k) {
  // one person's round as a list of stretches with their lengths in seconds
  const fem = k > 3,
    j = k % 4,
    s = fem ? 'f' : 'm',
    fl = fem ? DAY_F : DAY_G,
    up = q => [q[0], q[1], q[2] ?? fl],
    side = j % 2 ? 1 : -1,
    tap = DAY_TAP[j],
    pray = DAY_PRAY[s][j].map(up),
    spot = pray[pray.length - 1];
  const gate = [side * 1.6 + (fem ? 0.5 : 0), 52, 0],
    step = [side > 0 ? 3 : 1.4, 17.6, 0],
    porch = [step[0], 16, DAY_G],
    inner = [3.2, 12.4, DAY_G],
    rack = [5.3 + j * 0.7 + (fem ? 0.35 : 0), 12.4, DAY_G],
    wc = [rack, ...DAY_WC[s].slice(1)],
    end = wc[wc.length - 1];
  const toTap = [end, up([12.4, -8.4]), up([10.8, -8.2]), up([10.8, -7]), ...tap.slice(1).map(up)],
    out = fem ? DAY_OUT.f(spot) : DAY_OUT.m[j];
  const walk = (p, o) => {
    const at = [0];
    for (let i = 1; i < p.length; i++) at.push(at[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    return { k: 'walk', p, at, s: at[at.length - 1] / DAY.sp, ...o };
  };
  return [
    walk([gate, step, porch, inner, rack], { say: 'I am on my way in. Shall we talk for a moment?' }),
    { k: 'shoes', s: 7, rack, say: 'One moment, I am only taking off my shoes.' },
    walk(wc, { bare: 1, say: 'I am going to get ready for the prayer.' }),
    { k: 'away', s: 16, bare: 1 },
    walk(toTap, { bare: 1, say: 'I am on my way to make wudu.' }),
    { k: 'wudu', s: wuduLen, bare: 1, tap: tap[0], say: 'I am going to get ready for the prayer.' },
    walk([toTap[toTap.length - 1], ...pray], { bare: 1, say: 'My wudu is done, and I am going to pray.' }),
    { k: 'salah', s: DAY_SALAH.reduce((a, b) => a + b[1], 0), bare: 1, at: spot },
    { k: 'dhikr', s: 48, bare: 1, at: spot, say: 'I was saying Subhanallah, Alhamdulillah and Allahu Akbar, thirty-three times each.' },
    { k: 'quran', s: 90, bare: 1, at: spot, say: 'I was reading a page of the Quran. Sit with me.' },
    walk([spot, ...out, rack], { bare: 1, say: 'I have prayed and read, and now I am on my way out.' }),
    { k: 'shoes', s: 6, bare: 1, rack, say: 'I am only looking for my shoes.' },
    walk([rack, inner, porch, step, gate], { say: 'I am leaving, but I have a minute for you.' }),
    { k: 'gone', s: 12 }
  ];
}
function dayInit(e) {
  // e: rigs, dress and pose functions of the game, the first free figure (i0) and who is looking (P)
  DAY.env = e;
  DAY.sit = DAY_SIT.map(([k, x, z, f, a, pose, place]) => ({ k, key: 'q' + k, i: e.i0 + k, lx: x, lz: z, f, a, pose, place, on: false }));
  DAY.l = Array.from({ length: 8 }, (_, k) => ({
    k,
    key: 'q' + (k + 7),
    i: e.i0 + 7 + k,
    plan: dayPlan(k),
    fem: k > 3,
    pts: true,
    talk: 0,
    late: 0,
    x: 0,
    z: 0,
    y: 0,
    ph: 0,
    wear: '',
    seg: null
  }));
  DAY.len = Math.max(...DAY.l.map(v => v.plan.reduce((a, s) => a + s.s, 0)));
  for (const v of DAY.l) {
    v.plan[v.plan.length - 1].s += DAY.len - v.plan.reduce((a, s) => a + s.s, 0);
    v.off = DAY.len * ((v.k % 4) / 4 + (v.fem ? 0.125 : 0));
  }
}
function dayClothes(v, how) {
  // out: shoes on, in: barefoot, wudu: a man's outer robe off and sleeves up
  if (v.wear === how) return;
  v.wear = how;
  const e = DAY.env,
    k = v.k,
    skin = SKIN[(k * 2 + 1) % 5],
    c = [0xe9e4d6, 0x3b4a66, 0xf1ede2, 0x7d6a52][k % 4];
  let d = v.fem
    ? {
        fem: true,
        sk: false,
        hs: 1,
        face: 0,
        cut: 0,
        h: 0.93 + (k % 3) * 0.01,
        skin,
        shirt: KIC_ROBE[k % 5],
        legs: KIC_ROBE[k % 5],
        hair: KIC_SCARF[(k + 2) % 5],
        bag: 0,
        hasBag: false,
        robe: 'abaya',
        robeC: KIC_ROBE[k % 5],
        scarfC: KIC_SCARF[(k + 2) % 5]
      }
    : {
        fem: false,
        sk: false,
        hs: 0,
        face: k % 2,
        cut: 0,
        h: 0.98 + k * 0.012,
        skin,
        shirt: c,
        legs: k % 2 ? 0x24262c : c,
        hair: 0x17120f,
        bag: 0,
        hasBag: false,
        robe: k % 2 ? 0 : 'thobe',
        robeC: c,
        scarfC: 0xf6f3ea
      };
  d.shoe = how === 'out' ? [0x2a221c, 0x5a3a22, 0x23252b, 0x6a4128][k % 4] : skin;
  if (how === 'wudu' && !v.fem) d = { ...wuduWear(d), shirt: k % 2 ? c : 0xf4f1ea };
  e.dress(v.i, d);
}
function dayDress(w) {
  const k = w.k,
    f = k === 1 ? 0 : [2, 5].includes(k),
    skin = SKIN[(k * 2 + 2) % 5],
    c = [0xf6f3ea, 0x2f5f8a, 0, 0xe9e4d6, 0xb9b4a6, 0, 0xf1ede2][k];
  DAY.env.dress(
    w.i,
    f
      ? {
          fem: true,
          sk: false,
          hs: 1,
          face: 0,
          cut: 0,
          h: 0.95,
          skin,
          shirt: KIC_ROBE[k === 2 ? 0 : 2],
          legs: KIC_ROBE[k === 2 ? 0 : 2],
          shoe: skin,
          hair: KIC_SCARF[k === 2 ? 4 : 1],
          bag: 0,
          hasBag: false,
          robe: 'abaya',
          robeC: KIC_ROBE[k === 2 ? 0 : 2],
          scarfC: KIC_SCARF[k === 2 ? 4 : 1]
        }
      : {
          fem: false,
          sk: false,
          hs: 0,
          face: k === 1 ? 0 : 1,
          cut: 0,
          h: 1.0,
          skin,
          shirt: c,
          legs: k === 1 || k === 4 ? 0x2b2f3a : c,
          shoe: skin,
          hair: k === 4 ? 0x6f6c68 : 0x17120f,
          bag: 0,
          hasBag: false,
          robe: k === 1 || k === 4 ? 0 : 'thobe',
          robeC: c,
          scarfC: 0xf6f3ea
        }
  );
}
function dayProps(scene) {
  // eight pairs of shoes on the rack and eight open Qurans on their stands
  const g = new THREE.Group(),
    box = (a, b, c, col) => new THREE.Mesh(new THREE.BoxGeometry(a, b, c), new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 })),
    shoes = [],
    books = [],
    S = KIC.S;
  g.name = 'day';
  for (let k = 0; k < 8; k++) {
    const s = new THREE.Group();
    for (const e of [-1, 1]) {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.05, 10, 7).scale(1, 0.8, 2.5),
        new THREE.MeshStandardMaterial({ color: [0x2a221c, 0x5a3a22, 0x23252b, 0x6a4128][k % 4], roughness: 0.8 })
      );
      m.position.set(e * 0.055, 0.04, 0);
      s.add(m);
    }
    const [x, z] = S.w(8.6 + k * 0.37, KIC.F - 0.54);
    s.position.set(x, KIC.G + 1.345, z);
    s.rotation.y = S.rot;
    s.visible = false;
    shoes.push(s);
    g.add(s);
    const b = new THREE.Group();
    for (const e of [-1, 1]) {
      const w = box(0.3, 0.02, 0.26, 0x6b4a2f),
        p = box(0.15, 0.012, 0.22, 0xf3efe4);
      w.rotation.x = e * 0.75;
      w.position.y = 0.12;
      p.rotation.z = e * 0.12;
      p.position.set(e * 0.076, 0.235, 0);
      b.add(w, p);
    }
    b.visible = false;
    books.push(b);
    g.add(b);
  }
  scene.add(g);
  DAY.props = { g, shoes, books };
}
function dayBlend(v, R, dt) {
  // one position flows into the next
  const J = [R.hip, R.torso, R.head, R.uaL, R.faL, R.uaR, R.faR, R.thL, R.shL, R.thR, R.shR],
    B = v.bl;
  if (!B || v.jump) {
    v.jump = 0;
    v.bl = { q: J.map(j => j.quaternion.clone()), h: R.hip.position.clone(), r: R.root.position.clone(), R };
    return;
  }
  const a = 1 - Math.exp(-dt * 5.5),
    c = 1 - Math.exp(-dt * 9);
  J.forEach((j, n) => j.quaternion.copy(B.q[n].slerp(j.quaternion, a)));
  R.hip.position.copy(B.h.lerp(R.hip.position, a));
  R.root.position.copy(B.r.lerp(R.root.position, c));
}
const dayWhere = (v, t) => {
  t = ((t % DAY.len) + DAY.len) % DAY.len;
  for (const s of v.plan) {
    if (t < s.s) return [s, t];
    t -= s.s;
  }
  return [v.plan[v.plan.length - 1], 0];
};
const dayTask = s => ['shoes', 'away', 'wudu', 'salah', 'dhikr', 'quran'].includes(s.k);
function dayTaken(x, z, y) {
  return DAY.sit.some(w => w.on && Math.abs(w.y - y) < 1 && Math.hypot(w.x - x, w.z - z) < 0.4);
}
function kicDayTick(dt) {
  const e = DAY.env,
    S = KIC.S;
  if (!e || !S) return;
  const P = e.P;
  DAY.t = (DAY.t ?? (Date.now() / 1000) % DAY.len) + dt;
  const far = Math.hypot(S.x - P.x, S.z - P.z) > 85,
    off = far || e.jummah();
  DAY.wet = [];
  if (off) {
    if (DAY.on) {
      DAY.on = false;
      for (const v of [...DAY.l, ...DAY.sit]) {
        e.hide(v.i);
        v.on = false;
        v.jump = 1;
      }
      if (DAY.props) DAY.props.g.visible = false;
    }
    return;
  }
  if (!DAY.on) {
    DAY.on = true;
    if (!DAY.props) {
      dayProps(e.scene);
      DAY.sit.forEach(dayDress);
    }
    DAY.props.g.visible = true;
  }
  const T = DAY.t,
    busy = e.dlg();
  for (const w of DAY.sit) {
    w.on = true;
    if (w.x === undefined) {
      [w.x, w.z] = S.w(w.lx, w.lz);
      w.y = KIC[w.f] + (w.pose === 5 ? 0.014 : 0);
      w.yaw = w.yaw0 = S.rot + w.a;
    }
    const d = Math.hypot(w.x - P.x, w.z - P.z);
    if (d > 45) {
      e.hide(w.i);
      w.hid = 1;
      continue;
    }
    w.hid = 0;
    const R = e.rigs[w.i],
      near = d < 4 && Math.abs(P.y - w.y) < 1.2,
      to = Math.atan2(P.x - w.x, P.z - w.z);
    if (!w.pose) w.yaw += e.angd(w.yaw, near ? to : w.yaw0) * Math.min(1, dt * 4);
    e.pose(R, w.x, w.y + (w.pose === 9 ? 0.075 : 0), w.z, w.yaw, 0, 0, w.pose);
    if (near && w.pose) R.head.rotation.y = Math.max(-1.1, Math.min(1.1, e.angd(w.yaw, to)));
    else if (w.pose === 9) R.head.rotation.x = 0.3;
    if (near && busy) R.uaR.rotation.x = -0.7 + Math.sin(T * 2.6) * 0.13;
    e.commit(w.i);
  }
  for (const v of DAY.l) {
    let [s, t] = dayWhere(v, T - v.late + v.off);
    v.talk = Math.max(0, v.talk - dt);
    if (v.talk > 0 && busy) v.talk = Math.max(v.talk, 2.5);
    const hold = v.talk > 0 && s.say;
    if (hold) v.late += dt;
    else if (s.k === 'walk' && v.late > 0) {
      const c = Math.min(v.late, dt * 0.25);
      v.late -= c;
    } // whoever stopped to talk walks a little faster afterwards
    v.seg = s;
    v.sit = s.k === 'dhikr' || s.k === 'quran';
    DAY.props.shoes[v.k].visible = !!s.bare;
    const bk = DAY.props.books[v.k];
    bk.visible = false;
    if (s.k === 'away' || s.k === 'gone') {
      e.hide(v.i);
      v.jump = 1;
      v.on = false;
      continue;
    }
    let x,
      z,
      y,
      yaw = v.yaw ?? 0,
      pose = 0,
      sp = 0,
      R;
    if (s.k === 'walk') {
      const m = t * DAY.sp;
      let i = 1;
      while (i < s.p.length - 1 && s.at[i] < m) i++;
      const a = s.p[i - 1],
        b = s.p[i],
        q = Math.min(1, (m - s.at[i - 1]) / (s.at[i] - s.at[i - 1] || 1));
      [x, z] = S.w(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q);
      y = a[2] + (b[2] - a[2]) * q;
      yaw = S.rot + Math.atan2(b[0] - a[0], b[1] - a[1]);
      sp = hold ? 0 : DAY.sp;
    } else if (s.k === 'shoes') {
      [x, z] = S.w(...s.rack);
      y = DAY_G;
      yaw = S.rot;
      pose = 11;
    } else if (s.at) {
      [x, z] = S.w(...s.at);
      y = s.at[2] + 0.016;
      yaw = S.rot + Math.PI;
    }
    const T0 = s.k === 'wudu' && KIC.taps?.filter(q => q.fem === v.fem && (v.fem || Math.abs(q.fl - DAY_G) < 0.1))[s.tap];
    if (T0) {
      x = T0.sx;
      z = T0.sz;
      y = T0.sy;
      yaw = T0.yaw;
      pose = 10;
    }
    v.x = x;
    v.z = z;
    const see = Math.hypot(x - P.x, z - P.z) < 60;
    if (!see) {
      e.hide(v.i);
      v.jump = 1;
      v.on = false;
      v.y = y;
      continue;
    }
    v.on = true;
    if (s.k === 'walk') {
      const g = e.floorAt(x, z, y + 0.1);
      if (Math.abs(g - y) < 0.6) y = g;
    }
    v.y = y;
    dayClothes(v, s.k === 'wudu' ? 'wudu' : s.bare ? 'in' : 'out');
    R = e.rigs[v.i];
    const close = hold && !v.sit && s.k !== 'wudu';
    if (close) {
      yaw = Math.atan2(P.x - x, P.z - z);
      if (s.k === 'shoes') pose = 0;
    }
    v.yaw = v.jump || v.yaw === undefined ? yaw : v.yaw + e.angd(v.yaw, yaw) * (1 - Math.exp(-dt * 7));
    v.ph += sp * dt * e.stride(sp);
    let up = 0,
      turn = 0;
    if (s.k === 'salah') {
      let q = t;
      const m = DAY_SALAH.find(m => q < m[1] || ((q -= m[1]), false)) || DAY_SALAH[DAY_SALAH.length - 1];
      pose = typeof m[0] === 'number' ? m[0] : m[0] === 'up' ? 0 : 12;
      if (m[0] === 'up') up = Math.sin(Math.min(1, q / m[1]) * Math.PI);
      if (m[0] === 'right') turn = -1.05;
      if (m[0] === 'left') turn = 1.05;
      v.act = m[0];
    } else if (s.k === 'dhikr') pose = 12;
    else if (s.k === 'quran') pose = 4;
    if (pose === 10) {
      if (R.wu?.tap !== T0) wuduStart(R, T0);
      const [st, p] = wuduAt(Math.min(t, wuduLen - 0.01));
      wuduMove(R, WUDU_STEPS[st].id, p, T, dt);
      DAY.wet.push(R);
      if (R.wu.on && (DAY.snd = (DAY.snd || 0) - dt) <= 0 && Math.hypot(x - P.x, z - P.z) < 9) {
        DAY.snd = 0.2;
        e.hiss(1500 + Math.random() * 1200, 0.7, 0.05, 0.4);
      }
    }
    e.pose(R, x, y, z, v.yaw, v.ph, sp, pose);
    if (up)
      for (const [q, n] of [
        ['L', 1],
        ['R', -1]
      ]) {
        R['ua' + q].rotation.set(-0.55 * up, 0, 0.75 * n * up);
        R['fa' + q].rotation.set(-2.35 * up, 0, 0);
      }
    if (turn) R.head.rotation.set(0.1, turn, 0);
    if (s.k === 'dhikr') R.faR.rotation.x = -0.75 + Math.sin(T * 3.1) * 0.05;
    if (s.k === 'shoes' && pose) {
      R.torso.rotation.x = 1.02;
      for (const [q, n] of [
        ['L', 1],
        ['R', -1]
      ]) {
        R['ua' + q].rotation.set(-1.0 + Math.sin(T * 2.4 + n) * 0.1, 0, 0.06 * n);
        R['fa' + q].rotation.set(-0.12, 0, 0);
      }
    }
    if (v.sit && hold) R.head.rotation.set(-0.12, Math.max(-1.1, Math.min(1.1, e.angd(v.yaw, Math.atan2(P.x - x, P.z - z)))), 0);
    if (s.k === 'quran') {
      const f = 0.62;
      bk.visible = true;
      bk.position.set(x + Math.sin(S.rot + Math.PI) * f, y, z + Math.cos(S.rot + Math.PI) * f);
      bk.rotation.y = S.rot;
    }
    if (v.bl && v.bl.R !== R) v.bl.R = R;
    dayBlend(v, R, dt);
    e.commit(v.i);
  }
}
function dayNearby(r) {
  // the nearest of them who can be spoken to: everybody but those in the washroom or in prayer
  const e = DAY.env;
  if (!e || !DAY.on) return null;
  const P = e.P;
  let b = null;
  for (const o of [...DAY.sit, ...DAY.l]) {
    if (!o.on || o.hid || (o.seg && !o.seg.say) || Math.abs(o.y - P.y) > 1.1) continue;
    const d = Math.hypot(o.x - P.x, o.z - P.z);
    if (d < (o.pts ? r : Math.max(r, 2.1))) {
      r = d;
      b = o;
    }
  }
  if (!b) return null;
  const p = KICFOLK[b.key];
  p.now = b.seg?.say || '';
  p.place = b.place || (b.sit ? (b.fem ? 'upstairs, behind the glass, after the prayer' : 'on the carpet of the prayer hall, after the prayer') : '');
  return { o: b, key: b.key, i: b.i, d: r, h: b.pose === 9 || b.sit ? 0.72 : 1 };
}

/* The people at the stands. Every stand with free Qurans has somebody of its own who knows a lot and has time: eleven at the Islamic Centre (t0 to t10,
   on a normal day only, because nobody talks during the khutbah) and one at every stand on the campus (t11 to t25, always). Only the nearest eight are drawn. */
const STAND = { l: null, use: Array(8).fill(null), env: null, t: 0 };
const STAND_FEM = [1, 3, 7, 10, 11, 13, 15, 17, 19, 21, 23, 25];
const STAND_OLD = [2, 7, 12, 15, 24];
const STAND_AT = [
  [0.84, -0.5],
  [1.52, 0.06],
  [-0.82, 0.2],
  [0.84, 0.62],
  [-0.82, -0.3],
  [1.7, 0.5],
  [-1.2, 0.5],
  [0, 0.75]
];
function standInit(e) {
  // as dayInit; free(x, z, y): nothing stands there; far(x, z): where that is on the campus
  STAND.env = e;
  let near = 0,
    far = 11;
  STAND.l = (KIC.posts || [])
    .map(s => ({ s, far: s.far, k: s.far ? far++ : near++ }))
    .filter(w => KICFOLK['t' + w.k] && (w.far || w.k < 11))
    .map(w => {
      const { S, x, z, f } = w.s,
        at = (u, d) => S.w(...(f ? [x + f * d, z - f * u] : [x + u, z + d]));
      return { ...w, st: 1, key: 't' + w.k, at, p0: at(0.4, 0), yaw0: S.rot + (f * Math.PI) / 2, on: false, h: 1, calls: 0 };
    });
  for (const w of STAND.l) {
    [w.x, w.z] = w.at(...STAND_AT[0]);
    w.y = w.s.y;
    w.yaw = w.yaw0;
  }
}
function standDress(i, k) {
  const f = STAND_FEM.includes(k),
    old = STAND_OLD.includes(k),
    skin = SKIN[(k * 3 + 1) % 5],
    c = [0xf6f3ea, 0x2f5f8a, 0x7d6a52, 0x3f6b4f, 0xe9e4d6, 0x8a3b32, 0xf1ede2, 0x3b4a66][k % 8],
    thobe = k % 3 !== 1,
    in3 = k > 7 && k < 11; // the last three stands of the centre are indoors, where nobody wears shoes
  STAND.env.dress(
    i,
    f
      ? {
          fem: true,
          sk: false,
          hs: 1,
          face: 0,
          cut: 0,
          h: 0.93 + (k % 4) * 0.01,
          skin,
          shirt: KIC_ROBE[(k + 1) % 5],
          legs: KIC_ROBE[(k + 1) % 5],
          shoe: in3 ? skin : 0x2a221c,
          hair: KIC_SCARF[(k >> 1) % 5],
          bag: 0,
          hasBag: false,
          robe: 'abaya',
          robeC: KIC_ROBE[(k + 1) % 5],
          scarfC: KIC_SCARF[(k >> 1) % 5]
        }
      : {
          fem: false,
          sk: false,
          hs: 0,
          face: old || k % 2 ? 1 : 0,
          cut: k % 3,
          h: 0.97 + (k % 5) * 0.014,
          skin,
          shirt: c,
          legs: thobe ? c : 0x24262c,
          shoe: in3 ? skin : 0x3a2a1e,
          hair: old ? 0x8a8886 : 0x17120f,
          bag: 0,
          hasBag: false,
          robe: thobe ? 'thobe' : 0,
          robeC: c,
          scarfC: 0xf6f3ea
        }
  );
}
const standOpen = (w, e) => !e.jummah() || (w.far && STAND_FEM.includes(w.k));
/* They call out to people, too: to the player who comes near on foot (first line), once more to somebody who walks past without stopping (second), and to others on the path (third). One voice at a time, and each of them only now and then. The three stands indoors speak softly. */
const STAND_SAY = {
  t0: ['Peace be upon you! Come and see, the Qurans here are free.', 'Go well. The stand is here tomorrow as well.', 'Welcome! There is a Quran here in your language.'],
  t1: ['Hello! Yes, you. Come and ask me something difficult.', 'Leaving already? Then bring me the hard question next time.', 'Free Qurans here, and free answers!'],
  t2: ['Good day, young one! Come, sit your mind down for a minute.', 'Off you go, then. I marked you present.', 'Come and take a book. There is no test at the end.'],
  t3: ['You are welcome. Take your time, I am in no hurry.', 'Take care of yourself, please. Peace be with you.'],
  t4: ['Hi there! Free Qurans, nine languages, no queue.', 'All right, next time. I am usually here.', 'Hello! Have a look at the board, it takes a minute.'],
  t5: ['My friend! Come, I also came here with questions.', 'No problem, my friend. Greet your people.', 'Welcome, welcome! You do not have to be a Muslim to stand here.'],
  t6: ['Peace. Come and rest here a moment, there is something to read.', 'Go gently.', 'The books are free, if you would like one.'],
  t7: ['My child! Come and greet your grandmother before you go.', 'Go safely, my child. Eat something.', 'Come, my children, take a book with you.'],
  t8: [
    'Good day! Have you ever read the Quran for yourself? Here is a copy.',
    'Another time, then. The books are patient.',
    'Come and look. The Quran, in the language you speak at home.'
  ],
  t9: ['Assalamu alaikum! I am new here, but the answers are old, so relax.', 'Go in peace. Check that the slippers are yours.'],
  t10: ['Welcome. Is there anything you would like to ask?', 'Go in peace.', 'Come closer, there is a book for you here.'],
  t11: ['Hello there! The books are free, and so are the answers.', 'Go well! Come again soon.'],
  t12: ['Hello, my friend! Free Quran, free answers, and no taxi fare!', 'Safe journey! Mind the road.', 'Come, come! One minute only, I am not charging.'],
  t13: ['Good day. I like precise questions, but the other kind is welcome too.', 'Use your time well. Peace be with you.'],
  t14: ['You there! Give me one minute, and disagree with me.', 'Running away? That counts as a point for me.', 'Good question, free book! Who is first?'],
  t15: ['Welcome, welcome. Stand here, the sun is kinder on this side.', 'Go well, and greet your people at home.'],
  t16: ['Hi! Free Quran? You can also have it on your phone.', 'No problem. See you after your lecture.', 'Hello! Free Qurans here, in paper or for your phone.'],
  t17: ['Hello! Would you like a free Quran?', 'It is all right. Have a good day.', 'Good day! Come and have a look, nobody will keep you.'],
  t18: ['Peace be upon you, friend. Come and take a Quran, it is a gift.', 'Go in peace, friend.', 'A free Quran for anybody who wants to read it.'],
  t19: ['Oh, hello! Hold on, let me close my sketchbook.', 'Tell me what you find out!'],
  t20: [
    'Good day! One question for you. Have you read the Quran yourself?',
    'Think about it on the way. I will be here.',
    'Come and ask. I like the ones I cannot answer at once.'
  ],
  t21: ['Um, hello! Would you like a free Quran?', 'That is fine! Thank you for looking.', 'Hello! The Qurans are free. I should say that louder.'],
  t22: ['Hey, champion! Come here, free Quran, no training needed!', 'Good run! Come back at half time.', 'Come on, team! Free books here!'],
  t23: ['Good day! Here is something on this campus that costs nothing.', 'Until next time. My price will still be nothing.', 'Free Qurans, please take one!'],
  t24: ['Good to see somebody awake. Come and take a free Quran.', 'Walk well. I keep an eye on this road.', 'Come and see. The books are free, day and night.'],
  t25: ['Hello, and welcome. Have you seen how the light falls through that tree?', 'Take care of yourself, please. Peace be with you.']
};
function standCall(w, d, P, e, dt) {
  const [a, b, c = a] = STAND_SAY[w.key],
    t = STAND.t,
    soft = w.k > 7 && w.k < 11,
    level = Math.abs(P.y - w.y) < (w.far ? 2 : 1.3),
    R = soft ? 5.5 : 11,
    vol = q => (soft ? 0.5 : 1) * Math.max(0.2, 1 - q / 22);
  w.arm = Math.max(0, (w.arm || 0) - dt);
  if (w.arm <= 0) w.to = null;
  if (e.dlg()) {
    if (d < 3) {
      w.met = 1;
      w.past = 0;
      w.next = t + 90;
    }
    STAND.gap = Math.max(STAND.gap || 0, t + 4);
    return;
  }
  if (P.car || !level || t < (STAND.gap || 0)) return;
  const call = (x, to, q) => {
    if (!e.call(w, x, vol(q))) return false;
    w.to = to;
    w.arm = 2.8;
    w.hi = 1;
    STAND.gap = t + 9;
    return true;
  };
  if (d > 1.2 && d < R && t > (w.next || 0)) {
    if (call(w.calls++ % 2 ? c : a, P, d)) {
      w.next = t + 80;
      w.past = 1;
      w.since = t;
      w.met = 0;
      w.min = d;
    }
    return;
  }
  if (w.past) {
    w.min = Math.min(w.min, d);
    if (w.met || d > 16 || t > w.since + 25) w.past = 0;
    else if (w.min < R * 0.7 && d > w.min + 2.5 && d > 4) {
      if (call(b, P, d)) w.past = 0;
    }
    return;
  }
  if (!soft && d < 14 && t > (w.ask || 0)) {
    const n = e.passer(w);
    w.ask = t + 1.5;
    if (n && call(c, n, d)) {
      w.ask = t + 45 + ((w.k * 7) % 30);
      w.next = Math.max(w.next || 0, t + 12);
      if (n.wave !== undefined || n.r) n.wave = 2.5;
    }
  }
}
function standTick(dt) {
  const e = STAND.env;
  if (!e || !STAND.l) return;
  const P = e.P,
    busy = e.dlg();
  STAND.t += dt;
  const want = STAND.l
    .map(w => [w, Math.hypot(w.p0[0] - P.x, w.p0[1] - P.z) + Math.abs(w.s.y - P.y) * 2])
    .filter(q => q[1] < 45 && standOpen(q[0], e))
    .sort((a, b) => a[1] - b[1])
    .slice(0, 8)
    .map(q => q[0]);
  STAND.use.forEach((w, n) => {
    if (w && !want.includes(w)) {
      e.hide(e.i0 + n);
      w.on = false;
      STAND.use[n] = null;
    }
  });
  for (const w of want) {
    let n = STAND.use.indexOf(w);
    if (n < 0) {
      n = STAND.use.indexOf(null);
      STAND.use[n] = w;
      w.i = e.i0 + n;
      standDress(w.i, w.k);
      w.on = true;
    }
    if (!w.set && Math.hypot(w.p0[0] - P.x, w.p0[1] - P.z) < 30) {
      w.set = 1;
      const a = STAND_AT.find(a => e.free(...w.at(...a), w.s.y)) || STAND_AT[0];
      [w.x, w.z] = w.at(...a);
      w.spot = STAND_AT.indexOf(a);
      const g = e.floorAt(w.x, w.z, w.s.y + 0.1);
      if (Math.abs(g - w.s.y) < 0.4) w.y = g;
    }
    const R = e.rigs[w.i],
      d = Math.hypot(w.x - P.x, w.z - P.z),
      near = d < 5 && Math.abs(P.y - w.y) < 1.3,
      T = STAND.t + w.k * 1.7;
    standCall(w, d, P, e, dt);
    w.yaw +=
      e.angd(w.yaw, w.to && !busy ? Math.atan2(w.to.x - w.x, w.to.z - w.z) : near ? Math.atan2(P.x - w.x, P.z - w.z) : w.yaw0 + Math.sin(T * 0.21) * 0.5) * Math.min(1, dt * 4);
    e.pose(R, w.x, w.y, w.z, w.yaw, 0, 0, 0);
    R.torso.rotation.x += Math.sin(T * 1.3) * 0.012;
    if (near && busy) {
      R.uaR.rotation.x = -0.62 + Math.sin(T * 2.6) * 0.15;
      R.faR.rotation.x = -0.8;
      R.head.rotation.x = 0.05 + Math.sin(T * 1.9) * 0.05;
    } else if (w.arm > 0) {
      R.uaL.rotation.set(-0.35, 0, 2.45);
      R.faL.rotation.set(0, 0, 0.3 + Math.sin(T * 9) * 0.42);
      R.uaR.rotation.x = -0.25;
      R.head.rotation.x = -0.06;
    } else if (near && d < 3.6 && !w.hi) {
      const t = (w.wave = (w.wave || 0) + dt);
      R.uaR.rotation.set(-0.4, 0, -2.3);
      R.faR.rotation.set(0, 0, -0.35 + Math.sin(t * 9) * 0.3);
      if (t > 1.7) w.hi = 1;
    }
    if (d > 14 && !w.arm) w.hi = w.wave = 0;
    e.commit(w.i);
  } // a wave for whoever comes up to the stand
}
function standNearby(r) {
  // who is at the stand beside the player
  const P = STAND.env?.P;
  let b = null;
  if (P)
    for (const w of STAND.use)
      if (w?.on && Math.abs(w.y - P.y) < 1.2 && standOpen(w, STAND.env)) {
        const d = Math.min(Math.hypot(w.x - P.x, w.z - P.z), Math.hypot(w.p0[0] - P.x, w.p0[1] - P.z));
        if (d < Math.max(r, 2.1)) {
          r = d;
          b = w;
        }
      }
  if (!b) return null;
  const p = KICFOLK[b.key];
  p.now = '';
  p.place =
    'standing at the stand with free Qurans, ' +
    (b.far ? 'on the KNUST campus, ' + STAND.env.where(b.x, b.z) : ['outside, at the front of the centre', 'inside the centre'][+(b.k > 7)]);
  return { o: b, key: b.key, i: b.i, d: r, h: 1 };
}
function standNear(r) {
  const q = standNearby(r);
  return q && { name: KICFOLK[q.key].name, meet: () => STAND.env.meet(q) };
}

/* Nobody walks across in front of somebody in prayer. The place from their feet to where the forehead comes down is closed to the player, who can pass behind them or farther ahead.
   Whoever already stood there when the prayer began may walk out. */
const SALAH = { on: new Set(), free: new Set(), told: -99, x: 0, z: 0 };
function salahNow(more) {
  // everybody in prayer now: visitors of the day, and those the game adds (N Block, friends)
  const l = more || [];
  if (DAY.on) for (const v of DAY.l) if (v.on && v.seg?.k === 'salah') l.push({ id: v.key, x: v.x, z: v.z, y: v.y, yaw: v.yaw });
  return l;
}
function salahKeep(P, l, T, toast) {
  // moves the player back out of the closed places; true if it did
  const jump = Math.hypot(P.x - SALAH.x, P.z - SALAH.z) > 2,
    now = new Set();
  let hit = 0;
  for (let k = 0; k < 2; k++)
    for (const w of l) {
      now.add(w.id);
      if (Math.abs(P.y - w.y) > 1.6) continue;
      const c = Math.cos(w.yaw),
        s = Math.sin(w.yaw),
        dx = P.x - w.x - s * 0.8,
        dz = P.z - w.z - c * 0.8,
        a = dx * c - dz * s,
        b = dx * s + dz * c,
        u = 0.62 - Math.abs(a),
        v = 0.75 - Math.abs(b); // a: to the side, b: ahead
      if (u <= 0 || v <= 0) SALAH.free.delete(w.id);
      else if (jump || !SALAH.on.has(w.id) || SALAH.free.has(w.id)) SALAH.free.add(w.id);
      else {
        const m = u < v ? u * Math.sign(a) : 0,
          n = m ? 0 : v * Math.sign(b);
        P.x += c * m + s * n;
        P.z += c * n - s * m;
        hit = 1;
      }
    }
  SALAH.on = now;
  SALAH.x = P.x;
  SALAH.z = P.z;
  if (hit && T - SALAH.told > 12) {
    SALAH.told = T;
    toast('Someone is praying', 'Please walk behind them, not in front.', 4);
  }
  return !!hit;
}
