/* The Islamic Centre, inside and outside, from photographs and videos of the real building. Estimated: furniture and depth of the basement rooms, the inside of the washrooms, the roof top and the total length. */
const KIC = {
  // no shoes in the building: inside means past a doorway, on any floor and on the stairs. Going back needs a little more, so a player who stands in a doorway does not change every step
  indoors(p, was) {
    const m = was ? 0.5 : -0.15;
    return !!p && p[0] > this.XN - m && p[0] < this.XS + m && p[1] > this.ZE - m && p[1] < this.F + m;
  },
  myShoes(scene, color, on) {
    // the player's own pair waits on the rack beside the entrance
    if (!this.pair) {
      const S = this.S,
        q = S.w(6.5, this.F - 0.55),
        g = new THREE.Group();
      solid('kMine', color);
      for (const e of [-1, 1])
        for (const [r, sy, sz, y, z] of [
          [0.05, 0.75, 2.5, 0.04, 0],
          [0.045, 0.95, 1.1, 0.075, -0.06]
        ]) {
          const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8).scale(1, sy, sz), M.kMine.mat);
          m.frustumCulled = false;
          m.position.set(e * 0.07, y, z);
          g.add(m);
        }
      g.position.set(q[0], this.G + 1.355, q[1]);
      g.rotation.y = S.rot + Math.PI;
      scene.add(g);
      this.pair = g;
    }
    this.pair.visible = on;
    M.kMine.mat.color.set(color);
  },
  XN: -13.6,
  XS: 15,
  XF: -10.8,
  F: 14,
  NB: 11.5,
  ZB: -7.5,
  ZE: -15.5, // outside faces: north, south, north end of the front screen, front, start and end of the open bays, east wall. 25 Dec: XN moved out by 1.2 m, because both side corridors are about 2.8 m wide in the photographs
  HN: -10.5,
  HS: 5.1,
  ZW: 0.4,
  ZG: -3.2,
  ZC: 4.9,
  BW: -1.17, // prayer hall north, south and west walls, front of the ladies' gallery, front of the sisters' floor, end of the basement
  SX: 8.5,
  WX0: 11.22,
  XW: 15.25,
  ZA: -4.65,
  ZR: -8.9,
  ZQ: -7.9,
  ZD: -7.25,
  XQ: 12.32,
  ST: -9.6,
  Z3: -4.65,
  ZS: -12.4,
  MZ: -14.7, // 25 Dec: SX to XW moved out by 2 m, because the steel gate between hall and stairs is 3.4 m wide in the photographs; XS lies 3.5 m past WX0, the length of the shoe racks on that wall. M: middle of the porch, front and forecourt, so that the front stays symmetrical. stairs: their north edge and first step; washroom block: its wall to the corridor (in one line with the wall beside the stairs), south face, front end, recess, ablution door; east face of the minaret
  DWX: 9.75,
  CZ0: -2.3,
  CZ1: 0.6, // sisters' floor, south end: inside face of the door wall, and the slanting wall from the hall wall (z CZ0) to the door wall (z CZ1)
  GP: [
    [5.1, -9.85],
    [6.4, -10.8],
    [8.5, -10.8]
  ], // the recess between hall and stairs: line of the angled balconies and of the steel gate
  G: 0.72,
  B: -2.78,
  F2: 4.22,
  T: 8.35,
  H: 7.55, // floors: ground, basement, sisters' floor; top of the parapets; ceilings under the roof
  MIH: -2.7,
  B1: -11.3,
  B2: -4.9,
  B3: -1.0,
  EX: 5.2,
  MW: 2.7,
  MH: 6.2,
  DZ: -6.4,
  RD: 2.7, // middle of the mihrab; bays along the hall; windows of the east wall; mihrab recess; dome
  WW: 1.75,
  AW: 1.75,
  w0: 0.5,
  w1: 2,
  t0: 2.15,
  t1: 2.55,
  a0: 3.55,
  a1: 5.4,
  DX: [-3.85, -1.55],
  SXS: [-10.12, -5.3, -0.1, 4.72],
  WX: [2.45, -7.85],
  CX: [-10.2, -5.6, 0.2, 5, 12.8],
  M: 2.1,
  S: null
};

// the bank: level with the car park in front, a storey lower behind; eases back to the natural slope of the hill further off
{
  const sm = (a, b, v) => {
    v = Math.min(1, Math.max(0, (v - a) / (b - a)));
    return v * v * (3 - 2 * v);
  };
  KIC.low = -2.95;
  KIC.bank = (x, z) => {
    const { XN, XS, HS, ZE, BW, low } = KIC;
    if (x < XN - 16 || x > XS + 26 || z < ZE - 42 || z > 12.4) return 0;
    if (x > XN - 0.02 && x < XS + 0.02 && z > ZE - 0.02) return z < BW ? low : 0; // under the building: the basement reaches from the east wall to BW
    let d = x <= XN ? (z > BW ? -1.5 * (1 - sm(BW, 11.8, z)) : low) * (1 - sm(0, 8.5, XN - 7 - x)) : low * (1 - sm(-6, 11.5, z)) * (1 - sm(XS + 9, XS + 25.5, x));
    if (z < ZE - 14) d *= 1 - sm(0, 27.5, ZE - 14 - z);
    return d;
  };
}

// lets a stretch of building code work from another middle line: mid(K.M) ... mid(0)
function kicShift(S) {
  let o = 0;
  const w = S.w;
  S.w = (x, z) => w(x + o, z);
  return (S.mid = d => {
    o = d;
  });
}

// a slab that fills the recess between hall and stairs; e: how far its edge stays back from the balcony line
function kicRecess(S, k, y, d, e = 0) {
  const [a, b, c] = KIC.GP,
    s = new THREE.Shape();
  s.moveTo(a[0], 9.6);
  s.lineTo(c[0], 9.6);
  s.lineTo(c[0], -c[1] - e);
  s.lineTo(b[0] + e * 0.3, -b[1] - e);
  s.lineTo(a[0], -a[1] - e * 1.2);
  s.closePath();
  S.put(k, new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), 0, y - d, 0, 0, -Math.PI / 2);
}
function kicPit(S) {
  const K = KIC;
  Object.assign(PIT, { on: 1, x: S.x, z: S.z, c: Math.cos(S.rot), s: Math.sin(S.rot), x0: K.XN - 16, x1: K.XS + 26, z0: K.ZE - 42, z1: 12.4, R2: 3400, f: K.bank });
}
KIC.wet = ([x, z]) => x > KIC.WX0 - 0.3 && z > KIC.ZS - 0.3 && z < KIC.ZA + 0.1;
KIC.bare = (X, Z) => {
  const S = KIC.S;
  if (!S) return false;
  const a = X - S.x,
    b = Z - S.z;
  if (a * a + b * b > 1300) return false;
  const c = Math.cos(S.rot),
    s = Math.sin(S.rot),
    x = a * c - b * s,
    z = a * s + b * c,
    { XN, XS, HS, XW, ZE, ZA, F, BW, MZ } = KIC,
    on = (x0, x1, z0, z1) => x > x0 && x < x1 && z > z0 && z < z1; // building and block paths: no grass comes up through them
  return (
    on(XN, XS + 2.3, ZA - 0.3, F) ||
    on(XN - 1, XS + 0.3, ZE - 1, ZA) ||
    on(XS, XW, -12.6, ZA) ||
    on(XN - 5, XS + 6.5, ZE - 8, ZE - 5) ||
    on(XS + 3.5, XS + 6.5, ZE - 5, 6) ||
    on(HS, XS + 0.3, ZE - 5, ZE) ||
    on(XS, XS + 3.5, MZ - 0.8, MZ + 1.6) ||
    on(XN - 5, XN - 2, ZE - 5, BW - 2)
  );
};
const kicFr = (S, ax, az, bx, bz) => {
  // a wall frame: u metres along A to B, v up, w outwards (to the left of the way from A to B seen from above is behind; +w is the side the wall is thick towards)
  const L = Math.hypot(bx - ax, bz - az),
    dx = (bx - ax) / L,
    dz = (bz - az) / L,
    ry = Math.atan2(-dz, dx),
    nx = Math.sin(ry),
    nz = Math.cos(ry);
  return {
    L,
    ry,
    at: (u, w) => [ax + dx * u + nx * w, az + dz * u + nz * w],
    put(k, g, u, v, w, r = 0, rx = 0, rz = 0) {
      const [x, z] = this.at(u, w);
      S.put(k, g, x, v, z, ry + r, rx, rz);
    },
    box(k, u0, u1, v0, v1, w0, w1) {
      if (u1 - u0 < 0.004 || v1 - v0 < 0.004) return;
      this.put(k, boxGeo(k, u1 - u0, v1 - v0, w1 - w0), (u0 + u1) / 2, (v0 + v1) / 2, (w0 + w1) / 2);
    },
    hard(u0, u1, v0, v1, w0, w1) {
      if (S.sol) {
        const p = this.at(u0, w0),
          q = this.at(u1, w1);
        S.sol.push([Math.min(p[0], q[0]), Math.max(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[1], q[1]), v0, v1]);
        return;
      }
      const [x, z] = this.at((u0 + u1) / 2, (w0 + w1) / 2),
        [X, Z] = S.w(x, z),
        r = S.rot + ry;
      solids.push({ x: X, z: Z, hw: (u1 - u0) / 2, hd: Math.max(0.05, (w1 - w0) / 2), c: Math.cos(r), s: Math.sin(r), y0: v0, h: v1 });
    },
    // wall with openings [u0, u1, v0, v1, arched]; k may be [outside, inside] for two faces. A doorway down to the floor is part of the outline: as a hole it could fill in again
    wall(k, t, v0, v1, holes = [], solid = true) {
      const ks = Array.isArray(k) ? k : [k],
        T = t / ks.length,
        s0 = () => {
          const s = new THREE.Shape();
          const low = holes.filter(h => !h[4] && h[2] <= v0 + 0.001 && h[0] > 0 && h[1] < L).sort((p, q) => p[0] - q[0]);
          s.moveTo(0, v0);
          for (const [a, b, , d] of low) {
            s.lineTo(a, v0);
            s.lineTo(a, d);
            s.lineTo(b, d);
            s.lineTo(b, v0);
          }
          s.lineTo(L, v0);
          s.lineTo(L, v1);
          s.lineTo(0, v1);
          s.closePath();
          for (const h of holes) {
            if (low.includes(h)) continue;
            const [a, b, c, d, r] = h;
            const p = new THREE.Path();
            if (r) {
              const R = (b - a) / 2;
              p.moveTo(a, c);
              p.lineTo(a, d - R);
              p.absarc(a + R, d - R, R, Math.PI, 0, true);
              p.lineTo(b, c);
            } else {
              p.moveTo(a, c);
              p.lineTo(a, d);
              p.lineTo(b, d);
              p.lineTo(b, c);
            }
            p.closePath();
            s.holes.push(p);
          }
          return s;
        };
      ks.forEach((q, i) => {
        const g = new THREE.ExtrudeGeometry(s0(), { depth: T, bevelEnabled: false, curveSegments: 18 }),
          m = M[q].tile;
        if (m) {
          const u = g.attributes.uv;
          for (let j = 0; j < u.count; j++) u.setXY(j, u.getX(j) / m[0], u.getY(j) / m[1]);
        }
        this.put(q, g, 0, 0, ks.length > 1 ? (1 - i) * T : 0);
      });
      if (!solid) return;
      const us = [...new Set([0, L, ...holes.flatMap(h => [h[0], h[1]])])].sort((a, b) => a - b);
      let run = null;
      const out = (a, b, lo, hi) => this.hard(a, b, lo, hi, 0, t);
      for (let i = 0; i < us.length - 1; i++) {
        const m = (us[i] + us[i + 1]) / 2,
          hs = holes.filter(h => m > h[0] && m < h[1]).sort((p, q) => p[2] - q[2]);
        if (!hs.length) {
          run === null && (run = us[i]);
          if (i === us.length - 2) {
            out(run, us[i + 1], v0, v1);
            run = null;
          }
          continue;
        }
        if (run !== null) {
          out(run, us[i], v0, v1);
          run = null;
        }
        let y = v0;
        for (const h of hs) {
          if (h[2] - y > 0.12) out(us[i], us[i + 1], y, h[2]);
          y = h[3];
        }
        if (v1 - y > 0.05) out(us[i], us[i + 1], y, v1);
      }
    },
    arch(k, uc, R0, R1, base, top, w0, w1) {
      const s = new THREE.Shape();
      s.moveTo(-R1, base);
      s.lineTo(-R1, top - R1);
      s.absarc(0, top - R1, R1, Math.PI, 0, true);
      s.lineTo(R1, base);
      if (R0) {
        s.lineTo(R0, base);
        s.lineTo(R0, top - R1);
        s.absarc(0, top - R1, R0, 0, Math.PI, false);
        s.lineTo(-R0, base);
      }
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, { depth: w1 - w0, bevelEnabled: false, curveSegments: 18 }),
        m = M[k].tile;
      if (m) {
        const u = g.attributes.uv;
        for (let j = 0; j < u.count; j++) u.setXY(j, u.getX(j) / m[0], u.getY(j) / m[1]);
      }
      this.put(k, g, uc, 0, w0);
    },
    pic(k, u0, u1, v0, v1, w, back, crop) {
      const g = new THREE.PlaneGeometry(u1 - u0, v1 - v0);
      if (crop) {
        const q = g.attributes.uv;
        for (let i = 0; i < 4; i++) q.setXY(i, crop[0] + q.getX(i) * (crop[1] - crop[0]), crop[2] + q.getY(i) * (crop[3] - crop[2]));
      }
      this.put(k, g, (u0 + u1) / 2, (v0 + v1) / 2, w, back ? Math.PI : 0);
    },
    // dark-framed sliding window; arched ones have a fan light
    win(u0, u1, v0, v1, w, o = {}) {
      const f = 0.075,
        d = 0.09,
        n = o.n ?? 2,
        uc = (u0 + u1) / 2,
        fr = o.frame || 'kFrame';
      if (o.arch) {
        const R = (u1 - u0) / 2,
          y = v1 - R;
        this.arch(o.glass || 'kGlass', uc, 0, R - 0.02, v0, v1 - 0.02, w - 0.012, w + 0.012);
        this.arch(fr, uc, R - f, R, v0, v1, w - d / 2, w + d / 2);
        this.box(fr, u0, u1, v0, v0 + f, w - d / 2, w + d / 2);
        this.box(fr, u0, u1, y - f / 2, y + f / 2, w - d / 2, w + d / 2);
        this.box(fr, uc - f / 2, uc + f / 2, v0, v1 - f / 2, w - d / 2, w + d / 2);
        for (const a of [Math.PI / 4, Math.PI * 0.75]) this.put(fr, new THREE.BoxGeometry(R, f * 0.7, d * 0.8), uc + (Math.cos(a) * R) / 2, y + (Math.sin(a) * R) / 2, w, 0, 0, a);
        return;
      }
      this.box(o.glass || 'kGlass', u0 + 0.02, u1 - 0.02, v0 + 0.02, v1 - 0.02, w - 0.012, w + 0.012);
      for (const [a, b, c, e] of [
        [u0, u1, v0, v0 + f],
        [u0, u1, v1 - f, v1],
        [u0, u0 + f, v0, v1],
        [u1 - f, u1, v0, v1]
      ])
        this.box(fr, a, b, c, e, w - d / 2, w + d / 2);
      for (let i = 1; i < n; i++) {
        const q = u0 + ((u1 - u0) * i) / n;
        this.box(fr, q - f / 2, q + f / 2, v0, v1, w - d / 2, w + d / 2);
      }
      if (o.tr) for (const t of o.tr) this.box(fr, u0, u1, v0 + (v1 - v0) * t - f / 2, v0 + (v1 - v0) * t + f / 2, w - d / 2, w + d / 2);
      if (o.grille) for (let q = u0 + 0.16; q < u1 - 0.1; q += 0.15) this.box('kBars', q - 0.012, q + 0.012, v0 + 0.05, v1 - 0.05, w - 0.14, w - 0.115);
    }
  };
};
function kicMats() {
  const P = Math.PI,
    c = (k, h, e = 0.06, o = {}) => {
      M[k] = { mat: new THREE.MeshStandardMaterial({ color: h, roughness: 0.88, emissive: h, emissiveIntensity: e, ...o }), tile: null };
    };
  c('kCream', 0xf3eee2);
  c('kTan', 0xc6a28c);
  c('kWhite', 0xf3f2ee, 0.08);
  c('kLobby', 0xf4ecdc, 0.28);
  c('kTanIn', 0xd9ac86, 0.2);
  c('kCeil', 0xf8f3e8, 0.36);
  c('kHall', 0xf8eed8, 0.34);
  c('kCol', 0xdcc3a0, 0.2);
  c('kFrame', 0x2e221e, 0.05, { roughness: 0.5 });
  c('kBars', 0xcfae55, 0.1);
  c('kDoor', 0x3a1316, 0.1, { roughness: 0.42 });
  c('kDoorR', 0x6d1a1c, 0.12, { roughness: 0.42 });
  c('kRack', 0x33191a, 0.1, { roughness: 0.5 });
  c('kRackB', 0x54302a, 0.1, { roughness: 0.45 });
  c('kRail', 0xf6f2ea, 0.18);
  c('kCarton', 0xa9794f, 0.1);
  c('kBeam', 0x5a3526, 0.12);
  c('kTruss', 0x5e7891, 0.2);
  c('kSheet', 0x8d9294, 0.22);
  c('kGold', 0xcf9f37, 0.05, { metalness: 0.75, roughness: 0.3 });
  c('kBrass', 0x9b7b35, 0.15, { metalness: 0.6, roughness: 0.35 });
  c('kBulb', 0xfff4dc, 0.9);
  c('kAwn', 0x65403a, 0.08, { side: THREE.DoubleSide });
  c('kConc', 0x8f897d, 0.03);
  c('kPlate', 0x3d5566, 0.15);
  c('kLouvre', 0x5b3a36, 0.1);
  c('kBlack', 0x1a1b1d, 0.02);
  c('kRoofG', 0x8b9a57, 0.04, { roughness: 0.6 });
  c('kRoofS', 0x71803f, 0.04);
  c('kNavy', 0x243056, 0.1);
  c('kTeal', 0x3f8b90, 0.12);
  c('kWood', 0x5e2a1a, 0.1, { roughness: 0.45 });
  c('kShelf', 0x4b1f1f, 0.1, { roughness: 0.5 });
  c('kFan', 0x222427, 0.05);
  c('kGrey', 0xd8dad8, 0.1);
  c('kLawn2', 0x6e8f45, 0.02);
  c('kQuran', 0x1c6a3c, 0.12, { roughness: 0.4 });
  M.kGlass = { mat: new THREE.MeshStandardMaterial({ color: 0x20262a, transparent: true, opacity: 0.74, roughness: 0.12, metalness: 0.3, depthWrite: false }), tile: null };
  M.kClear = {
    mat: new THREE.MeshStandardMaterial({ color: 0xdfe9ea, transparent: true, opacity: 0.2, roughness: 0.08, metalness: 0.2, depthWrite: false, side: THREE.DoubleSide }),
    tile: null
  };
  M.kPane = { mat: new THREE.MeshStandardMaterial({ color: 0x9fb0aa, transparent: true, opacity: 0.34, roughness: 0.1, depthWrite: false }), tile: null };
  const real = (k, tile, tint, e = 0) => {
    const m = M[k];
    if (!m) {
      c(k, 0xc9a884);
      M[k].tile = tile;
      return;
    }
    m.tile = tile;
    m.real = null;
    m.mat.color.setRGB(...tint);
    m.mat.bumpScale = 0.8;
    if (e) {
      m.mat.emissive = new THREE.Color(0xffffff);
      m.mat.emissiveMap = m.mat.map;
      m.mat.emissiveIntensity = e;
    }
  };
  real('kicLat', [1.05, 5], [1.08, 1.06, 1.02]);
  real('kicMedS', null, [1.75, 1.6, 1.5]);
  real('kicMedN', null, [1.6, 1.48, 1.4]);
  real('kicBrick', [3.7, 1.05], [3.3, 3.2, 3.1], 0.1);
  real('kicCarpet', [1.0, 1.2], [1.06, 1.24, 0.98], 0.2);
  real('kicBand', null, [1.2, 1.2, 1.18], 0.25);
  real('kicMihS', null, [1.2, 1.2, 1.2], 0.22);
  real('kicMihB', null, [1.2, 1.2, 1.2], 0.22);
  real('kicMihA', null, [1.15, 1.15, 1.15], 0.2);
  real('kicScroll', null, [1.1, 1.06, 1.02], 0.2);
  real('kicVerse', null, [1.15, 1.12, 1.08], 0.25);
  real('kicGuide', null, [1.1, 1.1, 1.1], 0.25);
  real('kicSalah', null, [1.1, 1.1, 1.1], 0.25);
  real('kicCband', null, [1.05, 1.05, 1.05], 0.22);
  real('kicFin', [0.95, 6.6], [1.22, 1.2, 1.16]);
  if (M.kicBrick.mat.map) {
    const t = M.kicBrick.mat.map.clone();
    t.center.set(0, 0);
    t.rotation = P / 2;
    t.needsUpdate = true;
    M.kShingle = { mat: M.kicBrick.mat.clone(), tile: [1.05, 3.7] };
    M.kShingle.mat.map = M.kShingle.mat.bumpMap = t;
    M.kShingle.mat.color.setRGB(3.4, 3.2, 3.05);
  } else M.kShingle = M.kicBrick;
  // the corner ornament: only the raised tan lines, so the wall shows through between them
  {
    const im = M.kicCorner?.mat.map?.image;
    if (im) {
      const cv = canvas(330, 310, g => {
          g.drawImage(im, 0, 0);
          const d = g.getImageData(0, 0, 330, 310),
            p = d.data;
          for (let i = 0; i < p.length; i += 4) {
            const v = p[i] * 0.3 + p[i + 1] * 0.5 + p[i + 2] * 0.2,
              on = v < 192;
            p[i] = 207;
            p[i + 1] = 159;
            p[i + 2] = 128;
            p[i + 3] = on ? 255 : 0;
          }
          g.putImageData(d, 0, 0);
        }),
        t = tex(cv);
      M.kCorner = { mat: new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, roughness: 0.9, side: THREE.DoubleSide }), tile: null };
    } else M.kCorner = M.kTan;
  }
  const pic = (k, w, h, tile, f, e = 0.12, rough = 0.8) => {
    const t = tex(
      canvas(w, h, g => {
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        f(g, w, h);
      })
    );
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    M[k] = { mat: new THREE.MeshStandardMaterial({ map: t, roughness: rough, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: e }), tile };
  };
  pic(
    'kPeb',
    512,
    512,
    [1.3, 1.3],
    (g, w, h) => {
      g.fillStyle = '#ab8b77';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 13000; i++) {
        g.fillStyle = ['#bd9a80', '#97796a', '#cfac92', '#836858', '#dabda5', '#a8836e'][i % 6];
        g.beginPath();
        g.arc(hS(i, 6) * w, hS(i, 7) * h, 1.2 + (i % 4) * 0.6, 0, 7);
        g.fill();
      }
    },
    0.14,
    0.6
  );
  pic(
    'kTile',
    512,
    512,
    [1.2, 1.2],
    (g, w, h) => {
      g.fillStyle = '#eadfca';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 240; i++) {
        g.fillStyle = i % 2 ? 'rgba(212,194,164,.25)' : 'rgba(252,246,234,.4)';
        g.fillRect(hS(i, 1) * w, hS(i, 2) * h, 50 + hS(i, 3) * 90, 3);
      }
      g.strokeStyle = '#c4b59b';
      g.lineWidth = 3;
      for (const v of [0, 256, 512]) {
        g.beginPath();
        g.moveTo(v, 0);
        g.lineTo(v, h);
        g.moveTo(0, v);
        g.lineTo(w, v);
        g.stroke();
      }
    },
    0.14,
    0.3
  );
  pic(
    'kDoorP',
    512,
    512,
    null,
    (g, w, h) => {
      g.fillStyle = '#431417';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 600; i++) {
        g.fillStyle = `rgba(${i % 2 ? 90 : 20},20,22,.12)`;
        g.fillRect(hS(i, 2) * w, hS(i, 3) * h, 2, 40 + hS(i, 4) * 90);
      }
      for (let d = 0; d < 2; d++)
        for (let i = 0; i < 2; i++)
          for (const [y, a] of [
            [30, 108],
            [168, 178],
            [376, 112]
          ]) {
            const x = d * 256 + 26 + i * 108;
            g.fillStyle = '#26090b';
            g.fillRect(x, y, 92, a);
            g.fillStyle = '#5a1c1e';
            g.fillRect(x + 8, y + 8, 76, a - 16);
            g.fillStyle = '#4a1619';
            g.fillRect(x + 18, y + 18, 56, a - 36);
          }
      g.fillStyle = '#1b0607';
      g.fillRect(254, 0, 4, h);
      g.fillStyle = '#c9b27a';
      g.fillRect(238, 262, 8, 34);
      g.fillRect(266, 262, 8, 34);
    },
    0.12,
    0.4
  );
  pic(
    'kDoorL',
    256,
    512,
    null,
    (g, w, h) => {
      g.fillStyle = '#3d1417';
      g.fillRect(0, 0, w, h);
      for (let y = 24; y < h - 24; y += 17) {
        g.fillStyle = '#5b2326';
        g.fillRect(26, y, w - 52, 9);
        g.fillStyle = '#1b0809';
        g.fillRect(26, y + 9, w - 52, 5);
      }
    },
    0.1,
    0.5
  );
  pic(
    'kGate',
    256,
    512,
    null,
    (g, w, h) => {
      g.fillStyle = '#4e302d';
      g.fillRect(0, 0, w, h);
      for (let y = 22; y < h - 22; y += 26) {
        const q = g.createLinearGradient(0, y, 0, y + 24);
        q.addColorStop(0, '#80574f');
        q.addColorStop(0.75, '#5b3833');
        q.addColorStop(1, '#2a1715');
        g.fillStyle = q;
        g.fillRect(20, y, w - 40, 24);
      }
    },
    0.08,
    0.7
  );
  pic(
    'kPlaque',
    256,
    300,
    null,
    (g, w, h) => {
      g.fillStyle = '#dba982';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#e8c5a2';
      for (let i = 0; i < 9; i++) {
        const a = P + ((i + 0.5) * P) / 9;
        g.save();
        g.translate(w / 2, 150);
        g.rotate(a + P / 2);
        g.beginPath();
        g.ellipse(0, -78, 15, 62, 0, 0, 7);
        g.fill();
        g.strokeStyle = '#b98560';
        g.lineWidth = 3;
        g.stroke();
        g.restore();
      }
      g.fillStyle = '#f1e8d6';
      g.fillRect(14, 158, w - 28, 128);
      g.fillStyle = '#3f8fb0';
      g.fillRect(24, 168, w - 48, 108);
      g.strokeStyle = '#f1f3ec';
      g.lineWidth = 5;
      for (let r = 0; r < 3; r++)
        for (let i = 0; i < 8; i++) {
          const x = 38 + i * 24,
            y = 186 + r * 34;
          g.beginPath();
          g.arc(x, y, 8, i % 2 ? 0 : P, i % 2 ? P : 2 * P);
          g.stroke();
        }
    },
    0.2
  );
  // inside of the dome, from the photo: raised white plaster on tan. Shell lattice, carved panel, key border, medallion
  const DT = '#c49c80',
    DS = '#8f6c55',
    DW = '#f1ece2',
    line = (g, w, f) => {
      for (const [c, o, l] of [
        [DS, 2.5, w + 1],
        [DW, 0, w]
      ]) {
        g.save();
        g.translate(o, o);
        g.strokeStyle = c;
        g.lineWidth = l;
        g.lineCap = g.lineJoin = 'round';
        g.beginPath();
        f();
        g.stroke();
        g.restore();
      }
    };
  pic(
    'kShell',
    128,
    160,
    null,
    (g, w, h) => {
      g.fillStyle = DT;
      g.fillRect(0, 0, w, h);
      line(g, 19, () => {
        for (const e of [-1, 1]) {
          g.moveTo(w / 2, e < 0 ? 0 : h);
          g.bezierCurveTo(w / 2 + 6, h / 2 + e * h * 0.3, w - 4, h / 2 + e * h * 0.26, w, h / 2);
          g.moveTo(w / 2, e < 0 ? 0 : h);
          g.bezierCurveTo(w / 2 - 6, h / 2 + e * h * 0.3, 4, h / 2 + e * h * 0.26, 0, h / 2);
        }
      });
      for (const [x, y] of [
        [w / 2, h / 2],
        [0, 0],
        [w, 0],
        [0, h],
        [w, h]
      ]) {
        g.save();
        g.translate(x, y);
        g.rotate(P / 4);
        g.fillStyle = DS;
        g.fillRect(-7, -7, 18, 18);
        g.fillStyle = DW;
        g.fillRect(-9, -9, 18, 18);
        g.restore();
      }
    },
    0.3
  );
  pic(
    'kCarve',
    384,
    448,
    null,
    (g, w, h) => {
      g.fillStyle = DT;
      g.fillRect(0, 0, w, h);
      const cw = w / 3,
        ch = h / 4;
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 3; i++) {
          const x = (i + 0.5) * cw,
            y = (j + 0.5) * ch,
            f = j % 2 ? -1 : 1;
          line(g, 8, () => {
            for (const e of [-1, 1]) {
              g.moveTo(x + e * cw * 0.5, y - f * ch * 0.5);
              g.bezierCurveTo(x + e * cw * 0.5, y - f * ch * 0.1, x + e * cw * 0.12, y - f * ch * 0.12, x + e * cw * 0.2, y + f * ch * 0.14);
              g.bezierCurveTo(x + e * cw * 0.3, y + f * ch * 0.34, x + e * cw * 0.08, y + f * ch * 0.34, x, y + f * ch * 0.5);
              g.moveTo(x, y - f * ch * 0.5);
              g.bezierCurveTo(x + e * cw * 0.34, y - f * ch * 0.3, x + e * cw * 0.3, y - f * ch * 0.12, x, y + f * ch * 0.02);
              g.moveTo(x + e * cw * 0.5, y + f * ch * 0.5);
              g.bezierCurveTo(x + e * cw * 0.34, y + f * ch * 0.28, x + e * cw * 0.34, y + f * ch * 0.1, x + e * cw * 0.5, y - f * ch * 0.06);
            }
          });
          g.fillStyle = DW;
          for (const [a, b] of [
            [-0.09, 0.2],
            [0.09, 0.2],
            [0, 0.1]
          ]) {
            g.beginPath();
            g.arc(x + a * cw, y + f * b * ch, 6.5, 0, 7);
            g.fill();
          }
        }
      line(g, 6, () => {
        for (let j = 0; j <= 4; j++) {
          g.moveTo(0, j * ch);
          g.lineTo(w, j * ch);
        }
      });
    },
    0.3
  );
  pic(
    'kKey',
    128,
    64,
    null,
    (g, w, h) => {
      g.fillStyle = DW;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#b9977f';
      g.lineWidth = 6;
      for (const o of [0, 64]) {
        g.beginPath();
        g.moveTo(o + 8, 48);
        g.lineTo(o + 8, 16);
        g.lineTo(o + 46, 16);
        g.lineTo(o + 46, 40);
        g.lineTo(o + 26, 40);
        g.lineTo(o + 26, 30);
        g.stroke();
      }
    },
    0.2
  );
  pic(
    'kMedal',
    512,
    512,
    null,
    (g, w) => {
      const c = w / 2,
        disc = (r, k) => {
          g.fillStyle = k;
          g.beginPath();
          g.arc(c, c, r, 0, 7);
          g.fill();
        };
      g.fillStyle = DT;
      g.fillRect(0, 0, w, w);
      disc(246, DS);
      disc(240, DW);
      g.strokeStyle = '#b9977f';
      g.lineWidth = 9;
      for (let i = 0; i < 20; i++) {
        g.save();
        g.translate(c, c);
        g.rotate((i * P) / 10);
        g.beginPath();
        g.moveTo(-26, -190);
        g.lineTo(-26, -222);
        g.lineTo(24, -222);
        g.lineTo(24, -198);
        g.lineTo(-4, -198);
        g.stroke();
        g.restore();
      }
      disc(180, '#a88a6a');
      disc(172, '#43b3b0');
      g.fillStyle = '#e0c07a';
      g.font = '700 170px "Amiri Quran","Amiri","Noto Naskh Arabic","Geeza Pro",Arial';
      g.fillText('الله', c, c + 6);
    },
    0.2
  );
  pic(
    'kPeel',
    512,
    512,
    [4, 4],
    (g, w, h) => {
      g.fillStyle = '#b07a58';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        g.fillStyle = i % 3 ? '#cbbfae' : '#8c5f45';
        g.beginPath();
        g.ellipse(hS(i, 1) * w, hS(i, 2) * h, 8 + hS(i, 3) * 34, 5 + hS(i, 4) * 18, 0, 0, 7);
        g.fill();
      }
      g.fillStyle = 'rgba(205,190,170,.8)';
      for (const v of [0, 250]) {
        g.fillRect(v, 0, 16, h);
        g.fillRect(0, v, w, 12);
      }
    },
    0.14
  ); // the water-stained ceiling of the upper north corridor
  pic(
    'kCrazy',
    256,
    256,
    [1.3, 1.3],
    (g, w, h) => {
      g.fillStyle = '#6f675c';
      g.fillRect(0, 0, w, h);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 4; i++) {
          const q = (a, b) => [((a + (hS(a * 7 + b, 3) - 0.5) * 0.55) * w) / 4, ((b + (hS(a + b * 9, 5) - 0.5) * 0.55) * h) / 4],
            c = [q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)],
            mx = (c[0][0] + c[2][0]) / 2,
            my = (c[0][1] + c[2][1]) / 2;
          g.fillStyle = ['#cbbfa9', '#bfb39c', '#d3c8b4'][(i * 2 + j) % 3];
          g.beginPath();
          c.forEach(([x, y]) => g.lineTo(x + (mx - x) * 0.08, y + (my - y) * 0.08));
          g.closePath();
          g.fill();
        }
    },
    0.1,
    0.6
  );
  pic(
    'kWash',
    256,
    256,
    [0.6, 0.6],
    (g, w, h) => {
      g.fillStyle = '#b5aea6';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#c0b9b0';
      for (let i = 0; i < 8; i++) g.fillRect(0, i * 32 + 3, w, 14);
      g.strokeStyle = '#8f8880';
      g.lineWidth = 3;
      g.strokeRect(0, 0, w, h);
    },
    0.12,
    0.4
  );
  pic(
    'kWallT',
    256,
    256,
    [1.2, 1.2],
    (g, w, h) => {
      g.fillStyle = '#cdc8c1';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        g.fillStyle = i % 2 ? 'rgba(255,255,255,.14)' : 'rgba(150,152,150,.1)';
        g.fillRect(hS(i, 1) * w, hS(i, 2) * h, 60, 3);
      }
      g.strokeStyle = '#a8a29a';
      g.lineWidth = 2;
      for (let j = 0; j < 4; j++) {
        g.strokeRect(0, j * 64, 128, 64);
        g.strokeRect(128, j * 64, 128, 64);
      }
    },
    0.2,
    0.3
  );
  pic(
    'kMatG',
    128,
    128,
    null,
    (g, w, h) => {
      const C = ['#2f7d64', '#e6e2cf', '#1f5a48', '#d8d3b8', '#5c9a80'];
      for (let i = 0; i < 16; i++) {
        g.fillStyle = C[i % 5];
        g.fillRect(0, i * 8, w, 8);
      }
    },
    0.12
  );
  pic(
    'kMatB',
    256,
    150,
    null,
    (g, w, h) => {
      g.fillStyle = '#1f5fae';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#12203f';
      g.beginPath();
      g.ellipse(w / 2, h / 2, w * 0.34, h * 0.27, 0, 0, 7);
      g.fill();
      g.strokeStyle = '#5f9ad8';
      g.lineWidth = 4;
      g.strokeRect(9, 9, w - 18, h - 18);
      g.lineWidth = 2;
      for (let i = 0; i < 16; i++) {
        g.beginPath();
        g.arc(20 + i * 14.4, 20, 5, 0, 7);
        g.arc(20 + i * 14.4, h - 20, 5, 0, 7);
        g.stroke();
      }
      for (let i = 0; i < 9; i++) {
        g.beginPath();
        g.ellipse(w / 2 + (i - 4) * 15, h / 2, 6, 14 - Math.abs(i - 4) * 2, i * 0.3, 0, 7);
        g.stroke();
      }
    },
    0.12
  );
  c('kDrum', 0xcfa68c, 0.24);
  c('kPlast', 0xf4efe6, 0.22);
  c('kPulp', 0x7c3f25, 0.1, { roughness: 0.5 });
  M.kNicheB = { mat: M.kicBand.mat.clone(), tile: null };
  M.kNicheB.mat.color.multiply(new THREE.Color(0.42, 0.95, 0.82));
  M.kDomeB = { mat: M.kicCband.mat.clone(), tile: null };
  M.kDomeB.mat.color.multiply(new THREE.Color(0.42, 0.72, 0.95));
  {
    const t = M.kKey.mat.map.clone();
    t.center.set(0.5, 0.5);
    t.rotation = P / 2;
    t.needsUpdate = true;
    M.kKeyV = { mat: M.kKey.mat.clone(), tile: null };
    M.kKeyV.mat.map = M.kKeyV.mat.bumpMap = t;
  }
  pic(
    'kMats',
    512,
    128,
    null,
    (g, w, h) => {
      const C = ['#2a5aa8', '#e8d9b0', '#b13a2e', '#1f7a5c', '#d9a23a', '#1b2b58'];
      for (let i = 0; i < 32; i++) {
        g.fillStyle = C[(i * 5 + (i >> 2)) % 6];
        g.fillRect(i * 16, 0, 16, h);
      }
    },
    0.12
  );
  pic('kPath', 256, 512, [2.2, 4.4], (g, w, h) => {
    g.fillStyle = '#98806b';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) {
      g.fillStyle = ['#ab9480', '#7d6656', '#bda994'][i % 3];
      g.fillRect(hS(i, 3) * w, hS(i, 4) * h, 3, 3);
    }
    g.fillStyle = '#e4d7c0';
    g.fillRect(0, 0, 18, h);
    g.fillRect(w - 18, 0, 18, h);
    for (const y of [128, 384]) {
      g.beginPath();
      g.moveTo(w / 2, y - 26);
      g.lineTo(w / 2 + 62, y);
      g.lineTo(w / 2, y + 26);
      g.lineTo(w / 2 - 62, y);
      g.fill();
    }
  });
}

