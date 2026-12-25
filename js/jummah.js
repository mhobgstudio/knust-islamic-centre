/* Jummah mode at the Islamic Centre: the hall, the lobby and the sisters' floor full of seated worshippers, and the imam on the minbar giving the khutbah.
   The khutbah was written for the game from Quran verses, a hadith and the usual openings. The English is a computer voice; the surah is a real recitation. */
const JUM_CUES = [
  // seconds, part (0: the imam sits between the two parts), Arabic, English, source
  [0.4, 1, 'إِنَّ الْحَمْدَ لِلَّهِ، نَحْمَدُهُ وَنَسْتَعِينُهُ وَنَسْتَغْفِرُهُ', 'All praise is for Allah. We praise Him, we ask Him for help, and we ask Him to forgive us.', ''],
  [7.17, 1, 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', 'I bear witness that there is no god but Allah, and that Muhammad is His servant and His messenger.', ''],
  [
    13.63,
    1,
    'يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ ٱللَّهَ حَقَّ تُقَاتِهِۦ وَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسۡلِمُونَ',
    '“O you who have believed, fear Allah as He should be feared and do not die except as Muslims [in submission to Him]”',
    'Quran 3:102'
  ],
  [21.12, 1, '', 'Brothers and sisters, this is a campus. Every day here is measured in lectures, deadlines and exams. So today, let us think about time.', ''],
  [31.04, 1, '', 'Listen to a short surah, one that many of us learned as children.', ''],
  [36.4, 1, 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ وَٱلۡعَصۡرِ إِنَّ ٱلۡإِنسَٰنَ لَفِي خُسۡرٍ إِلَّا ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّـٰلِحَٰتِ وَتَوَاصَوۡاْ بِٱلۡحَقِّ وَتَوَاصَوۡاْ بِٱلصَّبۡرِ', 'The imam recites Surah Al-Asr.', 'Quran 103'],
  [
    59.4,
    1,
    'وَٱلۡعَصۡرِ إِنَّ ٱلۡإِنسَٰنَ لَفِي خُسۡرٍ إِلَّا ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّـٰلِحَٰتِ وَتَوَاصَوۡاْ بِٱلۡحَقِّ وَتَوَاصَوۡاْ بِٱلصَّبۡرِ',
    '“By time, indeed, mankind is in loss, except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.”',
    'Quran 103:1-3'
  ],
  [69.66, 1, '', 'Allah swears by time, because an hour that has passed does not come back. No one can borrow it, and no one can buy it.', ''],
  [77.52, 1, '', 'Then He names four things that save us from loss: faith, good deeds, holding each other to the truth, and holding each other to patience.', ''],
  [86.48, 1, '', 'The Prophet, peace be upon him, said: “There are two blessings which many people lose: health, and free time.”', 'Sahih al-Bukhari 6412'],
  [93.68, 1, '', 'So guard your prayers between your classes. Be honest in your studies. Help the student beside you. And call your parents.', ''],
  [101.18, 1, 'أَقُولُ قَوْلِي هَذَا وَأَسْتَغْفِرُ اللَّهَ لِي وَلَكُمْ', 'I say these words of mine, and I ask Allah to forgive me and to forgive you.', ''],
  [106.32, 0, '', 'The imam sits for a moment between the two parts of the khutbah.', ''],
  [113.32, 2, 'الْحَمْدُ لِلَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ', 'All praise is for Allah, and may peace and blessings be upon the Messenger of Allah.', ''],
  [119.75, 2, '', 'Friday is a gift in the middle of our work. We leave our work for the prayer, and after the prayer we return to it with a clean heart.', ''],
  [
    127.7,
    2,
    'فَإِذَا قُضِيَتِ ٱلصَّلَوٰةُ فَٱنتَشِرُواْ فِي ٱلۡأَرۡضِ وَٱبۡتَغُواْ مِن فَضۡلِ ٱللَّهِ وَٱذۡكُرُواْ ٱللَّهَ كَثِيرٗا لَّعَلَّكُمۡ تُفۡلِحُونَ',
    '“And when the prayer has been concluded, disperse within the land and seek from the bounty of Allah, and remember Allah often that you may succeed”',
    'Quran 62:10'
  ],
  [
    137.91,
    2,
    '',
    'O Allah, forgive the believing men and the believing women, the living and the dead. Give us knowledge that benefits. Bless our parents and our teachers, and give peace to Ghana and to every land.',
    ''
  ],
  [
    150.36,
    2,
    'رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي ٱلۡأٓخِرَةِ حَسَنَةٗ وَقِنَا عَذَابَ ٱلنَّارِ',
    '“Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.”',
    'Quran 2:201'
  ],
  [
    157.56,
    2,
    'إِنَّ ٱللَّهَ يَأۡمُرُ بِٱلۡعَدۡلِ وَٱلۡإِحۡسَٰنِ وَإِيتَآيِٕ ذِي ٱلۡقُرۡبَىٰ وَيَنۡهَىٰ عَنِ ٱلۡفَحۡشَآءِ وَٱلۡمُنكَرِ وَٱلۡبَغۡيِۚ يَعِظُكُمۡ لَعَلَّكُمۡ تَذَكَّرُونَ',
    '“Indeed, Allah orders justice and good conduct and giving to relatives and forbids immorality and bad conduct and oppression. He admonishes you that perhaps you will be reminded”',
    'Quran 16:90'
  ],
  [169.03, 2, '', 'Remember Allah, and He will remember you. Now stand for the prayer.', '']
];
const JUM_END = 174.83;
const JUM = { on: false, t: 0, seats: [], free: [], near: [], meshes: null, env: null, a: null, cue: -1, back: 0, pickT: 0 };

/* ---------- light figures for the many rows; those close to you are the full figures ---------- */
function jumBody(sister) {
  const pos = [],
    idx = [],
    slot = [],
    ring = 9;
  const loft = (s, rows, bend) => {
    // rows of [height, half width, half depth, forward, sideways], closed at both ends
    const base = pos.length / 3;
    for (const [y, a, b, z = 0, x = 0] of rows)
      for (let i = 0; i < ring; i++) {
        const t = (i / ring) * 2 * Math.PI,
          c = Math.cos(t),
          n = Math.sin(t);
        pos.push(x + n * a, y, z + c * b);
        slot.push(s);
      }
    for (let r = 0; r < rows.length - 1; r++)
      for (let i = 0; i < ring; i++) {
        const p = base + r * ring + i,
          q = base + r * ring + ((i + 1) % ring);
        idx.push(p, q, p + ring, q, q + ring, p + ring);
      }
    for (const [r, up] of [
      [0, 0],
      [rows.length - 1, 1]
    ]) {
      const [y, , , z = 0, x = 0] = rows[r],
        c = pos.length / 3;
      pos.push(x, y, z);
      slot.push(s);
      for (let i = 0; i < ring; i++) {
        const p = base + r * ring + i,
          q = base + r * ring + ((i + 1) % ring);
        if (up) idx.push(p, q, c);
        else idx.push(q, p, c);
      }
    }
  };
  const limb = (s, pts) => {
    // a tube along points of [x, y, z, radius]
    const base = pos.length / 3,
      n = 6,
      d = new THREE.Vector3(),
      u = new THREE.Vector3(),
      v = new THREE.Vector3();
    pts.forEach((p, k) => {
      const a = pts[Math.max(0, k - 1)],
        b = pts[Math.min(pts.length - 1, k + 1)];
      d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      u.set(0, 0, 1).cross(d);
      if (u.lengthSq() < 0.01) u.set(1, 0, 0);
      u.normalize();
      v.crossVectors(d, u);
      for (let i = 0; i < n; i++) {
        const t = (i / n) * 2 * Math.PI,
          c = Math.cos(t) * p[3],
          e = Math.sin(t) * p[3];
        pos.push(p[0] + u.x * c + v.x * e, p[1] + u.y * c + v.y * e, p[2] + u.z * c + v.z * e);
        slot.push(s);
      }
    });
    for (let r = 0; r < pts.length - 1; r++)
      for (let i = 0; i < n; i++) {
        const p = base + r * n + i,
          q = base + r * n + ((i + 1) % n);
        idx.push(p, q, p + n, q, q + n, p + n);
      }
  };
  loft(1, [
    [0, 0.3, 0.2, 0.12],
    [0.02, 0.41, 0.28, 0.15],
    [0.09, 0.43, 0.29, 0.15],
    [0.16, 0.36, 0.24, 0.11],
    [0.22, 0.22, 0.17, 0.03]
  ]); // folded legs
  if (sister) {
    // abaya and a long khimar falling to the lap
    loft(3, [
      [0.2, 0.29, 0.24, 0.1],
      [0.34, 0.28, 0.22, 0.08],
      [0.52, 0.255, 0.17, 0.06],
      [0.65, 0.2, 0.14, 0.07],
      [0.74, 0.115, 0.115, 0.09],
      [0.84, 0.115, 0.125, 0.085],
      [0.96, 0.118, 0.13, 0.08],
      [1.05, 0.085, 0.095, 0.08],
      [1.09, 0.03, 0.035, 0.08]
    ]);
    loft(2, [
      [0.86, 0.035, 0.03, 0.185],
      [0.9, 0.066, 0.045, 0.178],
      [0.97, 0.07, 0.045, 0.178],
      [1.02, 0.05, 0.035, 0.172]
    ]);
    limb(2, [
      [-0.05, 0.235, 0.36, 0.034],
      [0.05, 0.235, 0.36, 0.034]
    ]);
  } else {
    loft(0, [
      [0.12, 0.2, 0.15, 0],
      [0.3, 0.175, 0.125, 0.015],
      [0.46, 0.19, 0.125, 0.045],
      [0.58, 0.2, 0.118, 0.07],
      [0.65, 0.165, 0.095, 0.08],
      [0.7, 0.1, 0.075, 0.085],
      [0.745, 0.058, 0.058, 0.09]
    ]);
    for (const e of [-1, 1]) {
      limb(0, [
        [0.13 * e, 0.625, 0.07, 0.02],
        [0.19 * e, 0.615, 0.075, 0.05],
        [0.228 * e, 0.565, 0.09, 0.054],
        [0.25 * e, 0.42, 0.15, 0.046],
        [0.21 * e, 0.33, 0.24, 0.042],
        [0.12 * e, 0.27, 0.34, 0.036]
      ]);
      limb(2, [
        [0.13 * e, 0.275, 0.33, 0.03],
        [0.07 * e, 0.25, 0.39, 0.028]
      ]);
    }
    loft(2, [
      [0.7, 0.046, 0.046, 0.088],
      [0.8, 0.047, 0.05, 0.1],
      [0.84, 0.06, 0.075, 0.115],
      [0.9, 0.074, 0.094, 0.115],
      [0.98, 0.078, 0.098, 0.11],
      [1.04, 0.07, 0.088, 0.105]
    ]);
    loft(3, [
      [0.985, 0.081, 0.101, 0.102],
      [1.04, 0.08, 0.099, 0.1],
      [1.075, 0.066, 0.08, 0.1],
      [1.09, 0.03, 0.035, 0.1]
    ]);
    loft(3, [
      [0.87, 0.055, 0.035, 0.045],
      [0.95, 0.079, 0.06, 0.06],
      [1.0, 0.08, 0.07, 0.07]
    ]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('slot', new THREE.Float32BufferAttribute(slot, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const jumTime = { value: 0 };
function jumMesh(list, sister) {
  const n = list.length,
    g = jumBody(sister),
    c = new THREE.Color(),
    col = k => {
      const a = new Float32Array(n * 3);
      list.forEach((s, i) => c.set(s.look[k]).toArray(a, i * 3));
      return new THREE.InstancedBufferAttribute(a, 3);
    };
  for (const [name, k] of [
    ['c0', 'top'],
    ['c1', 'legs'],
    ['c2', 'skin'],
    ['c3', 'head']
  ])
    g.setAttribute(name, col(k));
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.95 });
  mat.onBeforeCompile = s => {
    s.uniforms.uT = jumTime;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float slot; attribute vec3 c0, c1, c2, c3; uniform float uT; varying vec3 vC;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvC = slot < .5 ? c0 : slot < 1.5 ? c1 : slot < 2.5 ? c2 : c3; { float f = float(gl_InstanceID) * 2.4, k = position.y * position.y; transformed.x += sin(uT * .5 + f) * .012 * k; transformed.z += sin(uT * .8 + f * 1.7) * .01 * k; }'
      );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vC;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vC;');
  };
  const m = new THREE.InstancedMesh(g, mat, n);
  m.receiveShadow = true;
  list.forEach((s, i) => {
    s.m = m;
    s.i = i;
    jumShow(s, true);
  });
  m.computeBoundingSphere();
  return m;
}
const jumDir = new THREE.Vector3();
const jumO = new THREE.Object3D();
function jumShow(s, yes) {
  jumO.position.set(s.x, s.y, s.z);
  jumO.rotation.y = s.yaw;
  jumO.scale.setScalar(yes ? s.look.h : 0);
  jumO.updateMatrix();
  s.m.setMatrixAt(s.i, jumO.matrix);
  s.m.instanceMatrix.needsUpdate = true;
}

/* ---------- the rows: brothers on the ground floor, sisters upstairs, all facing the qibla ---------- */
function jumSeats() {
  const K = KIC,
    S = K.S,
    E = places3D.find(b => b.S === S).E,
    books = K.reading || [];
  let seed = 7;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const area = (x0, x1, z0, z1, y, gap, aisle, fem) => {
    const n = Math.floor((x1 - x0) / 0.68),
      l = [];
    for (let z = z1; z >= z0; z -= gap)
      for (let i = 0; i <= n; i++) {
        const x = x0 + (i * (x1 - x0)) / n + (r() - 0.5) * 0.07,
          zz = z + (r() - 0.5) * 0.1;
        if (aisle && x > aisle[0] && x < aisle[1]) continue;
        if (E.sol.some(s => x > s[0] - 0.4 && x < s[1] + 0.4 && zz > s[2] - 0.3 && zz < s[3] + 0.52 && s[4] < y + 1 && s[5] > y + 0.1)) continue;
        if (books.some(q => Math.abs(q[2] - y) < 1 && Math.hypot(q[0] - x, q[1] - zz) < 0.5)) continue;
        const [X, Z] = S.w(x, zz);
        l.push({ x: X, z: Z, y, yaw: S.rot + Math.PI + (r() - 0.5) * 0.22, fem, lx: x, lz: zz });
      }
    return l;
  };
  const y = K.G + 0.02,
    all = [
      ...area(-9.95, 4.6, -13.75, -0.95, y, 1.16, [0.45, 1.55]),
      ...area(-9.95, 7.9, 1.35, 4.35, y, 1.2, [0.2, 3.7]),
      ...area(-9.9, 10.6, 6.2, 12.2, y, 1.2, [1.1, 3.2]),
      ...area(-9.95, 9.2, -2.5, 4.3, K.F2 + 0.014, 1.16, [0.6, 1.6], true)
    ];
  const thobe = [0xf1ede2, 0xf1ede2, 0xf6f3ea, 0xe4dcc8, 0xb9c4cc, 0x8d8470, 0x3b4a66, 0x2c3038, 0x7a4b36, 0x4e6a52],
    shirt = [0x40607f, 0xf4f1ea, 0x7d6a52, 0x7c3a34, 0x47664f, 0x4a4f58, 0xb89a5e, 0x4c3f58, 0x9fb7c9, 0x24262c, 0xe9e4d6],
    cap = [0xf6f3ea, 0xf6f3ea, 0x17120f, 0xb08a4a, 0x7a2b22, 0x24503a];
  const of = l => l[Math.floor(r() * l.length)];
  for (const s of all) {
    const skin = of(SKIN),
      k = r();
    if (s.fem) {
      const c = of(KIC_ROBE),
        h = of([...KIC_SCARF, 0xb9a58c, 0x17181d, 0xc9c2b4]);
      s.look = { top: c, legs: c, skin, head: h, h: 0.9 + r() * 0.06, robe: 'abaya' };
    } else if (k < 0.68) {
      const c = of(thobe);
      s.look = { top: c, legs: c, skin, head: of(cap), h: 0.95 + r() * 0.08, robe: 'thobe' };
    } else s.look = { top: of(shirt), legs: of([0x24262c, 0x33405a, 0x4a4238, 0x6a6458]), skin, head: r() < 0.4 ? of(cap) : 0x17120f, h: 0.95 + r() * 0.08, robe: 0 };
  }
  JUM.free = [];
  JUM.seats = all.filter(s => {
    if (r() > 0.07) return true;
    JUM.free.push(s);
    return false;
  });
}
function jumBuild(scene) {
  jumSeats();
  const S = KIC.S,
    low = JUM.seats.filter(s => !s.fem),
    up = JUM.seats.filter(s => s.fem),
    g = new THREE.Group();
  g.add(jumMesh(low.filter(s => s.lz < 0)), jumMesh(low.filter(s => s.lz > 0)), jumMesh(up, true));
  // straw mats under the rows outside the carpeted hall
  const rows = new Map();
  for (const s of [...low, ...JUM.free].filter(s => !s.fem && s.lz > 0)) {
    const k = Math.round((s.lz - 1.35) / 0.6),
      a = rows.get(k) || rows.set(k, []).get(k);
    a.push(s);
  }
  const mats = [],
    mat = new THREE.MeshStandardMaterial({ color: 0x8a2f2a, roughness: 1 }),
    box = (a, b, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.8, 0.012, 1.05), mat),
        [X, Z] = S.w((a + b) / 2, z);
      m.position.set(X, KIC.G + 0.012, Z);
      m.rotation.y = S.rot;
      m.receiveShadow = true;
      mats.push(m);
    };
  for (const l of rows.values()) {
    l.sort((a, b) => a.lx - b.lx);
    let a = 0;
    const z = l.reduce((t, s) => t + s.lz, 0) / l.length + 0.02;
    l.forEach((s, i) => {
      if (i === l.length - 1 || l[i + 1].lx - s.lx > 1.6) {
        box(l[a].lx, s.lx, z);
        a = i + 1;
      }
    });
  }
  // the imam's microphone
  const M0 = KIC.minbar,
    dark = new THREE.MeshStandardMaterial({ color: 0x17181b, roughness: 0.5 }),
    pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.05, 8), dark),
    arm = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.34, 8).rotateX(-1.1), dark),
    head = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 8), dark),
    foot = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.02, 18), dark),
    mic = new THREE.Group();
  pole.scale.y = 1.7;
  pole.position.y = 0.9;
  foot.position.y = 0.01;
  arm.position.set(0, 1.86, -0.14);
  head.position.set(0, 1.94, -0.3);
  mic.add(pole, foot, arm, head);
  {
    const [X, Z] = S.w(M0.x + 0.1, M0.z + 0.82);
    mic.position.set(X, KIC.G + 0.02, Z);
    mic.rotation.y = S.rot;
  }
  g.add(...mats, mic);
  scene.add(g);
  JUM.meshes = g;
}

