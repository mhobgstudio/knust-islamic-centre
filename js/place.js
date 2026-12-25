// The small world around the Islamic Centre: its size, its two roads and the lie of the land. One unit is one metre.
const HALF = 170,
  OX = 0,
  PRAYER = { people: [], trees: [] },
  FLATS = [],
  FULL = 2 * HALF;
const NT = { mosq: [0, 0, 20, 26.5, -1.369] }; // where the building stands and which way it faces
const roads = {
  // centre lines, metres from the middle of the building
  chapel: {
    w: 6,
    lane: 1,
    p: [
      [-60.5, -219],
      [-68, -146],
      [-67.5, -128],
      [-54, -90],
      [-52, -23],
      [-58, 20],
      [-68.2, 48],
      [-67, 57.8],
      [-73.4, 72.7],
      [-90, 95],
      [-105, 120],
      [-122, 165],
      [-130, 215]
    ]
  },
  lane: {
    w: 5,
    lane: 1,
    p: [
      [-68, 44],
      [-108, 40],
      [-124, 34],
      [-150, 30],
      [-215, 26]
    ]
  }
};
const hillH = () => 0,
  deckAt = () => 0,
  lifted = S => S; // level ground; only the bank beside the building falls away (PIT)

function buildRoads() {
  sampleRoads();
  const all = Object.values(roads),
    drive = p => {
      const [x, z] = KIC.local(p.x, p.z);
      return Math.abs(x - KIC.M) < 5.4 && z > 30;
    };
  all.forEach((r, k) => {
    const h = r.w / 2,
      y = 0.11 + k * 0.004,
      near = p => all.some(o => o !== r && o.pts.some(q => Math.hypot(q.x - p.x, q.z - p.z) < o.w / 2 + 3));
    ribbon('asphalt', r.pts, -h, h, y, 8);
    for (const s of [-1, 1]) {
      const clear = (a, b) => !near(a) && !near(b) && !drive({ x: a.x - a.tz * h * s, z: a.z + a.tx * h * s });
      ribbon('kerb', r.pts, s * h, s * (h + 0.3), 0.24, 0, clear);
      kerbSide(r.pts, s * h, s, 0.24, clear, -1);
      kerbSide(r.pts, s * (h + 0.3), s, 0.24, clear, 1);
    }
    shapes.unshift({ cls: 1, road: r });
  });
}
function buildFurniture() {
  // street lamps along the road, benches and lamps on the forecourt
  const lamp = (S, x, z, ry) => {
    const c = Math.sin(ry),
      d = Math.cos(ry);
    S.cyl('steel', 0.06, 0.1, 7, x, 0, z, 6);
    S.box('steel', 0.1, 0.1, 2, x + c * 0.9, 6.9, z + d * 0.9, ry);
    S.box('lampOn', 0.3, 0.1, 0.8, x + c * 1.7, 6.8, z + d * 1.7, ry);
    const [X, Z] = S.w(x, z);
    circles.push({ x: X, z: Z, r: 0.15 });
    lampPos.push(S.w(x + c * 1.7, z + d * 1.7));
  };
  roads.chapel.pts.forEach((p, i) => {
    if (i % 12 !== 6) return;
    const o = roads.chapel.w / 2 + 0.9,
      [lx, lz] = KIC.local(p.x + p.tz * o, p.z - p.tx * o);
    if (Math.abs(lx - KIC.M) < 7 && lz > 30) return;
    lamp(siteG(p.x + p.tz * o, p.z - p.tx * o, Math.atan2(-p.tz, p.tx)), 0, 0, 0);
  });
  const S = KIC.S;
  for (const x of [-13.7, 17.9]) for (const z of [19, 30]) lamp(S, x, z, x < 0 ? Math.PI / 2 : -Math.PI / 2);
  for (const e of [-1, 1])
    for (const z of [36, 43]) {
      const x = KIC.M + e * 6.2,
        r = (-e * Math.PI) / 2;
      S.box('bench', 2.6, 0.1, 0.55, x, 0.45, z, r);
      S.box('bench', 2.6, 0.5, 0.08, x + e * 0.3, 0.6, z, r);
      S.box('dark', 2.2, 0.45, 0.08, x, 0, z, r);
      S.hard(2.6, 0.7, x, z, r, 1);
    }
}
const MAPN = 1360,
  S2M = FULL / MAPN;
let maskData, mapCanvas;
function buildGround(scene) {
  const real = M.lawn.mat.bumpMap,
    t = (real || M.grass.mat.map).clone();
  t.repeat.set(700 / (real ? 3.03 : 9), 700 / (real ? 3.11 : 9));
  t.needsUpdate = true;
  ground = { mask: { value: null } };
  const cut = lim => `if(max(abs(vW.x),abs(vW.y))<${HALF - 1}.&&texture2D(uMask,(vW+${HALF}.)/${FULL}.).r>${lim})discard;`,
    where = s => {
      s.uniforms.uMask = ground.mask;
      s.vertexShader = 'varying vec2 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xz;');
    };
  const m = (ground.m = new THREE.MeshStandardMaterial({ map: t, roughness: 1 }));
  m.onBeforeCompile = s => {
    // large soft patches so the grass never looks tiled
    where(s);
    s.fragmentShader =
      'varying vec2 vW;uniform sampler2D uMask;\nfloat h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}\n' +
      s.fragmentShader.replace(
        '#include <map_fragment>',
        pitMask('vW') +
          cut('.5') +
          'vec2 u2=vMapUv.yx*.37+.31;float k9=smoothstep(.35,.65,n2(vW*.27)*.6+n2(vW*.07)*.4);diffuseColor*=mix(texture2D(map,vMapUv),texture2D(map,u2),k9*.85);\nfloat q=n2(vW*.035)*.6+n2(vW*.12)*.4;diffuseColor.rgb*=mix(vec3(.78,.86,.7),vec3(1.1,1.05,.88),q);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.26,.15),smoothstep(.74,.86,n2(vW*.075+9.))*.55);'
      );
  };
  const g = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), m);
  g.rotation.x = -Math.PI / 2;
  g.receiveShadow = true;
  scene.add(g);
  const e = new THREE.MeshLambertMaterial({ color: 0x8b8062 });
  e.onBeforeCompile = s => {
    where(s);
    s.fragmentShader = 'varying vec2 vW;uniform sampler2D uMask;\n' + s.fragmentShader.replace('#include <map_fragment>', pitMask('vW') + cut('.9'));
  };
  const u = new THREE.Mesh(new THREE.PlaneGeometry(FULL, FULL), e);
  u.rotation.x = -Math.PI / 2;
  u.position.y = -0.12;
  u.receiveShadow = true;
  scene.add(u); // bare earth closes any crack between paving and turf
  const h = new THREE.RingGeometry(230, 900, 90, 9);
  h.rotateX(-Math.PI / 2);
  const p = h.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i),
      d = Math.hypot(x, z),
      a = Math.atan2(z, x);
    p.setY(i, Math.max(-1, (d - 250) * 0.07) * (1 + 0.5 * Math.sin(a * 5) + 0.35 * Math.sin(a * 11 + 2)) - 0.5);
  }
  h.computeVertexNormals();
  scene.add(new THREE.Mesh(h, new THREE.MeshLambertMaterial({ color: 0x4f6f3a })));
}