/* ---------- the building itself: everything seen from outside and from the open lobby ---------- */
function islamicCentre() {
  const K = KIC,
    { XN, XS, XF, F, NB, ZB, ZE, BW, HN, HS, ZW, ZG, ZC, G, B, F2, T, H, MIH, low, SX, ST, Z3, ZS, MZ, CX } = K,
    P = Math.PI,
    [mx, mz, , , r] = NT.mosq;
  const S = site(mx + 0.8 * Math.cos(r), mz - 0.8 * Math.sin(r), r);
  K.S = S;
  const mid = kicShift(S);
  kicMats();
  kicPit(S);
  const solidY = (x0, x1, y0, y1, z0, z1) => {
    const [X, Z] = S.w((x0 + x1) / 2, (z0 + z1) / 2);
    solids.push({ x: X, z: Z, hw: (x1 - x0) / 2, hd: (z1 - z0) / 2, c: Math.cos(r), s: Math.sin(r), y0, h: y1 });
  };
  const bx = (k, x0, x1, y0, y1, z0, z1, hard) => {
    S.put(k, boxGeo(k, x1 - x0, y1 - y0, z1 - z0), (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    if (hard) solidY(x0, x1, y0, y1, z0, z1);
  };
  const step = (x0, x1, z0, z1, top) => {
      const [X, Z] = S.w((x0 + x1) / 2, (z0 + z1) / 2);
      tread(X, Z, (x1 - x0) / 2, (z1 - z0) / 2, r, top);
    },
    floor = (k, x0, x1, z0, z1, top, t = 0.12) => {
      bx(k, x0, x1, top - t, top, z0, z1);
      step(x0, x1, z0, z1, top);
    },
    fr = (ax, az, bx, bz) => kicFr(S, ax, az, bx, bz),
    t = 0.3;
  {
    const [X, Z] = S.w(-1.4, -0.7),
      [U, V] = S.w(-1.4, 2.6);
    shapes.push({ cls: 3, x: X, z: Z, w: 24.4, d: 29.5, r });
    FLATS.push({ cls: 4, x: U, z: V, w: 48, d: 62.6, r });
  }
  // ---- the bank: grass laid to the shape of the ground, paving at the back, walls that hold the soil
  {
    const xs = [],
      zs = [],
      add = (l, a, b, n) => {
        for (let i = 0; i <= n; i++) l.push(a + ((b - a) * i) / n);
      };
    add(xs, XN - 16, XN, 12);
    xs.push(XN + 0.02);
    add(xs, XN + 3, XS - 3, 5);
    xs.push(XS - 0.02);
    add(xs, XS, XS + 26, 18);
    add(zs, ZE - 42, ZE, 28);
    zs.push(ZE + 0.02);
    add(zs, ZE + 1.4, BW - 0.02, 7);
    add(zs, BW + 0.02, 12.4, 10);
    const p = [],
      n = [],
      uv = [],
      t = M.lawn.tile || [3, 3],
      at = (x, z) => {
        const [X, Z] = S.w(x, z);
        return [X, K.bank(x, z) + 0.012, Z];
      };
    for (let i = 0; i < xs.length - 1; i++)
      for (let j = 0; j < zs.length - 1; j++) {
        const a = xs[i],
          b = xs[i + 1],
          c = zs[j],
          d = zs[j + 1],
          mx2 = (a + b) / 2,
          mz2 = (c + d) / 2;
        if (mx2 > XN && mx2 < XS && mz2 > ZE) continue;
        const q = [at(a, c), at(a, d), at(b, d), at(b, c)],
          v = (i, j) => q[j].map((e, k) => e - q[i][k]),
          u = v(0, 1),
          w = v(0, 3),
          N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]],
          l = Math.hypot(...N) || 1;
        for (const k of [0, 1, 2, 0, 2, 3]) {
          p.push(...q[k]);
          n.push(N[0] / l, Math.abs(N[1] / l), N[2] / l);
          uv.push(q[k][0] / t[0], q[k][2] / t[1]);
        }
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    M.kGrass = { mat: M.lawn.mat.clone(), tile: null };
    M.kGrass.mat.onBeforeCompile = M.lawn.mat.onBeforeCompile;
    M.kGrass.mat.color.setRGB(0.86, 0.98, 0.74);
    push('kGrass', g);
  }
  const slope = (k, x0, x1, z0, z1, n, up, ax = 0) => {
    for (let i = 0; i < n; i++) {
      const a = ax ? x0 + ((x1 - x0) * i) / n : z0 + ((z1 - z0) * i) / n,
        b = ax ? x0 + ((x1 - x0) * (i + 1)) / n : z0 + ((z1 - z0) * (i + 1)) / n,
        y0 = up(a),
        y1 = up(b),
        l = Math.hypot(b - a, y1 - y0);
      ax
        ? S.put(k, boxGeo(k, l + 0.02, 0.12, z1 - z0), (a + b) / 2, (y0 + y1) / 2 - 0.06, (z0 + z1) / 2, 0, 0, Math.atan2(y1 - y0, b - a))
        : S.put(k, boxGeo(k, x1 - x0, 0.12, l + 0.02), (x0 + x1) / 2, (y0 + y1) / 2 - 0.06, (a + b) / 2, 0, -Math.atan2(y1 - y0, b - a));
    }
  };
  // ---- floors: tile with brown pebble fields; the stair well and the lawn side stay open
  floor('kTile', XF, XS, ST, F, G, 0.3);
  step(SX - 0.1, K.WX0, ST - 0.3, ST, G);
  floor('kTile', XS, K.XW - 0.3, ST, K.ZA, G - 0.004, 0.3);
  floor('kTile', K.WX0, K.XW - 0.3, ZS + 0.3, ST, G - 0.004, 0.3);
  floor('kTile', XN + 0.2, XF, ZB, NB, G, 0.3);
  step(XN + 1.1, XF, NB, F - 1, G);
  {
    const s = new THREE.Shape();
    s.moveTo(XN + 0.2, -NB + 0.1);
    s.lineTo(XF, -NB + 0.1);
    s.lineTo(XF, -F + 0.2);
    s.closePath();
    S.put('kTile', new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }), 0, G - 0.02, 0, 0, -P / 2);
  }
  floor('kTile', HN + 0.02, HS, ZE + 0.3, ST, G - 0.002, 0.3);
  floor('kTile', HS, SX, ST - 0.3, ST, G, 0.3);
  step(HS, SX, -10.9, -9.6, G);
  kicRecess(S, 'kTile', G, 0.3);
  const peb = (x0, x1, z0, z1, inner, y = G) => {
    bx('kPeb', x0, x1, y, y + 0.008, z0, z1);
    if (inner) {
      const a = (x0 + x1) / 2,
        b = (z0 + z1) / 2,
        p = (x1 - x0) * 0.25,
        q = (z1 - z0) * 0.23;
      bx('kTile', a - p, a + p, y + 0.006, y + 0.014, b - q, b + q);
    }
  };
  for (const [a, b] of [
    [-9.6, -6.2],
    [-5, -0.4],
    [0.8, 4.4],
    [5.6, 12.1]
  ]) {
    peb(a, b, ZC + 0.75, F - 1.5, a > -3);
    peb(a, b, ZW + 1.25, ZC - 0.75, 1);
  }
  peb(HS + 0.95, K.WX0 - 0.55, ST + 0.02, ZW + 0.6);
  peb(K.WX0 - 0.55, XS - 0.95, K.ZA + 0.95, ZW + 0.6);
  bx('kTile', SX - 0.16, SX + 0.5, G, G + 0.012, ST, ST + 0.42);
  bx('kTile', SX + 1.1, SX + 1.75, G, G + 0.012, ST, ST + 0.42);
  peb(XN + 0.85, HN - 0.5, ZB + 0.4, NB - 0.6);
  // ---- front: two great arches with a brick panel standing in each, name medallions, corner ornaments
  {
    const PX = 3.3,
      XF = K.XF - K.M,
      XS = K.XS - K.M;
    mid(K.M); // where the porch pillars meet the screen
    for (const e of [-1, 1]) {
      const x0 = e < 0 ? XF : PX - 0.35,
        x1 = e < 0 ? -PX + 0.35 : XS,
        w = fr(x0, F - t, x1, F - t),
        uc = e * 8.35 - x0,
        u = x => x - x0;
      w.wall(['kCream', 'kLobby'], t, -0.3, T, [[uc - 1.95, uc + 1.95, 0.78, 6.85, 1]]);
      w.arch('kTan', uc, 1.95, 2.15, 0.6, 7.04, t - 0.1, t + 0.06);
      w.box('kTan', uc - 2.15, uc + 2.15, 0.6, 0.78, t - 0.1, t + 0.06);
      w.arch('kicBrick', uc, 0, 1.33, 0.78, 6.15, t - 0.26, t + 0.02);
      w.arch('kTan', uc, 1.33, 1.49, 0.78, 6.29, 0.0, t + 0.05);
      w.arch('kTanIn', uc, 0, 1.33, 0.78, 6.15, -0.02, 0.04);
      w.hard(uc - 1.49, uc + 1.49, 0.78, 6.29, 0, t);
      w.pic('kPlaque', uc - 0.66, uc + 0.66, 4.2, 5.75, -0.03, 1);
      for (const s of [-1, 1]) {
        const a = uc + s * 1.72;
        w.box('kCream', a - 0.19, a + 0.19, 0.78, 1.95, 0.02, t - 0.02);
        w.box('kTan', a - 0.19, a + 0.19, 4.45, 4.62, 0.02, t);
        for (let i = 0; i < 13; i++) w.put('kLouvre', new THREE.BoxGeometry(0.34, 0.1, 0.02), a, 2.7 + i * 0.125, t - 0.12, 0, 0.5);
        w.box('kLouvre', a - 0.19, a - 0.15, 2.6, 4.3, t - 0.16, t - 0.08);
        w.box('kLouvre', a + 0.15, a + 0.19, 2.6, 4.3, t - 0.16, t - 0.08);
      }
      w.box('kBrass', uc - 0.1, uc + 0.1, 3.0, 3.38, t, t + 0.13);
      w.pic(e < 0 ? 'kicMedN' : 'kicMedS', u(e * 4.35) - 0.47, u(e * 4.35) + 0.47, 1.0, 6.85, t + 0.012);
      w.put('kCorner', new THREE.PlaneGeometry(1.35, 1.27).scale(e, 1, 1), u(e * (XS - 0.78)), T - 0.74, t + 0.02);
      w.box('kTan', 0, w.L, T, T + 0.07, -0.03, t + 0.05);
      bx('kGrass2' in M ? 'kGrass2' : 'lawn', e < 0 ? XF : PX + 0.4, e < 0 ? -PX - 0.4 : XS, 0.05, 0.3, F, F + 1.05);
      bx('kTan', e < 0 ? XF - 0.1 : PX + 0.4, e < 0 ? -PX - 0.4 : XS + 0.1, 0, 0.34, F + 1.05, F + 1.2, true);
      if (e < 0) bx('kTan', XF - 0.1, XF + 0.05, -0.6, 0.34, F - 0.3, F + 1.2, true);
      const ux = e * 8.4;
      bx('kBlack', ux - 0.22, ux + 0.22, T + 0.22, T + 0.55, F - 0.25, F - 0.1);
      bx('kBlack', ux - 0.03, ux + 0.03, T, T + 0.25, F - 0.2, F - 0.15);
    }
    // ---- porch: four pillars with cream insets, chamfered beam with the name, olive standing-seam roof, steps, louvred swing gates
    {
      const z1 = F + 2.45,
        yb = 6.6,
        yt = 7.85;
      for (const e of [-1, 1]) {
        const a = e < 0 ? -3.55 : 2.2,
          b = e < 0 ? -2.2 : 3.55;
        bx('kTan', a, b, 0, yb, z1 - 1, z1, true);
        bx('kTan', a - 0.05, b + 0.05, 0, 1.5, z1 - 1.05, z1 + 0.05);
        for (const [p, q] of [
          [0.12, 0.54],
          [0.8, 1.22]
        ])
          bx('kCream', a + p, a + q, 1.65, yb - 0.25, z1, z1 + 0.035);
        bx('kCream', e < 0 ? a - 0.035 : b, e < 0 ? a : b + 0.035, 1.65, yb - 0.25, z1 - 0.85, z1 - 0.15);
        bx('kTan', e < 0 ? -PX - 0.1 : 2.3, e < 0 ? -2.3 : PX + 0.1, 0, yb, F - 0.45, F + 0.35, true);
        bx('kTan', e < 0 ? -PX - 0.3 : PX - 0.45, e < 0 ? -PX + 0.45 : PX + 0.3, yb, yt, F - 0.45, z1, true);
        bx('kBrass', e * 2.88 - 0.1, e * 2.88 + 0.1, 3, 3.38, z1 + 0.03, z1 + 0.15);
        for (const z of [z1 - 0.5, F - 0.05]) {
          const s = new THREE.Shape();
          s.moveTo(0, 0);
          s.lineTo(0.75, 0);
          s.lineTo(0.62, -0.2);
          s.lineTo(0.2, -0.62);
          s.lineTo(0, -0.75);
          s.closePath();
          S.put(
            'kTan',
            new THREE.ExtrudeGeometry(s, { depth: z > F ? 1 : 0.8, bevelEnabled: false }).scale(1, 1, 1),
            e < 0 ? -2.21 : 2.21,
            yb + 0.02,
            e < 0 ? z - (z > F ? 0.5 : 0.4) : z + (z > F ? 0.5 : 0.4),
            e < 0 ? 0 : P
          );
        }
        for (const [p, q] of [[2.85, 3.4]]) bx('kCream', e < 0 ? -q : p, e < 0 ? -p : q, yb + 0.3, yt - 0.25, z1, z1 + 0.035);
      }
      bx('kTan', -3.55, 3.55, yb, yt, z1 - 1, z1, true);
      bx('kTan', -PX, PX, yb, yt, F - 0.45, F + 0.35, true);
      bx('kTan', -3.7, 3.7, yt, yt + 0.12, F - 0.5, z1 + 0.12);
      bx('kCeil', -PX + 0.4, PX - 0.4, yb + 0.25, yb + 0.32, F + 0.3, z1 - 0.95);
      S.put(
        paintSign('kName', 1024, 150, (g, a, b) => {
          g.fillStyle = '#c6a28c';
          g.fillRect(0, 0, a, b);
          g.font = '800 104px Archivo,Arial';
          for (const [c, o] of [
            ['#93694f', 6],
            ['#f7efe0', 0]
          ]) {
            g.fillStyle = c;
            g.fillText('ISLAMIC  CENTRE', a / 2 + o, b / 2 + 6 + o);
          }
        }),
        new THREE.PlaneGeometry(4.9, 0.72),
        0,
        7.28,
        z1 + 0.02
      );
      // roof: hipped, with standing seams; only over the porch and the first strip of the lobby
      const RW = 4.6,
        z0 = F - 1.9,
        z2 = z1 + 1.05,
        zc = (z0 + z2) / 2,
        RD = (z2 - z0) / 2,
        y0 = yt + 0.1,
        rh = 2.3,
        rl = 2.35,
        p = [],
        tri = (...q) => p.push(...q.flat()),
        A = [-RW, y0, z0],
        Bq = [RW, y0, z0],
        C = [RW, y0, z2],
        D = [-RW, y0, z2],
        R1 = [-rl, y0 + rh, zc],
        R2 = [rl, y0 + rh, zc];
      tri(D, C, R2);
      tri(D, R2, R1);
      tri(Bq, A, R1);
      tri(Bq, R1, R2);
      tri(C, Bq, R2);
      tri(A, D, R1);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array((p.length / 3) * 2).fill(0), 2));
      g.computeVertexNormals();
      S.put('kRoofG', g, 0, 0, 0);
      const sl = Math.hypot(RD, rh),
        an = Math.atan2(rh, RD);
      for (let i = -10; i <= 10; i++) {
        const x = i * 0.42,
          k = Math.min(1, (RW - Math.abs(x)) / (RW - rl));
        if (k > 0.06) for (const s of [-1, 1]) S.put('kRoofS', new THREE.BoxGeometry(0.035, 0.06, sl * k), x, y0 + (rh * k) / 2 + 0.02, zc + s * (RD - (RD * k) / 2), 0, s * an);
      }
      const L2 = Math.hypot(RW - rl, rh),
        a2 = Math.atan2(rh, RW - rl);
      for (const s of [-1, 1])
        for (let i = -5; i <= 5; i++) {
          const q = i * 0.42,
            k = 1 - Math.abs(q) / RD;
          if (k > 0.06) S.put('kRoofS', new THREE.BoxGeometry(L2 * k, 0.06, 0.035), s * (RW - ((RW - rl) * k) / 2), y0 + (rh * k) / 2 + 0.02, zc + q, 0, 0, -s * a2);
        }
      bx('kRoofS', -rl, rl, y0 + rh - 0.02, y0 + rh + 0.07, zc - 0.08, zc + 0.08);
      for (const [a, b] of [
        [
          [-RW, z0],
          [-rl, zc]
        ],
        [
          [-RW, z2],
          [-rl, zc]
        ],
        [
          [RW, z0],
          [rl, zc]
        ],
        [
          [RW, z2],
          [rl, zc]
        ]
      ]) {
        const dx = b[0] - a[0],
          dz = b[1] - a[1],
          l = Math.hypot(dx, dz, rh);
        const m = new THREE.BoxGeometry(0.1, 0.08, l).applyQuaternion(
          new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(dx, rh, dz).normalize())
        );
        S.put('kRoofS', m, (a[0] + b[0]) / 2, y0 + rh / 2 + 0.03, (a[1] + b[1]) / 2);
      }
      bx('kBlack', -RW, RW, y0 - 0.16, y0 + 0.02, z2 - 0.06, z2 + 0.04);
      bx('kBlack', -RW, RW, y0 - 0.16, y0 + 0.02, z0 - 0.04, z0 + 0.06);
      for (const s of [-1, 1]) bx('kBlack', s * RW - 0.05, s * RW + 0.05, y0 - 0.16, y0 + 0.02, z0, z2);
      bx('kCream', -RW + 0.05, RW - 0.05, y0 - 0.1, y0 - 0.04, z0, z2);
      floor('kTile', -3.4, 3.4, F - 0.1, z1, G, 0.7);
      peb(-1.7, 1.7, F + 0.15, z1 - 0.15);
      for (let i = 0; i < 3; i++) {
        const y = G - (i + 1) * 0.17;
        floor('kPeb', -2.1, 2.1, z1, z1 + (i + 1) * 0.34, y, y);
      }
      for (const e of [-1, 1])
        for (let i = 0; i < 2; i++) {
          const y = G - (i ? 0.34 : 0.17),
            a = e < 0 ? -2.8 : 2.1;
          floor('kTile', a, a + 0.7, z1, z1 + 0.55 + i * 0.5, y, y);
        }
      // brown louvred gates between the inner pillars, the middle leaves standing open
      const leaf = (x, z, ry, w) => {
        S.put('kGate', new THREE.BoxGeometry(w, 1.42, 0.05), x, G + 0.76, z, ry);
        const [X, Z] = S.w(x, z),
          q = r + ry;
        solids.push({ x: X, z: Z, hw: w / 2, hd: 0.05, c: Math.cos(q), s: Math.sin(q), y0: G, h: G + 1.45 });
      };
      const zg = F - 0.55;
      leaf(-1.85, zg, 0, 0.8);
      leaf(-1.42, zg - 0.38, P / 2, 0.74);
      leaf(1.85, zg, 0, 0.8);
      leaf(1.42, zg - 0.38, P / 2, 0.74);
    }
    mid(0);
  }
  // ---- north side: a turned end to the front screen, then three bays of arches between star-lattice strips
  const lat = (w, u0, u1, v0, v1, d) => w.pic('kicLat', u0, u1, v0, v1, d, 0, [0, 1, 0, Math.min(1, (v1 - v0) / (((u1 - u0) / 1.05) * 5))]);
  {
    const w = fr(XN + 0.3, NB, XF + 0.12, F - 0.22),
      m = w.L / 2;
    w.wall(['kCream', 'kLobby'], t, -1.7, T, [[m - 0.5, m + 0.5, G + 4.45, G + 6.4]]);
    w.pic('kicLat', m - 0.52, m + 0.52, G + 3.35, G + 4.35, t + 0.012, 0, [0, 1, 0, 0.2]);
    lat(w, m - 0.52, m + 0.52, G + 0.1, G + 2.95, t + 0.012);
    w.box('kTan', -0.12, w.L + 0.1, -1.7, G, t, t + 0.05);
    w.box('kTan', -0.1, w.L + 0.1, T, T + 0.07, -0.03, t + 0.05);
  }
  const bay = (w, u, o) => {
    // one bay of 5.2 m (or squeezed to o.q): pier, lattice, arch in a tan frame, lattice, pier
    const q = o.q || 1,
      U = v => u + v * q,
      y = G;
    return {
      holes: [
        [U(1.4), U(3.8), o.sill ?? y + 1.05, y + 3],
        [U(1.5), U(3.7), o.up ?? y + 4.55, y + 6.35, 1],
        [U(0.22), U(1.04), y + 4.6, y + 6.2],
        [U(4.16), U(4.98), y + 4.6, y + 6.2]
      ],
      dress() {
        const f = fr(...w.at(U(1.1), t), ...w.at(U(4.1), t)),
          h = this.holes.map(a => [a[0] - U(1.1), a[1] - U(1.1), a[2], a[3], a[4]]).slice(0, 2);
        f.wall('kTan', 0.08, y - 0.02, T + 0.2, h, false);
        if (!o.sill) {
          f.box('kCream', 0.3 * q, 2.7 * q, y + 0.05, y + 0.97, 0.08, 0.1);
          f.box('kTan', 0.28 * q, 2.72 * q, y + 0.97, y + 1.07, -0.32, 0.13);
        }
        f.box('kCream', 0.3 * q, 2.7 * q, y + 3.12, (o.up ?? y + 4.55) - 0.1, 0.08, 0.1);
        f.box('kTan', 0.28 * q, 2.72 * q, (o.up ?? y + 4.55) - 0.1, o.up ?? y + 4.55, -0.32, 0.13);
        for (const [a, b] of [
          [0.16, 1.09],
          [4.11, 5.04]
        ])
          lat(w, U(a), U(b), y + 0.05, y + 4.5, t + 0.012);
        for (const s of [0.5, 2.5]) f.put('kGrey', new THREE.CylinderGeometry(0.035, 0.035, 0.22, 8).rotateX(P / 2), s * q, T - 0.75, 0.18);
        f.box('kTanIn', 0, 3 * q, y + 3, y + 3.12, -t, -t + 0.02);
      }
    };
  };
  {
    const qn = (NB - ZB) / 15.6,
      w = fr(XN + t, ZB, XN + t, NB),
      bs = [0, 1, 2].map(i => bay(w, i * 5.2 * qn, { q: qn }));
    w.wall(
      ['kCream', 'kLobby'],
      t,
      G - 0.42,
      T,
      bs.flatMap(b => b.holes)
    );
    bs.forEach(b => b.dress());
    w.box('kTan', -0.05, w.L + 0.05, G - 0.45, G, t, t + 0.07);
    for (let i = 1; i < 3; i++) w.box('kCream', i * 5.2 * qn - 0.14, i * 5.2 * qn + 0.14, G, T + 0.06, t, t + 0.13);
    w.box('kCream', -0.08, 0.16, G, T + 0.12, -0.1, t + 0.13);
    w.box('kCream', w.L - 0.16, w.L + 0.02, G, T, t, t + 0.1);
    w.box('kTan', 0, w.L, T, T + 0.06, -0.03, t + 0.04);
    const b0 = BW - ZB,
      b = fr(XN + t, ZB, XN + t, BW);
    b.wall(['kCream', 'kHall'], t, low - 0.3, G - 0.42, [[2.1, 4.2, B + 0.75, B + 2.7]]);
    b.win(2.1, 4.2, B + 0.75, B + 2.7, t * 0.6, { tr: [0.24, 0.8], grille: 1 });
    b.box('kTan', -0.05, 0.55, low - 0.3, G - 0.42, t, t + 0.05);
    b.box('kTan', b0 - 0.75, b0, low - 0.3, G - 0.42, t, t + 0.05);
    const c = fr(XN + t, BW, XN + t, NB);
    c.wall('kicBrick', t, low, G - 0.42, []);
    for (const u of [3.4, 9.2]) c.put('kTan', new THREE.CylinderGeometry(0.06, 0.06, 1.9, 8), u, -0.6, t + 0.08);
    acUnit(S, XN - 0.38, low + 0.5, ZB + 0.7, -P / 2);
    acUnit(S, XN - 0.38, low + 0.5, ZB + 4.2, -P / 2);
    acUnit(S, XN - 0.4, G + 3.5, NB - 1.35, -P / 2);
    {
      const e = fr(HN, ZB, XN, ZB),
        a = 0.08,
        b = e.L - 0.32;
      e.wall(['kCream', 'kLobby'], 0.22, low - 0.3, T, [
        [a, b, G + 1.05, F2 - 0.5],
        [a, b, F2 + 1.05, H - 0.35]
      ]);
      for (const y of [G, F2]) e.box('kTan', a, b, y + 1.0, y + 1.09, -0.04, 0.27);
    } /* open balcony ends on both floors */
  }
  // ---- south side: three arches with dark red awnings over the ways in, the washroom block with small windows in panels, the panelled stair strip
  const q3 = (F - 0.35 - Z3) / 15.6;
  {
    const w = fr(XS - t, F - 0.35, XS - t, Z3),
      bs = [0, 1, 2].map(i => bay(w, i * 5.2 * q3, { q: q3, sill: G, up: G + (i < 2 ? 3.5 : 4.3) }));
    w.wall(
      ['kCream', 'kLobby'],
      t,
      G - 0.1,
      T,
      bs.flatMap(b => b.holes)
    );
    bs.forEach(b => b.dress());
    w.box('kTan', 0, w.L, T, T + 0.06, -0.03, t + 0.04);
    w.box('kCream', -0.35, 0.1, -0.3, T, 0, t + 0.08);
    for (let i = 1; i < 3; i++) w.box('kCream', i * 5.2 * q3 - 0.12, i * 5.2 * q3 + 0.12, G, T + 0.06, t, t + 0.13);
    const d = fr(XS - t, F, XS - t, Z3);
    d.wall('kCream', t - 0.01, low - 0.4, G - 0.1, []);
    for (let i = 0; i < 3; i++) {
      const u = (i * 5.2 + 2.6) * q3,
        W = 2.4 * q3 + 0.5,
        z = F - 0.35 - u;
      S.put('kAwn', new THREE.BoxGeometry(1.55, 0.04, W), XS + 0.78, G + 3.05, z, 0, 0, -0.42);
      bx('kAwn', XS + 1.44, XS + 1.48, G + 2.42, G + 2.74, z - W / 2, z + W / 2);
      for (const s of [-1, 1]) {
        const sh = new THREE.Shape();
        sh.moveTo(0, 0);
        sh.lineTo(0, 0.62);
        sh.lineTo(1.46, 0);
        sh.closePath();
        S.put('kAwn', new THREE.ShapeGeometry(sh), XS + 0.02, G + 2.74, z + (s * W) / 2);
        bx('kGrey', XS + 0.02, XS + 1.44, G + 2.72, G + 2.75, z + s * (W / 2 - 0.05) - 0.015, z + s * (W / 2 - 0.05) + 0.015);
      }
      for (const s of [-1, 1]) {
        const lx = XS - 0.42,
          lz = z + s * (1.2 * q3 - 0.02);
        S.put('kGate', new THREE.BoxGeometry(0.72, 1.3, 0.05), lx, G + 0.67, lz, 0);
        solidY(lx - 0.36, lx + 0.36, G, G + 1.35, lz - 0.04, lz + 0.04);
      }
    }
    // washrooms: two rows of three small dark windows in sunk panels, a pair again below
    const a = fr(K.XW - t, Z3, K.XW - t, ZS),
      hs = [],
      Y = [
        [G + 1.75, G + 2.35],
        [F2 + 1.75, F2 + 2.35],
        [B + 1.75, B + 2.35]
      ];
    for (const [y0, y1] of Y) hs.push([0.95, 2.35, y0, y1], [5.2, 6.7, y0, y1]); // the first one lights the ablution room
    a.wall(['kWhite', 'kHall'], t, low - 0.3, T, hs);
    for (const h of hs) {
      a.win(...h, 0.16, {});
      a.box('kCream', h[0] - 0.55, h[1] + 0.55, h[2] - 1.5, h[2] - 1.42, t, t + 0.06);
      a.box('kWhite', h[0] - 0.55, h[1] + 0.55, h[3] + 0.3, h[3] + 0.38, t, t + 0.06);
      for (const [p, q] of [
        [h[0] - 0.63, h[0] - 0.55],
        [h[1] + 0.55, h[1] + 0.63]
      ])
        a.box('kWhite', p, q, h[2] - 1.5, h[3] + 0.38, t, t + 0.06);
    }
    a.box('kTan', 0, a.L, T, T + 0.06, -0.03, t + 0.04);
    a.box('kTan', 0, a.L, G - 0.4, G - 0.05, t, t + 0.05);
    // its narrow end beside the minaret, set back from the minaret's face: tan edges and floor bands, one small window to a floor, electric box
    const c = fr(K.XW, ZS + t, K.WX0, ZS + t),
      ch = Y.map(([y0, y1]) => [c.L - 1.35, c.L - 0.55, y0, y1]);
    c.wall(['kWhite', 'kHall'], t, low - 0.3, T, ch);
    for (const h of ch) c.win(...h, 0.16, {});
    c.box('kTan', -0.05, 0.22, low - 0.3, T, t, t + 0.05);
    c.box('kTan', c.L - 0.2, c.L, low - 0.3, T, t, t + 0.05);
    for (const y of [G - 0.4, F2 - 0.4]) c.box('kTan', 0, c.L, y, y + 0.35, t, t + 0.05);
    c.box('kTan', 0, c.L, T, T + 0.06, -0.03, t + 0.06);
    c.box('kGrey', 1.0, 1.5, low + 0.9, low + 1.6, t, t + 0.18);
    const f = fr(XS - 0.02, K.ZA - t, K.XW, K.ZA - t);
    f.wall(['kWhite', 'kHall'], t, low - 0.3, T, []);
    f.box('kTan', 0, f.L, T, T + 0.06, -0.03, t + 0.04);
    f.box('kTan', 0, f.L, F2 - 0.4, F2 - 0.05, t, t + 0.05);
  }
  // ---- prayer hall walls, cream and tan outside, off-white inside, with real openings
  const bayN = [K.B1, K.B2],
    hw = K.WW / 2,
    hole3 = (u, top = 1) => [[u - hw, u + hw, G + K.w0, G + K.w1], [u - hw, u + hw, G + K.t0, G + K.t1], ...(top ? [[u - K.AW / 2, u + K.AW / 2, G + K.a0, G + K.a1, 1]] : [])],
    glaze = (w, u, d, top = 1, g = 'kPane') => {
      w.win(u - hw, u + hw, G + K.w0, G + K.w1, d, { glass: g });
      w.win(u - hw, u + hw, G + K.t0, G + K.t1, d, { glass: g });
      if (top) w.win(u - K.AW / 2, u + K.AW / 2, G + K.a0, G + K.a1, d, { arch: 1, glass: g });
    };
  const doorH = u => [
      [u - 0.9, u + 0.9, G, G + 2.2],
      [u - 0.9, u + 0.9, G + 2.42, G + 2.86]
    ],
    grid = (w, a, b, uc, full) => {
      // tan grid with cream panels and an arched cream field round the windows
      w.box('kTan', a, a + 0.5, low, T, t, t + 0.06);
      w.box('kTan', b - 0.5, b, low, T, t, t + 0.06);
      w.box('kTan', a, b, G + K.a0 - 0.62, G + K.a0 - 0.28, t, t + 0.06);
      w.box('kTan', a, b, G + 5.95, G + 6.3, t, t + 0.06);
      w.box('kTan', a, b, T - 0.28, T + 0.02, t, t + 0.06);
      w.arch('kTan', uc, K.AW / 2 + 0.28, K.AW / 2 + 0.5, G, G + K.a1 + 0.5, t, t + 0.055);
      bx;
      w.box('kTan', a, b, G - 0.42, G + 0.02, t, t + 0.05);
      w.box('kTan', a - 0.1, b + 0.1, G - 0.1, G + 0.06, t, t + 0.55);
    };
  {
    const w = fr(HN + t, ZE, HN + t, ZW),
      u = z => z - ZE;
    w.wall(['kCream', 'kHall'], t, G - 0.1, T - 0.1, [
      ...hole3(u(bayN[0])),
      ...doorH(u(bayN[1])),
      [u(bayN[1]) - K.AW / 2, u(bayN[1]) + K.AW / 2, F2 + 0.75, F2 + 2.55, 1],
      ...hole3(u(K.B3), 0),
      [u(-1.3) - 0.85, u(-1.3) + 0.85, F2 + 0.75, F2 + 2.55, 1]
    ]);
    glaze(w, u(bayN[0]), t * 0.6);
    w.win(u(bayN[1]) - K.AW / 2, u(bayN[1]) + K.AW / 2, F2 + 0.75, F2 + 2.55, t * 0.6, { arch: 1, glass: 'kPane' });
    w.win(u(bayN[1]) - 0.9, u(bayN[1]) + 0.9, G + 2.42, G + 2.86, t * 0.6, {});
    glaze(w, u(K.B3), t * 0.6, 0, 'kGlass');
    w.win(u(-1.3) - 0.85, u(-1.3) + 0.85, F2 + 0.75, F2 + 2.55, t * 0.6, { arch: 1, glass: 'kPane' });
    grid(w, 0, u(ZB) - 0.05, u(bayN[0]));
    const b = fr(HN + t, ZE, HN + t, ZB);
    b.wall(['kCream', 'kHall'], t, low - 0.3, G - 0.1, [[3.1, 5.3, B + 0.75, B + 2.7]]);
    b.win(3.1, 5.3, B + 0.75, B + 2.7, t * 0.6, { tr: [0.24, 0.8], grille: 1 });
    for (const [p, q] of [
      [0, 0.6],
      [7.4, 8]
    ])
      b.box('kTan', p, q, low - 0.3, G - 0.4, t, t + 0.05);
    acUnit(S, HN - 0.36, low + 0.45, ZB - 0.8, -P / 2);
    bx('kBlack', HN - 0.62, HN - 0.32, G - 0.48, G - 0.2, ZE + 1.5, ZE + 1.9);
  }
  {
    const w = fr(HS - t, ZW, HS - t, ZE),
      u = z => ZW - z;
    const w1 = fr(HS - t, ZW, HS - t, K.CZ0),
      w2 = fr(HS - t, K.CZ0, HS - t, ZE),
      u2 = z => K.CZ0 - z;
    w1.wall(['kCream', 'kHall'], t, G - 0.1, F2 - 0.01, hole3(u(K.B3), 0));
    w1.wall(['kCream', 'kHall'], t, H + 0.02, T - 0.1, []);
    w2.wall(['kCream', 'kHall'], t, G - 0.1, T - 0.1, [...hole3(u2(bayN[0])), ...doorH(u2(bayN[1])), [u2(bayN[1]) - K.AW / 2, u2(bayN[1]) + K.AW / 2, F2 + 0.75, F2 + 2.55, 1]]);
    glaze(w, u(bayN[0]), t * 0.6);
    w.win(u(bayN[1]) - K.AW / 2, u(bayN[1]) + K.AW / 2, F2 + 0.75, F2 + 2.55, t * 0.6, { arch: 1, glass: 'kPane' });
    w.win(u(bayN[1]) - 0.9, u(bayN[1]) + 0.9, G + 2.42, G + 2.86, t * 0.6, {});
    glaze(w, u(K.B3), t * 0.6, 0, 'kGlass');
    grid(w, u(-9.9), w.L, u(bayN[0]));
    const b = fr(HS - t, -9.9, HS - t, ZE);
    b.wall(['kCream', 'kHall'], t, low - 0.3, G - 0.1, [[0.9, 3.1, B + 0.75, B + 2.7]]);
    b.win(0.9, 3.1, B + 0.75, B + 2.7, t * 0.6, { tr: [0.24, 0.8], grille: 1 });
    b.box('kTan', b.L - 0.5, b.L, low - 0.3, G - 0.4, t, t + 0.05);
  }
  {
    const w = fr(HS, ZE + t, HN, ZE + t),
      m = HS - MIH,
      us = [m - K.EX, m + K.EX],
      bs = us.flatMap(u => [
        [u - 1.05, u - 0.2, B + 0.55, B + 2.65],
        [u + 0.2, u + 1.05, B + 0.55, B + 2.65]
      ]);
    w.wall(['kCream', 'kHall'], t, low - 0.3, T - 0.1, [...us.flatMap(u => hole3(u)), ...bs, [m - K.MW, m + K.MW, G, G + K.MH]]);
    {
      const v = fr(MIH + 2.9, ZE - 0.95, MIH - 2.9, ZE - 0.95);
      v.wall(['kTan', 'kHall'], 0.25, low - 0.3, T - 0.1, [[2.9 - 1.35, 2.9 + 1.35, G, G + 4.95, 1]]);
      for (const e of [-1, 1]) {
        const x = MIH + e * 2.8;
        bx('kTan', x - 0.12, x + 0.12, low - 0.3, T - 0.1, ZE - 1, ZE + 0.1, true);
        bx('kHall', e < 0 ? x + 0.1 : x - 0.13, e < 0 ? x + 0.13 : x - 0.1, G, G + K.MH, ZE - 0.95, ZE + 0.3);
      }
      bx('kHall', MIH - 2.7, MIH + 2.7, G + K.MH, G + K.MH + 0.05, ZE - 0.95, ZE + 0.3);
      floor('kTile', MIH - 2.7, MIH + 2.7, ZE - 2.4, ZE + 0.4, G, 0.2);
      bx('kGrey', MIH - 2.9, MIH + 2.9, T - 0.12, T - 0.06, ZE - 1.2, ZE);
    }
    for (const u of us) glaze(w, u, t * 0.6);
    for (const q of bs) w.win(...q, t * 0.6, { n: 1, tr: [0.24, 0.8], grille: 1 });
    for (const u of us) {
      const R = K.AW / 2 + 0.5;
      for (const [p, q] of [
        [u < m ? 0 : m + 3.3, u - R],
        [u + R, u < m ? m - 3.3 : w.L]
      ])
        w.box('kTan', p, q, low - 0.3, T - 0.95, t, t + 0.08);
      const s = new THREE.Shape();
      s.moveTo(-R, G + K.a1 + 0.5 - R);
      s.lineTo(-R, T - 0.95);
      s.lineTo(R, T - 0.95);
      s.lineTo(R, G + K.a1 + 0.5 - R);
      s.absarc(0, G + K.a1 + 0.5 - R, R, 0, P, false);
      w.put('kTan', new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false, curveSegments: 18 }), u, 0, t);
      w.box('kBlack', u - 0.14, u + 0.14, G - 0.15, G + 0.12, t + 0.2, t + 0.4);
    }
    w.box('kTan', 0, w.L, T - 0.32, T - 0.06, t, t + 0.09);
    w.box('kTan', 0, 0.3, T - 1, T - 0.3, t, t + 0.08);
    w.box('kTan', w.L - 0.3, w.L, T - 1, T - 0.3, t, t + 0.08);
    w.box('kTan', -0.45, 0.35, G - 0.12, G + 0.08, t - 0.1, t + 0.5);
    w.box('kTan', w.L - 0.35, w.L + 0.45, G - 0.12, G + 0.08, t - 0.1, t + 0.5);
    // mihrab drum: plaster below, long dark shingles above, between white fins with a scale lattice and a small pergola
    const zc = ZE - 1.2,
      R = 1.72,
      drum = (k, y0, y1, rr) => {
        const g = new THREE.CylinderGeometry(rr, rr, y1 - y0, 40, 1, true, P / 2, P),
          t2 = M[k].tile,
          q = g.attributes.uv;
        if (t2) for (let i = 0; i < q.count; i++) q.setXY(i, (q.getX(i) * P * rr) / t2[0], (q.getY(i) * (y1 - y0)) / t2[1]);
        S.put(k, g, MIH, (y0 + y1) / 2, zc);
      };
    drum('kTan', low - 0.3, G + 0.35, R + 0.03);
    drum('kShingle', G + 0.35, T - 0.35, R);
    S.put('kTan', new THREE.CylinderGeometry(R, R, 0.06, 40, 1, false, P / 2, P), MIH, T - 0.35, zc);
    S.put('kTan', new THREE.RingGeometry(1.5, R + 0.03, 40, 1, 0, P), MIH, G + 0.365, zc, 0, -P / 2); // only the ledge outside; a full disc would stand in the niche like a floating slab
    for (let i = 0; i < 5; i++) {
      const a = (P * (i + 0.5)) / 5;
      const [X, Z] = S.w(MIH + Math.cos(a) * 1.15, zc - Math.sin(a) * 1.15);
      solids.push({ x: X, z: Z, hw: 0.5, hd: 0.5, c: Math.cos(r), s: Math.sin(r), y0: low - 0.3, h: G - 0.2 });
    }
    for (const e of [-1, 1]) {
      const x = MIH + e * 3.05,
        z0 = ZE - 1.95;
      bx('kWhite', x - 0.46, x + 0.46, low - 0.3, T + 0.25, z0, ZE, true);
      const g = new THREE.PlaneGeometry(0.78, T - low - 0.2),
        q = g.attributes.uv;
      for (let i = 0; i < 4; i++) q.setY(i, (q.getY(i) * (T - low - 0.2)) / 6.6);
      S.put('kicFin', g, x, (T + low) / 2, z0 - 0.012, P);
      for (const [y0, y1] of [
        [low + 0.35, G - 0.2],
        [G + 0.25, G + 2.95],
        [G + 3.4, T - 0.5]
      ]) {
        const g2 = new THREE.PlaneGeometry(1.5, y1 - y0),
          u2 = g2.attributes.uv;
        for (let i = 0; i < 4; i++) u2.setY(i, (u2.getY(i) * (y1 - y0)) / 6.6);
        S.put('kicFin', g2, x + e * 0.472, (y0 + y1) / 2, ZE - 1, (e * P) / 2);
      }
    }
    bx('kWhite', MIH - 3.6, MIH + 3.6, T + 0.25, T + 0.45, ZE - 2.1, ZE - 1.92);
    for (let i = 0; i <= 18; i++) {
      const x = MIH - 3.5 + (i * 7) / 18;
      bx('kWhite', x - 0.05, x + 0.05, T + 0.22, T + 0.42, ZE - 2.05, ZE + 0.1);
    }
    for (let i = 0; i < 5; i++) acUnit(S, HS - 0.75 - i * 0.95 - (i === 4 ? 1.1 : 0), low + 0.3, ZE - 0.38, P);
    for (const e of [-1, 1])
      for (const y of [B + 0.5]) {
        bx('kGlass', MIH + e * 2.15 - 0.35, MIH + e * 2.15 + 0.35, y, y + 2.1, ZE - 1.0, ZE - 0.94);
      }
  }
  // ---- west wall of the hall behind the foyer: two pairs of panelled doors with a picture between, windows, scroll strips
  {
    const w = fr(HN, ZW - t, HS, ZW - t),
      u = x => x - HN,
      D = K.DX,
      hs = [];
    for (const x of D) hs.push([u(x) - 0.92, u(x) + 0.92, G, G + 2.2], [u(x) - 0.92, u(x) + 0.92, G + 2.42, G + 2.86]);
    for (const x of K.WX) hs.push([u(x) - 0.85, u(x) + 0.85, G + 0.72, G + 2.2], [u(x) - 0.85, u(x) + 0.85, G + 2.42, G + 2.86]);
    w.wall(['kLobby', 'kHall'], t, G - 0.1, F2 - 0.1, hs);
    hs.forEach(h => h[2] > G + 0.1 && w.win(...h, t * 0.55, {}));
    for (const h of hs)
      if (h[2] < G + 0.1)
        for (const s of [0, 1])
          (w.box('kDoor', s ? h[1] - 0.02 : h[0] - 0.06, s ? h[1] + 0.06 : h[0] + 0.02, G, G + 2.28, -0.02, t + 0.03),
            s || w.box('kDoor', h[0], h[1], G + 2.2, G + 2.28, -0.02, t + 0.03));
    for (const x of K.SXS) {
      w.box('kTanIn', u(x) - 0.3, u(x) + 0.3, G, F2 - 0.1, t, t + 0.1);
      w.pic('kicScroll', u(x) - 0.21, u(x) + 0.21, G + 0.12, G + 2.95, t + 0.112);
      w.box('kTanIn', u(x) - 0.3, u(x) + 0.3, G, F2 - 0.1, -0.08, 0);
      w.pic('kicScroll', u(x) - 0.21, u(x) + 0.21, G + 0.12, G + 2.95, -0.092, 1);
    }
    const mid = (D[0] + D[1]) / 2;
    w.box('kBlack', u(mid) - 0.2, u(mid) + 0.2, G + 1.5, G + 2.05, t, t + 0.03);
    w.box('kCream', u(mid) - 0.16, u(mid) + 0.16, G + 1.55, G + 2.0, t + 0.03, t + 0.035);
    w.box('kGrey', u(3.75), u(3.95), G + 2.3, G + 2.44, t, t + 0.12);
    w.box('kWhite', u(0.42), u(0.58), G + 0.34, G + 0.43, t, t + 0.012);
    w.box('kBlack', u(0.95) - 0.27, u(0.95) + 0.27, G + 1.38, G + 1.94, t, t + 0.025);
    w.pic(
      paintSign('kFound', 256, 270, (g, a, b) => {
        g.fillStyle = '#17211b';
        g.fillRect(0, 0, a, b);
        g.fillStyle = '#b99b4e';
        for (let i = 0; i < 9; i++) g.fillRect(a / 2 - [70, 92, 60, 84, 40, 96, 78, 52, 88][i], 26 + i * 26, 2 * [70, 92, 60, 84, 40, 96, 78, 52, 88][i], i % 3 ? 7 : 11);
      }),
      u(0.95) - 0.25,
      u(0.95) + 0.25,
      G + 1.4,
      G + 1.92,
      t + 0.028
    ); // the plaque beside the doors; its words cannot be read in the photographs, so they are only lines

    // door leaves: the north pair stands open into the hall, the south pair is shut on one side
    const leaf = (x, z, ry, W) => {
      S.put('kDoor', new THREE.BoxGeometry(W, 2.16, 0.05), x, G + 1.09, z, ry);
      for (const s of [0, P]) {
        const g = new THREE.PlaneGeometry(W - 0.02, 2.14),
          q = g.attributes.uv;
        for (let i = 0; i < 4; i++) q.setX(i, q.getX(i) * 0.5);
        const o = 0.027;
        S.put('kDoorP', g, x + Math.sin(ry + s) * o, G + 1.09, z + Math.cos(ry + s) * o, ry + s);
      }
      const [X, Z] = S.w(x, z),
        q = r + ry;
      solids.push({ x: X, z: Z, hw: W / 2, hd: 0.05, c: Math.cos(q), s: Math.sin(q), y0: G, h: G + 2.2 });
    };
    K.leaf = leaf;
    leaf(D[0] - 0.9, ZW + 0.46, P / 2, 0.88);
    leaf(D[0] + 0.9, ZW + 0.46, P / 2, 0.88);
    leaf(D[1] - 0.45, ZW - 0.12, 0, 0.88);
    leaf(D[1] + 0.9, ZW + 0.46, P / 2, 0.88);
    for (const [x, e] of [
      [HN, -1],
      [HS, 1]
    ])
      for (const s of [-1, 1]) leaf(x + e * 0.44, bayN[1] + s * 0.92, 0, 0.86);
  }
  // ---- foyer columns and the wall of the sisters' floor over them, the blue script band over the middle bay
  for (const x of CX) {
    bx('kTanIn', x - 0.37, x + 0.37, G, F2 - 0.1, ZC - 0.37, ZC + 0.37, true);
    bx('kTanIn', x - 0.37, x + 0.37, F2 - 0.1, H, ZC + 0.1, ZC + 0.37);
    bx('kTile', x - 0.4, x + 0.4, G, G + 0.13, ZC - 0.4, ZC + 0.4);
    bx('kBrass', x - 0.1, x + 0.1, G + 2.0, G + 2.4, ZC + 0.37, ZC + 0.5);
  }
  {
    const w = fr(CX[0], ZC - 0.15, CX[4], ZC - 0.15),
      cs = [0, 1, 2, 3].map(i => (CX[i] + CX[i + 1]) / 2 - CX[0]);
    w.wall(
      ['kLobby', 'kHall'],
      0.3,
      F2 - 0.1,
      H,
      cs.map(c => [c - 0.85, c + 0.85, F2 + 1.0, F2 + 2.75, 1])
    );
    for (const c of cs) {
      w.win(c - 0.85, c + 0.85, F2 + 1, F2 + 2.75, 0.16, { arch: 1, glass: 'kGlass' });
      w.arch('kTanIn', c, 1.28, 1.62, F2 + 0.55, H - 0.02, 0.3, 0.36);
      for (const s of [-1, 1]) {
        if ((c > cs[0] && c < cs[2]) || c > cs[2]) w.box('kTanIn', c + s * 2.42 - 0.1, c + s * 2.42 + 0.1, F2 + 0.5, H, 0.3, 0.36);
        w.box('kTanIn', c + s * 1.62 - (s < 0 ? 0.0 : 0.1), c + s * 1.62 + (s < 0 ? 0.1 : 0), F2 + 0.5, H, 0.3, 0.36);
      }
    }
    bx('kTanIn', XN + 0.3, XS - 0.3, F2 - 0.55, F2 + 0.02, ZC - 0.24, ZC + 0.24, false);
    bx('kTanIn', CX[0], CX[4], F2, F2 + 0.5, ZC - 0.2, ZC + 0.22);
    w.pic('kicCband', cs[1] - 2.35, cs[1] + 2.35, F2 - 0.12, F2 + 0.3, 0.395);
    solidY(CX[0], CX[4], F2 - 0.5, F2 + 0.5, ZC - 0.2, ZC + 0.2);
    solidY(XN + 0.3, XS - 0.3, F2 - 0.5, F2, ZC - 0.2, ZC + 0.2);
  }
  // ---- sisters' floor: slab over the foyer, both upper corridors, white below with tan beams
  const slab = (x0, x1, z0, z1, k = 'kTile') => {
    bx(k, x0, x1, F2 - 0.1, F2, z0, z1);
    bx('kCeil', x0, x1, F2 - 0.2, F2 - 0.1, z0, z1);
    step(x0, x1, z0, z1, F2);
    solidY(x0, x1, F2 - 0.2, F2 - 0.05, z0, z1);
  };
  K.slabs = [
    [XN + 0.3, HN, ZB, F - 2.2],
    [HN, HS, ZG, ZC],
    [HS, XS - 0.3, ST, ZC],
    [K.WX0, K.XW - 0.3, ZS + 0.3, K.ZA],
    [HN, -8.97, ZC, F - 0.4]
  ];
  {
    const lt = (w, u, d, h = 2.85) => w.pic('kicLat', u, u + 0.56, F2 + 0.08, F2 + 0.08 + h, d, 0, [0, 1, 0, h / ((0.56 / 1.05) * 5)]);
    const nw = fr(HN, ZE, HN, ZW);
    for (const z of [-6.75, -3.6, -2.7, -0.3]) {
      lt(nw, z - ZE, 0.012);
      nw.box('kLobby', z - ZE - 0.05, z - ZE, F2, F2 + 2.98, 0, 0.03);
      nw.box('kLobby', z - ZE + 0.56, z - ZE + 0.61, F2, F2 + 2.98, 0, 0.03);
    }
    const nd = fr(HN + 0.3, ZW, HN + 0.3, ZC);
    for (const u of [0.35, 3.7]) lt(nd, u, 0.315);
    const sw = fr(HS, K.CZ0, HS, ZE);
    for (const z of [-3.05, -6.6]) lt(sw, K.CZ0 - z, 0.012);
    const sd = fr(K.DWX, ZC, K.DWX, K.CZ1);
    for (const u of [0.25, 3.55]) lt(sd, u, 0.215);
    for (const [a, b] of [
      [ZB + 0.45, BW - 0.3],
      [BW + 0.3, 4.9],
      [5.5, NB - 0.5]
    ])
      bx('kPeb', XN + 0.85, HN - 0.5, F2, F2 + 0.012, a, b);
    for (const [x0, x1, a, b] of [
      [K.DWX + 0.8, XS - 0.75, K.ZA + 0.5, 4.2],
      [HS + 0.7, K.WX0 - 0.5, -9.2, K.ZA + 0.5]
    ])
      bx('kPeb', x0, x1, F2, F2 + 0.012, a, b);
    for (const z of [ZB + 0.3, BW, 5.2]) bx('kTanIn', XN + 0.3, HN, H - 0.42, H - 0.02, z - 0.15, z + 0.15);
    for (const [x0, z] of [
      [K.DWX + 0.2, 2.2],
      [HS, -4.6]
    ])
      bx('kTanIn', x0, XS - 0.3, H - 0.42, H - 0.02, z - 0.15, z + 0.15);
    const rk = (x0, x1, z0, z1, d) => {
      bx('kRack', x0, x1, F2, F2 + 1.15, z0, z1, true);
      for (let i = 0; i < 7; i++) bx('kBlack', d > 0 ? x1 : x0 - 0.012, d > 0 ? x1 + 0.012 : x0, F2 + 0.09 + i * 0.152, F2 + 0.19 + i * 0.152, z0 + 0.05, z1 - 0.05);
    };
    rk(XN + 0.32, XN + 0.62, 5.7, 8.0, 1);
    rk(XN + 0.32, XN + 0.62, 8.2, 10.2, 1);
    rk(XS - 0.62, XS - 0.32, -1.4, 1.2, -1);
    for (let i = 0; i < 2; i++) {
      S.put('kRail', new THREE.BoxGeometry(0.5, 0.9, 0.05), HN - 0.16, F2 + 0.47, -2.0 + i * 0.12, P / 2, 0, 0.1);
    }
  }
  slab(XN + 0.3, HN + 0.02, ZB + 0.02, NB);
  slab(HN, HS, ZG, ZC - 0.1);
  slab(HS, XS - 0.3, ST, ZC - 0.1);
  slab(HS, SX, ST - 0.2, ST);
  slab(XS - 0.3, K.XW - 0.3, ST, K.ZA - 0.02);
  slab(K.WX0, K.XW - 0.3, ZS + 0.3, ST);
  slab(HN + 0.02, -9.6, ZC - 0.1, NB);
  for (const x of CX) bx('kTanIn', x - 0.22, x + 0.22, F2 - 0.5, F2 - 0.18, ZW, ZC);
  bx('kTanIn', CX[0], XS - 0.3, F2 - 0.5, F2 - 0.18, ZW + 0.02, ZW + 0.3);
  for (const z of [ZB + 0.2, BW, 5.2, NB]) bx('kTanIn', XN + 0.3, HN, F2 - 0.5, F2 - 0.18, z - 0.15, z + 0.15);
  bx('kTanIn', HS, XS - 0.3, F2 - 0.5, F2 - 0.18, Z3 - 0.15, Z3 + 0.15);
  bx('kTanIn', HS, K.WX0, F2 - 0.5, F2 - 0.18, ST - 0.15, ST + 0.15);
  bx('kTanIn', SX - 0.15, SX + 0.15, F2 - 0.5, F2 - 0.18, ST, Z3);
  bx('kTanIn', HS, K.WX0, H - 0.42, H - 0.02, ST - 0.15, ST + 0.15);
  // ---- roof: flat over the building, a long opening over the court with brown beams, blue trusses and pale sheets
  const O = [-6.6, 10.8, ZC + 1.0, F - 1.8],
    roof = (x0, x1, z0, z1) => {
      bx('kCeil', x0, x1, H, H + 0.12, z0, z1);
      bx('kGrey', x0, x1, H + 0.12, H + 0.24, z0, z1);
      solidY(x0, x1, H, H + 0.24, z0, z1);
    };
  roof(XN + 0.3, O[0], ZC, NB);
  roof(XF + 0.1, O[0], NB, F - 0.3);
  {
    const s = new THREE.Shape();
    s.moveTo(XN + 0.3, -NB);
    s.lineTo(XF + 0.1, -NB);
    s.lineTo(XF + 0.1, -F + 0.3);
    s.closePath();
    S.put('kCeil', new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: false }), 0, H, 0, 0, -P / 2);
  }
  roof(O[1], XS - 0.3, ZC, F - 0.3);
  roof(O[0], O[1], ZC, O[2]);
  roof(O[0], O[1], O[3], F - 0.3);
  roof(XN + 0.3, XS - 0.3, ZW, ZC);
  roof(HS, XS - 0.3, -9.6, ZW);
  roof(SX, K.WX0, MZ + 0.3, -9.6);
  roof(K.WX0, K.XW - 0.3, ZS + 0.3, -9.6);
  roof(XS - 0.3, K.XW - 0.3, -9.6, K.ZA - 0.02);
  roof(XN + 0.3, HN, ZB, ZW);
  bx('kPeel', XN + 0.32, HN - 0.02, H - 0.02, H, ZB + 0.1, NB);
  for (const [a, b, c, d] of [
    [O[0], O[1], O[2] - 0.02, O[2] + 0.02],
    [O[0], O[1], O[3] - 0.02, O[3] + 0.02],
    [O[0] - 0.02, O[0] + 0.02, O[2], O[3]],
    [O[1] - 0.02, O[1] + 0.02, O[2], O[3]]
  ])
    bx('kCeil', a, b, H, H + 0.5, c, d);
  for (let i = 0; i <= 9; i++) {
    const x = O[0] + 0.3 + (i * (O[1] - O[0] - 0.6)) / 9;
    bx('kBeam', x - 0.07, x + 0.07, H + 0.2, H + 0.5, O[2], O[3]);
    if (i < 9)
      for (let j = 0; j < 4; j++) {
        const z = O[2] + 0.5 + (j * (O[3] - O[2] - 1)) / 3,
          X = x + (O[1] - O[0] - 0.6) / 18;
        bx('kTruss', x, x + 1.6, H + 0.52, H + 0.56, z - 0.03, z + 0.03);
        for (const s of [-1, 1]) S.put('kTruss', new THREE.BoxGeometry(0.9, 0.03, 0.03), X + s * 0.38, H + 0.68, z, 0, 0, s * 0.38);
      }
  }
  bx('kSheet', O[0] - 0.2, O[1] + 0.2, H + 0.86, H + 0.9, O[2] - 0.2, O[3] + 0.2);
  solidY(O[0], O[1], H + 0.8, H + 1, O[2], O[3]);
  // hall roof with the painted dome inside, the tan raised block and the gold dome above
  const DX = MIH,
    DZ = K.DZ,
    RD = K.RD;
  {
    const s = new THREE.Shape();
    s.moveTo(HN + 0.02, -ZW);
    s.lineTo(HS - 0.02, -ZW);
    s.lineTo(HS - 0.02, -ZE - 0.02);
    s.lineTo(HN + 0.02, -ZE - 0.02);
    s.closePath();
    const p = new THREE.Path();
    p.absarc(DX, -DZ, RD, 0, 2 * P, true);
    s.holes.push(p);
    S.put('kCeil', new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: false, curveSegments: 32 }), 0, H, 0, 0, -P / 2);
    solidY(HN, HS, H, H + 0.3, ZE, ZW);
  }
  kicDome(S, DX, DZ);
  bx('kGrey', HN + 0.1, HS - 0.1, H + 0.2, H + 0.28, ZE + 0.1, ZE + 2);
  bx('kTan', DX - 4, DX + 4, H + 0.1, T + 0.75, DZ - 4, DZ - 3.8);
  bx('kTan', DX - 4, DX + 4, H + 0.1, T + 0.75, DZ + 3.8, DZ + 4);
  for (const s of [-1, 1]) bx('kTan', DX + s * 3.9 - 0.1, DX + s * 3.9 + 0.1, H + 0.1, T + 0.75, DZ - 4, DZ + 4);
  {
    const s = new THREE.Shape();
    s.moveTo(-4, -4);
    s.lineTo(4, -4);
    s.lineTo(4, 4);
    s.lineTo(-4, 4);
    s.closePath();
    const p = new THREE.Path();
    p.absarc(0, 0, 2.8, 0, 2 * P, true);
    s.holes.push(p);
    S.put('kGrey', new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false, curveSegments: 32 }), DX, T + 0.6, DZ, 0, -P / 2);
  }
  {
    const e = fr(HN + 0.3, ZW, HS, ZW);
  }
  {
    const x0 = -7.4,
      x1 = 11.6,
      pr = [
        [4.85, T - 0.3],
        [3.1, T + 1.3],
        [-2.38, T + 0.35],
        [-2.38, T - 0.6],
        [4.85, T - 0.6]
      ];
    for (const x of [x0, x1 - 0.2]) {
      const s = new THREE.Shape();
      pr.forEach(([z, y], i) => s[i ? 'lineTo' : 'moveTo'](-z, y));
      s.closePath();
      S.put('kCream', new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: false }), x, 0, 0, P / 2);
    }
    for (const [[za, ya], [zb, yb]] of [
      [pr[0], pr[1]],
      [pr[1], pr[2]]
    ]) {
      const l = Math.hypot(zb - za, yb - ya),
        an = Math.atan2(yb - ya, za - zb);
      S.put('kGrey', new THREE.BoxGeometry(x1 - x0, 0.1, l), (x0 + x1) / 2, (ya + yb) / 2 + 0.05, (za + zb) / 2, 0, an);
      for (const x of [x0, x1]) S.put('kTan', new THREE.BoxGeometry(0.3, 0.32, l + 0.1), x, (ya + yb) / 2, (za + zb) / 2, 0, an);
    }
  }
  const spire = (x, y, z, k) => {
    S.cyl('kGold', 0.04 * k, 0.07 * k, 1.7 * k, x, y, z, 8);
    for (const [o, q] of [
      [0.15, 0.24],
      [0.55, 0.18],
      [0.88, 0.14],
      [1.15, 0.1]
    ])
      S.put('kGold', new THREE.SphereGeometry(q * k, 12, 8), x, y + o * k, z);
    S.put('kGold', new THREE.TorusGeometry(0.19 * k, 0.04 * k, 6, 16, 4.9), x, y + 1.85 * k, z, 0, 0, 2.27);
  };
  S.put('kGold', new THREE.SphereGeometry(2.78, 40, 18, 0, 2 * P, 0, P / 2).scale(1, 0.9, 1), DX, T + 1.14, DZ);
  spire(DX, T + 3.6, DZ, 1);
  bx('kTan', 6.8, XS - 1.2, H + 0.2, T + 0.42, -11.4, -7.2);
  S.cyl('kBlack', 0.85, 0.95, 1.4, 8.6, T + 0.42, -9.3, 16);
  for (let i = 0; i < 4; i++) S.cyl('kBlack', 0.97, 0.97, 0.05, 8.6, T + 0.6 + i * 0.3, -9.3, 16);
  // ---- minaret at the south-east: tan foot holding the stair landings, cream shaft with tall dark windows, tan lantern, gold cap
  {
    const x0 = SX - 0.25,
      x1 = K.WX0 + 0.04,
      z0 = MZ,
      z1 = -11.65,
      xc = (x0 + x1) / 2,
      zc = (z0 + z1) / 2,
      e = fr(x1, z0 + t, x0, z0 + t),
      L = x1 - x0,
      m = L / 2,
      hs = [
        [m - 0.5, m + 0.5, 0.5, 3.25],
        [m - 0.5, m + 0.5, 3.95, 6.6],
        [m - 0.5, m + 0.5, 7.1, 8.4]
      ];
    e.wall(['kTan', 'kHall'], t, low - 0.3, T + 0.6, hs);
    for (const h of hs) {
      e.hard(h[0], h[1], h[2], h[3], 0, t);
      for (let v = h[2] + 0.06; v < h[3]; v += 0.11) e.put('kLouvre', new THREE.BoxGeometry(0.98, 0.12, 0.02), m, v, t * 0.6, 0, 0.6);
      e.box('kFrame', m - 0.03, m + 0.03, h[2], h[3], t * 0.5, t * 0.85);
    }
    e.box('kGrey', 0.28, L - 0.28, low + 0.28, low + 1.42, t, t + 0.012);
    for (const [a, b, c, d] of [
      [0, 0.28, low - 0.3, low + 1.7],
      [L - 0.28, L, low - 0.3, low + 1.7],
      [0, L, low + 1.42, T + 0.6],
      [0, L, low - 0.3, low + 0.28]
    ])
      e.box('kTan', a, b, c, Math.min(d, 0.5), t, t + 0.42);
    e.hard(0, L, low, low + 1.7, t, t + 0.42);
    for (let i = 0; i < 9; i++)
      e.put(
        ['kWood', 'kGrey', 'kBrass', 'kPlate'][i % 4],
        new THREE.BoxGeometry(0.5 + (i % 3) * 0.2, 0.07, 0.3),
        0.7 + (((i * 37) % 100) / 100) * (L - 1.4),
        low + 0.33 + (i % 4) * 0.075,
        t + 0.2,
        i * 0.7,
        0,
        ((i % 3) - 1) * 0.1
      );
    for (const [a, b] of [
      [0, 0.5],
      [L - 0.5, L]
    ])
      e.box('kTan', a, b, 0.5, T + 0.5, t, t + 0.42);
    for (const [a, b] of [
      [3.25, 3.95],
      [6.6, 7.1],
      [8.4, T + 0.5]
    ])
      e.box('kTan', 0.5, L - 0.5, a, b, t, t + 0.42);
    const s1 = fr(x1 - t, z1, x1 - t, z0);
    s1.wall(['kTan', 'kHall'], t, low - 0.3, T + 0.6, []);
    for (const [a, b] of [
      [low + 0.5, G - 0.7],
      [G + 0.3, G + 2.9],
      [G + 3.3, T - 0.2]
    ])
      s1.box('kCream', 0.5, s1.L - 0.5, a, b, t, t + 0.035);
    const n1 = fr(x0 + t, z0, x0 + t, -10.9);
    n1.wall(['kTan', 'kHall'], t, low - 0.3, T + 0.6, []);
    bx('kTan', x0, x1, T + 0.5, T + 0.7, z0, z1);
    const q = 1.42,
      Y = T + 0.7,
      N = 10.2;
    for (const s of [-1, 1])
      (bx('kCream', xc - q, xc + q, Y, Y + N, zc + s * q - 0.1, zc + s * q + 0.1), bx('kCream', xc + s * q - 0.1, xc + s * q + 0.1, Y, Y + N, zc - q, zc + q));
    solidY(xc - q, xc + q, Y, Y + N, zc - q, zc + q);
    for (const [a, b] of [
      [0.9, 3.2],
      [3.9, 6.5],
      [7.2, 9.5]
    ])
      for (const s of [-1, 1]) {
        bx('kFrame', xc - 0.42, xc + 0.42, Y + a, Y + b, zc + s * (q + 0.1) - 0.02, zc + s * (q + 0.1) + 0.02);
        bx('kFrame', xc + s * (q + 0.1) - 0.02, xc + s * (q + 0.1) + 0.02, Y + a, Y + b, zc - 0.42, zc + 0.42);
        for (let v = a + 0.25; v < b; v += 0.25) {
          bx('kBars', xc - 0.4, xc + 0.4, Y + v, Y + v + 0.02, zc + s * (q + 0.12) - 0.01, zc + s * (q + 0.12) + 0.01);
          bx('kBars', xc + s * (q + 0.12) - 0.01, xc + s * (q + 0.12) + 0.01, Y + v, Y + v + 0.02, zc - 0.4, zc + 0.4);
        }
      }
    const U = Y + N;
    bx('kCream', xc - q - 0.16, xc + q + 0.16, U - 0.12, U + 0.08, zc - q - 0.16, zc + q + 0.16);
    S.cyl('kTan', 1.15, 1.2, 0.3, xc, U + 0.08, zc, 24);
    for (let i = 0; i < 8; i++) S.cyl('kTan', 0.13, 0.13, 1.65, xc + Math.cos(((i + 0.5) * P) / 4) * 0.92, U + 0.36, zc + Math.sin(((i + 0.5) * P) / 4) * 0.92, 10);
    for (let i = 0; i < 8; i++) {
      const a = (i * P) / 4;
      S.put('kTan', new THREE.BoxGeometry(0.74, 0.32, 0.16), xc + Math.cos(a) * 0.88, U + 1.95, zc + Math.sin(a) * 0.88, P / 2 - a);
    }
    S.cyl('kTan', 1.32, 1.18, 0.22, xc, U + 2.1, zc, 28);
    S.put('kGold', new THREE.SphereGeometry(1.14, 28, 14, 0, 2 * P, 0, P / 2), xc, U + 2.32, zc);
    spire(xc, U + 3.4, zc, 0.8);
  }
  // ---- the recess between hall and minaret: angled balconies, the steel gate of the basement below them
  for (const y of [G, F2, H + 0.1]) {
    const [a, b, c] = K.GP;
    for (const [p, q] of [
      [a, b],
      [b, c]
    ]) {
      const w = fr(q[0], q[1], p[0], p[1]);
      w.box('kCream', -0.04, w.L + 0.04, y - 0.42, y + (y > 7 ? 0.7 : 1.05), 0, 0.14);
      w.box('kTan', -0.06, w.L + 0.06, y + (y > 7 ? 0.7 : 1.05), y + (y > 7 ? 0.78 : 1.13), -0.03, 0.18);
      w.hard(0, w.L, y - 0.3, y + 1.1, 0, 0.14);
    }
    if (y > G) {
      kicRecess(S, 'kCeil', y, 0.2);
      if (y < 7) step(HS, SX, -10.8, -9.6, y);
    }
  }
  kicLobby(S, { bx, step, floor, fr, solidY, peb });
  kicGrounds(S, { bx, step, floor, fr, solidY, slope });
  S.label('KNUST Islamic Centre');
  const [cx, cz] = [S.x, S.z],
    b = {
      S,
      w: 31,
      d: 36,
      fl: 2,
      h: T,
      o: { name: 'KNUST Islamic Centre (Central Mosque)', enter: 1 },
      gal: 0,
      dx: 0,
      dw: 3,
      kind: 'mosque',
      id: places3D.length + 1,
      R: 23,
      gen: kicInside
    };
  places3D.push(b);
  return S;
}
function acUnit(S, x, y, z, ry) {
  S.put('kGrey', new THREE.BoxGeometry(0.82, 0.6, 0.32), x, y, z, ry);
  const n = [Math.sin(ry), Math.cos(ry)];
  S.put('kBlack', new THREE.RingGeometry(0.05, 0.23, 20), x + n[0] * 0.165 - n[1] * 0.12, y, z + n[1] * 0.165 + n[0] * 0.12, ry);
}