/* ---------- switching it on and off ---------- */
function jumToggle(on = !JUM.on) {
  const e = JUM.env;
  if (on === JUM.on) return;
  if (on && !JUM.meshes) jumBuild(e.scene);
  JUM.on = on;
  JUM.meshes.visible = on;
  for (let i = 0; i < e.n; i++) e.hide(e.rec + i);
  if (on) {
    JUM.t = 0;
    JUM.cue = -1;
    JUM.back = e.hour();
    e.setHour(13.05);
    e.quiet();
    e.standUp();
    JUM.near = Array.from({ length: e.n - 1 }, () => null);
    JUM.pickT = 0;
    dress(e.rec, {
      fem: false,
      hs: 0,
      face: 1,
      cut: 0,
      h: 1.02,
      skin: SKIN[1],
      shirt: 0xf6f3ea,
      legs: 0xf6f3ea,
      shoe: 0x2a221c,
      hair: 0xf6f3ea,
      bag: 0,
      hasBag: false,
      robe: 'thobe',
      robeC: 0xf6f3ea,
      scarfC: 0xf6f3ea
    });
    e.toast('Jummah', e.fem() ? 'The masjid is full. The sisters sit upstairs, behind the glass.' : 'The masjid is full and the imam is giving the khutbah. Take a free place.', 6);
  } else {
    for (const s of JUM.near) if (s) jumShow(s, true);
    JUM.near = [];
    e.setHour(JUM.back);
    e.standUp();
    e.redress();
    jumSound(0);
    e.toast('Jummah has ended', 'The reciters are back on the carpet.', 3);
  }
  jumUi();
}
function jumUi() {
  const b = document.querySelector('#bJum'),
    show = JUM.on || JUM.env.here();
  if (b.hidden === show) b.hidden = !show;
  if (b.getAttribute('aria-pressed') !== String(JUM.on)) {
    b.setAttribute('aria-pressed', JUM.on);
    b.firstChild.textContent = JUM.on ? 'End Jummah ' : 'Jummah mode ';
  }
  if (!JUM.on) {
    document.querySelector('#khutbah').hidden = true;
    document.body.classList.remove('jummah');
  }
}
function jumInit(env) {
  JUM.env = env;
  document.querySelector('#bJum').onclick = () => {
    env.audio();
    jumToggle();
    env.focus();
  };
  addEventListener('keydown', e => {
    if (e.code === 'KeyK' && !e.repeat && !e.ctrlKey && !e.metaKey && env.ready() && !/INPUT|SELECT/.test(e.target.tagName) && (JUM.on || env.here())) {
      env.audio();
      jumToggle();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && JUM.a) JUM.a.pause();
  });
  jumUi();
}
const jumHear = () => {
  const e = JUM.env,
    d = Math.hypot(e.P.x - KIC.S.x, e.P.z - KIC.S.z);
  return Math.min(1, Math.max(0, (62 - d) / 40));
};

/* ---------- the khutbah: sound, words and the imam ---------- */
function jumSound(dt) {
  // also runs while a menu is open
  const e = JUM.env,
    a = JUM.a;
  if (!JUM.on) {
    if (a && !a.paused) a.pause();
    return;
  }
  if (document.hidden) return;
  const want = e.sound() && JUM.t < JUM_END;
  if (want && !a) {
    const n = (JUM.a = new Audio());
    n.preload = 'auto';
    n.hold = 1;
    e.url('snd/khutbah.mp3')
      .then(u => {
        n.src = u;
        n.hold = 0;
      })
      .catch(() => {});
  }
  if (a) {
    a.volume = jumHear() * (e.reading() ? 0.12 : 0.95);
    if (!want) {
      if (!a.paused) a.pause();
    } else if (a.paused && !a.hold) {
      a.hold = 1;
      a.currentTime = JUM.t;
      a.play().then(
        () => (a.hold = 0),
        () => setTimeout(() => (a.hold = 0), 1500)
      );
    }
  }
  if (a && !a.paused && a.readyState > 2 && !a.seeking && !a.hold) JUM.t = a.currentTime;
  else JUM.t += dt;
  if (a?.ended && JUM.t < JUM_END) JUM.t = JUM_END;
  if (JUM.t > JUM_END + 8) {
    JUM.t = 0;
    if (a) a.currentTime = 0;
  }
  let k = JUM_CUES.length - 1;
  while (k > 0 && JUM_CUES[k][0] > JUM.t) k--;
  if (JUM.t >= JUM_END) k = -2;
  const hear = jumHear() > 0.15,
    id = hear ? k : -3;
  if (id === JUM.cue) return;
  JUM.cue = id;
  const box = document.querySelector('#khutbah'),
    c = JUM_CUES[k];
  box.hidden = !hear || !c;
  document.body.classList.toggle('jummah', !box.hidden);
  if (!box.hidden)
    [2, 3, 4].forEach((f, i) => {
      box.children[i].textContent = c[f];
      box.children[i].hidden = !c[f];
    });
}
function jumImam() {
  const e = JUM.env,
    R = rigs[e.rec],
    M0 = KIC.minbar,
    S = KIC.S,
    k = JUM.cue < 0 ? 0 : JUM.cue,
    part = JUM.t >= JUM_END ? 0 : JUM_CUES[k][1],
    t = JUM.t;
  if (!part) {
    const [x, z] = S.w(M0.x + 0.1, M0.z + 0.52);
    poseRig(R, x, KIC.G + 0.55, z, S.rot - Math.PI / 2, 0, 0, 1);
    R.uaL.rotation.set(-0.75, 0, 0.1);
    R.uaR.rotation.set(-0.75, 0, -0.1);
    R.faL.rotation.set(-0.5, 0, -0.2);
    R.faR.rotation.set(-0.5, 0, 0.2);
    R.head.rotation.set(0.05, 0.75, 0);
    return commitRig(e.rec);
  }
  const [x, z] = S.w(M0.x - 0.42, M0.z + 0.5),
    say = Math.sin(t * 0.37) * 0.5 + 0.5,
    dua = /O Allah|Our Lord/.test(JUM_CUES[k][3]);
  poseRig(R, x, KIC.G + 0.5, z, S.rot + Math.sin(t * 0.23) * 0.16, 0, 0);
  R.head.rotation.set(0.1 + Math.sin(t * 1.9) * 0.025, Math.sin(t * 0.31) * 0.32, 0);
  if (dua)
    for (const [s, n] of [
      ['L', 1],
      ['R', -1]
    ]) {
      R['ua' + s].rotation.set(-0.55, 0, 0.16 * n);
      R['fa' + s].rotation.set(-1.45, 0, -0.28 * n);
    }
  else {
    R.uaL.rotation.set(-0.42, 0, 0.14);
    R.faL.rotation.set(-0.85, 0, -0.12);
    R.uaR.rotation.set(-0.35 - say * 0.5, 0, -0.2 - say * 0.15);
    R.faR.rotation.set(-0.95 - Math.sin(t * 2.3) * 0.16 * say - say * 0.25, 0, 0.1);
  }
  commitRig(e.rec);
}
function jumTick(dt) {
  const e = JUM.env;
  jumUi();
  if (!JUM.on) return;
  const { P, cam } = e;
  if (Math.hypot(P.x - KIC.S.x, P.z - KIC.S.z) > 75) return jumToggle(false);
  jumTime.value += dt;
  e.setHour(13.05);
  jumImam();
  // the closest worshippers, seen or beside you, become full figures
  if ((JUM.pickT -= dt) < 0) {
    JUM.pickT = 0.25;
    const c = cam.position,
      best = [],
      look = cam.getWorldDirection(jumDir);
    for (const s of JUM.seats) {
      const d = Math.hypot(s.x - c.x, s.z - c.z) + Math.abs(s.y + 1.2 - c.y) * 2;
      s.d = d + ((s.x - c.x) * look.x + (s.z - c.z) * look.z < -0.2 ? 5 : 0) - (JUM.near.includes(s) ? 0.5 : 0);
      if (s.d < 11) best.push(s);
    }
    best.sort((a, b) => a.d - b.d);
    best.length = Math.min(best.length, JUM.near.length);
    const keep = new Set(best);
    JUM.near.forEach((s, i) => {
      if (s && !keep.has(s)) {
        jumShow(s, true);
        JUM.near[i] = null;
        e.hide(e.rec + 1 + i);
      } else if (s) keep.delete(s);
    });
    for (const s of keep) {
      const i = JUM.near.indexOf(null),
        L = s.look;
      JUM.near[i] = s;
      jumShow(s, false);
      dress(e.rec + 1 + i, {
        fem: !!s.fem,
        hs: s.fem ? 1 : 0,
        sk: false,
        face: s.fem ? 0 : s.i % 2,
        cut: 0,
        h: L.h,
        skin: L.skin,
        shirt: L.top,
        legs: L.legs,
        shoe: L.skin,
        hair: L.head,
        bag: 0,
        hasBag: false,
        robe: L.robe,
        robeC: L.top,
        scarfC: L.head
      });
    }
  }
  JUM.near.forEach((s, i) => {
    if (s) {
      poseRig(rigs[e.rec + 1 + i], s.x, s.y, s.z, s.yaw, 0, 0, 5);
      commitRig(e.rec + 1 + i);
    }
  });
  // people are solid enough to walk around, soft enough not to trap you
  if (!P.sitting && !P.car) {
    let hit = 0;
    for (const s of JUM.seats) {
      if (Math.abs(s.y - P.y) > 1) continue;
      const fx = s.x + Math.sin(s.yaw) * 0.1,
        fz = s.z + Math.cos(s.yaw) * 0.1,
        dx = P.x - fx,
        dz = P.z - fz,
        d = Math.hypot(dx, dz);
      if (d < 0.5 && d > 0.001) {
        const k = ((0.5 - d) / d) * Math.min(1, dt * 12);
        P.x += dx * k;
        P.z += dz * k;
        hit = 1;
      }
    }
    if (hit) e.resolve();
  }
}
function jumSit() {
  // the nearest free place on this floor, facing the qibla; otherwise where you stand
  const { P } = JUM.env,
    fem = !!JUM.env.fem();
  if (fem !== P.y > KIC.F2 - 1 && KIC.S) {
    JUM.env.toast(fem ? 'The sisters sit upstairs' : 'The brothers sit downstairs', fem ? 'Take the stairs to the first floor.' : 'Find a place in the hall or the lobby.', 4);
    return false;
  }
  let b = null,
    d = 4;
  for (const s of JUM.free) {
    const e = Math.hypot(s.x - P.x, s.z - P.z);
    if (Math.abs(s.y - P.y) < 1 && e < d) {
      d = e;
      b = s;
    }
  }
  if (b) {
    P.x = b.x;
    P.z = b.z;
  }
  P.yaw = KIC.S.rot + Math.PI;
  P.sitting = true;
  P.v = 0;
  return true;
}