// white balustrade of long hexagons, following a slope if the two ends differ in height
function kicRail(S, ax, ay, az, bx, by, bz, solid = 1) {
  const f = kicFr(S, ax, az, bx, bz),
    L = f.L,
    m = Math.max(1, Math.round(L / 0.52)),
    pt = (u, v) => [(L * u) / m, ay + ((by - ay) * u) / m + v],
    ln = (a, b, t = 0.03) => {
      const p = pt(...a),
        q = pt(...b),
        l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      f.put('kRail', new THREE.BoxGeometry(l + t * 0.5, t, t), (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0, 0, 0, Math.atan2(q[1] - p[1], q[0] - p[0]));
    };
  ln([0, 1.02], [m, 1.02], 0.07);
  ln([0, 0.9], [m, 0.9]);
  ln([0, 0.16], [m, 0.16], 0.045);
  for (const u of [0, m]) ln([u, 0.0], [u, 1.06], 0.06);
  for (let i = 0; i < m; i++) {
    const u = i + 0.5,
      h = [
        [-0.2, 0.73],
        [0.2, 0.73],
        [0.34, 0.53],
        [0.2, 0.33],
        [-0.2, 0.33],
        [-0.34, 0.53]
      ];
    h.forEach((a, k) => {
      const b = h[(k + 1) % 6];
      ln([u + a[0], a[1]], [u + b[0], b[1]]);
    });
    for (const e of [-1, 1]) {
      ln([u + e * 0.34, 0.53], [u + e * 0.5, 0.53]);
      ln([u + e * 0.2, 0.73], [u + e * 0.32, 0.9]);
      ln([u + e * 0.2, 0.33], [u + e * 0.32, 0.16]);
    }
  }
  if (solid) {
    const n = Math.max(1, Math.round(Math.abs(by - ay) / 0.5));
    for (let i = 0; i < n; i++) {
      const y = ay + ((by - ay) * (i + 0.5)) / n;
      f.hard((L * i) / n, (L * (i + 1)) / n, y - 0.3, y + 1, -0.04, 0.04);
    }
  }
}

// the open lobby: stairs to the sisters' floor against the front wall, shoe racks, notice board, lanterns, and the side ways
function kicLobby(S, { bx, step, floor, fr, solidY, peb }) {
  const mid = S.mid;
  const K = KIC,
    { XN, XS, XF, F, NB, ZB, HN, HS, ZW, ZG, ZC, G, F2, H, T, SX, ST, Z3, CX } = K,
    P = Math.PI,
    wf = F - 0.35;
  {
    const xa = -5.25,
      xb = -3.8,
      za = 10.62,
      zl = 12.15,
      r1 = 0.175,
      Y = G + 6 * r1;
    for (let i = 0; i < 5; i++) {
      const y = G + (i + 1) * r1,
        z = za + i * 0.306;
      bx('kLobby', xa, xb, G, y - 0.03, z, z + 0.306);
      bx('kPeb', xa, xb, y - 0.03, y, z, z + 0.306);
      bx('kTile', xa, xb, y - 0.035, y + 0.004, z - 0.02, z + 0.07);
      step(xa, xb, z, z + 0.306, y);
    }
    bx('kLobby', xa, xb, Y - 0.2, Y - 0.02, zl, wf);
    floor('kPeb', xa, xb, zl, wf, Y, 0.03);
    bx('kLobby', xb - 0.12, xb, G, Y - 0.2, zl, wf);
    const n = 10,
      run = 0.32,
      z1 = zl + 0.12,
      yl = Y + n * r1,
      xl = xa - (n - 1) * run,
      wx = z => XN + 0.3 + ((z - NB) * (XF - XN - 0.18)) / 2.28; // wx: inner face of the slanting corner wall
    for (let i = 0; i < n - 1; i++) {
      const y = Y + (i + 1) * r1,
        x = xa - i * run;
      bx('kLobby', x - run, x, y - 0.26, y - 0.03, z1, wf);
      bx('kTile', x - run, x, y - 0.03, y, z1, wf);
      bx('kPeb', x - run, x - 0.03, y, y + 0.006, z1 + 0.3, wf - 0.3);
      step(x - run, x, z1, wf, y);
    }
    // upper landing in the slanting corner, then four steps to the right up to the sisters' walkway
    {
      const sh = (y, d, k) => {
        const q = new THREE.Shape();
        q.moveTo(xl, -z1);
        q.lineTo(xl, -wf);
        q.lineTo(wx(wf) - 0.1, -wf);
        q.lineTo(wx(z1) - 0.1, -z1);
        q.closePath();
        S.put(k, new THREE.ExtrudeGeometry(q, { depth: d, bevelEnabled: false }), 0, y - d, 0, 0, -P / 2);
      };
      sh(yl, 0.05, 'kTile');
      sh(yl - 0.05, 0.17, 'kLobby');
      step(wx(z1) - 0.3, xl, z1, wf + 0.1, yl);
      const zs = (z1 - NB) / 3;
      for (let i = 0; i < 3; i++) {
        const y = yl + (i + 1) * r1,
          zb = z1 - i * zs,
          za2 = zb - zs,
          x0 = wx(za2) - 0.12;
        bx('kLobby', x0, -9.6, y - 0.3, y - 0.03, za2, zb);
        bx('kTile', x0, -9.6, y - 0.03, y, za2, zb);
        bx('kPeb', x0 + 0.55, -9.9, y, y + 0.006, za2 + 0.03, zb);
        step(x0 - 0.2, -9.6, za2, zb, y);
      }
      step(XN, -9.6, NB - 0.3, NB + 0.06, F2);
    }
    kicRail(S, xb, G + 0.1, za, xb, Y, zl);
    kicRail(S, xa, G + 0.1, za, xa, Y, zl + 0.1);
    kicRail(S, xb, Y, zl, xb, Y, wf);
    kicRail(S, xa, Y + 0.1, z1, xl, yl, z1);
    kicRail(S, xl, yl, z1, -9.6, yl, z1);
    kicRail(S, -9.6, yl + 0.1, z1, -9.6, F2, NB);
    kicRail(S, -9.6, F2, NB, -9.6, F2, ZC + 0.2);
    bx('kLobby', -9.75, -9.6, F2 - 0.3, F2, ZC, NB);
    // half wall across the foot of the middle south arch, where the sisters' floor passes behind it
    bx('kLobby', XS - 0.46, XS - 0.28, F2 - 0.2, F2 + 1.05, 2.9, ZC - 0.1, true);
    bx('kTanIn', XS - 0.5, XS - 0.25, F2 + 1.05, F2 + 1.12, 2.9, ZC - 0.07);
    // the room under the walkway and the landing: closed white walls, dark shutter towards the lobby, door from the side corridor
    {
      const zr = 3.75,
        xr = -9.6,
        o = fr(xr - 0.15, z1, xr - 0.15, zr),
        L = o.L;
      o.wall(['kLobby', 'kHall'], 0.15, G, F2 - 0.2, [[L - 1.12, L - 0.3, G + 0.95, G + 2.0]]);
      o.win(L - 1.12, L - 0.3, G + 0.95, G + 2.0, 0.1, { glass: 'kRack' });
      o.box('kTile', 0, L, G, G + 0.1, 0.15, 0.165);
      const c = fr(XN + 0.3, zr + 0.12, xr, zr + 0.12),
        c2 = fr(xr, zr, XN + 0.3, zr);
      c2.wall(['kLobby', 'kHall'], 0.12, G, F2 - 0.2, [[0.45, 1.35, G, G + 2.1]]);
      for (const u of [0.45, 1.35]) c2.box('kDoorR', u - 0.05, u + 0.05, G, G + 2.15, -0.13, 0.15);
      c2.box('kDoorR', 0.4, 1.4, G + 2.1, G + 2.18, -0.13, 0.15);
      S.put('kDoorR', new THREE.BoxGeometry(0.05, 2.06, 0.86), xr - 1.33, G + 1.04, zr + 0.58);
      const e = fr(wx(z1), z1 - 0.12, xr, z1 - 0.12);
      e.wall(['kLobby', 'kHall'], 0.12, G, yl - 0.2, []);
      const n2 = fr(XN + 0.06, zr, XN + 0.06, NB),
        q2 = (NB - ZB) / 15.6,
        u0 = ZB + 10.4 * q2 - zr;
      n2.win(u0 + 1.4 * q2, u0 + 3.8 * q2, G + 1.05, G + 3, 0.02, { n: 3, glass: 'kGlass' });
      bx('kWood', XN + 0.35, XN + 1.0, G + 0.7, G + 0.75, 7.2, 8.8);
      for (const z of [7.25, 8.7]) bx('kWood', XN + 0.4, XN + 0.95, G, G + 0.7, z, z + 0.05);
      solidY(XN + 0.3, XN + 1.0, G, G + 0.75, 7.2, 8.8);
      bx('kShelf', xr - 0.5, xr - 0.16, G, G + 1.9, 8.6, 10.6, true);
      for (let i = 0; i < 3; i++) bx('kFrame', xr - 0.51, xr - 0.5, G + 0.15 + i * 0.58, G + 0.6 + i * 0.58, 8.7, 10.5);
      for (let i = 0; i < 5; i++) S.put('kMats', new THREE.CylinderGeometry(0.1, 0.1, 1.2, 10).rotateX(P / 2), XN + 0.55 + (i % 3) * 0.21, G + 0.1 + (i > 2 ? 0.18 : 0), 10.6);
      S.cyl('kBulb', 0.13, 0.13, 0.04, -10.9, F2 - 0.56, 7.6, 14);
    }
    {
      const sp = paintSign('kSisS', 512, 128, (g, w, h) => {
        g.fillStyle = '#f4f4f0';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#23303a';
        g.font = '800 50px Archivo,Arial';
        g.fillText("SISTERS'", 200, 42);
        g.fillText('PRAYER AREA', 200, 92);
        g.fillRect(392, 18, 4, 92);
        g.font = '800 90px Archivo,Arial';
        g.fillText('›', 446, 58);
      });
      S.put(sp, new THREE.PlaneGeometry(0.56, 0.14), -4.35, Y + 1.55, wf - 0.012, P);
      S.put('kPlate', new THREE.PlaneGeometry(0.22, 0.3), -3.98, Y + 1.6, wf - 0.012, P);
    }
    solidY(xa - 1.3, xa, G, Y + 0.2, zl + 0.12, wf);
    solidY(xa, xb, G, G + 0.5, 12.4, wf);
    for (const [x, z, w, c] of [
      [-4.4, 13.1, 0.5, 'kBlack'],
      [-4.9, 12.7, 0.34, 'kGrey']
    ])
      S.cyl(c, w * 0.5, w * 0.42, 0.4, x, G, z, 12);
  }
  // shoe racks: open brown shelves, eight high; n units side by side
  const rack = (x0, x1, z0, z1, d, n = 1) => {
    const ax = x1 - x0 > z1 - z0,
      h = 1.32,
      D = ax ? z1 - z0 : x1 - x0,
      L = ax ? x1 - x0 : z1 - z0,
      b = (u0, u1, y0, y1, w0, w1, k = 'kRackB') =>
        ax
          ? bx(k, x0 + u0, x0 + u1, G + y0, G + y1, d > 0 ? z0 + w0 : z1 - w1, d > 0 ? z0 + w1 : z1 - w0)
          : bx(k, d > 0 ? x0 + w0 : x1 - w1, d > 0 ? x0 + w1 : x1 - w0, G + y0, G + y1, z0 + u0, z0 + u1);
    solidY(x0, x1, G, G + h, z0, z1);
    b(0, L, 0, h, 0, 0.02, 'kRack');
    for (let i = 0; i <= n; i++) {
      const u = (i * (L - 0.04)) / n;
      b(u, u + 0.04, 0, h, 0, D);
    }
    for (let i = 0; i < 9; i++) b(0.02, L - 0.02, 0.06 + i * 0.152, 0.085 + i * 0.152, 0.02, D - 0.01);
    b(-0.02, L + 0.02, h, h + 0.035, -0.01, D + 0.02);
  };
  rack(K.WX0 + 0.42, XS - 0.7, K.ZA + 0.17, K.ZA + 0.53, 1, 2);
  rack(XS - 0.68, XS - 0.32, K.ZA + 0.17, K.ZA + 1.5, -1);
  for (const [a, b, h] of [
    [0.17, 0.4, 1.0],
    [0.22, 0.36, 0.72]
  ])
    bx('kTanIn', K.WX0 + a, K.WX0 + b, G + 0.02, G + h, K.ZA + 0.15, K.ZA + (h < 1 ? 0.2 : 0.175));
  S.put('kGrey', new THREE.PlaneGeometry(0.16, 0.24), XS - 0.75, G + 1.75, K.ZA + 0.162);
  const pitch = (F - 0.35 - Z3) / 3;
  for (let i = 0; i < 3; i++) {
    const z = F - 0.35 - pitch * (i + 1);
    if (i < 2) rack(XS - 0.68, XS - 0.32, z - 0.72, z + 1.2, -1);
  }
  rack(8.35, 11.6, wf - 0.37, wf - 0.03, -1, 2);
  rack(5.65, 7.2, wf - 0.37, wf - 0.03, -1);
  rack(11.9, XS - 0.72, wf - 0.37, wf - 0.03, -1);
  mid(K.M);
  {
    bx('kWood', 3.55, 5.0, G + 1.5, G + 2.45, wf - 0.05, wf);
    const c = paintSign('kCork', 256, 170, (g, a, b) => {
      g.fillStyle = '#b98a57';
      g.fillRect(0, 0, a, b);
      for (let i = 0; i < 9; i++) {
        if (i % 3 === 1) continue;
        g.fillStyle = ['#f3f0e6', '#dfe8f3', '#f2dfc4'][i % 3];
        g.fillRect(6 + (i % 3) * 96, 14 + Math.floor(i / 3) * 52, 52, 40);
        g.fillStyle = '#7d7a74';
        for (let k = 0; k < 4; k++) g.fillRect(12 + (i % 3) * 96, 20 + Math.floor(i / 3) * 52 + k * 8, 38, 2);
      }
    });
    S.put(c, new THREE.PlaneGeometry(1.34, 0.84), 4.27, G + 1.97, wf - 0.06, P);
    S.put('kicVerse', new THREE.PlaneGeometry(0.69, 0.78), 4.27, G + 1.97, wf - 0.066, P);
    for (const x of [-0.31, 0.31]) S.put('kDoorR', new THREE.SphereGeometry(0.012, 8, 6), 4.27 + x, G + 2.335, wf - 0.07);
  }
  mid(0);
  // rack wall, washroom fronts and the walls of the sisters' floor that face the open sides
  {
    const W0 = K.WX0,
      ZA = K.ZA,
      a = fr(W0, ZA, XS - 0.3, ZA);
    a.wall(['kLobby', 'kHall'], 0.15, G, T - 0.6, []);
    // on each floor, coming from the stairs: a recess with the storage room on its left and the washroom at its end, then the ablution room, all in one straight wall with the side of the stairs
    for (const [y, top] of [
      [G, F2 - 0.2],
      [F2, H]
    ]) {
      const b = fr(W0, ST, W0, ZA);
      b.wall(['kLobby', 'kHall'], 0.12, y, top, [
        [K.ZR - ST, K.ZQ - ST, y, y + 2.85],
        [K.ZD - ST, K.ZD - ST + 0.9, y, y + 2.1]
      ]);
      b.box('kTanIn', K.ZQ - ST, K.ZD - ST - 0.08, y, top, 0.1, 0.16);
      b.box('kTanIn', K.ZR - ST - 0.1, b.L, top - 0.32, top, 0.1, 0.16);
      b.box('kTile', 0, K.ZR - ST, y, y + 0.1, 0.12, 0.135);
      b.box('kTile', K.ZD - ST + 0.98, b.L - 0.15, y, y + 0.1, 0.12, 0.135);
    }
    {
      const b = fr(W0, K.MZ + 0.3, W0, ST);
      b.wall(['kLobby', 'kHall'], 0.12, K.B, H, []);
    }
    bx('kLobby', SX - 0.1, SX + 0.02, G, F2 - 0.2, -10.9, ST, true);
    bx('kTile', SX - 0.115, SX - 0.1, G, G + 0.1, -10.9, ST);
    for (const [f, u] of [[fr(HS, ZW, HS, K.ZE), ZW + 3.6]]) {
      f.box('kTanIn', u - 0.16, u + 0.16, G, F2 - 0.2, 0, 0.12);
      f.pic('kicScroll', u - 0.13, u + 0.13, G + 0.1, G + 3, 0.13);
      f.box('kTanIn', ZW - ZA, ZW - ST, F2 - 0.5, F2 - 0.2, 0, 0.06);
    }
    bx('kTanIn', W0 - 0.15, W0 + 0.15, G, F2 - 0.2, ZA - 0.15, ZA + 0.15, true);
    {
      const g = new THREE.PlaneGeometry(0.26, 2.9);
      S.put('kicScroll', g, W0 - 0.162, G + 1.55, ZA, -P / 2);
    }
    const sg = paintSign('kWashS', 512, 128, (g, w, h) => {
      g.fillStyle = '#f4f4f0';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#1c5a43';
      g.font = '800 40px Archivo,Arial';
      g.fillStyle = '#23303a';
      g.font = '800 96px Archivo,Arial';
      g.fillText('‹', 50, 56);
      g.fillRect(98, 16, 4, 96);
      g.font = '800 40px Archivo,Arial';
      g.fillText("BROTHERS' WASHROOM", 306, 42, 388);
      g.fillText('& ABLUTION AREA', 306, 92, 388);
    });
    S.put(sg, new THREE.PlaneGeometry(0.75, 0.19), W0 + 0.6, G + 1.62, ZA + 0.17);
    const ex = paintSign('kExit', 256, 110, (g, w, h) => {
      g.fillStyle = '#f7f7f3';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#1f6d49';
      g.font = '800 64px Archivo,Arial';
      g.fillText('EXIT ›', w / 2, 58);
    });
    S.put(ex, new THREE.PlaneGeometry(0.42, 0.17), W0 - 0.127, G + 1.85, K.ZR - 0.3, -P / 2);
    S.put('kCeil', new THREE.PlaneGeometry(0.2, 0.09), W0 - 0.127, G + 1.3, K.ZR - 0.36, -P / 2);
    // sisters' floor: north end, south end and the return over the foyer
    const n = fr(HN + 0.3, ZW, HN + 0.3, ZC);
    n.wall(['kLobby', 'kHall'], 0.3, F2, H, [[1.5, 3.2, F2, F2 + 2.5, 1]]);
    const m = fr(HN, ZC - 0.15, CX[0], ZC - 0.15);
    m.wall(['kLobby', 'kHall'], 0.3, F2, H, []);
    const e = fr(K.DWX, ZC, K.DWX, K.CZ1);
    e.wall(['kLobby', 'kHall'], 0.2, F2, H, [[1.4, 3.1, F2, F2 + 2.5, 1]]);
    {
      const ax = K.DWX + 0.2,
        az = K.CZ1,
        dx = HS - ax,
        dz = K.CZ0 - az,
        l = Math.hypot(dx, dz),
        nx = (-dz / l) * 0.2,
        nz = (dx / l) * 0.2,
        o = fr(ax - nx, az - nz, HS - nx + (dx / l) * 0.15, K.CZ0 - nz + (dz / l) * 0.15),
        c = l / 2,
        y = [F2 + 0.75, F2 + 2.55];
      o.wall(['kLobby', 'kHall'], 0.2, F2, H, [[c - 0.85, c + 0.85, ...y, 1]]);
      o.win(c - 0.85, c + 0.85, ...y, 0.1, { arch: 1, glass: 'kPane' });
    }
    const g = fr(CX[4], ZC - 0.1, XS - 0.3, ZC - 0.1);
    g.wall('kLobby', 0.15, F2 - 0.2, F2 + 1.05, []);
    g.box('kTanIn', 0, g.L, F2 + 1.05, F2 + 1.12, -0.03, 0.18);
    for (const [f, u] of [
      [n, 2.35],
      [e, 2.25]
    ]) {
      const s = f === e ? 0.2 : 0.3;
      f.arch('kDoor', u, 0.8, 0.92, F2, F2 + 2.58, -0.02, s + 0.04);
      f.arch('kPlate', u, 1.05, 1.32, F2 + 1.75, F2 + 2.98, s, s + 0.03);
      f.arch('kLobby', u, 0, 0.8, F2 + 2.12, F2 + 2.46, 0.1, 0.14);
    }
  }
  // lanterns under the foyer beams and in the porch, ceiling fans, round lights
  const lamp = (x, y, z) => {
    S.cyl('kBrass', 0.014, 0.014, 0.5, x, y, z, 6);
    S.put(
      'kBrass',
      new THREE.LatheGeometry(
        [
          [0.03, 0.16],
          [0.05, 0.12],
          [0.06, 0.06],
          [0.115, 0.03],
          [0.145, -0.05],
          [0.14, -0.07]
        ].map(p => new THREE.Vector2(...p)),
        14
      ),
      x,
      y - 0.02,
      z
    );
    S.put(
      'kBulb',
      new THREE.LatheGeometry(
        [
          [0.13, 0],
          [0.14, -0.05],
          [0.125, -0.14],
          [0.085, -0.25],
          [0.04, -0.32],
          [0, -0.34]
        ]
          .map(p => new THREE.Vector2(...p))
          .reverse(),
        14
      ),
      x,
      y - 0.08,
      z
    );
  };
  const fan = (x, y, z) => {
    S.cyl('kCeil', 0.03, 0.03, 0.35, x, y, z, 6);
    S.cyl('kCeil', 0.1, 0.13, 0.13, x, y - 0.08, z, 14);
    for (let k = 0; k < 3; k++) S.put('kCeil', new THREE.BoxGeometry(0.62, 0.015, 0.13).translate(0.42, 0, 0), x, y - 0.03, z, k * 2.094 + x);
  };
  for (const x of [-7.9, -2.7, 2.6, 8.9]) {
    for (const e of [-1, 1]) {
      lamp(x + e * 1.5, F2 - 0.75, ZW + 0.9);
      lamp(x + e * 1.5, F2 - 0.75, ZC - 0.8);
    }
    fan(x, F2 - 0.55, (ZW + ZC) / 2);
  }
  lamp(K.M, 6.2, F + 1.4);
  for (const [x, z] of [
    [7.4, -2],
    [7.9, -6.6],
    [6.4, -8.6],
    [12.8, -2.6],
    [12.8, 2],
    [-11.4, -4],
    [-11.4, 2]
  ])
    S.cyl('kBulb', 0.16, 0.16, 0.05, x, F2 - 0.26, z, 16);
  signsStand(S, bx, G, 3.8, ZC + 0.45);
  // mats and a notice by the hall doors
  for (const [a, b] of [
    [-8.9, -5],
    [0.5, 4.9]
  ])
    for (let x = a; x < b - 0.5; x += 1.12) bx('kMatB', x, x + 1.1, G + 0.016, G + 0.028, ZW + 1.5, ZW + 2.15); // the row of blue mats along the wall
  for (const e of [-1, 1]) bx('kicBand', e < 0 ? HN - 1.15 : HS + 0.2, e < 0 ? HN - 0.2 : HS + 1.15, G + 0.012, G + 0.03, K.B2 - 0.7, K.B2 + 0.7);
}
function kicGrounds(S, { bx, step, floor, fr, solidY, slope }) {
  const K = KIC,
    { XN, XS, XF, F, NB, ZB, ZE, BW, HS, G, B, T, SX, Z3, ZS, MZ, low, bank } = K,
    P = Math.PI,
    r = S.rot;
  // south path: brown pebble with cream diamonds on a brick bank, silver rail
  {
    const x0 = XS,
      x1 = XS + 2.3,
      z0 = Z3,
      z1 = F + 0.2;
    floor('kPath', x0, x1, z0, z1, G - 0.06, 0.12);
    for (let i = 0; i < 6; i++) {
      const y = G - 0.06 - (i + 1) * 0.11;
      floor('kPath', x0, x1, z1 + i * 0.75, z1 + (i + 1) * 0.75, y, 0.12);
    }
    const w = fr(x1, z1 + 4.4, x1, z0);
    w.wall('kicBrick', 0.22, low - 0.4, G - 0.06, []);
    w.box('kConc', -0.02, w.L + 0.02, G - 0.06, G + 0.02, -0.03, 0.27);
    w.hard(0, w.L, low, G + 1.1, 0, 0.25);
    const e = fr(x1, z0, K.XW, z0);
    e.wall('kicBrick', 0.2, low - 0.4, G - 0.06, []);
    e.hard(0, e.L, low, G + 1.1, 0, 0.2);
    {
      const u = w.L - 1.7;
      w.box('kDoorR', u - 0.42, u + 0.42, low + 0.5, low + 1.45, 0.2, 0.25);
      for (let i = 0; i < 6; i++) w.box('kFrame', u - 0.38, u + 0.38, low + 0.58 + i * 0.14, low + 0.62 + i * 0.14, 0.25, 0.262);
    }
    {
      const n = Math.max(4, Math.round((z1 - z0) / 1.95)),
        q = (z1 - z0) / n,
        y = G - 0.06;
      for (let i = 0; i < n; i++) {
        const a = z0 + i * q + 0.12,
          b = a + q - 0.24;
        for (const [u0, u1, v0, v1] of [
          [x1 - 0.72, x1 - 0.64, a, b],
          [x1 - 0.3, x1 - 0.22, a, b],
          [x1 - 0.64, x1 - 0.3, a, a + 0.08],
          [x1 - 0.64, x1 - 0.3, b - 0.08, b]
        ])
          bx('kTan', u0, u1, y, y + 0.26, v0, v1);
        solidY(x1 - 0.72, x1 - 0.22, y, y + 0.3, a, b);
        bx('kBlack', x1 - 0.64, x1 - 0.3, y, y + 0.12, a + 0.08, b - 0.08);
        for (let k = 0; k < 16; k++)
          S.put(
            k % 3 ? 'kGrey' : 'kConc',
            new THREE.IcosahedronGeometry(0.06 + hS(k, i) * 0.05, 0),
            x1 - 0.6 + hS(k, i + 9) * 0.26,
            y + 0.16,
            a + 0.14 + hS(k, i + 3) * (b - a - 0.28),
            k
          );
      }
    }
    for (const f of [w, e]) {
      const n = Math.max(2, Math.round(f.L / 1.45));
      for (let i = 0; i <= n; i++) f.put('kRail', new THREE.CylinderGeometry(0.03, 0.03, 1.08, 8), 0.05 + ((f.L - 0.1) * i) / n, G + 0.5, 0.11);
      for (const y of [0.3, 0.52, 0.74, 1.02]) f.box('kRail', 0, f.L, G + y - 0.02, G + y + 0.02, 0.09, 0.13);
    }
  }
  // north side: raised kerbed strip along the brick base, the concrete wall with its steps down to the lower yard
  {
    const y0 = bank(XN - 1, BW + 0.4);
    bx('kConc', XN - 5.2, XN, low - 0.4, y0 + 0.28, BW - 0.16, BW + 0.16, true);
    bx('kConc', XN - 5.5, XN - 5.2, low - 0.4, y0 + 0.28, BW - 1.9, BW + 0.16, true);
    const n = 8,
      xa = XN - 7.6,
      xb = XN - 5.6;
    for (let i = 0; i < n; i++) {
      const y = y0 - 0.02 - ((y0 - low) * i) / n,
        z = BW + 0.1 - i * 0.36;
      floor('kConc', xa, xb, z - 0.36, z, y, 1.6);
    }
    bx('kConc', xa - 0.25, xa, low - 0.4, y0 + 0.2, BW - 1.9, BW + 0.4, true);
    for (const o of [1.7, 3.1])
      for (let i = 0; i < 9; i++) {
        const za = BW + 0.3 + i * 1.32,
          zb = za + 1.32,
          ya = bank(XN - o, za),
          yb = bank(XN - o, zb),
          l = Math.hypot(1.32, yb - ya);
        S.put('kConc', new THREE.BoxGeometry(0.16, 0.3, l), XN - o, (ya + yb) / 2 + 0.02, (za + zb) / 2, 0, -Math.atan2(yb - ya, 1.32));
      }
    slope('paverGrey', XN - 3.02, XN - 1.78, BW + 0.3, 12.2, 9, z => bank(XN - 2.4, z) + 0.05);
    S.cyl('hBark', 0.16, 0.24, 2.6, XN - 6.2, bank(XN - 6.2, 5.6) - 0.1, 5.6, 9);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4,
        q = i < 1 ? 0 : 1.3 + (i % 3) * 0.35;
      S.put(i % 2 ? 'hTree' : 'hedge', new THREE.IcosahedronGeometry(1.35 - (i % 4) * 0.13, 1), XN - 6.2 + Math.cos(a) * q, 2.3 + (i % 5) * 0.5, 5.6 + Math.sin(a) * q);
    }
    {
      const [X, Z] = S.w(XN - 6.2, 5.6);
      circles.push({ x: X, z: Z, r: 0.3 });
    }
  }
  for (let i = 0; i < 8; i++) {
    const x1 = XN - 7.6 - i * 1.05,
      x0 = x1 - 1.05,
      hi = Math.max(bank(x0, BW + 0.3), bank(x1, BW + 0.3));
    bx('kConc', x0, x1, low - 0.4, hi + 0.14, BW - 0.3, BW + 0.22, true);
  }
  // grey block path round the back, past the gate, and the concrete apron at the foot of the walls
  const flat = (x0, x1, z0, z1, k = 'paverGrey', y = 0.045) => {
    const nx = Math.max(1, Math.round((x1 - x0) / 3)),
      nz = Math.max(1, Math.round((z1 - z0) / 3));
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < nz; j++) {
        const a = x0 + ((x1 - x0) * i) / nx,
          b = x0 + ((x1 - x0) * (i + 1)) / nx,
          c = z0 + ((z1 - z0) * j) / nz,
          d = z0 + ((z1 - z0) * (j + 1)) / nz,
          q = [
            [a, c],
            [a, d],
            [b, d],
            [b, c]
          ].map(([x, z]) => [x, bank(x, z) + y, z]),
          t = M[k].tile || [2, 2],
          g = new THREE.BufferGeometry();
        g.setAttribute(
          'position',
          new THREE.Float32BufferAttribute(
            [0, 1, 2, 0, 2, 3].flatMap(m => q[m]),
            3
          )
        );
        g.setAttribute(
          'uv',
          new THREE.Float32BufferAttribute(
            [0, 1, 2, 0, 2, 3].flatMap(m => [q[m][0] / t[0], q[m][2] / t[1]]),
            2
          )
        );
        g.computeVertexNormals();
        S.put(k, g, 0, 0, 0);
      }
  };
  flat(XN - 5, XS + 6.5, ZE - 8, ZE - 5);
  flat(XS + 3.5, XS + 6.5, ZE - 5, 6);
  flat(HS + 0.1, XS + 0.3, ZE - 5, -11.2);
  flat(HS + 0.02, SX - 0.1, -11.2, -9.9);
  flat(XS + 0.6, XS + 3.5, MZ - 0.8, MZ + 1.6);
  flat(XN - 5, XN - 2, ZE - 5, BW - 2);
  flat(XN - 1, HS + 0.1, ZE - 0.75, ZE, 'kConc');
  flat(XN - 0.75, XN, ZE, BW - 0.2, 'kConc');
  for (const [a, b, c, d] of [
    [XN - 5, HS, ZE - 5.05, ZE - 4.9],
    [XN - 5, XS + 6.5, ZE - 8.1, ZE - 7.95],
    [XS + 6.45, XS + 6.6, ZE - 8, 6],
    [XS + 3.4, XS + 3.55, MZ + 1.7, 4]
  ])
    for (let i = 0; i < 6; i++) {
      const ax = b - a > d - c,
        x0 = ax ? a + ((b - a) * i) / 6 : a,
        x1 = ax ? a + ((b - a) * (i + 1)) / 6 : b,
        z0 = ax ? c : c + ((d - c) * i) / 6,
        z1 = ax ? d : c + ((d - c) * (i + 1)) / 6,
        ya = bank(ax ? x0 : a, ax ? c : z0),
        yb = bank(ax ? x1 : a, ax ? c : z1),
        l = Math.hypot(ax ? x1 - x0 : z1 - z0, yb - ya);
      S.put(
        'kConc',
        ax ? new THREE.BoxGeometry(l, 0.16, 0.14) : new THREE.BoxGeometry(0.14, 0.16, l),
        (x0 + x1) / 2,
        (ya + yb) / 2 + 0.06,
        (z0 + z1) / 2,
        0,
        ax ? 0 : -Math.atan2(yb - ya, z1 - z0),
        ax ? Math.atan2(yb - ya, x1 - x0) : 0
      );
    }
  // steel gate of the basement lobby: a fixed panel in the slanting part, two tall leaves with the garden one open, and a leaf at the door of the corridor
  {
    const gate = (ax, az, bx2, bz) => {
      const f = fr(ax, az, bx2, bz),
        L = f.L,
        y0 = B + 0.05,
        y1 = G - 0.45,
        h = y1 - y0,
        bar = (u0, v0, u1, v1, t = 0.022) =>
          f.put('kRail', new THREE.BoxGeometry(Math.hypot(u1 - u0, v1 - v0) + t * 0.5, t, t), (u0 + u1) / 2, (v0 + v1) / 2, 0, 0, 0, Math.atan2(v1 - v0, u1 - u0)),
        n = 2 * Math.max(2, Math.round(L / 0.27)),
        q = L / n;
      for (const v of [y0, y1]) bar(0, v, L, v, 0.05);
      for (const u of [0.02, L - 0.02]) bar(u, y0, u, y1, 0.05);
      for (const v of [0.045, 0.47, 0.53, 0.93]) bar(0, y0 + h * v, L, y0 + h * v, 0.032);
      for (const [a, b, c] of [
        [0.045, 0.47, 0.24],
        [0.53, 0.93, 0.74]
      ]) {
        const m = y0 + h * c,
          e = 0.1;
        for (let i = 0; i < n; i++) {
          const u = (i + 0.5) * q,
            s = i % 2 ? 1 : -1;
          bar(u, y0 + h * a, u, m - e);
          bar(u, m + e, u, y0 + h * b);
          for (const t of [-1, 1]) {
            bar(u, m + t * e, u + (s * q) / 2, m);
            if (s < 0) bar(u, m + t * e, u + q, m + t * e);
          }
        }
      }
      f.hard(0, L, y0, y1, -0.04, 0.04);
      return f;
    };
    const [a, b, c] = K.GP,
      post = (x, z) => bx('kRail', x - 0.045, x + 0.045, B, G - 0.4, z - 0.045, z + 0.045),
      xm = (b[0] + c[0]) / 2;
    post(b[0], b[1]);
    post(c[0] - 0.15, c[1]);
    gate(b[0] - 0.04, b[1] + 0.03, a[0] + 0.03, a[1] + 0.02);
    gate(c[0] - 0.17, c[1], xm, c[1]);
    gate(b[0] + 0.02, b[1] - 0.05, b[0] - 0.12, b[1] - 1.02);
    gate(HS + 0.72, -9.12, HS + 0.04, -9.8);
    bx('kRail', b[0], c[0], G - 0.47, G - 0.41, c[1] - 0.03, c[1] + 0.03);
  }
  kicRecess(S, 'kCeil', G - 0.3, 0.02);
  kicRecess(S, 'kTile', B, 0.3);
  kicRecess(S, 'kPeb', B + 0.012, 0.01, 0.34);
  {
    const [, b, c] = K.GP;
    bx('kConc', b[0] - 0.1, c[0], B - 0.3, B - 0.02, c[1] - 0.3, c[1] + 0.02);
  }
  // what stands about at the gate in the photographs: a carton, slippers under the window, brooms, mops and a bucket at the foot of the stairs
  {
    const [, b, c] = K.GP;
    S.put('kCarton', new THREE.BoxGeometry(0.5, 0.36, 0.4), b[0] - 0.55, B + 0.19, b[1] + 0.95, 0.3);
    solidY(b[0] - 0.8, b[0] - 0.3, B, B + 0.36, b[1] + 0.75, b[1] + 1.15);
    for (let i = 0; i < 9; i++)
      for (const e of [-0.06, 0.06]) {
        const z = -8 + i * 0.42,
          o = 0.16 + ((i * 7) % 4) * 0.05;
        S.put(['kBlack', 'kBlack', 'kFrame', 'kMatG'][i % 4], new THREE.BoxGeometry(0.25, 0.035, 0.09), HS + o, B + 0.035, z + e, (((i * 5) % 3) - 1) * 0.2);
      }
    const x = c[0] - 0.16;
    for (let i = 0; i < 5; i++) {
      const l = 1.25 + (i % 3) * 0.12;
      S.put(['kDoorR', 'kMatG', 'kWood', 'kBlack', 'kWood'][i], new THREE.CylinderGeometry(0.013, 0.013, l, 6), x - 0.08, B + l / 2 + 0.05, c[1] + 0.3 + i * 0.16, 0, 0, -0.16);
      S.put(['kMatG', 'kMats', 'kBlack', 'kMatG', 'kDoorR'][i], new THREE.BoxGeometry(0.08, 0.12, 0.3), x - 0.2, B + 0.08, c[1] + 0.3 + i * 0.16);
    }
    S.cyl('kBlack', 0.16, 0.12, 0.3, x - 0.15, B, c[1] + 1.3, 14);
    solidY(x - 0.32, x + 0.1, B, B + 1.2, c[1] + 0.15, c[1] + 1.46);
    for (let i = 0; i < 3; i++) {
      const u = c[0] - 0.35 - i * 0.24;
      S.put('kWood', new THREE.CylinderGeometry(0.012, 0.012, 1.2, 6), u, B + 0.85, c[1] + 0.06);
      S.put('kFrame', new THREE.CylinderGeometry(0.035, 0.075, 0.22, 9), u, B + 1.5, c[1] + 0.07);
    }
  }
  bx('kConc', XN - 0.02, K.HN + 0.1, low - 0.3, low + 0.05, ZE - 0.05, ZB + 0.1);
  S.mid(K.M); // the forecourt lies in front of the porch
  // forecourt: brown block paving with cream bay lines, kerbs, bins, notice board, lawn trees and shrubs
  S.ground('paver', 30, 16, 0, F + 9.6, 0.06);
  for (let i = 0; i < 10; i++) for (const e of [-1, 1]) S.ground('paver', 4.5, 2, e * 2.25, F + 18 + i * 2, 0.058 + Math.min(i, 4) * 0.02);
  {
    const [X, Z] = S.w(0, F + 17);
    shapes.push({ cls: 2, x: X, z: Z, w: 9, d: 34, r });
  }
  bx('kConc', -15.2, -15, 0, 0.15, F + 1.4, F + 17.6);
  bx('kConc', 15, 15.2, 0, 0.15, F + 1.4, F + 17.6);
  for (const e of [-1, 1]) bx('kConc', e < 0 ? -15 : 4.6, e < 0 ? -4.6 : 15, 0, 0.15, F + 17.5, F + 17.7);
  for (let i = 0; i < 5; i++) {
    bx('kTile', 4.4 + i * 2.6 - 0.05, 4.4 + i * 2.6 + 0.05, 0.06, 0.075, F + 5, F + 10);
    bx('kTile', -4.4 - i * 2.6 - 0.05, -4.4 - i * 2.6 + 0.05, 0.06, 0.075, F + 5, F + 10);
  }
  for (const x of [6.2, 8.8]) bx('green', x - 0.04, x + 0.04, 0, 2.2, F + 1.55, F + 1.63);
  bx('white', 6.25, 8.75, 0.62, 2.18, F + 1.55, F + 1.62);
  S.put(
    paintSign('kBoard', 768, 480, (g, a, b) => {
      g.fillStyle = '#f6f8f8';
      g.fillRect(0, 0, a, b);
      g.strokeStyle = '#1c7a4a';
      g.lineWidth = 6;
      g.strokeRect(6, 6, a - 12, b - 12);
      g.fillStyle = '#16624a';
      g.font = '800 58px Archivo,Arial';
      g.fillText('KNUST ISLAMIC CENTRE', a / 2, 52);
      g.textAlign = 'left';
      const row = (y, t, l) => {
        g.fillStyle = '#16624a';
        g.fillRect(24, y - 24, a - 48, 3);
        g.font = '800 27px Archivo,Arial';
        g.fillText(t, 28, y + 18);
        g.font = '600 21px Archivo,Arial';
        l.forEach((s, i) => g.fillText(s, 280 + (i % 2) * 238, y + 6 + Math.floor(i / 2) * 27, 226));
      };
      row(124, 'BASEMENT', ["IMAM'S OFFICE", "MUEZZIN'S OFFICE", 'GMSA OFFICE', "BROTHERS' WASHROOM", 'CONFERENCE ROOM', 'AND ABLUTION AREA', 'LIBRARY']);
      row(262, 'GROUND FLOOR', ["BROTHERS' PRAYER AREA", "BROTHERS' ABLUTION AREA", "BROTHERS' WASHROOM"]);
      row(372, 'FIRST FLOOR', ["SISTERS' WASHROOM", "SISTERS' PRAYER AREA", 'AND ABLUTION AREA']);
    }),
    new THREE.PlaneGeometry(2.5, 1.55),
    7.5,
    1.4,
    F + 1.64
  );
  for (const x of [-13.6, -12.7]) {
    bx('green', x - 0.3, x + 0.3, 0.1, 1.0, F + 3.4, F + 4.05, true);
    S.put('green', new THREE.BoxGeometry(0.64, 0.06, 0.74), x, 1.05, F + 3.74, 0, 0.12);
    for (const s of [-0.24, 0.24]) S.put('kBlack', new THREE.CylinderGeometry(0.1, 0.1, 0.06, 10).rotateZ(P / 2), x + s, 0.1, F + 3.4);
  }
  S.mid(0);
  // Signs stands with all the books: beside the way in, at both car parks and at the start of the drive
  signsStand(S, bx, 0, -6.4, F + 2.3, 0, true);
  signsStand(S, bx, 0.06, -12.9, F + 12.4, 1, true);
  signsStand(S, bx, 0.06, 15.0, F + 12.4, -1, true);
  signsStand(S, bx, 0.1, 6.2, F + 33, 0, true);
  signsStand(S, bx, 0.06, -4.4, F + 35, 0, true); // where the drive meets the road
  signsStand(S, bx, KIC.low, 17.2, -8.4, 1, true);
  signsStand(S, bx, KIC.low, -19.9, -7, 1, true); // the paths behind the building, south and north
  signsStand(S, bx, B, 4.0, -3, -1);
  signsStand(S, bx, G, 5.75, -1.2, 1);
  signsStand(S, bx, KIC.F2, 13.95, 2.6, -1); // basement hall, the way from the lobby to the stairs, landing of the sisters' floor
  for (let i = 0; i < 8; i++) {
    const x = i ? XS + 27 + (i % 3) * 1.4 : XS + 6.6 + 1.2,
      z = i ? 16 - i * 5 : -8,
      k = 0.8 + hS(i, 5) * 0.6,
      y = bank(x, z);
    S.cyl('hBark', 0.06, 0.08, 0.6, x, y, z, 6);
    S.put(i % 3 < 2 && i < 2 ? 'hedge' : 'hTree', i < 2 ? new THREE.SphereGeometry(1.0 * k, 9, 7) : new THREE.ConeGeometry(0.75 * k, 2.6 * k, 8), x, y + 0.4 + 1.2 * k, z);
  }
}

/* ---------- rooms: made when you come near, removed when you leave ---------- */
function kicInside(E, b) {
  const K = KIC,
    { XN, XS, F, NB, ZB, ZE, BW, HN, HS, ZW, ZG, ZC, SX, ST, Z3, ZS, MZ, CX, G, B, F2, T, H, MIH, low } = K,
    P = Math.PI,
    L = {},
    q0 = new THREE.Quaternion(),
    e0 = new THREE.Euler(),
    one = new THREE.Vector3(1, 1, 1);
  const S = {
    rot: 0,
    sol: E.sol,
    w: (x, z) => [x, z],
    put(k, g, x, y, z, ry = 0, rx = 0, rz = 0) {
      g = g.index ? g.toNonIndexed() : g;
      q0.setFromEuler(e0.set(rx, ry, rz));
      g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q0, one));
      (L[k] ||= []).push(g);
    },
    cyl(k, a, c, h, x, y, z, s = 12) {
      S.put(k, new THREE.CylinderGeometry(a, c, h, s), x, y + h / 2, z);
    }
  };
  const bx = (k, x0, x1, y0, y1, z0, z1, hard) => {
      S.put(k, boxGeo(k, x1 - x0, y1 - y0, z1 - z0), (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      if (hard) E.sol.push([x0, x1, z0, z1, y0, y1]);
    },
    fr = (a, c, d, e) => kicFr(S, a, c, d, e),
    fl = (x0, x1, z0, z1, y) => E.fl.push([x0, x1, z0, z1, y, y, 0]);
  const hn = HN + 0.3,
    hs = HS - 0.3,
    ze = ZE + 0.3,
    zw = ZW - 0.3,
    zi = ZC - 0.15;
  for (const [a, c, d, e] of K.slabs) E.cam.push([a, c, d, e, F2 - 0.5, F2]);
  E.cam.push([XN, HS, ZE, BW, G - 0.3, G], [HS, SX, ST, BW, G - 0.3, G], [HN, HS, ZE, ZW, H - 0.05, H + 0.2]);
  // ---- prayer hall: carpet in rows towards the mihrab, skirting, pilasters, beams, the teal script band
  bx('kicCarpet', hn, hs, G - 0.01, G + 0.018, ze, zw);
  fl(hn - 0.3, hs + 0.3, ze - 0.3, zw + 0.3, G + 0.018);
  for (const [a, c, d, e] of [
    [hn, hn + 0.03, ze, zw],
    [hs - 0.03, hs, ze, zw]
  ])
    for (const [z0, z1] of [
      [ze, K.B2 - 0.95],
      [K.B2 + 0.95, zw]
    ])
      bx('kTile', a, c, G, G + 0.12, z0, z1);
  const cols = [
    [MIH - 2.85, ZE + 5.9],
    [MIH + 2.85, ZE + 5.9],
    [MIH - 2.85, ZG],
    [MIH + 2.85, ZG]
  ];
  for (const [x, z] of cols) {
    S.cyl('kCol', 0.33, 0.33, H - G, x, G, z, 28);
    S.cyl('kTile', 0.385, 0.4, 0.15, x, G + 0.018, z, 16);
    E.sol.push([x - 0.31, x + 0.31, z - 0.31, z + 0.31, G, H]);
    bx('kGrey', x + 0.31, x + 0.345, G + 0.55, G + 0.66, z - 0.05, z + 0.05);
  }
  for (const [x] of cols.slice(0, 2)) bx('kHall', x - 0.2, x + 0.2, H - 0.5, H, ze, ZG);
  for (const z of [ZE + 5.9]) bx('kHall', hn, hs, H - 0.5, H, z - 0.2, z + 0.2);
  bx('kHall', hn, hs, H - 0.42, H, ZG - 0.16, ZG + 0.16);
  bx('kHall', hn, hs, H - 0.4, H, ze, ze + 0.35);
  for (const x of [hn, hs]) for (const z of [ZE + 7.4, ZG - 0.5]) bx('kHall', x < 0 ? x : x - 0.2, x < 0 ? x + 0.2 : x, G, H, z - 0.22, z + 0.22, true);
  for (const e of [-1, 1]) {
    bx('kHall', MIH + e * 2.95 - 0.32, MIH + e * 2.95 + 0.32, G, H, ze - 0.02, ze + 0.22, true);
  }
  const band = (k, f, u0, u1) => {
    f.box('kFrame', u0 - 0.04, u1 + 0.04, G + 2.74, G + 3.36, 0.0, 0.045);
    f.pic('kicBand', u0, u1, G + 2.78, G + 3.32, 0.05);
  };
  const wn = fr(hn, zw, hn, ze),
    wsF = fr(hs, ze, hs, zw),
    we = fr(hn, ze, hs, ze); // +w points into the room
  for (const z of [K.B1, K.B2]) {
    band(0, wn, zw - z - 1.65, zw - z + 1.65);
    band(0, wsF, z - ze - 1.65, z - ze + 1.65);
  }
  for (const e of [-1, 1]) band(0, we, MIH + e * K.EX - hn - 1.55, MIH + e * K.EX - hn + 1.55);
  for (const e of [-1, 1]) {
    const c = e < 0 ? fr(MIH - 2.55, ze, MIH - 2.55, ze - 0.9) : null;
  }
  bx('kDoorR', hn + 0.02, hn + 0.14, G + 1.2, G + 1.62, K.B2 + 1.35, K.B2 + 1.47);
  S.cyl('kGrey', 0.03, 0.03, 0.1, hn + 0.08, G + 1.62, K.B2 + 1.41, 8);
  // low shelves for the Qur'ans along the walls
  const shelf = (x0, x1, z0, z1) => {
    bx('kShelf', x0, x1, G, G + 0.46, z0, z1, true);
    const ax = x1 - x0 > z1 - z0,
      l = ax ? x1 - x0 : z1 - z0,
      n = Math.round(l / 0.6);
    for (let i = 0; i < n; i++) {
      const c = -l / 2 + ((i + 0.5) * l) / n,
        X = (x0 + x1) / 2,
        Z = (z0 + z1) / 2;
      for (const s of [-1, 1])
        ax
          ? bx('kFrame', X + c - l / n / 2 + 0.04, X + c + l / n / 2 - 0.04, G + 0.08, G + 0.38, s > 0 ? z1 : z0 - 0.006, s > 0 ? z1 + 0.006 : z0)
          : bx('kFrame', s > 0 ? x1 : x0 - 0.006, s > 0 ? x1 + 0.006 : x0, G + 0.08, G + 0.38, Z + c - l / n / 2 + 0.04, Z + c + l / n / 2 - 0.04);
    }
  };
  shelf(hn + 0.03, hn + 0.4, K.B1 - 2.4, K.B1 + 2.4);
  shelf(hs - 0.4, hs - 0.03, K.B1 - 2.4, K.B1 + 2.4);
  shelf(hn + 0.4, -5.75, zw - 0.4, zw - 0.03);
  shelf(0.35, hs - 0.4, zw - 0.4, zw - 0.03);
  shelf(hn + 0.03, hn + 0.4, K.B3 - 1.1, K.B3 + 0.9);
  // copies of the Quran on the low shelves, where the reader can be opened
  KIC.mushaf = [];
  const mushaf = (x, z, y, ax) => {
    KIC.mushaf.push([x, z, y > F2 ? F2 : G]);
    for (let i = 0; i < 14; i++) {
      if (i === 6 || i === 7) continue;
      const o = (i - 6.5) * 0.075,
        h = 0.2 + ((i * 7) % 3) * 0.015,
        X = ax ? x + o : x,
        Z = ax ? z : z + o;
      bx(i % 5 === 2 ? 'kDoorR' : 'kQuran', X - (ax ? 0.026 : 0.08), X + (ax ? 0.026 : 0.08), y, y + h, Z - (ax ? 0.08 : 0.026), Z + (ax ? 0.08 : 0.026));
      bx('kGold', X - (ax ? 0.027 : 0.081), X + (ax ? 0.027 : 0.081), y + h * 0.62, y + h * 0.7, Z - (ax ? 0.081 : 0.027), Z + (ax ? 0.081 : 0.027));
    }
  };
  mushaf(hn + 0.21, K.B1 + 1.2, G + 0.46);
  mushaf(hs - 0.21, K.B1 + 1.2, G + 0.46);
  mushaf(-6.6, zw - 0.21, G + 0.46, 1);
  mushaf(2.9, zw - 0.21, G + 0.46, 1);
  mushaf(-6.5, zi - 0.21, F2 + 0.44, 1);
  mushaf(0, zi - 0.21, F2 + 0.44, 1);
  // "A Brief Illustrated Guide to Understanding Islam" and the prayer booklet of Tenfold, standing with their covers to the room: [x, z, foot, way it faces]; read it in #guide
  KIC.guide = [];
  const guide = (x, z, y, ry, fy, cover = 'kicGuide') => {
    KIC.guide.push([x, z, fy]);
    const lean = g => g.rotateX(-0.14).rotateY(ry);
    S.put('kCream', lean(new THREE.BoxGeometry(0.18, 0.278, 0.022)), x, y + 0.139, z);
    S.put(cover, lean(new THREE.PlaneGeometry(0.18, 0.278).translate(0, 0, 0.0125)), x, y + 0.139, z);
  };
  for (const o of [0, 0.24, 0.48]) {
    const c = o > 0.4 ? 'kicSalah' : 'kicGuide';
    guide(hn + 0.24, K.B1 - 1.3 - o, G + 0.46, P / 2, G, c);
    guide(hs - 0.24, K.B1 - 1.3 - o, G + 0.46, -P / 2, G, c);
    guide(1.3 + o, zw - 0.24, G + 0.46, P, G, c);
    guide(1.1 + o, zi - 0.24, F2 + 0.44, P, F2, c);
    guide(-4.63, -13.2 - o, B + 1.12, P / 2, B, c);
    guide(-0.55, -11.2 - o, B + 1.12, -P / 2, B, c);
  }
  for (const [a, c] of [
    [-4.7, -13.32],
    [-0.62, -11.32]
  ])
    bx('kShelf', a, a + 0.14, B + 1.09, B + 1.12, c - 0.54, c + 0.3);
  // mihrab: teal and red script frame, white moulding, dark arabesque over the niche, a script band round the niche, the carved pulpit
  {
    const z = ze - 0.93,
      f = fr(MIH - 2.5, z, MIH + 2.5, z),
      t = 0.02;
    for (const u of [0.62, 4.38]) {
      f.box('kNavy', u - 0.22, u + 0.22, G, G + 6.05, 0, 0.05);
      f.pic('kicMihS', u - 0.18, u + 0.18, G + 0.08, G + 5.45, 0.055);
    }
    f.box('kNavy', 0.4, 4.6, G + 5.5, G + 6.05, 0, 0.055);
    f.pic('kicMihB', 0.43, 4.57, G + 5.53, G + 6.02, 0.06);
    f.box('kHall', 0.84, 1.1, G, G + 5.45, 0, 0.16);
    f.box('kHall', 3.9, 4.16, G, G + 5.45, 0, 0.16);
    f.box('kHall', 0.84, 4.16, G + 5.2, G + 5.46, 0, 0.16);
    const s = new THREE.Shape(),
      W = 1.4,
      y0 = G + 2.75,
      h2 = 2.45,
      R = 1.3;
    s.moveTo(-W, y0);
    s.lineTo(-W, y0 + h2);
    s.lineTo(W, y0 + h2);
    s.lineTo(W, y0);
    s.lineTo(R, y0);
    s.quadraticCurveTo(R, y0 + 1.86, 0, y0 + 1.86);
    s.quadraticCurveTo(-R, y0 + 1.86, -R, y0);
    s.closePath();
    const g = new THREE.ShapeGeometry(s, 20),
      u = g.attributes.uv;
    for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) + W) / 2 / W, (u.getY(i) - y0) / h2);
    f.put('kicMihA', g, 2.5, 0, 0.03);
    const cyl = (k, R0, a, c, y1, y2, rep = 1) => {
      const g = new THREE.CylinderGeometry(R0, R0, y2 - y1, 30, 1, true, a, c).toNonIndexed(),
        p = g.attributes.position,
        n = g.attributes.normal,
        uv = g.attributes.uv;
      for (const A of [p, n, uv]) {
        const s = A.itemSize,
          a2 = A.array;
        for (let i = 0; i < A.count; i += 3)
          for (let j = 0; j < s; j++) {
            const q = a2[(i + 1) * s + j];
            a2[(i + 1) * s + j] = a2[(i + 2) * s + j];
            a2[(i + 2) * s + j] = q;
          }
      }
      for (let i = 0; i < n.array.length; i++) n.array[i] *= -1;
      for (let i = 0; i < uv.count; i++) uv.setX(i, (1 - uv.getX(i)) * rep);
      S.put(k, g, MIH, (y1 + y2) / 2, ze - 1.18);
    };
    cyl('kHall', 1.4, P / 2, P, G, G + 5.1);
    cyl('kNicheB', 1.38, P * 0.62, P * 0.76, G + 2.05, G + 2.55);
    for (const e of [0, 1]) {
      const a = P * (e ? 1.38 : 0.62);
      for (let i = 0; i < 5; i++) {
        const b = a + (e ? 1 : -1) * 0.045;
        S.put('kDoorR', new THREE.BoxGeometry(0.1, 0.035, 0.02), MIH + Math.sin(b) * 1.37, G + 2.1 + i * 0.1, ze - 1.18 + Math.cos(b) * 1.37, b);
      }
    }
    bx('kHall', MIH - 1.4, MIH + 1.4, G + 5.0, G + 5.05, ze - 2.6, ze - 1);
    for (let i = 0; i < 9; i++) {
      const a = P * 1.0 + ((i + 0.5) / 9) * P;
      E.sol.push([MIH + Math.cos(a) * 1.5 - 0.2, MIH + Math.cos(a) * 1.5 + 0.2, ze - 1.18 + Math.sin(a) * 1.5 - 0.2, ze - 1.18 + Math.sin(a) * 1.5 + 0.2, G, H]);
    }
    fl(MIH - 2.7, MIH + 2.7, ZE - 2.6, ze, G + 0.01);
    bx('kMats', MIH - 0.5, MIH + 0.3, G + 0.005, G + 0.025, ze - 1.75, ze - 0.45);
    bx('kDoorR', MIH - 2.4, MIH - 0.5, G + 0.004, G + 0.02, ze - 0.8, ze - 0.05);
    const x0 = MIH + 0.75,
      z0 = ze - 0.95;
    K.minbar = { x: x0, z: z0 };
    bx('kPulp', x0, x0 + 1.15, G, G + 1.0, z0, z0 + 1.05, true);
    bx('kWood', x0 + 0.1, x0 + 1.05, G + 0.15, G + 0.85, z0 + 1.05, z0 + 1.07);
    for (let i = 0; i < 3; i++) bx('kPulp', x0 - 0.28 * (i + 1), x0 - 0.28 * i, G, G + 0.75 - i * 0.25, z0 + 0.1, z0 + 0.95, true);
    for (const a of [0.06, 1.09]) for (const c of [0.06, 0.99]) S.cyl('kPulp', 0.035, 0.035, 1.35, x0 + a, G + 1, z0 + c, 8);
    bx('kPulp', x0 - 0.06, x0 + 1.21, G + 2.3, G + 2.62, z0 - 0.04, z0 + 1.1);
    bx('kShelf', x0 + 0.02, x0 + 1.13, G + 2.1, G + 2.32, z0 + 1.0, z0 + 1.06);
    {
      const s = new THREE.Shape();
      s.moveTo(-0.66, 0);
      s.lineTo(-0.66, 0.07);
      s.quadraticCurveTo(-0.4, 0.09, -0.32, 0.2);
      s.quadraticCurveTo(0, 0.36, 0.32, 0.2);
      s.quadraticCurveTo(0.4, 0.09, 0.66, 0.07);
      s.lineTo(0.66, 0);
      s.closePath();
      S.put('kPulp', new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false, curveSegments: 10 }), x0 + 0.575, G + 2.62, z0 + 1.0);
      for (const e of [-1, 1]) {
        const b = new THREE.Shape();
        b.moveTo(0, 0);
        b.lineTo(e * 0.24, 0);
        b.quadraticCurveTo(e * 0.06, -0.05, 0, -0.26);
        b.closePath();
        S.put('kPulp', new THREE.ExtrudeGeometry(b, { depth: 0.04, bevelEnabled: false }), x0 + 0.575 - e * 0.48, G + 2.12, z0 + 0.99);
      }
      bx('kShelf', x0 + 0.38, x0 + 0.8, G + 1.72, G + 2.02, z0 + 0.03, z0 + 0.05);
      bx('kPlast', x0 + 0.41, x0 + 0.77, G + 1.75, G + 1.99, z0 + 0.05, z0 + 0.056);
    }
    for (let i = 0; i < 6; i++) S.cyl('kPulp', 0.022, 0.03, 0.62, x0 - 0.78 + i * 0.13, G + 0.22 + i * 0.12, z0 + 0.96, 7);
    S.put('kPulp', new THREE.BoxGeometry(1.0, 0.06, 0.07), x0 - 0.42, G + 1.15, z0 + 0.96, 0, 0, 0.74);
    bx('kPulp', x0 + 0.3, x0 + 0.9, G + 1.05, G + 1.1, z0 + 0.75, z0 + 1.02);
    bx('kBlack', MIH - 2.25, MIH - 1.85, G, G + 0.62, ze - 0.55, ze - 0.2, true);
    bx('kBrass', MIH + 2.72, MIH + 3.18, G + 2.1, G + 2.75, ze + 0.22, ze + 0.25);
    bx('kBlack', MIH + 2.77, MIH + 3.13, G + 2.16, G + 2.68, ze + 0.25, ze + 0.26);
    for (let i = 0; i < 6; i++) bx('kBulb', MIH + 2.98, MIH + 3.1, G + 2.2 + i * 0.08, G + 2.24 + i * 0.08, ze + 0.26, ze + 0.265);
  }
  // chandeliers: a great double ring under the dome, small rings in the corners; black fans on the columns and walls
  const ring = (x, y, z, R, n, drop) => {
    S.put('kBrass', new THREE.TorusGeometry(R, 0.05, 8, 36).scale(1, 1, 2.2), x, y, z, 0, P / 2);
    S.put('kBulb', new THREE.TorusGeometry(R - 0.04, 0.025, 6, 36), x, y - 0.08, z, 0, P / 2);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * P,
        X = x + Math.cos(a) * R,
        Z = z + Math.sin(a) * R;
      S.cyl('kBrass', 0.008, 0.008, 0.16, X, y - 0.26, Z, 5);
      S.put('kBulb', new THREE.SphereGeometry(0.055, 8, 6).scale(1, 1.35, 1), X, y - 0.33, Z);
      S.cyl('kBrass', 0.045, 0.02, 0.05, X, y - 0.27, Z, 8);
    }
  };
  const lampRing = (x, y, z, R, n, top) => {
    ring(x, y, z, R, n, 0.01);
    S.cyl('kBrass', 0.015, 0.015, top - y, x, y, z, 6);
    for (const a of [0, P / 2]) S.put('kBrass', new THREE.BoxGeometry(R * 2, 0.02, 0.02), x, y, z, a);
  };
  {
    // the great one hangs on a long chain from the top of the dome: a hub, chains spreading to a wide ring, and a small ring with a cluster of lamps inside
    const x = MIH,
      z = K.DZ,
      y = H - 1.75,
      hub = y + 1.35,
      bar = (k, a, b, q) => {
        const d = new THREE.Vector3().subVectors(b, a),
          l = d.length();
        S.put(
          k,
          new THREE.CylinderGeometry(q, q, l, 5).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())),
          (a.x + b.x) / 2,
          (a.y + b.y) / 2,
          (a.z + b.z) / 2
        );
      },
      v = (R, a, h) => new THREE.Vector3(x + Math.cos(a) * R, h, z + Math.sin(a) * R);
    ring(x, y, z, 1.35, 28, 0);
    ring(x, y - 0.16, z, 0.55, 14, 0);
    ring(x, y - 0.34, z, 0.28, 8, 0);
    S.cyl('kBrass', 0.012, 0.012, K.T + 3.2 - hub, x, hub, z, 6);
    S.cyl('kBrass', 0.15, 0.09, 0.16, x, hub, z, 14);
    S.cyl('kBrass', 0.07, 0.16, 0.1, x, hub + 0.16, z, 14);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * 2 * P;
      bar('kBrass', v(0.1, a, hub + 0.04), v(1.35, a, y + 0.1), 0.009);
      if (i % 2) bar('kBrass', v(0.06, a, hub), v(0.55, a, y - 0.08), 0.007);
      S.put('kBrass', new THREE.SphereGeometry(0.03, 8, 6), ...v(0.9, a, y + 0.1 + (hub - 0.06 - y) * 0.36).toArray());
    }
  }
  for (const x of [MIH - 5.3, MIH + 5.3]) for (const z of [K.B1 + 0.4, K.B2 - 0.2]) lampRing(x, H - 1.45, z, 0.32, 7, H);
  lampRing(MIH, H - 1.4, ZE + 3, 0.32, 7, H);
  const fan = (x, y, z, ry) => {
    const at = g => g.rotateX(0.22).rotateY(ry);
    for (const r of [0.36, 0.24, 0.12]) S.put('kFan', at(new THREE.TorusGeometry(r, 0.008, 5, 22)), x, y, z);
    for (let k = 0; k < 9; k++) S.put('kFan', at(new THREE.BoxGeometry(0.72, 0.006, 0.006).rotateZ((k * P) / 9)), x, y, z);
    for (let k = 0; k < 3; k++) S.put('kFan', at(new THREE.BoxGeometry(0.3, 0.1, 0.008).translate(0.17, 0, -0.05).rotateZ(k * 2.094)), x, y, z);
    S.put('kFan', at(new THREE.CylinderGeometry(0.08, 0.08, 0.2, 10).rotateX(P / 2).translate(0, 0, -0.14)), x, y, z);
  };
  for (const [x, z] of cols)
    for (const e of [-1, 1]) {
      fan(x + e * 0.72, G + 2.55, z, (e * P) / 2);
      S.put('kFan', new THREE.BoxGeometry(0.4, 0.04, 0.04), x + e * 0.45, G + 2.5, z);
    }
  for (const e of [-1, 1]) {
    fan(MIH + e * 3.0, G + 2.6, ze + 0.72, 0);
    fan(e < 0 ? hn + 0.6 : hs - 0.6, G + 2.6, ZE + 7.4, (-e * P) / 2);
  }
  // ---- ladies' gallery: deep white beam, clear glass above it from wall to wall, a row of dark top-hung windows tilted open over that
  {
    const y0 = F2 - 0.55,
      y1 = F2 + 0.62,
      y2 = F2 + 2.05;
    bx('kHall', hn, hs, y0, y1, ZG - 0.12, ZG + 0.1);
    E.sol.push([hn, hs, ZG - 0.12, ZG + 0.1, y0, H]);
    const xs = [hn, cols[2][0], cols[3][0], hs];
    for (let i = 0; i < 3; i++) {
      const a = xs[i] + (i ? 0.33 : 0),
        c = xs[i + 1] - (i < 2 ? 0.33 : 0),
        n = i === 1 ? 4 : 3;
      bx('kClear', a, c, y1, y2, ZG - 0.02, ZG + 0.01);
      for (let k = 0; k <= n; k++) {
        const x = a + ((c - a) * k) / n;
        bx('kFrame', x - 0.035, x + 0.035, k === 0 || k === n ? y1 : y2 - 0.05, H - 0.42, ZG - 0.06, ZG + 0.04);
        if (k && k < n) bx('kGrey', x - 0.006, x + 0.006, y1, y2, ZG - 0.025, ZG + 0.015);
        if (k < n) {
          const w = (c - a) / n - 0.1,
            h2 = H - 0.5 - y2,
            m = x + (c - a) / n / 2;
          for (const [w1, h1, o] of [
            [w, 0.05, 0],
            [w, 0.05, -h2 + 0.05]
          ])
            S.put('kFrame', new THREE.BoxGeometry(w1, h1, 0.05).translate(0, o, 0), m, H - 0.46, ZG - 0.05, 0, 0.5);
          for (const s of [-1, 1]) S.put('kFrame', new THREE.BoxGeometry(0.05, h2, 0.05).translate((s * w) / 2, -h2 / 2, 0), m, H - 0.46, ZG - 0.05, 0, 0.5);
          S.put('kClear', new THREE.BoxGeometry(w, h2, 0.012).translate(0, -h2 / 2, 0), m, H - 0.46, ZG - 0.05, 0, 0.5);
        }
      }
      for (const y of [y1, y2]) bx('kFrame', a, c, y - 0.025, y + 0.035, ZG - 0.05, ZG + 0.03);
    }
    S.put('kBlack', new THREE.CylinderGeometry(0.2, 0.2, 0.05, 24).rotateX(P / 2), MIH + 1.4, F2 + 0.1, ZG - 0.14);
    S.put('kBulb', new THREE.CircleGeometry(0.17, 24), MIH + 1.4, F2 + 0.1, ZG - 0.17, P);
    for (const x of [MIH - 2.85, MIH + 2.85]) bx('kHall', x - 0.16, x + 0.16, F2 - 0.5, F2 - 0.2, ZG, ZW - 0.3);
    for (const x of [-8.2, -2.7, 2.7]) for (const z of [-2.2, -0.7]) S.cyl('kBulb', 0.13, 0.13, 0.04, x, F2 - 0.25, z, 14);
    // the room itself: one connected carpet from the glass to the front windows, and over the south end of the foyer
    bx('kicCarpet', hn, hs, F2, F2 + 0.014, ZG + 0.1, zi);
    {
      const s = new THREE.Shape(),
        X = K.DWX + 0.02;
      [
        [hs, zi],
        [X, zi],
        [X, K.CZ1],
        [hs + 0.2, K.CZ0 + 0.1],
        [hs, K.CZ0 + 0.1]
      ].forEach(([x, z], i) => s[i ? 'lineTo' : 'moveTo'](x, -z));
      s.closePath();
      const g = new THREE.ShapeGeometry(s),
        q = g.attributes.uv,
        m = M.kicCarpet.tile || [1, 1];
      for (let i = 0; i < q.count; i++) q.setXY(i, (q.getX(i) - hn) / m[0], (q.getY(i) + zi) / m[1]);
      S.put('kicCarpet', g, 0, F2 + 0.014, 0, 0, -P / 2);
    }
    fl(hn - 0.3, hs + 0.3, ZG, zi + 0.1, F2 + 0.014);
    fl(hs, K.DWX, ZW, zi + 0.1, F2 + 0.014);
    for (const z of [ZW, 2.6]) bx('kHall', hn, z > 1 ? K.DWX : K.DWX - 0.35, H - 0.35, H, z - 0.15, z + 0.15);
    for (const x of [-7.6, -2.7, 2.2, 5.2])
      for (const z of [-1.5, 3.2]) {
        if (x > 5 && z < 0) continue;
        S.cyl('kCeil', 0.03, 0.03, 0.4, x, H - 0.4, z, 6);
        S.cyl('kCeil', 0.11, 0.14, 0.14, x, H - 0.5, z, 14);
        for (let k = 0; k < 3; k++) S.put('kCeil', new THREE.BoxGeometry(0.62, 0.015, 0.13).translate(0.42, 0, 0), x, H - 0.45, z, k * 2.094 + x);
        S.cyl('kBulb', 0.13, 0.13, 0.04, x + 1.3, H - 0.05, z, 14);
      }
    for (const x of [MIH - 2.85, MIH + 2.85]) {
      S.cyl('kCol', 0.3, 0.3, H - F2 - 0.1, x, F2, ZW + 0.2, 28);
      S.cyl('kTile', 0.34, 0.35, 0.1, x, F2 + 0.014, ZW + 0.2, 20);
      E.sol.push([x - 0.29, x + 0.29, ZW - 0.09, ZW + 0.49, F2, H]);
    }
    const sh = (x0, x1, z0, z1) => {
      bx('kShelf', x0, x1, F2, F2 + 0.44, z0, z1, true);
    };
    sh(-7.6, -5.4, zi - 0.4, zi - 0.03);
    sh(-1.6, 1.6, zi - 0.4, zi - 0.03);
    sh(hn + 0.03, hn + 0.4, -2.9, -2.3);
  }
  // ---- stairs at the south-east: two flights and a pebble landing for every storey, white hexagon rails
  {
    const xa = SX + 0.02,
      xb = 9.79,
      xc = 9.93,
      xd = K.WX0 - 0.14,
      z0 = ST,
      z1 = ST - 2.7,
      ze2 = MZ + 0.3,
      n = 10;
    const flight = (x0, x1, za, zb, ya, yb) => {
        const rise = (yb - ya) / n,
          dir = Math.sign(zb - za),
          run = Math.abs(zb - za) / n;
        for (let i = 0; i < n; i++) {
          const y = ya + (i + 1) * rise,
            a = za + dir * i * run,
            c = a + dir * run;
          bx('kPeb', x0, x1, y - 0.03, y, Math.min(a, c), Math.max(a, c));
          bx('kLobby', x0, x1, y - rise - 0.14, y - 0.03, Math.min(a, c), Math.max(a, c));
          bx('kTile', x0, x1, y - 0.034, y + 0.004, Math.min(a, a + dir * 0.07), Math.max(a, a + dir * 0.07));
        }
        E.fl.push([x0 - 0.06, x1 + 0.06, Math.min(za, zb), Math.max(za, zb), dir > 0 ? ya : yb, dir > 0 ? yb : ya, 2]);
      },
      land = y => {
        bx('kLobby', xa, xd, y - 0.2, y - 0.012, ze2, z1);
        bx('kTile', xa, xd, y - 0.012, y, ze2, z1);
        bx('kPeb', xa + 0.3, xd - 0.3, y, y + 0.006, ze2 + 0.3, z1 - 0.35);
        fl(xa - 0.06, xd + 0.06, ze2, z1 + 0.02, y);
        E.cam.push([xa, xd, ze2, z1, y - 0.2, y]);
      };
    {
      const k = 'bs_kBroS';
      if (!M[k])
        paintSign('kBroS', 512, 128, (g, w, h) => {
          g.fillStyle = '#f4f4f0';
          g.fillRect(0, 0, w, h);
          g.fillStyle = '#23303a';
          g.font = '800 90px Archivo,Arial';
          g.fillText('‹', 50, 58);
          g.fillRect(94, 18, 4, 92);
          g.font = '800 38px Archivo,Arial';
          g.fillText("BROTHERS' WASHROOM", 304, 42);
          g.fillText('& ABLUTION AREA', 304, 90);
        });
      S.put(k, new THREE.PlaneGeometry(0.6, 0.15), 9.86, B + 1.75 + 1.28, ze2 + 0.012, 0);
    }
    const m1 = G + 1.75,
      m0 = B + 1.75;
    flight(xa, xb, z0, z1, G, m1);
    land(m1);
    flight(xc, xd, z1, z0, m1, F2);
    flight(xc, xd, z0, z1, G, m0);
    land(m0);
    flight(xa, xb, z1, z0, m0, B);
    kicRail(S, xb + 0.04, G + 0.1, z0, xb + 0.04, m1, z1);
    kicRail(S, xc - 0.04, m1, z1, xc - 0.04, F2, z0);
    kicRail(S, xc - 0.04, G - 0.05, z0, xc - 0.04, m0, z1);
    kicRail(S, xb + 0.04, m0, z1, xb + 0.04, B, z0);
    kicRail(S, xa, F2, z0 + 0.02, xb + 0.04, F2, z0 + 0.02);
    E.sol.push([xa - 0.1, xa + 0.04, -10.9, z0, F2, F2 + 1.1]);
    bx('kLobby', xa - 0.1, xa, F2 - 0.3, F2 + 1.0, -10.9, z0);
    for (const x of [[xa, xd]]) {
      bx('kHall', x[0] - 0.02, x[0], m0 - 0.1, H, ze2, z1 + 0.1);
    }
  }
  // ---- washrooms of all three floors, and the basement
  const door = (x, z, ry, y, W = 0.84, k = 'kDoorR', h = 2.08) => S.put(k, new THREE.BoxGeometry(W, h, 0.05), x, y + h / 2, z, ry),
    plate = (txt, x, y, z, ry, w = 0.42) => {
      const k = 'kP' + txt.replace(/\W/g, '');
      if (!M['bs_' + k])
        paintSign(k, 256, 90, (g, a, c) => {
          g.fillStyle = '#eef0ee';
          g.fillRect(0, 0, a, c);
          g.fillStyle = '#23303a';
          let s = 40;
          do {
            g.font = `700 ${s}px Archivo,Arial`;
            s -= 2;
          } while (g.measureText(txt).width > a - 24);
          g.fillText(txt, a / 2, c / 2 + 2);
        });
      S.put('bs_' + k, new THREE.PlaneGeometry(w, w * 0.35), x, y, z, ry);
    };
  const x0 = K.WX0,
    x1 = K.XW - 0.32,
    { ZA, ZR, ZQ, XQ } = K;
  // the same on every floor (y: floor, h: ceiling, who: BROTHERS' or SISTERS'), in the order from the stairs: storage room, washroom, ablution room
  const frame = (f, u0, u1, y, w0 = -0.03, w1 = 0.15) => {
    for (const s of [u0, u1]) f.box('kDoorR', s - 0.06, s + 0.06, y, y + 2.16, w0, w1);
    f.box('kDoorR', u0, u1, y + 2.1, y + 2.18, w0, w1);
  };
  const block = (y, h, who, zEnd) => {
    const xe = K.XW - 0.3,
      wall = (a, b, c, d, t, holes) => {
        const f = fr(a, b, c, d);
        f.wall('kHall', t, y, h, holes);
        return f;
      };
    const w0 = XQ + 0.12,
      zB = ZS + 0.3,
      zs = ZR - 2.1,
      st = wall(x0, ZR - 0.1, w0, ZR - 0.1, 0.1, [[0.14, 0.89, y, y + 2.1]]);
    frame(st, 0.14, 0.89, y, -0.02, 0.13);
    const bk = wall(XQ + 0.12, ZR, XQ + 0.12, ZQ, 0.12, [[0.12, 0.88, y, y + 2.1]]);
    frame(bk, 0.12, 0.88, y);
    wall(x0, ZQ, xe, ZQ, 0.12, []);
    wall(w0, zs, w0, ZR, 0.12, []);
    wall(x0, zs, w0, zs, 0.12, []);
    bx('kTile', K.WX0 - 0.12, XQ + 0.12, y + 0.003, y + 0.019, ZR, ZQ);
    frame(fr(K.WX0, ST, K.WX0, zEnd), K.ZD - ST, K.ZD - ST + 0.9, y);
    // storage room: a slim cubicle no wider than its door: louvred door standing open, broken-tile floor, a pale rack at the end, old boards against the wall
    bx('kCrazy', x0, XQ, y + 0.004, y + 0.018, zs + 0.12, ZR);
    door(x0 + 0.16, ZR - 0.1 - 0.38, P / 2, y, 0.72, 'kDoorL');
    plate('RESTRICTED ACCESS', x0 + 0.19, y + 1.95, ZR - 0.48, P / 2, 0.4);
    for (const x of [x0 + 0.18, XQ - 0.32]) bx('kCream', x, x + 0.04, y, y + 1.6, zs + 0.4, zs + 0.44);
    for (let i = 0; i < 4; i++) bx('kCream', x0 + 0.18, XQ - 0.28, y + 0.3 + i * 0.42, y + 0.34 + i * 0.42, zs + 0.14, zs + 0.44);
    E.sol.push([x0, XQ, zs, zs + 0.45, y, y + 1.6]);
    for (let i = 0; i < 2; i++)
      S.put(i ? 'kWood' : 'kDoor', new THREE.BoxGeometry(0.03, 1.25 - i * 0.45, 0.5), XQ - 0.12 - i * 0.07, y + 0.62 - i * 0.22, zs + 0.85 + i * 0.22, 0, 0, -0.1);
    // washroom: it runs on past the storage cubicle and round behind it; aisle, four cubicles along the outside, two basins under the window. Inside there are no photographs, so the fittings are ESTIMATED
    {
      const cx = x1 - 1.1,
        n = 4,
        cw = (ZQ - 0.04 - zB) / n,
        tl = (a, b, c, d, h) => bx('kWallT', a, b, y, y + h, c, d);
      bx('kWash', w0, x1, y + 0.004, y + 0.02, zB, ZQ);
      bx('kWash', x0, w0, y + 0.004, y + 0.02, zB, zs);
      tl(x1 - 0.02, x1, zB, ZQ, 1.72);
      tl(x0, x1, zB, zB + 0.015, 1.72);
      tl(w0, x1, ZQ - 0.015, ZQ, 2.15);
      tl(w0, w0 + 0.015, zs, ZR, 2.15);
      tl(x0, w0, zs - 0.015, zs, 2.15);
      bx('kHall', x0, x0 + 0.09, y, h, zB, zs);
      tl(x0, x0 + 0.105, zB, zs, 2.15);
      for (let i = 0; i < n; i++) {
        const a = zB + i * cw,
          b = a + cw,
          m = (a + b) / 2,
          open = i === 1;
        if (i) bx('kWallT', cx, x1, y, y + 2.05, a - 0.03, a + 0.03, true);
        for (const [c, d] of [
          [a, m - 0.33],
          [m + 0.33, b]
        ])
          bx('kWallT', cx - 0.03, cx + 0.03, y, y + 2.05, c, d, true);
        if (open) door(cx + 0.33, m + 0.3, 0, y + 0.08, 0.62, 'kDoorR', 1.9);
        else {
          door(cx, m, P / 2, y + 0.08, 0.64, 'kDoorR', 1.9);
          E.sol.push([cx - 0.04, cx + 0.04, a, b, y, y + 2]);
        }
        bx('steel', cx - 0.045, cx - 0.03, y + 1.0, y + 1.04, m - 0.28, m - 0.2);
        bx('kWhite', x1 - 0.22, x1 - 0.03, y + 0.4, y + 0.8, m - 0.2, m + 0.2);
        S.cyl('kWhite', 0.2, 0.13, 0.4, x1 - 0.42, y + 0.02, m, 18);
      }
      for (const x of [x0 + 0.4, x0 + 1.0]) {
        bx('kWhite', x - 0.22, x + 0.22, y + 0.74, y + 0.86, zB + 0.02, zB + 0.4);
        S.cyl('kWhite', 0.07, 0.09, 0.74, x, y, zB + 0.18, 12);
        bx('steel', x - 0.015, x + 0.015, y + 0.86, y + 1.0, zB + 0.05, zB + 0.08);
        bx('steel', x - 0.012, x + 0.012, y + 0.98, y + 1.0, zB + 0.05, zB + 0.18);
      }
      E.sol.push([x0, x0 + 1.25, zB, zB + 0.4, y, y + 0.9]);
      door(w0 + 0.4, ZQ - 0.07, 0, y, 0.74);
    }
    S.cyl('kBulb', 0.13, 0.13, 0.04, w0 + 0.45, Math.min(h, y + 3.3) - 0.06, zs + 0.4, 14);
    for (const x of [x0 + 0.6, w0 + 0.45]) S.cyl('kBulb', 0.13, 0.13, 0.04, x, Math.min(h, y + 3.3) - 0.06, (ZR + ZQ) / 2, 14);
    door(x0 + 0.45, K.ZD + 0.06, 0, y, 0.84);
    plate(who + ' WASHROOM', XQ - 0.035, y + 2.32, (ZR + ZQ) / 2, -P / 2, 0.5);
    plate(who + ' ABLUTION AREA', K.WX0 - 0.135, y + 2.32, K.ZD + 0.45, -P / 2, 0.5);
    ablution(y, zEnd, h);
  };
  // ablution room as in the photographs: seats with a lowered step and a tap between them along three walls, a mirror and a rail beside the door
  // a tap as in the photographs: round plate on the wall, pipe, bent mouth and a small turning handle
  const tapAt = (f, u, y) => {
    const c = (r, l, v, w, rx = 0, r2 = r) => f.put('kChrome', new THREE.CylinderGeometry(r, r2, l, 16), u, y + v, w, 0, rx);
    c(0.034, 0.012, 0.87, 0.026, P / 2);
    c(0.014, 0.1, 0.87, 0.08, P / 2);
    S.put('kChrome', new THREE.SphereGeometry(0.0165, 14, 10), ...(([a, b]) => [a, y + 0.868, b])(f.at(u, 0.135)));
    c(0.0125, 0.062, 0.846, 0.152, -0.55, 0.014);
    c(0.008, 0.035, 0.895, 0.07);
    f.put('kChrome', new THREE.BoxGeometry(0.046, 0.008, 0.012), u, y + 0.914, 0.07);
  };
  const ablution = (y, z1, h) => {
    const fem = y > 3;
    const z0 = ZQ + 0.12,
      Lx = x1 - x0,
      Lz = z1 - z0,
      dz = K.ZD + 0.95,
      tile = (f, a, b, h) => f.box('kWallT', a, b, y, y + h, 0, 0.02);
    bx('kWash', x0, x1, y + 0.004, y + 0.02, z0, z1);
    const row = (f, a, b, n) => {
      const g = 0.36,
        w = (b - a - n * g) / (n + 1);
      f.box('kWash', a, b, y, y + 0.2, 0.02, 0.62);
      f.hard(a, b, y, y + 0.5, 0, 0.6);
      for (let i = 0; i <= n; i++) f.box('kWash', a + i * (w + g), a + i * (w + g) + w, y + 0.2, y + 0.5, 0.02, 0.62);
      for (let i = 0; i < n; i++) {
        const u = a + w + i * (w + g) + g / 2;
        tapAt(f, u, y);
        const [X, Z] = f.at(u, 0.165),
          [sx, sz] = f.at(u + g / 2 + w * 0.5, 0.37),
          [ox, oz] = f.at(u, 0.8),
          [gx, gz] = f.at(u, 0.37),
          W = KIC.S.w,
          A = W(X, Z),
          B = W(sx, sz),
          O = W(ox, oz),
          D = W(gx, gz);
        KIC.taps.push({
          x: A[0],
          z: A[1],
          y: y + 0.81,
          sx: B[0],
          sz: B[1],
          sy: y + 0.09,
          top: y + 0.5,
          fl: y,
          fy: y + 0.2,
          ox: O[0],
          oz: O[1],
          yaw: Math.atan2(D[0] - B[0], D[1] - B[1]),
          fem
        });
      }
    };
    const far = fr(x1, z0, x1, z1),
      right = fr(x1, z1, x0, z1),
      left = fr(x0, z0, x1, z0),
      near = fr(x0, z1, x0, z0);
    tile(far, 0, Lz, 1.72);
    tile(right, 0, Lx, 2.15);
    tile(left, 0, Lx, 2.15);
    tile(near, 0, z1 - dz, 2.15);
    tile(near, z1 - K.ZD + 0.05, Lz, 2.15);
    row(far, 0, Lz, Lz > 3 ? 4 : 3);
    row(right, 0.62, Lx - 0.02, 3);
    row(left, 1.35, Lx - 0.62, 1);
    left.box('kWash', 0.95, 1.35, y, y + 0.2, 0.02, 0.62);
    const c = Math.min(1.3, z1 - dz - 0.67),
      w = 0.55;
    near.box('kDoorR', c - w - 0.05, c + w + 0.05, y + 1.0, y + 2.0, 0.02, 0.04);
    near.box('steel', c - 0.45, c + 0.45, y + 0.83, y + 0.86, 0.07, 0.1);
    for (const e of [-0.44, 0.44]) near.box('steel', c + e - 0.02, c + e + 0.02, y + 0.825, y + 0.865, 0.02, 0.1);
    near.box('blue', c + 0.2, c + 0.36, y + 0.6, y + 0.87, 0.06, 0.11);
    {
      const [mx0, mz0] = near.at(c, 0.044),
        m = new THREE.Mesh(new THREE.PlaneGeometry(2 * w, 0.9), kicMirrors.mat());
      m.position.set(mx0, y + 1.5, mz0);
      m.rotation.y = near.ry;
      E.extra.push(m);
      kicMirrors.list.push(m);
    }
    S.cyl('steel', 0.07, 0.07, 0.012, x1 - 0.95, y + 0.02, z0 + Lz * 0.6, 14);
    S.cyl('kBulb', 0.13, 0.13, 0.04, (x0 + x1) / 2, Math.min(h, y + 3.3) - 0.06, (z0 + z1) / 2, 14);
  };
  kicMirrors.list.length = 0;
  KIC.taps = [];
  M.kChrome || solid('kChrome', 0xb3b0ab, { roughness: 0.3, metalness: 0 });
  block(G, F2 - 0.2, "BROTHERS'", ZA);
  block(F2, H, "SISTERS'", ZA);
  {
    // basement: gated lobby, tiled corridor with offices on the garden side, library and conference room
    const y = B,
      top = G - 0.3,
      h = top,
      wl = (a, c, d, e, holes = [], k = 'kHall', t = 0.12) => {
        const f = fr(a, c, d, e);
        f.wall(
          k,
          t,
          y,
          h,
          holes.map(q => [q[0], q[1], y + q[2], y + q[3]])
        );
        return f;
      },
      xN = XN + 0.3,
      zN = BW - 0.12,
      cz0 = -9.75,
      cz1 = -8.15;
    fl(HN, HS, ZE, BW, y + 0.012);
    fl(XN, HN, ZB, BW, y + 0.012);
    fl(HS, XS, -11, BW, y + 0.012);
    fl(K.WX0, K.XW - 0.3, ZS + 0.3, ZA, y + 0.012);
    bx('kTile', hn, hs, y - 0.1, y + 0.012, ze, BW);
    bx('kTile', xN, hn, y - 0.1, y + 0.012, ZB + 0.1, BW);
    bx('kPeb', hs, SX, y - 0.1, y + 0.012, -9.6, Z3);
    bx('kPeb', SX, K.WX0, y - 0.1, y + 0.0121, MZ + 0.3, Z3);
    bx('kCeil', K.WX0, K.XW - 0.3, h, h + 0.03, ZS + 0.3, ZA);
    bx('kCeil', hn - 0.05, hs + 0.05, h, h + 0.03, ze, BW);
    bx('kCeil', XN + 0.3, hn, h, h + 0.03, ZB + 0.1, BW);
    bx('kCeil', hs, K.WX0, h - 0.02, h + 0.03, ST + 0.05, Z3);
    bx('kCeil', hs, SX, h, h + 0.03, -10.8, ST + 0.05); // ceiling
    wl(HS - 0.06, zN, xN, zN);
    wl(HN + 0.3, ZB, HN + 0.3, BW, [[0.6, 2.4, 0, 2.3]]);
    // corridor walls: north side of the way in from the lobby at x = HS
    const D = (f, u, w, name, dbl) => {
      for (const s of [u - w / 2, u + w / 2]) f.box('kDoorR', s - 0.06, s + 0.06, y, y + 2.16, -0.03, 0.15);
      f.box('kDoorR', u - w / 2, u + w / 2, y + 2.1, y + 2.18, -0.03, 0.15);
    };
    // seen from the gate: on the right the Imam's office, GMSA office, a notice, the fire extinguisher, a pier and the library in the far corner; the conference room straight ahead; on the left windows and one office
    const leaf = (x0, z0, x1, z1, ry, txt) => {
      const x = (x0 + x1) / 2,
        z = (z0 + z1) / 2,
        W = Math.hypot(x1 - x0, z1 - z0),
        nx = Math.sin(ry),
        nz = Math.cos(ry);
      door(x, z, ry, y, W);
      E.sol.push([Math.min(x0, x1) - 0.03, Math.max(x0, x1) + 0.03, Math.min(z0, z1) - 0.03, Math.max(z0, z1) + 0.03, y, y + 2.1]);
      for (const s of [1, -1]) plate(txt, x + nx * 0.03 * s, y + 1.55, z + nz * 0.03 * s, ry + (s < 0 ? P : 0), 0.36);
    }; // a closed half of a double door, name on it
    const E1 = wl(4.8, cz0 - 0.12, -5.2, cz0 - 0.12, [
      [0.75, 1.65, 0, 2.1],
      [2.9, 3.8, 0, 2.1],
      [8.2, 9.8, 0, 2.15]
    ]);
    D(E1, 1.2, 0.9);
    D(E1, 3.35, 0.9);
    D(E1, 9, 1.6);
    for (const [t, u, hx] of [
      ["IMAM'S OFFICE", 1.2, 4.05],
      ['GMSA OFFICE', 3.35, 1.9]
    ]) {
      plate(t, 4.8 - u, y + 2.32, cz0 - 0.02, 0, 0.8);
      for (const e of [-1, 1]) plate(t, hx + e * 0.032, y + 1.6, cz0 - 0.55, (e * P) / 2, 0.6);
    }
    /* each name above its own door and on the door itself */ door(4.05, cz0 - 0.55, P / 2, y);
    door(1.9, cz0 - 0.55, P / 2, y);
    wl(2.4, ze, 2.4, cz0 - 0.1);
    wl(0, ze, 0, cz0 - 0.1);
    leaf(-4.2, cz0 - 0.06, -3.4, cz0 - 0.06, 0, 'LIBRARY');
    door(-4.98, cz0 - 0.5, P / 2, y, 0.8);
    bx('kHall', -0.4, -0.1, y, h, cz0 - 0.1, cz0 + 0.16, true);
    bx('kHall', -0.4, -0.1, h - 0.32, h, cz0, cz1);
    const W1 = wl(-5.2, cz1, 4.8, cz1, [
      [0.35, 1.85, 0.75, 2.4],
      [2.35, 3.85, 0.75, 2.4],
      [4.5, 5.4, 0, 2.1],
      [6, 7.5, 0.75, 2.4],
      [8, 9.5, 0.75, 2.4]
    ]);
    for (const u of [0.35, 2.35, 6, 8]) W1.win(u, u + 1.5, y + 0.75, y + 2.4, 0.06, { tr: [0.3] });
    D(W1, 4.95, 0.9);
    plate("MUEZZIN'S OFFICE", -0.25, y + 2.32, cz1 - 0.1, P, 0.8);
    door(-0.7, cz1 + 0.55, P / 2, y);
    wl(-1.05, cz1 + 0.1, -1.05, zN, [[2.6, 3.8, 0, 2.2]]);
    const N1 = wl(-5.2, ze, -5.2, cz1, [[5.4, 6.9, 0, 2.15]]);
    D(N1, 6.15, 1.5);
    wl(-5.2, cz1, -5.2, zN);
    wl(hn, cz1 + 0.02, -5.2, cz1 + 0.02, [[1.6, 2.6, 0, 2.1]]);
    leaf(-5.26, ze + 5.4, -5.26, ze + 6.15, P / 2, 'CONFERENCE ROOM');
    door(-5.65, ze + 6.88, 0, y, 0.75);
    // the hall's south wall down here: the way in, and dark windows on the gated lobby
    const S1 = fr(HS - 0.3, BW, HS - 0.3, -9.9);
    S1.wall(['kHall', 'kHall'], 0.3, y, h, [
      [cz1 * -1 + BW, cz0 * -1 + BW, y, y + 2.6],
      [1.0, 2.6, y + 0.75, y + 2.5],
      [4.0, 5.6, y + 0.75, y + 2.5]
    ]);
    for (const u of [1.0, 4.0]) S1.win(u, u + 1.6, y + 0.75, y + 2.5, 0.15, { tr: [0.3] });
    const W0 = K.WX0,
      zb = ZA;
    wl(HS, Z3, XS, Z3);
    const wd = fr(W0, ST, W0, zb);
    wd.wall(['kHall', 'kHall'], 0.12, y, h, [
      [ZR - ST, ZQ - ST, y, y + 2.75],
      [K.ZD - ST, K.ZD - ST + 0.9, y, y + 2.1]
    ]);
    block(y + 0.01, h, "BROTHERS'", zb);
    wl(SX, -10.9, SX, ST - 0.05); // foot of the stairs beside the gate
    for (let i = 0; i < 16; i++) {
      const r = 0.1 + hS(i, 4) * 0.04,
        l = 1.0 + hS(i, 7) * 0.3,
        x = HS + 0.22 + (i % 4) * 0.2;
      S.put(
        i % 5 < 3 ? 'kMatG' : 'kMats',
        new THREE.CylinderGeometry(r, r, l, 12),
        x,
        y + l / 2 - 0.01,
        Z3 - 0.25 - Math.floor(i / 4) * 0.24,
        i * 0.9,
        -0.2,
        (hS(i, 2) - 0.5) * 0.3
      );
    }
    E.sol.push([HS + 0.1, HS + 1, Z3 - 1.2, Z3 - 0.1, y, y + 1.2]);
    S.cyl('kDoorR', 0.07, 0.07, 0.4, 0.15, y + 1.05, cz0 - 0.02, 12);
    bx('kPlate', 0.4, 0.75, y + 1.15, y + 1.65, cz0 - 0.11, cz0 - 0.095);
    // furniture: desks, shelves, long table, reading tables; photographs show only the doors, so these are guesses
    const desk = (x, z, r2) => {
      E.box('woodT', x, y + 0.72, z, 1.6, 0.05, 0.75);
      E.box('woodT', x, y, z, 1.4, 0.72, 0.06);
      E.sol.push([x - 0.8, x + 0.8, z - 0.37, z + 0.37, y, y + 0.75]);
      E.box('dark', x + 0.2, y + 0.77, z, 0.5, 0.34, 0.05);
      E.chair(x, y, z - 0.65, 0, '#22262c');
      for (const s of [-0.5, 0.5]) E.chair(x + s, y, z + 0.8, P, '#3a1213');
    };
    desk(3.9, -12.7);
    desk(1.55, -12.7);
    desk(3.4, -5.2);
    for (const z of [-11.4, -13.8]) E.box('books', -0.3, y, z, 0.4, 2, 2.2, true);
    E.box('books', -4.9, y, -13.7, 0.4, 2, 2.2, true);
    E.box('woodT', -7.85, y + 0.72, -11.9, 1.4, 0.06, 4.6);
    E.box('woodT', -7.85, y, -11.9, 0.3, 0.72, 3.6);
    E.sol.push([-8.55, -7.15, -14.2, -9.6, y, y + 0.78]);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) E.chair(-7.85 + s * 1.05, y, -13.8 + i * 0.76, (-s * P) / 2, '#22262c');
    E.box('board', -5.38, y + 1, -12.4, 0.04, 1.2, 2.4);
    for (const z of [-11.6, -13.8]) {
      E.box('woodT', -2.6, y + 0.72, z, 1.8, 0.05, 0.8);
      E.box('woodT', -2.6, y, z, 0.2, 0.72, 0.5);
      E.sol.push([-3.5, -1.7, z - 0.4, z + 0.4, y, y + 0.77]);
      for (const s of [-1, 1]) for (const o of [-0.45, 0.45]) E.chair(-2.6 + o, y, z + s * 0.7, s > 0 ? P : 0, '#3a1213');
    }
    E.box('books', -3.1, y, zN - 0.3, 1.4, 2.1, 0.4, true);
    for (let i = 0; i < 3; i++) E.box('books', -10 + i * 1.45, y, zN - 0.3, 1.35, 2.1, 0.4, true);
    for (const [x, z] of [
      [-2, -8.95],
      [2, -8.95],
      [6.8, -8.8],
      [10, -7],
      [6.8, -6.2],
      [2.5, -12.5],
      [-2.6, -12.5],
      [-7.8, -11.5],
      [-2, -4.6],
      [3.4, -4.6],
      [-8, -4.5]
    ])
      S.cyl('kBulb', 0.16, 0.16, 0.05, x, h - 0.06, z, 14);
  }
  // ---- people: a reading circle, rows facing the mihrab, readers along the walls, sisters upstairs
  reciters.length = 0;
  K.reading = [];
  const add = (x, z, v, a, k) => {
      const [X, Z] = b.S.w(x, z);
      reciters.push({ x: X, z: Z, y: v, yaw: b.S.rot + a, k });
    },
    book = (x, z, a, v = G + 0.02) => {
      K.reading.push([x, z, v]);
      const at = g => g.rotateY(a);
      for (const e of [-1, 1]) {
        S.put('kWood', at(new THREE.BoxGeometry(0.3, 0.02, 0.26).rotateX(e * 0.75).translate(0, 0.12, 0)), x, v, z);
        S.put('kGrey', at(new THREE.BoxGeometry(0.15, 0.012, 0.22).rotateZ(e * 0.12).translate(e * 0.076, 0.235, 0)), x, v, z);
      }
    },
    y = G + 0.02,
    qx = MIH - 4.9,
    qz = -6.6;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 2 * P + 0.3;
    add(qx + Math.sin(a) * 1.35, qz + Math.cos(a) * 1.35, y, a + P, 0);
    book(qx + Math.sin(a) * 0.72, qz + Math.cos(a) * 0.72, a + P);
  }
  [-3.1, -2, -0.9, 0.2, 1.3, 2.5, 3.6].forEach((x, i) => add(MIH + x, -13.0 + (i % 3) * 0.1, y, P, 1));
  [-2.2, -0.4, 2.0].forEach((x, i) => {
    add(MIH + x, -10.6, y, P, i ? 1 : 0);
    if (!i) book(MIH + x, -11.15, P);
  });
  add(hs - 0.85, -8.4, y, -P / 2 - 0.4, 0);
  book(hs - 1.4, -8.62, -P / 2 - 0.4);
  add(hn + 0.9, -13.3, y, P / 2 + 0.4, 0);
  book(hn + 1.45, -13.53, P / 2 + 0.4);
  for (const [x, z] of [
    [-7.2, -1.7],
    [-5.2, -1.8],
    [-2.4, -1.7],
    [-0.4, -1.8],
    [2.6, -1.6],
    [-3.8, 2.4],
    [1.2, 2.5],
    [4.4, 2.8]
  ]) {
    add(x, z, F2 + 0.014, P, 2);
    if (z > 1 || x < -5) book(x, z - 0.55, P, F2 + 0.014);
  }
  for (const [k, l] of Object.entries(L)) {
    const m = new THREE.Mesh(mergeRaw(l), M[k].mat);
    m.receiveShadow = true;
    if (/kClear|kGlass|kPane/.test(k)) m.renderOrder = 2;
    E.extra.push(m);
  }
}

/* ---------- the sisters' clothing: a loose robe, wide sleeves to the wrist and a long head cover, laid over the seated figures joint by joint ---------- */
const kicRobes = { on: 0, parts: [], max: 90 };
function kicRobeInit(scene) {
  const P2 = Math.PI * 2,
    geo = (rings, seg = 28, fold = 0) => {
      const p = [],
        ix = [],
        w = seg + 1;
      rings.forEach(([y, rx, zf, zb, cz = 0, f = fold], j) => {
        for (let i = 0; i < w; i++) {
          const a = (i / seg) * P2,
            k = 1 + f * Math.cos(a * 9 + j * 0.35),
            s = Math.sin(a),
            c = Math.cos(a);
          p.push(rx * s * k, y, cz + (c > 0 ? zf : zb) * c * k);
        }
      });
      for (let j = 0; j < rings.length - 1; j++)
        for (let i = 0; i < seg; i++) {
          const a = j * w + i,
            b = a + 1,
            c = a + w,
            d = c + 1;
          ix.push(a, c, b, b, c, d);
        }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      g.setIndex(ix);
      g.computeVertexNormals();
      return g;
    };
  // head cover: follows the skull, open only round the face
  const hood = (th = 0.021, back = 0.012) => {
    const p = [],
      ix = [],
      R = 22,
      C = 32;
    for (let j = 0; j <= R; j++) {
      const b = 0.02 + (2.75 * j) / R,
        o = b < 0.74 ? 0 : b > 2.42 ? 0 : 1.02 * Math.pow(Math.sin(((b - 0.74) / 1.68) * Math.PI), 0.42);
      for (let i = 0; i <= C; i++) {
        const a = o + ((P2 - 2 * o) * i) / C,
          q = headAt(a > Math.PI ? a - P2 : a, b, 1),
          v = [q[0], q[1] - 1.66, q[2]],
          l = Math.hypot(...v) || 1,
          d = th + back * (back > 0.02 ? (Math.max(0, 0.35 - Math.cos(a)) / 1.35) * Math.min(1, b / 0.9) : Math.cos(a) < 0 ? 1 : 0);
        p.push(v[0] + (v[0] / l) * d, v[1] + (v[1] / l) * d * (b > 2 ? 0.4 : 1), v[2] + (v[2] / l) * d);
      }
    }
    for (let j = 0; j < R; j++)
      for (let i = 0; i < C; i++) {
        const a = j * (C + 1) + i,
          b = a + 1,
          c = a + C + 1,
          d = c + 1;
        ix.push(a, c, b, b, c, d);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    return g;
  };
  const add = (bone, g, scarf, fit, sit, tone = 1) => {
    const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.96, side: THREE.DoubleSide }), kicRobes.max);
    m.frustumCulled = false;
    m.castShadow = m.receiveShadow = true;
    m.count = 0;
    m.setColorAt(0, new THREE.Color(1, 1, 1));
    scene.add(m);
    kicRobes.parts.push({ bone, m, scarf, fit, sit, tone });
  };
  const W = ['abaya', 'gown'],
    ROBES = ['abaya', 'gown', 'thobe'],
    HOOD = ['hoodie', 'hoodieF'];
  add('head', hood(), 1, W);
  add(
    'torso',
    geo([
      [0.665, 0.07, 0.066, 0.078, -0.004],
      [0.62, 0.078, 0.078, 0.09, -0.004],
      [0.575, 0.115, 0.1, 0.11],
      [0.53, 0.195, 0.125, 0.135],
      [0.48, 0.245, 0.155, 0.155],
      [0.4, 0.268, 0.185, 0.172],
      [0.3, 0.276, 0.2, 0.18],
      [0.2, 0.28, 0.205, 0.185, 0, 0.018],
      [0.12, 0.283, 0.206, 0.186, 0, 0.026]
    ]),
    1,
    ['abaya']
  );
  add(
    'torso',
    geo([
      [0.665, 0.068, 0.064, 0.076, -0.004],
      [0.62, 0.074, 0.074, 0.086, -0.004],
      [0.585, 0.09, 0.088, 0.1],
      [0.555, 0.132, 0.118, 0.128],
      [0.53, 0.17, 0.142, 0.15],
      [0.505, 0.193, 0.16, 0.164, 0, 0.012],
      [0.49, 0.2, 0.166, 0.168, 0, 0.018]
    ]),
    1,
    ['gown']
  );
  add(
    'torso',
    geo([
      [0.605, 0.068, 0.07, 0.08],
      [0.58, 0.088, 0.084, 0.096],
      [0.555, 0.145, 0.112, 0.122],
      [0.52, 0.19, 0.142, 0.145],
      [0.47, 0.205, 0.168, 0.156],
      [0.38, 0.203, 0.178, 0.155],
      [0.27, 0.195, 0.168, 0.146],
      [0.1, 0.187, 0.152, 0.138],
      [-0.02, 0.2, 0.165, 0.16],
      [-0.1, 0.22, 0.17, 0.17]
    ]),
    0,
    ['thobe']
  );
  add(
    'torso',
    geo([
      [0.5, 0.15, 0.09, 0.1],
      [0.4, 0.2, 0.15, 0.14],
      [0.25, 0.19, 0.155, 0.135],
      [0.1, 0.185, 0.15, 0.135],
      [-0.02, 0.2, 0.165, 0.16],
      [-0.1, 0.22, 0.17, 0.17]
    ]),
    0,
    ['abaya']
  );
  add(
    'torso',
    geo([
      [0.55, 0.12, 0.095, 0.105],
      [0.52, 0.172, 0.128, 0.132],
      [0.48, 0.2, 0.16, 0.147],
      [0.42, 0.203, 0.184, 0.15],
      [0.34, 0.195, 0.192, 0.146],
      [0.26, 0.182, 0.178, 0.138],
      [0.12, 0.172, 0.146, 0.132],
      [0.02, 0.187, 0.15, 0.148],
      [-0.05, 0.206, 0.156, 0.165],
      [-0.1, 0.216, 0.16, 0.172]
    ]),
    0,
    ['gown']
  );
  {
    const p = [],
      ix = [],
      n = 10,
      C = 32;
    for (let j = 0; j <= n; j++)
      for (let i = 0; i <= C; i++) {
        const a = (P2 * i) / C,
          b = 0.02 + 0.93 * Math.min(1, j / (n - 1)),
          q = headAt(a > Math.PI ? a - P2 : a, b, 0),
          v = [q[0], q[1] - 1.66, q[2]],
          l = Math.hypot(...v) || 1,
          d = j === n ? 0.004 : 0.02;
        p.push(v[0] + (v[0] / l) * d, v[1] + (v[1] / l) * d, v[2] + (v[2] / l) * d);
      }
    for (let j = 0; j < n; j++)
      for (let i = 0; i < C; i++) {
        const a = j * (C + 1) + i,
          c = a + C + 1;
        ix.push(a, c, a + 1, a + 1, c, c + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    add('head', g, 1, ['thobe']);
  }
  add(
    'root',
    geo(
      [
        [0.4, 0.17, 0.15, 0.15],
        [0.31, 0.22, 0.24, 0.185, 0.01],
        [0.275, 0.4, 0.38, 0.21, 0.02],
        [0.23, 0.54, 0.48, 0.24, 0.02, 0.008],
        [0.15, 0.61, 0.53, 0.26, 0.02, 0.014],
        [0.05, 0.63, 0.55, 0.27, 0.02, 0.02],
        [0.004, 0.64, 0.555, 0.275, 0.02, 0.024]
      ],
      45
    ),
    0,
    ROBES,
    1
  );
  for (const k of ['L', 'R']) {
    add(
      'ua' + k,
      geo(
        [
          [0.05, 0.02, 0.02, 0.02],
          [0.035, 0.066, 0.068, 0.068],
          [-0.05, 0.083, 0.086, 0.086],
          [-0.18, 0.082, 0.084, 0.084],
          [-0.32, 0.08, 0.084, 0.084]
        ],
        16
      ),
      0,
      ROBES,
      1
    );
    add(
      'ua' + k,
      geo(
        [
          [0.052, 0.008, 0.012, 0.012],
          [0.044, 0.034, 0.042, 0.042],
          [0.02, 0.057, 0.066, 0.066],
          [-0.03, 0.07, 0.078, 0.078],
          [-0.12, 0.072, 0.076, 0.076],
          [-0.32, 0.076, 0.08, 0.08]
        ],
        16
      ),
      0,
      ROBES,
      -1
    );
    add(
      'fa' + k,
      geo(
        [
          [0.05, 0.06, 0.062, 0.062],
          [0, 0.078, 0.08, 0.08],
          [-0.12, 0.075, 0.078, 0.08],
          [-0.23, 0.078, 0.086, 0.086, 0, 0.03],
          [-0.262, 0.08, 0.09, 0.09, 0, 0.04]
        ],
        16
      ),
      0,
      ROBES
    );
    add(
      'ua' + k,
      geo(
        [
          [0.052, 0.008, 0.012, 0.012],
          [0.044, 0.034, 0.042, 0.042],
          [0.02, 0.058, 0.068, 0.068],
          [-0.03, 0.075, 0.083, 0.083],
          [-0.1, 0.077, 0.083, 0.083],
          [-0.18, 0.077, 0.082, 0.082],
          [-0.24, 0.07, 0.075, 0.075],
          [-0.3, 0.064, 0.068, 0.068]
        ],
        18,
        0.012
      ),
      0,
      HOOD
    );
    add(
      'fa' + k,
      geo(
        [
          [0.045, 0.05, 0.052, 0.052],
          [0, 0.066, 0.07, 0.07],
          [-0.07, 0.063, 0.068, 0.066],
          [-0.15, 0.058, 0.063, 0.061],
          [-0.195, 0.057, 0.062, 0.06, 0, 0.03],
          [-0.212, 0.046, 0.05, 0.05]
        ],
        18,
        0.012
      ),
      0,
      HOOD
    );
    add(
      'fa' + k,
      geo(
        [
          [-0.205, 0.044, 0.048, 0.048],
          [-0.215, 0.046, 0.05, 0.05],
          [-0.25, 0.044, 0.048, 0.048],
          [-0.253, 0.036, 0.04, 0.04]
        ],
        18
      ),
      0,
      HOOD,
      0,
      0.8
    );
  }
  // a hoodie: body, ribbed hem, front pocket, the hood lying on the back, and its strings
  add(
    'torso',
    geo(
      [
        [0.6, 0.066, 0.066, 0.078],
        [0.578, 0.09, 0.082, 0.098],
        [0.552, 0.142, 0.112, 0.124],
        [0.52, 0.186, 0.142, 0.146],
        [0.47, 0.204, 0.17, 0.158],
        [0.39, 0.206, 0.184, 0.158],
        [0.3, 0.2, 0.18, 0.15],
        [0.16, 0.194, 0.164, 0.142, 0, 0.006],
        [0.04, 0.2, 0.162, 0.156, 0, 0.012],
        [-0.03, 0.206, 0.164, 0.168, 0, 0.02],
        [-0.055, 0.196, 0.154, 0.158]
      ],
      40
    ),
    0,
    HOOD
  );
  add(
    'torso',
    geo(
      [
        [-0.045, 0.192, 0.15, 0.155],
        [-0.055, 0.2, 0.157, 0.163],
        [-0.105, 0.199, 0.156, 0.163],
        [-0.11, 0.186, 0.146, 0.152]
      ],
      40
    ),
    0,
    HOOD,
    0,
    0.8
  );
  {
    const patch = (rows, C) => {
      const p = [],
        ix = [],
        n = rows.length;
      rows.forEach(r => {
        for (let i = 0; i <= C; i++) p.push(...r(i / C));
      });
      for (let j = 0; j < n - 1; j++)
        for (let i = 0; i < C; i++) {
          const a = j * (C + 1) + i,
            c = a + C + 1;
          ix.push(a, c, a + 1, a + 1, c, c + 1);
        }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      g.setIndex(ix);
      g.computeVertexNormals();
      return g;
    };
    add(
      'torso',
      patch(
        [
          [0.185, 0.5, 0.176],
          [0.18, 0.52, 0.186],
          [0.1, 0.74, 0.183],
          [0.02, 0.78, 0.178],
          [-0.01, 0.78, 0.172]
        ].map(([y, A, z]) => u => {
          const a = (u * 2 - 1) * A;
          return [0.21 * Math.sin(a), y, z * Math.cos(a)];
        }),
        16
      ),
      0,
      HOOD,
      0,
      0.84
    );
    const ring = 26,
      tube = 12,
      rows = [];
    for (let j = 0; j <= tube; j++)
      rows.push(u => {
        const a = (u * 2 - 1) * Math.PI,
          b = (j / tube) * P2,
          back = (1 - Math.cos(a)) / 2,
          r = 0.02 + 0.042 * back,
          R = 0.093 + 0.035 * back,
          d = R + Math.cos(b) * r;
        return [Math.sin(a) * d, 0.562 + 0.03 * back + Math.sin(b) * r * (1 + 0.35 * back) - 0.055 * back * Math.max(0, Math.cos(b)), Math.cos(a) * d - 0.012 - 0.012 * back];
      });
    add('torso', patch(rows, ring), 0, ['hoodie'], 0, 0.92); // a woman's hood is up and covers hair and neck
    add('head', hood(0.032, 0.05), 0, ['hoodieF'], 0, 0.94);
    add(
      'torso',
      geo([
        [0.69, 0.072, 0.07, 0.09, -0.004],
        [0.64, 0.08, 0.078, 0.1, -0.004],
        [0.6, 0.098, 0.094, 0.118, -0.004],
        [0.565, 0.13, 0.114, 0.134],
        [0.54, 0.16, 0.13, 0.142]
      ]),
      0,
      ['hoodieF'],
      0,
      0.94
    );
  }
  for (const s of [-1, 1]) {
    const g = new THREE.CylinderGeometry(0.0045, 0.0045, 0.15, 6);
    g.rotateX(-0.2);
    g.translate(s * 0.045, 0.475, 0.176);
    g.deleteAttribute('uv');
    add('torso', g, 1, HOOD);
  }
  // face coverings: a cloth laid on the skull from angle b0 to b1 (down from the crown), a to either side of the nose, then falling straight to y = fall
  const veil = (A, b0, b1, off, fall) => {
    const p = [],
      uv = [],
      ix = [],
      C = 24,
      n1 = 14,
      n2 = fall ? 6 : 0;
    for (let j = 0; j <= n1 + n2; j++)
      for (let i = 0; i <= C; i++) {
        const u = (i / C) * 2 - 1,
          a = u * A,
          b = b0 + (b1 - b0) * Math.min(1, j / n1),
          q = headAt(a, b, 1),
          v = [q[0], q[1] - 1.66, q[2]],
          l = Math.hypot(...v) || 1;
        let P3 = v.map(t => t + (t / l) * off); // cloth hangs from the nose instead of following the mouth and chin
        const k = sst(1.72, 2.1, b),
          Z = Math.cos(a) * 0.118 + 0.012;
        P3 = [P3[0] + (Math.sin(a) * 0.098 - P3[0]) * k, P3[1], Math.max(P3[2], P3[2] + (Z - P3[2]) * k)];
        if (j > n1) {
          const t = (j - n1) / n2;
          P3[1] += (fall - P3[1]) * t;
          P3[0] *= 1 + 0.45 * t;
          P3[2] += 0.03 * t + 0.006 * Math.cos(a * 9) * t;
        }
        p.push(...P3);
        uv.push(i / C, 1 - j / (n1 + n2));
      }
    for (let j = 0; j < n1 + n2; j++)
      for (let i = 0; i < C; i++) {
        const a = j * (C + 1) + i,
          c = a + C + 1;
        ix.push(a, c, a + 1, a + 1, c, c + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(ix);
    g.computeVertexNormals();
    return g;
  };
  const only = (kind, g, mat) => {
    add('head', g, 1);
    const q = kicRobes.parts[kicRobes.parts.length - 1];
    q.kind = kind;
    if (mat) q.m.material = mat;
  };
  only(1, veil(1.12, 1.6, 2.5, 0.009, 0));
  only(2, veil(1.3, 1.56, 2.3, 0.03, -0.27));
  only(2, veil(1.3, 0.7, 1.3, 0.03, 0));
  only(3, veil(1.35, 1.58, 2.3, 0.032, -0.36));
  only(3, veil(1.35, 0.6, 1.3, 0.032, 0));
  const net = tex(
    canvas(256, 64, g => {
      g.clearRect(0, 0, 256, 64);
      g.fillStyle = '#0c0c0f';
      for (let i = 0; i < 256; i += 8) g.fillRect(i, 0, 4, 64);
      for (let i = 0; i < 64; i += 8) g.fillRect(0, i, 256, 4);
    })
  );
  only(3, veil(1.35, 1.29, 1.59, 0.031, 0), new THREE.MeshStandardMaterial({ map: net, transparent: true, side: THREE.DoubleSide, roughness: 1 }));
  kicRobes.on = 1;
}
const KIC_VEIL = { 6: 1, 5: 2, 7: 3 };
const kicRobeC = new THREE.Color();
const KIC_ROBE = [0x1f2a3d, 0x4a2438, 0x2c4236, 0x17181d, 0x5a4a3c];
const KIC_SCARF = [0x33475f, 0x6d3d57, 0x476152, 0x23252b, 0x8a7763];

/* A figure wears a robe when its dress() has robe: 'abaya' (long loose robe and a head cover over the chest), 'gown' (long dress and a head scarf) or
   'thobe' (a man's long white robe and cap). Colours are robeC and scarfC. Runs once for every drawn frame. */
const skirts = new Map();
const SK_R = 13;
const SK_S = 28;
const skV = Array.from({ length: 12 }, () => new THREE.Vector3());
function robeTick() {
  const list = [];
  rigs.forEach((R, i) => {
    if (R?.d?.robe && crowd.vis[i]) list.push([R, i]);
  });
  if (!kicRobes.on) {
    if (!list.length) return;
    kicRobeInit(crowd.mesh.parent);
  }
  for (const { bone, m, scarf, kind, fit, sit, tone } of kicRobes.parts) {
    let n = 0;
    for (const [R] of list) {
      const d = R.d,
        v = d.veil || 0;
      if (n >= kicRobes.max || (kind && kind !== v) || (fit && !fit.includes(d.robe)) || (sit && (R.pose === 4 || R.pose === 5) !== sit > 0)) continue;
      m.setMatrixAt(n, R[bone].matrixWorld);
      m.setColorAt(n, kicRobeC.set(kind || v > 1 ? (scarf ? 0x17171b : 0x101013) : scarf ? d.scarfC : d.robeC).multiplyScalar(tone));
      n++;
    }
    m.count = n;
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor.needsUpdate = true;
  }
  const seen = new Set();
  for (const [R, i] of list)
    if (!R.d.robe.startsWith('hoodie') && R.pose !== 4 && R.pose !== 5) {
      seen.add(i);
      skirtTick(R, i);
    }
  for (const [i, m] of skirts) m.visible = seen.has(i);
}
function skirtTick(R, i) {
  // the skirt of a standing, walking or swimming figure: rings stretched round both legs, so it opens with each stride
  let m = skirts.get(i);
  if (!m) {
    const g = new THREE.BufferGeometry(),
      ix = [];
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SK_R * (SK_S + 1) * 3), 3));
    for (let j = 0; j < SK_R - 1; j++)
      for (let k = 0; k < SK_S; k++) {
        const a = j * (SK_S + 1) + k,
          c = a + SK_S + 1;
        ix.push(a, c, a + 1, a + 1, c, c + 1);
      }
    g.setIndex(ix);
    m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ roughness: 0.96, side: THREE.DoubleSide }));
    m.frustumCulled = false;
    m.castShadow = m.receiveShadow = true;
    crowd.mesh.parent.add(m);
    skirts.set(i, m);
  }
  m.material.color.set(R.d.robeC);
  const p = m.geometry.attributes.position.array,
    [hL, hR, kL, kR, fL, fR, X, Z, Y, A, B, C] = skV,
    thobe = R.d.robe === 'thobe',
    q = R.root.matrixWorld,
    sc = R.d.h || 1;
  hL.setFromMatrixPosition(R.thL.matrixWorld);
  hR.setFromMatrixPosition(R.thR.matrixWorld);
  kL.setFromMatrixPosition(R.shL.matrixWorld);
  kR.setFromMatrixPosition(R.shR.matrixWorld);
  fL.set(0, -0.42, 0).applyMatrix4(R.shL.matrixWorld);
  fR.set(0, -0.42, 0).applyMatrix4(R.shR.matrixWorld);
  const bend = Math.max(0, 1 - Math.min(hL.distanceTo(fL), hR.distanceTo(fR)) / (0.83 * sc));
  X.setFromMatrixColumn(q, 0).normalize();
  m.position.copy(C.copy(hL).add(hR).multiplyScalar(0.5));
  for (let j = 0; j < SK_R; j++) {
    const t = j / (SK_R - 1),
      hem = Math.max(0, t - 0.5) * 2,
      w = t * 2,
      up = Math.max(0, 1 - t * 4.5);
    if (w < 1) {
      A.lerpVectors(hL, kL, w);
      B.lerpVectors(hR, kR, w);
      Y.copy(kL).sub(hL).add(kR).sub(hR);
    } else {
      A.lerpVectors(kL, fL, w - 1);
      B.lerpVectors(kR, fR, w - 1);
      Y.copy(fL).sub(hL).add(fR).sub(hR);
    }
    if (j === 0) {
      kicFwd.setFromMatrixColumn(R.torso.matrixWorld, 1).normalize();
      A.addScaledVector(kicFwd, 0.06 * sc);
      B.addScaledVector(kicFwd, 0.06 * sc);
    }
    Y.normalize();
    Z.crossVectors(X, Y).normalize();
    if (Z.dot(kicFwd.setFromMatrixColumn(q, 2)) < 0) Z.negate();
    const cx = (A.x + B.x) / 2,
      cy = (A.y + B.y) / 2,
      cz = (A.z + B.z) / 2,
      ax = (A.x - cx) * X.x + (A.y - cy) * X.y + (A.z - cz) * X.z,
      az = (A.x - cx) * Z.x + (A.y - cy) * Z.y + (A.z - cz) * Z.z,
      rx = (0.112 + 0.012 * Math.sin(w * 1.57) + (thobe ? 0.01 : 0.055) * hem + 0.3 * bend * Math.sin(Math.min(1, t * 1.15) * 3.14 * 0.62)) * sc,
      rf = (0.13 - 0.03 * up + (thobe ? 0.0 : 0.055) * hem) * sc,
      rb = (0.155 - 0.045 * up + 0.22 * bend * hem + (thobe ? 0.0 : 0.05) * hem) * sc;
    for (let k = 0; k <= SK_S; k++) {
      const a = (k / SK_S) * 6.28318,
        s = Math.sin(a),
        c = Math.cos(a),
        f = 1 + (thobe ? 0.012 : 0.035) * t * Math.cos(a * 9 + 1),
        side = Math.sign(s * ax + c * az) || 1,
        soft = Math.min(1, Math.abs(s * ax + c * az) / 0.03),
        x = (s * rx + side * ax * soft) * f,
        z = (c * (c > 0 ? rf : rb) + side * az * soft) * f,
        o = (j * (SK_S + 1) + k) * 3;
      p[o] = cx - C.x + X.x * x + Z.x * z;
      p[o + 1] = cy - C.y + X.y * x + Z.y * z;
      p[o + 2] = cz - C.z + X.z * x + Z.z * z;
    }
  }
  m.geometry.attributes.position.needsUpdate = true;
  m.geometry.computeVertexNormals();
  const N = m.geometry.attributes.normal.array;
  for (let j = 0; j < SK_R; j++) {
    const a = j * (SK_S + 1) * 3,
      b = a + SK_S * 3;
    for (let k = 0; k < 3; k++) N[a + k] = N[b + k] = (N[a + k] + N[b + k]) / 2;
  }
}
const kicFwd = new THREE.Vector3();

/* ---------- mirrors of the ablution rooms: the campus is drawn a second time from behind the glass, only for the one mirror in view and only from nearby ---------- */
const kicMirrors = {
  list: [],
  rt: null,
  cam: null,
  m: null,
  uni: { size: { value: new THREE.Vector2(1, 1) }, tMir: { value: null }, on: { value: 0 }, vp: { value: new THREE.Matrix4() } },
  mat() {
    return (this.m ||= Object.assign(new THREE.MeshBasicMaterial({ color: 0xffffff }), {
      onBeforeCompile: s => {
        Object.assign(s.uniforms, this.uni);
        // in a headset the picture is laid on the glass by the place of each point, not by the pixel
        s.vertexShader = 'uniform mat4 vp; varying vec4 vMir;\n' + s.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\nvMir = vp * inverse(viewMatrix) * mvPosition;');
        s.fragmentShader =
          'uniform sampler2D tMir; uniform vec2 size; uniform float on; varying vec4 vMir;\n' +
          s.fragmentShader.replace(
            '#include <map_fragment>',
            'vec2 q = on > 1.5 ? vMir.xy / vMir.w * .5 + .5 : gl_FragCoord.xy / size; diffuseColor.rgb = mix(vec3(.42, .45, .45), texture2D(tMir, vec2(1. - q.x, q.y)).rgb * vec3(.94, .97, .96), min(on, 1.));'
          );
      }
    }));
  },
  draw(renderer, scene, cam, self) {
    // self: shows the player to the mirror in first person view
    const U = this.uni;
    U.on.value = 0;
    if (!this.list.length) return;
    cam.updateMatrixWorld();
    const V = (this.v ||= Array.from({ length: 8 }, () => new THREE.Vector3())),
      [c, p, n, d, x, y, z, t] = V;
    c.setFromMatrixPosition(cam.matrixWorld);
    let best = null,
      bd = 6.5;
    for (const m of this.list) {
      let o = m;
      while (o.parent) o = o.parent;
      if (o !== scene) continue;
      m.updateWorldMatrix(true, false);
      p.setFromMatrixPosition(m.matrixWorld);
      p.y += hillH(p.x, p.z);
      d.subVectors(c, p);
      const l = d.length();
      n.setFromMatrixColumn(m.matrixWorld, 2).normalize();
      if (l < bd && d.dot(n) > 0.03 && Math.abs(d.y) < 2.2) {
        t.setFromMatrixColumn(cam.matrixWorld, 2);
        if (t.dot(d) > -0.9) {
          best = m;
          bd = l;
        }
      }
    }
    if (!best) return;
    p.setFromMatrixPosition(best.matrixWorld);
    p.y += hillH(p.x, p.z);
    n.setFromMatrixColumn(best.matrixWorld, 2).normalize();
    const M = (this.cam ||= new THREE.PerspectiveCamera()),
      flip = v => v.addScaledVector(n, -2 * v.dot(n));
    x.setFromMatrixColumn(cam.matrixWorld, 0);
    y.setFromMatrixColumn(cam.matrixWorld, 1);
    z.setFromMatrixColumn(cam.matrixWorld, 2);
    flip(x).negate();
    flip(y);
    flip(z);
    d.subVectors(c, p);
    flip(d);
    M.position.copy(p).add(d);
    M.quaternion.setFromRotationMatrix((this.r ||= new THREE.Matrix4()).makeBasis(x, y, z));
    M.updateMatrixWorld(true);
    M.projectionMatrix.copy(cam.projectionMatrix);
    const e = M.projectionMatrix.elements,
      pl = (this.pl ||= new THREE.Plane()).setFromNormalAndCoplanarPoint(n, p).applyMatrix4(M.matrixWorldInverse),
      q = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant - 0.01),
      Q = new THREE.Vector4((Math.sign(q.x) + e[8]) / e[0], (Math.sign(q.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    q.multiplyScalar(2 / q.dot(Q));
    e[2] = q.x;
    e[6] = q.y;
    e[10] = q.z + 1;
    e[14] = q.w; // everything behind the glass is cut away
    const xr = renderer.xr.enabled,
      s = xr ? (this.s ||= new THREE.Vector2()).set(1024, 1024) : renderer.getDrawingBufferSize((this.s ||= new THREE.Vector2())),
      k = Math.min(1, 1100 / s.x),
      W = Math.round(s.x * k),
      H = Math.round(s.y * k);
    if (!this.rt) this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 2 });
    else if (this.rt.width !== W || this.rt.height !== H) this.rt.setSize(W, H);
    const sh = renderer.shadowMap.autoUpdate,
      old = renderer.getRenderTarget();
    renderer.shadowMap.autoUpdate = renderer.xr.enabled = false;
    best.visible = false;
    self?.(true);
    renderer.setRenderTarget(this.rt);
    renderer.clear();
    renderer.render(scene, M);
    renderer.setRenderTarget(old);
    self?.(false);
    best.visible = true;
    renderer.shadowMap.autoUpdate = sh;
    renderer.xr.enabled = xr;
    U.size.value = s;
    U.tMir.value = this.rt.texture;
    U.on.value = xr ? 2 : 1;
    U.vp.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
  }
};

/* inside of the dome: a drum with a script band, eight carved panels with a small window over each, eight medallions, and the patterned shell */
function kicDome(S, X, Z) {
  const { H, T, RD: R } = KIC,
    P = Math.PI,
    N = 8,
    step = P / N,
    W = 0.152,
    top = T + 1.1,
    y0 = H + 0.01,
    wy = [T + 0.7, T + 1.03];
  const arc = (k, r, a0, a1, lo, hi, u = 1, v = 1, out = 1, r2 = r) => {
    // a strip of wall between two angles, seen from the middle (out: -1 from outside)
    const n = Math.max(1, Math.ceil((a1 - a0) / 0.099)),
      p = [],
      m = [],
      q = [];
    for (let i = 0; i < n; i++)
      for (const [e, f] of out > 0
        ? [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 0],
            [1, 1],
            [0, 1]
          ]
        : [
            [0, 0],
            [1, 1],
            [1, 0],
            [0, 0],
            [0, 1],
            [1, 1]
          ]) {
        const a = a0 + ((a1 - a0) * (i + e)) / n,
          c = Math.cos(a),
          s = Math.sin(a),
          ra = f ? r2 : r;
        p.push(c * ra, f ? hi : lo, s * ra);
        lo === hi ? m.push(0, -out, 0) : m.push(-c * out, 0, -s * out);
        q.push(((i + e) / n) * u, f * v);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(m, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(q, 2));
    S.put(k, g, X, 0, Z);
  };
  const key = (y, h, r = R - 0.035) => {
    arc('kKey', r, 0, 2 * P, y, y + h, 118, 1);
    arc('kPlast', R, 0, 2 * P, y, y, 1, 1, 1, r);
  }; // a raised border right round, with its underside
  const flat = y => arc('kPlast', R, 0, 2 * P, y, y, 1, 1, -1, R - 0.035);
  arc('kDrum', R, 0, 2 * P, H - 0.02, wy[0]);
  key(y0, 0.07);
  for (let i = 0; i < 6; i++) arc('kDomeB', R - 0.012, (i * P) / 3, ((i + 1) * P) / 3, y0 + 0.07, y0 + 0.35);
  key(y0 + 0.35, 0.07);
  const a0 = y0 + 0.42,
    a1 = wy[0] - 0.07;
  key(a1, 0.07);
  flat(wy[0]);
  arc('kDrum', R, 0, 2 * P, wy[1], top);
  arc('kTan', R + 0.14, 0, 2 * P, T + 0.6, wy[0], 1, 1, -1);
  arc('kTan', R + 0.14, 0, 2 * P, wy[1], top + 0.05, 1, 1, -1);
  arc('kTan', R + 0.14, 0, 2 * P, top + 0.05, top + 0.05, 1, 1, -1, R - 0.1);
  key(top - 0.07, 0.07);
  for (let i = 0; i < N; i++) {
    const a = i * 2 * step,
      b = a + step; // a: middle of a carved panel, b: middle of a medallion
    arc('kDrum', R, a + W, a + 2 * step - W, wy[0], wy[1]);
    arc('kTan', R + 0.14, a + W, a + 2 * step - W, wy[0], wy[1], 1, 1, -1);
    arc('kPlast', R, a - W, a + W, wy[0], wy[0], 1, 1, -1, R + 0.14);
    arc('kPlast', R, a - W, a + W, wy[1], wy[1], 1, 1, 1, R + 0.14);
    for (const e of [-1, 1]) {
      const c = a + e * W;
      S.put('kPlast', new THREE.BoxGeometry(0.14, wy[1] - wy[0], 0.012), X + Math.cos(c) * (R + 0.07), (wy[0] + wy[1]) / 2, Z + Math.sin(c) * (R + 0.07), -c);
      arc('kKeyV', R - 0.03, a + e * 0.178 - 0.0115, a + e * 0.178 + 0.0115, a0, a1, 1, 8);
      arc('kKeyV', R - 0.03, a + e * 0.178 - 0.0115, a + e * 0.178 + 0.0115, wy[0], wy[1], 1, 3);
    }
    arc('kCarve', R - 0.022, a - 0.1665, a + 0.1665, a0, a1);
    const m = new THREE.CircleGeometry(0.4, 40),
      c = Math.cos(b),
      s = Math.sin(b);
    S.put('kMedal', m, X + c * (R - 0.05), (a0 + a1) / 2, Z + s * (R - 0.05), Math.atan2(-c, -s));
    S.put('kPlast', new THREE.CylinderGeometry(0.4, 0.4, 0.06, 40, 1, true).rotateX(P / 2), X + c * (R - 0.025), (a0 + a1) / 2, Z + s * (R - 0.025), Math.atan2(-c, -s));
  }
  // the shell: the pattern keeps its shape while it shrinks towards the top, like the plaster in the photo
  {
    const n = 64,
      rows = 26,
      rs = R - 0.06,
      hh = 2.24,
      emax = 1.5,
      U = 52,
      p = [],
      m = [],
      q = [],
      pt = (i, j) => {
        const a = (i / n) * 2 * P,
          e = (emax * j) / rows,
          c = Math.cos(e);
        p.push(Math.cos(a) * rs * c, top + hh * Math.sin(e), Math.sin(a) * rs * c);
        const l = Math.hypot(c / rs, Math.sin(e) / hh);
        m.push((-Math.cos(a) * c) / rs / l, -Math.sin(e) / hh / l, (-Math.sin(a) * c) / rs / l);
        q.push((i / n) * U, (U / (2 * P) / 1.45) * Math.log(Math.tan(P / 4 + e / 2)));
      };
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < n; i++)
        for (const [e, f] of [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 0],
          [1, 1],
          [0, 1]
        ])
          pt(i + e, j + f);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(m, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(q, 2));
    S.put('kShell', g, X, 0, Z);
    S.put('kPlast', new THREE.CylinderGeometry(0.24, 0.24, 0.03, 24), X, top + hh * Math.sin(emax), Z);
  }
}
KIC.local = (X, Z) => {
  const S = KIC.S,
    dx = X - S.x,
    dz = Z - S.z,
    c = Math.cos(S.rot),
    s = Math.sin(S.rot);
  return [dx * c - dz * s, dx * s + dz * c];
};
