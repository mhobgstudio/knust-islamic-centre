'use strict';
const $ = s => document.querySelector(s);
const V3 = THREE.Vector3;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const angd = (a, b) => {
  let d = (b - a) % 6.28318;
  if (d > 3.14159) d -= 6.28318;
  if (d < -3.14159) d += 6.28318;
  return d;
};
const KEY = 'knust-islamic-centre-1';
let save = { found: [], hall: 'queens', best: {}, quality: null, sound: true, time: 9 };
try {
  Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}'));
} catch (e) {}
const store = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch (e) {}
};
const cv = $('#c');
const renderer = start3D(cv);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.86;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(62, 1, 0.35, 3300);
scene.fog = new THREE.Fog(0xbfd9ea, 160, 1000);
const touch = matchMedia('(pointer:coarse)').matches;
if (touch) document.body.classList.add('touch');

/* ---------- sky, sun, clouds ---------- */
const sunDir = new V3();
const skyU = {
  sun: { value: sunDir },
  top: { value: new THREE.Color() },
  hor: { value: new THREE.Color() },
  glow: { value: new THREE.Color() },
  night: { value: 0 },
  t: { value: 0 },
  cover: { value: 0 },
  dust: { value: 0 }
};
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(3000, 32, 20),
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: skyU,
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform vec3 sun,top,hor,glow;uniform float night,t,cover,dust;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),m=max(dot(v,sun),0.);vec3 c=mix(hor,top,pow(y,.55));c+=glow*(pow(m,6.)*.35+pow(m,60.)*.5)+vec3(1.,.95,.85)*smoothstep(.9993,.9997,m)*3.*(1.-night)*(1.-cover*.97)*(1.-dust*.8);
if(v.y>.015){vec2 p=v.xz/(v.y+.18)*1.35+t*.004;float q=fb(p),k=smoothstep(.47-cover*.42,.78-cover*.42,q)*(1.-dust*.85);float l=smoothstep(.4,.95,fb(p+sun.xz*.16));vec3 cl=mix(vec3(1.02,1.,.98),vec3(.6,.65,.72),l*.75)*mix(1.,.1,night)*(1.-cover*.38)+glow*.35*pow(m,3.);c=mix(c,cl,k*.88*smoothstep(.015,.16,v.y));
c+=vec3(step(.9975,h(floor(v.xz/(v.y+.4)*260.))))*night*(1.-k)*.8;}gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`
  })
);
sky.frustumCulled = false;
scene.add(sky);
const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true;
sun.shadow.bias = -0.00012;
sun.shadow.normalBias = 0.035;
scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(0xfff0dc, 0xbf9f7c, 1);
scene.add(hemi);
const moonC = new THREE.Color(0x8fa8d8);
const C = c => new THREE.Color(c);
const pal = [
  // sun height, top, horizon, glow, sunlight, sun strength, ambient, fog
  [-0.25, C('#0b1630'), C('#26365a'), C('#0a1020'), moonC, 1.5, 1.7],
  [-0.02, C('#23345f'), C('#b9707a'), C('#c04a2a'), C('#ff9a62'), 1.2, 1.2],
  [0.14, C('#3f7cc0'), C('#f0c79c'), C('#e88a3c'), C('#ffc07a'), 2.5, 0.8],
  [0.42, C('#2a74c8'), C('#b5d6ec'), C('#fff0d0'), C('#fff1dc'), 3.3, 1],
  [1, C('#1f69c4'), C('#b9dcf2'), C('#fff6e4'), C('#fffaf0'), 3.5, 1.05]
];
const pm = new THREE.PMREMGenerator(renderer);
const skyScene = new THREE.Scene();
let envT = -99;
let envRT;
function setTime(h) {
  const a = ((h - 6) / 12) * Math.PI,
    e = Math.sin(a) * 0.95,
    up = e > -0.06;
  sunDir.set(Math.cos(a) * 0.85, e, 0.42).normalize();
  let i = 0;
  while (i < pal.length - 2 && e > pal[i + 1][0]) i++;
  const A = pal[i],
    B = pal[i + 1],
    t = clamp((e - A[0]) / (B[0] - A[0]), 0, 1),
    mix = k => A[k].clone().lerp(B[k], t);
  skyU.top.value.copy(mix(1));
  skyU.hor.value.copy(mix(2));
  skyU.glow.value.copy(mix(3));
  const night = 1 - clamp((e + 0.12) / 0.24, 0, 1);
  skyU.night.value = night;
  sun.color.copy(mix(4));
  sun.intensity = lerp(A[5], B[5], t) * 0.95;
  hemi.intensity = lerp(A[6], B[6], t) * 1.12;
  scene.fog.color.copy(skyU.hor.value).lerp(C('#8fae8a'), 0.12 * (1 - night));
  weatherLight();
  sun.userData.dir = up ? sunDir.clone() : new V3(-sunDir.x, Math.max(0.4, -sunDir.y), 0.4).normalize();
  if (sun.userData.dir.y < 0.12) sun.userData.dir.y = 0.12;
  for (const f of facades) f.emissiveIntensity = night * 1.1;
  M.lampOn.mat.emissiveIntensity = night * 3;
  glow.material.opacity = night * 0.8;
  glow.visible = night > 0.03;
  if (Math.abs(h - envT) > 0.35) {
    envT = h;
    skyScene.add(sky);
    const o = envRT;
    envRT = pm.fromScene(skyScene, 0.03, 1, 3500);
    scene.add(sky);
    scene.environment = envRT.texture;
    o && o.dispose();
  }
  return night;
}
const glow = new THREE.InstancedMesh(
  new THREE.PlaneGeometry(17, 17).rotateX(-Math.PI / 2),
  new THREE.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: 0xffcf86,
    map: tex(
      canvas(128, 128, g => {
        const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        r.addColorStop(0, 'rgba(255,255,255,.75)');
        r.addColorStop(0.5, 'rgba(255,255,255,.22)');
        r.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = r;
        g.fillRect(0, 0, 128, 128);
      })
    )
  }),
  1200
);

/* ---------- quality ---------- */
const Q = {
  Low: { px: 0.8, sh: 1024, far: 760, grass: 0, shadow: 45, tree: 90 },
  Medium: { px: 1, sh: 2048, far: 1100, grass: 9000, shadow: 65, tree: 170 },
  High: { px: 1.6, sh: 4096, far: 1700, grass: 20000, shadow: 85, tree: 330 }
};
let q = save.quality || (touch ? 'Low' : 'Medium');
function setQ(n, manual) {
  q = n;
  const s = Q[n];
  renderer.setPixelRatio(Math.min(devicePixelRatio, s.px));
  sun.shadow.mapSize.set(s.sh, s.sh);
  sun.shadow.map && (sun.shadow.map.dispose(), (sun.shadow.map = null));
  const c = sun.shadow.camera;
  c.left = c.bottom = -s.shadow;
  c.right = c.top = s.shadow;
  c.near = 1;
  c.far = 420;
  c.updateProjectionMatrix();
  scene.fog.far = s.far;
  scene.fog.near = s.far * 0.16;
  if (grass) grass.count = s.grass;
  if (manual) {
    save.quality = n;
    store();
  }
  $('#qual').replaceChildren(
    ...Object.keys(Q).map(k => {
      const b = document.createElement('button');
      b.textContent = k;
      b.className = k === q ? '' : 'q';
      b.onclick = () => setQ(k, 1);
      return b;
    })
  );
  drawRate();
  size();
}
function size() {
  renderer.setSize(innerWidth, innerHeight, false);
  cam.aspect = innerWidth / innerHeight;
  cam.fov = cam.aspect < 1 ? 74 : 60;
  cam.updateProjectionMatrix();
}
addEventListener('resize', size);

/* ---------- grass tufts that follow the player ---------- */
let grass;
let gx = 1e9;
let gz = 1e9;
const GN = 20000;
const GR = 27;
function initGrass() {
  const P = [],
    N = [],
    K = [];
  for (let b = 0; b < 9; b++) {
    const a = b * 1.3,
      e = 0.06 + b * 0.03,
      x = Math.cos(b * 2.4) * e,
      z = Math.sin(b * 2.4) * e,
      h = 0.1 + (b % 4) * 0.035,
      w = 0.014,
      dx = Math.cos(a) * w,
      dz = Math.sin(a) * w;
    P.push(x - dx, 0, z - dz, x + dx, 0, z + dz, x + dz * 2, h, z + dx * 2);
    N.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
    K.push(0.1, 0.17, 0.035, 0.1, 0.17, 0.035, 0.3, 0.4, 0.12);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3));
  grass = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), GN);
  grass.material.onBeforeCompile = softBack;
  grass.frustumCulled = false;
  grass.receiveShadow = true;
  scene.add(grass);
}
const h2 = (a, b) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
function moveGrass(x, z, force) {
  if (!grass.count || (!force && Math.hypot(x - gx, z - gz) < 7)) return;
  gx = x;
  gz = z;
  const n = grass.count,
    st = (2 * GR) / Math.sqrt(n),
    A = grass.instanceMatrix.array;
  let i = 0;
  const x0 = Math.floor((x - GR) / st),
    z0 = Math.floor((z - GR) / st),
    m = Math.floor(Math.sqrt(n));
  for (let a = 0; a < m; a++)
    for (let b = 0; b < m; b++, i++) {
      const u = x0 + a,
        v = z0 + b,
        r = h2(u, v),
        X = (u + r) * st,
        Z = (v + h2(v, u)) * st,
        d = Math.hypot(X - x, Z - z),
        sf = surface(X, Z),
        s = KIC.bare(X, Z) ? 0 : (sf === 0 ? 1.25 : sf === 4 ? 0.55 : 0) * clamp((GR - d) / 10, 0, 1) * (0.6 + r * 0.8),
        c = Math.cos(r * 6.28) * s,
        q0 = Math.sin(r * 6.28) * s,
        o = i * 16;
      A[o] = c;
      A[o + 1] = 0;
      A[o + 2] = -q0;
      A[o + 3] = 0;
      A[o + 4] = 0;
      A[o + 5] = s;
      A[o + 6] = 0;
      A[o + 7] = 0;
      A[o + 8] = q0;
      A[o + 9] = 0;
      A[o + 10] = c;
      A[o + 11] = 0;
      A[o + 12] = X;
      A[o + 13] = 0.03 + (s > 0 ? pitH(X, Z) : 0);
      A[o + 14] = Z;
      A[o + 15] = 1;
    }
  for (; i < n; i++) A[i * 16] = A[i * 16 + 5] = A[i * 16 + 10] = 0;
  grass.instanceMatrix.needsUpdate = true;
}

/* ---------- collision ---------- */
function hitOBB(s, x, z, r) {
  const dx = x - s.x,
    dz = z - s.z,
    lx = dx * s.c - dz * s.s,
    lz = dx * s.s + dz * s.c,
    qx = clamp(lx, -s.hw, s.hw),
    qz = clamp(lz, -s.hd, s.hd);
  let ex = lx - qx,
    ez = lz - qz,
    d = Math.hypot(ex, ez);
  if (d >= r) return null;
  if (d < 1e-6) {
    const px = s.hw - Math.abs(lx),
      pz = s.hd - Math.abs(lz);
    if (px < pz) {
      ex = Math.sign(lx) || 1;
      ez = 0;
      d = -px;
    } else {
      ex = 0;
      ez = Math.sign(lz) || 1;
      d = -pz;
    }
  } else {
    ex /= d;
    ez /= d;
  }
  const p = r - d;
  return [(ex * s.c + ez * s.s) * p, (-ex * s.s + ez * s.c) * p];
}
const SGRID = { n: 0, m: new Map() };
const NONE = [];
function solidsBy(x, z) {
  for (; SGRID.n < solids.length; SGRID.n++) {
    const s = solids[SGRID.n],
      R = Math.hypot(s.hw, s.hd) + 4;
    for (let i = Math.floor((s.x - R) / 40); i <= Math.floor((s.x + R) / 40); i++)
      for (let j = Math.floor((s.z - R) / 40); j <= Math.floor((s.z + R) / 40); j++) {
        const k = i * 4096 + j;
        let l = SGRID.m.get(k);
        l || SGRID.m.set(k, (l = []));
        l.push(s);
      }
  }
  return SGRID.m.get(Math.floor(x / 40) * 4096 + Math.floor(z / 40)) || NONE;
}
const CGRID = { n: 0, m: new Map() };
function circlesBy(x, z) {
  for (; CGRID.n < circles.length; CGRID.n++) {
    const c = circles[CGRID.n],
      R = c.r + 3;
    for (let i = Math.floor((c.x - R) / 20); i <= Math.floor((c.x + R) / 20); i++)
      for (let j = Math.floor((c.z - R) / 20); j <= Math.floor((c.z + R) / 20); j++) {
        const k = i * 1000 + j;
        (CGRID.m.get(k) || CGRID.m.set(k, []).get(k)).push(c);
      }
  }
  return CGRID.m.get(Math.floor(x / 20) * 1000 + Math.floor(z / 20)) || NONE;
}
function resolve(o, r, y = 0) {
  let hit = 0;
  for (let k = 0; k < 2; k++) {
    for (const s of solidsBy(o.x, o.z)) {
      if (y > s.h - (o === P && s.step ? 0.56 : 0.25) || y + 1.6 < (s.y0 || 0) || Math.abs(s.x - o.x) + Math.abs(s.z - o.z) > s.hw + s.hd + r + 8) continue;
      const p = hitOBB(s, o.x, o.z, r);
      if (p) {
        o.x += p[0];
        o.z += p[1];
        hit = Math.max(hit, Math.hypot(...p));
      }
    }
    for (const c of circlesBy(o.x, o.z)) {
      if (c.soft) continue;
      const dx = o.x - c.x,
        dz = o.z - c.z,
        d = Math.hypot(dx, dz),
        m = c.r + r;
      if (d < m && d > 1e-5) {
        o.x += (dx / d) * (m - d);
        o.z += (dz / d) * (m - d);
        hit = Math.max(hit, m - d);
      }
    }
  }
  hit = Math.max(hit, hitInside(o, r, y));
  o.x = clamp(o.x, -HALF + 3, HALF - 3);
  o.z = clamp(o.z, -HALF + 3, HALF - 3);
  return hit;
}
const near = [];
let nearAt = 0;
function camBlocked(x, y, z) {
  for (const s of near) {
    if (y > s.h + 0.2 || y < (s.y0 || 0) - 0.1) continue;
    const dx = x - s.x,
      dz = z - s.z,
      lx = dx * s.c - dz * s.s,
      lz = dx * s.s + dz * s.c;
    if (Math.abs(lx) < s.hw + 0.3 && Math.abs(lz) < s.hd + 0.3) return true;
  }
  return y < 0.25 + pitH(x, z) || camInside(x, y, z);
}

/* ---------- state ---------- */
const P = { x: 0, y: 0, z: 0, vy: 0, yaw: 0, v: 0, ph: 0, car: null };
const look = { yaw: 0, pitch: 0.16, d: 5, cd: 5 };
const keys = {};
const stick = { x: 0, y: 0 };
let inPano = null;
let hour = save.time;
let night = 0;
let T = 0;
let sayT = 0;
let toastT = 0;
const npcs = [];
const beacons = [];
const ui = { task: $('#task'), prompt: $('#prompt'), say: $('#say'), toast: $('#toast'), where: $('#where'), speed: $('#speed') };
function toast(a, b = '', s = 3.2) {
  ui.toast.children[0].textContent = a;
  ui.toast.children[1].textContent = vrWords(b);
  ui.toast.classList.add('on');
  toastT = s;
}
function say(t) {
  ui.say.textContent = t;
  ui.say.hidden = false;
  sayT = 5;
}
function beep(f, d = 0.15, type = 'sine', v = 0.12, f2) {
  if (!AC || !save.sound) return;
  const o = AC.createOscillator(),
    g = AC.createGain(),
    t = AC.currentTime;
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  f2 && o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.0008, t + d);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + d);
}
const chime = () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.35, 'triangle', 0.14), i * 90));
function surfaceY(x, z) {
  const s = surface(x, z);
  return s === 1 ? 0.15 : s === 2 ? 0.1 : 0.05;
}
const has = id => save.found.includes(id);
const nearestView = () => {
  let n = null,
    d = 1e9;
  for (const b of beacons)
    if (!has(b.id)) {
      const e = Math.hypot(b.x - P.x, b.z - P.z);
      if (e < d) {
        d = e;
        n = b;
      }
    }
  return n;
};
{
  const s = $('#stick'),
    k = s.firstElementChild;
  let id = null;
  const mv = e => {
    const r = s.getBoundingClientRect();
    let x = (e.clientX - r.left - 64) / 50,
      y = (e.clientY - r.top - 64) / 50;
    const l = Math.hypot(x, y);
    if (l > 1) {
      x /= l;
      y /= l;
    }
    stick.x = x;
    stick.y = y;
    k.style.transform = `translate(${x * 40}px,${y * 40}px)`;
  };
  s.onpointerdown = e => {
    audio();
    id = e.pointerId;
    s.setPointerCapture(id);
    mv(e);
  };
  s.onpointermove = e => e.pointerId === id && mv(e);
  s.onpointerup = s.onpointercancel = () => {
    id = null;
    stick.x = stick.y = 0;
    k.style.transform = '';
  };
}

/* ---------- pace: a device gets hot when it draws more pictures than anybody sees. The number of pictures a second is limited, and lower while nothing happens ---------- */
const PACE = { at: 0, act: 0, n: 0, hz: 60, slow: 0 };
const topRate = () => save.rate || (touch ? 30 : 60);
function pace(busy) {
  // true when it is time for the next picture; busy: the player moves or something runs by itself
  const t = performance.now(),
    idle = t - PACE.act;
  let hz = playing ? topRate() : 24;
  if (playing && !busy) hz = Math.min(hz, idle > 60e3 ? 15 : idle > 4e3 ? 30 : 60);
  PACE.hz = hz;
  const gap = t - PACE.at,
    want = 1000 / hz;
  if (gap < want - 2) return false;
  PACE.at = gap > want * 2 ? t : PACE.at + want;
  return true;
}

// shadows are the campus drawn a second time: every second picture is enough, every third on the lower settings
function paceShadows() {
  const S = renderer.shadowMap;
  S.autoUpdate = false;
  if (PACE.n++ % (PACE.hz <= 30 ? 2 : q === 'High' ? 2 : 3) === 0) S.needsUpdate = true;
}

// quality goes down whenever the device cannot keep up, also later when it has become warm; it goes up only at the start
function paceQuality(raw) {
  if (!playing || save.quality || document.hidden || raw > 0.5) return;
  fpsA += raw;
  if (++fpsN < 90) return;
  const f = 90 / fpsA;
  fpsN = fpsA = 0;
  if (f < PACE.hz * 0.72) {
    if (++PACE.slow > 1 || f < PACE.hz * 0.45) {
      PACE.slow = 0;
      fpsD = 9;
      if (q !== 'Low') setQ(q === 'High' ? 'Medium' : 'Low');
    }
  } else {
    PACE.slow = 0;
    if (fpsD++ < 3 && PACE.hz === 60 && f > 57 && q === 'Medium' && !touch) setQ('High');
  }
}
function drawRate() {
  const e = $('#rate');
  if (e)
    e.replaceChildren(
      ...[
        [30, 'Cool (30)'],
        [60, 'Smooth (60)']
      ].map(([n, t]) => {
        const b = document.createElement('button');
        b.textContent = t;
        b.className = n === topRate() ? '' : 'q';
        b.onclick = () => {
          save.rate = n;
          store();
          drawRate();
        };
        return b;
      })
    );
}

/* ---------- small helpers ---------- */
const el = (t, c, x) => {
  const n = document.createElement(t);
  if (c) n.className = c;
  if (x !== undefined) n.textContent = x;
  return n;
};
const HM = {
  walk: 0,
  ball: 65,
  sell: 88,
  cast: 96,
  peer: 104,
  all: 116,
  rec: 116,
  tot: 142,
  wud: 142,
  job: 145,
  cls: 167,
  jobEnd: 181,
  ev: 217,
  lib: 218,
  day: 228,
  stand: 243,
  end: 251
};
const hideRig = i => {
  if (rigs[i]) {
    rigs[i].root.position.y = -50;
    crowd.vis[i] = 0;
  }
};

/* ---------- conversation panel ---------- */
let dlg = null;
function talkBox(who, text, opts) {
  $('#dlg').className = '';
  document.exitPointerLock?.();
  for (const k in keys) keys[k] = 0;
  const d = $('#dlg');
  dlg = opts;
  d.hidden = false;
  d.replaceChildren(
    el('b', '', who),
    el('p', '', text),
    ...opts.map(([t, f], i) => {
      const b = el('button', i ? 'q' : '', t),
        kb = el('kbd', '', i + 1);
      b.prepend(kb);
      b.onclick = () => pickOpt(i);
      return b;
    })
  );
  d.querySelector('button')?.focus();
  shareOut(who, text);
}
function dlgKey(e) {
  // arrows, W and S walk through the choices, Enter or Space takes one, a number takes it at once; true when the key was used
  const n = /^(?:Digit|Numpad)([1-9])$/.exec(e.code),
    d = /^(ArrowDown|ArrowRight|KeyS)$/.test(e.code) ? 1 : /^(ArrowUp|ArrowLeft|KeyW)$/.test(e.code) ? -1 : 0,
    l = [...document.querySelectorAll('#dlg button:not(.send), #dlg input')];
  if (!dlg || !l.length) return false;
  const at = l.indexOf(document.activeElement);
  if (n) pickOpt(n[1] - 1);
  else if (d) {
    const b = l[at < 0 ? (d > 0 ? 0 : l.length - 1) : (at + d + l.length) % l.length];
    b.focus();
    b.scrollIntoView({ block: 'nearest' });
  } else if (e.code === 'Enter' || e.code === 'Space') {
    if (!e.repeat) pickOpt(Math.max(0, at));
  } else return false;
  e.preventDefault();
  return true;
}
function pickOpt(i) {
  const o = dlg?.[i];
  if (!o) return;
  dlg = null;
  $('#dlg').hidden = true;
  cv.focus();
  o[1]?.();
}

/* ---------- sound ---------- */
let nb;
let loop = {};
function sounds() {
  // every loop is made here, no recordings needed
  if (!AC || loop.on) return;
  loop.on = 1;
  const n = AC.sampleRate * 3;
  nb = AC.createBuffer(1, n, AC.sampleRate);
  const d = nb.getChannelData(0);
  let b = 0;
  for (let i = 0; i < n; i++) {
    const w = Math.random() * 2 - 1;
    b = (b + 0.02 * w) / 1.02;
    d[i] = w * 0.5 + b * 3;
  }
  const mk = (type, f, qv) => {
    const s = AC.createBufferSource(),
      q = AC.createBiquadFilter(),
      g = AC.createGain();
    s.buffer = nb;
    s.loop = true;
    q.type = type;
    q.frequency.value = f;
    q.Q.value = qv;
    g.gain.value = 0;
    s.connect(q).connect(g).connect(master);
    s.start(0, Math.random() * 2);
    return { g: g.gain, f: q.frequency };
  };
  Object.assign(loop, {
    rain: mk('highpass', 1400, 0.3),
    wind: mk('bandpass', 320, 0.6),
    road: mk('lowpass', 170, 0.8),
    crowd: mk('bandpass', 620, 1.6),
    water: mk('bandpass', 900, 0.5),
    cricket: null
  });
  const o = AC.createOscillator(),
    a = AC.createGain(),
    l = AC.createOscillator(),
    lg = AC.createGain(),
    g = AC.createGain();
  o.type = 'triangle';
  o.frequency.value = 4300;
  a.gain.value = 0.5;
  l.frequency.value = 17;
  lg.gain.value = 0.5;
  l.connect(lg).connect(a.gain);
  g.gain.value = 0;
  o.connect(a).connect(g).connect(master);
  o.start();
  l.start();
  loop.cricket = { g: g.gain };
}
function hiss(f, q, v, d, type = 'bandpass', f2) {
  if (!AC || !nb || !save.sound) return;
  const s = AC.createBufferSource(),
    b = AC.createBiquadFilter(),
    g = AC.createGain(),
    t = AC.currentTime;
  s.buffer = nb;
  b.type = type;
  b.frequency.setValueAtTime(f, t);
  f2 && b.frequency.exponentialRampToValueAtTime(f2, t + d);
  b.Q.value = q;
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.0005, t + d);
  s.connect(b).connect(g).connect(master);
  s.start(t, Math.random() * 2, d + 0.05);
}

// Birds: whistled phrases from a random side
function birdsong() {
  const pat = pick([
      [2600, 3300, 2900],
      [3600, 3500, 3600, 3500],
      [1900, 2300],
      [4100, 3200, 4300, 3100, 4200]
    ]),
    v = 0.012 + Math.random() * 0.014;
  pat.forEach((f, i) => setTimeout(() => beep(f * (0.97 + Math.random() * 0.06), 0.11, 'sine', v, f * (Math.random() < 0.5 ? 1.18 : 0.88)), i * (90 + Math.random() * 50)));
}

/* ---------- the Quran reader, sitting down in the Islamic Centre, and the recitation heard around it ---------- */
const quran = { n: 0, au: null, q: [], lang: '', now: 0, part: 0, at: -2, tm: 0 };
let quranLoad = null;
const quranText = () =>
  window.QURAN_TEXT
    ? Promise.resolve()
    : (quranLoad ||= new Promise((ok, no) => {
        const s = document.createElement('script');
        s.src = 'js/quran-text.js';
        s.onload = ok;
        s.onerror = () => {
          quranLoad = null;
          s.remove();
          no();
        };
        document.head.append(s);
      }));
const quranLang = () => (['both', 'ar', 'en'].includes(save.quranLang) ? save.quranLang : 'both');
function quranButtons() {
  const has = !quran.n || hasReading(quran.n, 'ar'),
    hasEn = !quran.n || hasReading(quran.n, 'en'),
    on = quran.now > 0,
    name = n => SURAHS[n - 1][1];
  $('#qPrev').disabled = quran.n < 1;
  $('#qNext').disabled = quran.n > 113;
  $('#qToc').hidden = !quran.n;
  $('#qPlay').disabled = !has;
  $('#qPlayEn').disabled = !hasEn;
  $('#qStop').hidden = !on;
  $('#qPageInfo').textContent = on
    ? 'Playing ' + name(quran.now) + (quran.lang === 'en' ? ' in English' : '')
    : has
      ? ''
      : hasEn
        ? 'This surah has a recording in English only.'
        : 'There is no recording of this surah in the game.';
}
function renderQuran() {
  const box = $('#qContent'),
    my = quran.n,
    mk = (tag, cls, text, ar) => {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text !== undefined) e.textContent = text;
      if (ar) {
        e.dir = 'rtl';
        e.lang = 'ar';
      }
      return e;
    };
  $('#qLang').value = quranLang();
  quranButtons();
  if (!my) {
    const ul = mk('div', 'qtoc');
    for (const [n, nm, v] of SURAHS) {
      const b = mk('button', '', n + '. ' + nm);
      b.append(mk('small', '', v + ' verses' + (hasReading(n, 'ar') ? ', with recitation' : '')));
      b.onclick = () => openSurah(n);
      ul.append(b);
    }
    box.replaceChildren(ul);
    return;
  }
  if (!window.QURAN_TEXT) {
    box.replaceChildren(mk('p', '', 'Opening the page…'));
    quranText()
      .then(() => quran.n === my && renderQuran())
      .catch(() => box.replaceChildren(mk('p', '', 'The page did not load. Check your connection, then open the surah again.')));
    return;
  }
  const [n, ar, nm, vs] = window.QURAN_TEXT[my - 1],
    lang = quranLang(),
    out = [mk('h3', '', n + '. ' + nm), mk('p', 'qname', 'سورة ' + ar, 1)];
  if (lang !== 'en' && n !== 1 && n !== 9) out.push(mk('p', 'qbis', window.QURAN_TEXT[0][3][0][0], 1));
  vs.forEach(([a, e], i) => {
    const row = mk('div', 'qv');
    row.dataset.v = i;
    if (lang !== 'en') row.append(mk('p', 'qar', arabic(a) + ' \u06dd' + String(i + 1).replace(/\d/g, x => '٠١٢٣٤٥٦٧٨٩'[x]), 1));
    if (lang !== 'ar') row.append(mk('p', 'qen', i + 1 + '. ' + e));
    out.push(row);
  });
  box.replaceChildren(...out);
  quran.at = 0;
}
function openSurah(n) {
  quran.n = clamp(n, 0, 114);
  renderQuran();
  $('#quran').scrollTop = 0;
}
function hallVerse() {
  // what the reciter in the hall is at, for somebody inside the building: [surah, verse from 0, how much is over]
  const a = hallSound.a?.[0];
  if (!a || a.paused || hallSound.v < 0.12 || sheet || JUM.on || !window.QURAN_TEXT || !KIC.S || !(a.duration > 0)) return null;
  const p = kicAt();
  if (Math.abs(p[0]) > 17 || Math.abs(p[1]) > 17 || P.y < KIC.B + 2.4) return null;
  const l = HALLREADS[hallSound.n],
    t = a.currentTime;
  let i = 0;
  while (i + 1 < l.length && l[i + 1][0] <= t) i++;
  return [l[i][1], l[i][2] - 1, clamp((t - l[i][0]) / ((l[i + 1]?.[0] ?? a.duration) - l[i][0]), 0, 1)];
}

/* the verse being recited: on the open page it is marked and kept in view, anywhere else it stands on the screen until the next one begins. QTIMES (quran.js) holds the second at which each verse begins */
function verseNow() {
  // the verse from 0, -1 for the words before the first one, and how much of it is over, 0 to 1
  const n = quran.now,
    a = quran.au,
    vs = window.QURAN_TEXT?.[n - 1]?.[3];
  if (!n || !a || !vs || !(a.duration > 0)) return null;
  const t = a.currentTime;
  if (quran.parts > 1) return [quran.part, t / a.duration];
  const l =
    QTIMES[quran.lang]?.[n] ||
    (quran.guess =
      quran.guess?.n === n
        ? quran.guess
        : Object.assign([], {
            n,
            l: (s => {
              let c = 45;
              const at = vs.map(v => {
                const x = c;
                c += v[0].length + 12;
                return x;
              });
              return at.map(x => (x / c) * a.duration);
            })()
          })).l;
  let i = -1;
  while (i + 1 < l.length && l[i + 1] <= t + 0.12) i++;
  const from = i < 0 ? 0 : l[i],
    to = l[i + 1] ?? a.duration;
  return [i, clamp((t - from) / Math.max(0.1, to - from), 0, 1)];
}
function verseTick() {
  const own = verseNow(),
    hall = own ? null : hallVerse(),
    sur = own ? quran.now : hall?.[0],
    v = own || (hall && hall.slice(1)),
    id = v && sur + ':' + v[0] + (sheet === 'quran' ? 'p' : '');
  let u = $('#verse');
  if (!v || (!playing && !sheet) || dlg) {
    if (u) u.hidden = true;
    quran.at = 0;
    return;
  }
  if (!u) {
    u = el('div');
    u.id = 'verse';
    $('#hud').append(u);
  }
  if (id !== quran.at) {
    quran.at = id;
    const [n, , name, vs] = window.QURAN_TEXT[sur - 1],
      w = vs[v[0]],
      lang = quranLang(),
      mk = (c, x, ar) => {
        const e = el('p', c, x);
        if (ar) {
          e.lang = 'ar';
          e.dir = 'rtl';
        }
        return e;
      };
    for (const e of document.querySelectorAll('#qContent .qv')) e.classList.toggle('now', quran.n === n && +e.dataset.v === v[0]);
    if (sheet === 'quran' && quran.n === n) $('#qContent .now')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    u.replaceChildren(
      ...(w
        ? [
            ...(lang !== 'en' || hall || quran.lang === 'ar' ? [mk('qar', arabic(w[0]), 1)] : []),
            ...(lang !== 'ar' || (own && quran.lang === 'en') ? [mk('qen', w[1])] : []),
            mk('src', name + ', Quran ' + n + ':' + (v[0] + 1))
          ]
        : [mk('qar', arabic(window.QURAN_TEXT[0][3][0][0]), 1), mk('qen', window.QURAN_TEXT[0][3][0][1]), mk('src', name)])
    );
    u.scrollTop = 0;
  }
  u.hidden = sheet === 'quran';
  u.classList.toggle('low', !own);
  if (u.scrollHeight > u.clientHeight + 4) u.scrollTop = clamp(v[1] * 1.25 - 0.15, 0, 1) * (u.scrollHeight - u.clientHeight); // a long verse rolls on with the voice
}
function quranStop() {
  quran.q = [];
  quran.now = 0;
  if (quran.au) {
    quran.au.onended = quran.au.onerror = null;
    quran.au.pause();
  }
  quranButtons();
}
function quranPlay(lang) {
  // from the surah on the page onwards, through every surah that has a recording
  const from = quran.n || 1;
  quranStop();
  quran.lang = lang;
  quranText().catch(() => {});
  quran.tm ||= setInterval(verseTick, 200);
  quran.q = SURAHS.map(s => s[0]).filter(s => s >= from && hasReading(s, lang));
  quranNext(from);
}
function quranNext(at) {
  const n = quran.q.shift();
  if (!n) return quranStop();
  if (at !== n && quran.n === quran.now && quran.now) {
    quran.n = n;
    if (sheet === 'quran') renderQuran();
  }
  quran.now = n;
  const a = (quran.au ||= new Audio());
  const files = readingFiles(n, quran.lang);
  quran.parts = files.length;
  quran.part = -1;
  const play = () => {
    const f = files.shift();
    if (!f) return quranNext();
    quran.part++;
    Promise.resolve(f)
      .then(u => {
        if (quran.now !== n) return;
        a.src = u;
        a.volume = 1;
        return a.play();
      })
      .catch(e => {
        if (e?.name !== 'AbortError' && quran.now === n) a.onerror?.();
      });
  };
  a.onended = play;
  a.onerror = () => {
    quranStop();
    toast('The recitation did not load', 'Check your connection and try again.', 4);
  };
  play();
  quranButtons();
}
$('#qPrev').onclick = () => openSurah(quran.n - 1);
$('#qNext').onclick = () => openSurah(quran.n + 1);
$('#qToc').onclick = () => openSurah(0);
$('#qPlay').onclick = () => quranPlay('ar');
$('#qPlayEn').onclick = () => quranPlay('en');
$('#qStop').onclick = quranStop;
$('#qLang').onchange = () => {
  save.quranLang = $('#qLang').value;
  store();
  renderQuran();
};
$('#bQuran').onclick = () => openSheet('quran');

/* the two booklets on the Islamic Centre's shelves, whole and unchanged, four pages side by side in each file. The guide (80 pages) may be copied only so; the prayer booklet (38 pages) is by Tenfold. Do not crop, drop or reword a page. */
const READS = {
  islam: {
    dir: 'books/guide/',
    of: 80,
    toc: 5,
    tocT: 'Contents',
    w: 952,
    h: 1467,
    t: 'A Brief Illustrated Guide to Understanding Islam',
    by: 'Second edition, by I. A. Ibrahim. Copyright 1997, 1996 I. A. Abu-Harb. Shown whole and unchanged, as the book permits. Website of the book: www.islam-guide.com',
    name: n => (n < 2 ? 'Front cover' : n > 79 ? 'Back cover' : n < 5 ? 'Opening page ' + (n - 1) : n < 79 ? String(n - 4) : 'Last page')
  },
  salah: {
    dir: 'books/salah/',
    of: 38,
    toc: 18,
    tocT: 'The prayer, step by step',
    w: 851,
    h: 1208,
    t: 'My Prayer: a step-by-step prayer guide',
    by: 'By the Tenfold Initiative, www.tenfold.ngo. Shown whole and unchanged.',
    name: n => (n < 2 ? 'Front cover' : n > 37 ? 'Back cover' : n < 3 ? 'Inside cover' : String(n - 2))
  }
};
const guide = { b: 'islam', n: 1, of: 80, at: {} };
const guideFile = n => READS[guide.b].dir + String(Math.ceil(n / 4)).padStart(2, '0') + '.webp';
const guideName = n => READS[guide.b].name(n);
function readBook(b) {
  // take this booklet from the shelf, open where it was left
  if (guide.b !== b) {
    guide.at[guide.b] = guide.n;
    const r = READS[(guide.b = b)],
      im = $('#gImg');
    guide.of = r.of;
    guide.n = guide.at[b] || 1;
    $('#gPage').replaceChildren();
    $('#guide h2').textContent = r.t;
    $('#guide .qcred').textContent = r.by;
    $('#gToc').textContent = r.tocT;
    im.width = r.w;
    im.height = r.h;
    im.style.aspectRatio = r.w + '/' + r.h;
  }
  openSheet('guide');
}
function openGuide(n) {
  n = guide.n = clamp(n, 1, guide.of);
  const im = $('#gImg'),
    sel = $('#gPage');
  if (!sel.options.length) for (let i = 1; i <= guide.of; i++) sel.add(new Option(guideName(i), i));
  sel.value = n;
  $('#gPrev').disabled = n < 2;
  $('#gNext').disabled = n >= guide.of;
  im.alt = READS[guide.b].t + ', ' + (+guideName(n) ? 'page ' : '') + guideName(n);
  {
    const u = guideFile(n);
    im.style.objectPosition = (((n - 1) % 4) / 3) * 100 + '% 0';
    if (im.dataset.f !== guideFile(n)) {
      im.dataset.f = guideFile(n);
      im.src = u;
    }
  }
  if (n < guide.of - 3) new Image().src = guideFile(n + 4);
  $('#guide').scrollTop = 0;
}
$('#gImg').onerror = () => delete $('#gImg').dataset.f && toast('The page did not load', 'Check your connection, then turn the page again.', 5);
$('#gPrev').onclick = () => openGuide(guide.n - 1);
$('#gNext').onclick = () => openGuide(guide.n + 1);
$('#gToc').onclick = () => openGuide(READS[guide.b].toc);
$('#gPage').onchange = e => {
  openGuide(+e.target.value);
  e.target.blur();
};
addEventListener('keydown', e => {
  if (sheet !== 'guide' || e.target.id === 'gPage') return;
  if (e.code === 'ArrowRight') openGuide(guide.n + 1);
  if (e.code === 'ArrowLeft') openGuide(guide.n - 1);
});

/* sitting down: anywhere inside the Islamic Centre */
function kicAt() {
  const S = KIC.S;
  if (!S) return null;
  const dx = P.x - S.x,
    dz = P.z - S.z,
    c = Math.cos(S.rot),
    s = Math.sin(S.rot);
  return [dx * c - dz * s, dx * s + dz * c];
}
function sitOn(s) {
  P.seat = { x: s.x, z: s.z, y: s.top - 0.41, yaw: s.yaw, out: [P.x, P.z, P.y] };
  P.sitting = true;
  P.v = P.vy = P.air = 0;
  look.yaw = s.yaw;
  seatHold();
}
function seatHold() {
  const s = P.seat;
  if (!s) return;
  P.x = s.x;
  P.z = s.z;
  P.y = s.y;
  P.yaw = s.yaw;
  P.v = P.vy = P.air = 0;
}
function leaveSeat() {
  const s = P.seat;
  if (!s) return;
  P.seat = null;
  [P.x, P.z, P.y] = s.out;
}
function seatActs(acts) {
  // a free seat within reach goes before sitting down on the prayer mats
  if (P.sitting || P.v > 1.2 || Math.abs(P.vy) > 0.1 || P.swim) return;
  const s = seatNear(P.x, P.z, P.y, solidsBy, circlesBy);
  if (!s) return;
  const i = acts.findIndex(a => a[0] === 'X'),
    a = ['X', s.desk ? 'Sit on the desk' : 'Sit down', () => sitOn(s)];
  if (i < 0) acts.push(a);
  else acts[i] = a;
}
function standUp() {
  if (!P.sitting) return;
  P.sitting = false;
  leaveSeat();
  if (sheet !== 'quran') quranStop();
}

/* the recitation carries out of the building: at its loudest within 24 m, fading to nothing at 90 m. It stops while somebody talks with the player, while the player writes, while the reader plays and during the prayer lesson, and comes back softly a little later */
const hallSound = { a: null, v: 0, hold: 0 };
const talking = () => !!dlg || talk.open || speech.busy > 0 || VOX.on.size > 0 || !!PRAY.on || quran.now > 0;
function hallRecite(dt) {
  jumSound(dt);
  const S = KIC.S;
  if (!S || !AC) return;
  const d = Math.hypot(P.x - S.x, P.z - S.z);
  let t = clamp((90 - d) / 66, 0, 1);
  t = playing && save.sound && !document.hidden && !JUM.on ? t * t * (3 - 2 * t) * 0.38 : 0;
  hallSound.hold = talking() ? 2.5 : Math.max(0, hallSound.hold - dt);
  if (hallSound.hold) t = 0;
  hallSound.v += (t - hallSound.v) * (1 - Math.exp(-dt * (hallSound.hold ? 6 : 0.9)));
  if (t < 0.002 && hallSound.v < 0.004) {
    if (hallSound.a) for (const a of hallSound.a) if (!a.paused) a.pause();
    return;
  }
  if (!hallSound.a) {
    // one voice at a time, so that the words can be followed; the five recordings take turns
    const a = new Audio();
    a.preload = 'auto';
    a.hold = 1;
    hallSound.a = [a];
    const next = () => {
      hallSound.n = ((hallSound.n ?? Math.floor(Math.random() * 5)) + 1) % 5;
      a.hold = 1;
      a.src = 'snd/radio/radio' + (hallSound.n + 1) + '.mp3';
      a.hold = 0;
    };
    a.onended = next;
    a.onerror = () => {
      a.hold = 1;
      setTimeout(next, 8000);
    };
    next();
    quranText().catch(() => {});
    quran.tm ||= setInterval(verseTick, 200);
  }
  for (const a of hallSound.a) {
    a.volume = clamp(hallSound.v * (hallSound.n === 2 ? 0.6 : 0.9), 0, 1);
    if (a.paused && !a.hold) {
      a.hold = 1;
      a.play().then(
        () => (a.hold = 0),
        () => setTimeout(() => (a.hold = 0), 1500)
      );
    }
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && hallSound.a) {
    hallSound.v = 0;
    for (const a of hallSound.a) a.pause();
  }
});
let ttsCap = null;
function speakEn(t, who, i = 0, fem = false) {
  return sayAloud(t, fem, i, 1, who);
}

/* a talk with somebody who has a name and a life (minds.js), and who remembers the last time */
const goalText = n => (n.lead ? SAY.lead(MINDS[n.lead.i].name) : !n.goal ? SAY.air : (n.act || n.wait > 0 ? SAY.here : SAY.going(n.goal.name)) + ' ' + n.goal.why);

/* the choices under a student's words: questions that follow from what was said last (the AI answers them with the talk so far), the topic that lies closest, and the way out */
const TALKON = {
  life: ['What will you do now?', 'Can I help you with that?'],
  course: ['What is the hardest part of it?', 'Why did you choose it?'],
  tip: ['Did you learn that the hard way?', 'What should I do first?'],
  pal: ['How did you two meet?', 'What do you do together?'],
  like: ['Where do you do that?', 'Can I join you one day?'],
  news: ['Who told you that?', 'What do people say about it?'],
  where: ['What happens there?', 'Do you go there often?']
};
const NEARBY = { life: 'tip', course: 'tip', tip: 'course', pal: 'like', like: 'pal', news: 'where', where: 'news' };
function mindBox(n, t, next) {
  const m = MINDS[n.i],
    K = save.known,
    r = K[m.i],
    p = m.pal,
    not = (n.not ||= []);
  n.talk = 45;
  talkBox.n = n;
  if (SHARE.now?.key !== 's' + n.i) shareSet('s' + n.i, m.name, () => (n.past ||= []), n);
  const topics = [
    ...(n.goal || n.lead?.goal ? [['where', n.act || n.wait > 0 ? 'What are you doing here?' : 'Where are you going?', () => goalText(n)]] : []),
    [
      'life',
      r.fresh ? 'What is the news?' : r.n > 1 ? 'How is that matter going?' : 'What is going on with you?',
      () => {
        r.fresh = 0;
        store();
        return m.life[r.s];
      }
    ],
    ['course', 'How is ' + m.c[0] + '?', () => MIND.say(m, m.t[2], r.n) + ' ' + SAY.where(m)],
    ['tip', 'Any advice for me?', () => MIND.say(m, m.t[3], r.n)],
    ['pal', 'Who are your friends here?', () => (K[p.i]?.n ? SAY.met(m) : SAY.pal(m) + ' ' + (p.hall === m.hall ? SAY.both(m) + ' ' : '') + SAY.look(m))],
    [
      'like',
      'What do you do for fun?',
      () => {
        r.liked = 1;
        store();
        return SAY.like(m) + ' ' + SAY.walk(m);
      }
    ],
    [
      'news',
      'What is new on campus?',
      () => {
        if (n.heard && Math.random() < 0.6) return SAY.by(m) + ' "' + p.life[K[p.i]?.s || 0] + '"';
        const v = nearestView(),
          t2 =
            v && Math.random() < 0.3
              ? 'Looking for the photo spots? Try ' + v.title + ', ' + wayTo(v) + ' of here.'
              : pick([...SAY.lines(m), ...(wx.rain > 0.3 ? [SAY.rain] : []), ...(wx.dust > 0.3 ? [SAY.dust] : []), ...(ball.on ? [SAY.match] : [])]);
        return t2;
      }
    ]
  ].filter(q => !not.includes(q[0]));
  const near = topics.findIndex(q => q[0] === NEARBY[n.link]);
  if (near > 0) topics.unshift(...topics.splice(near, 1));
  const on =
      EASE_URL() && canAsk()
        ? (next?.length ? next : n.link === 'free' ? ['Tell me more about that.', 'Why do you think so?'] : TALKON[n.link] || [])
            .filter(q => !not.some(o => o === q || kicSame(o, q)))
            .slice(0, 3)
        : [],
    first = on.length > 1 ? [] : topics.slice(0, 3 - on.length);
  const end = () => {
    const t = MIND.say(m, m.t[4], r.n);
    quiet();
    speakEn(t, n.voice, n.i, !!m.g);
    n.talk = 3;
    n.not = [];
    talkBox(m.name, t, [
      ...easeForm(t),
      [
        'Bye',
        () => {
          n.talk = 1;
        }
      ]
    ]);
  };
  talkBox(m.name, t, [
    ...easeForm(t),
    ...on.map(q => [
      q,
      () => {
        not.push(q);
        mindReply(n, q, 1);
      }
    ]),
    ...first.map(q => [
      q[1],
      () => {
        quiet();
        not.push(q[0]);
        n.link = q[0];
        const run = speech.run,
          a = q[2]();
        mindPast(n, q[1], a);
        mySay(q[1]).then(() => {
          if (run === speech.run && dlg) speakEn(a, n.voice, n.i, !!m.g);
        });
        mindBox(n, a);
      }
    ]),
    ...(on.length > 1
      ? [
          [
            'Talk about something else',
            () => {
              quiet();
              n.link = '';
              mindBox(n, 'What shall we talk about?');
            }
          ]
        ]
      : []),
    [
      'Say something yourself',
      () => {
        quiet();
        n.talk = 40;
        chatOpen(true);
      }
    ],
    ['Bye for now', end]
  ]);
}
const mindPast = (n, q, a) => {
  (n.past ||= []).push([q, a]);
  if (n.past.length > 5) n.past.shift();
};
function mindReply(n, t, open) {
  // a student answers the player's own words, or a follow-up from the panel (open)
  const m = MINDS[n.i],
    K = (save.known ||= {}),
    r = (K[m.i] ||= { n: 0, s: 0, at: 0 }),
    w = t.toLowerCase().trim(),
    short = w.split(/\s+/).length < 5,
    is = x => x.test(w);
  let a,
    sure = 1;
  const join = easeJoin(t);
  if (join) a = join;
  else if (is(/salam|salaam/)) a = SAY.salam;
  else if (is(/your name|who are you/)) a = SAY.iam(m);
  else if (is(/where.*(you )?(going|headed|off to)|what.*doing/)) a = goalText(n);
  else if (is(/where.*(stay|live|hall)|which hall|hostel/)) a = SAY.stay(m);
  else if (is(/where.*from|home ?town/)) a = SAY.iam(m);
  else if (is(/study|course|class|lecture|read\b|programme|exam/)) a = MIND.say(m, m.t[2], r.n);
  else if (is(/advice|tip|help|advise/)) a = MIND.say(m, m.t[3], r.n);
  else if (is(/friend/)) a = SAY.pal(m) + ' ' + SAY.look(m);
  else if (is(/food|eat|hungry|fun|like|hobby/)) a = SAY.like(m);
  else if (is(/news|happen|new\b|going on/)) a = m.life[r.s];
  else if (is(/thank/)) a = SAY.thanks;
  else if (is(/bye|see you|later/)) a = MIND.say(m, m.t[4], r.n);
  else if (is(/how are you|how far|you good|what.?s up/)) a = SAY.well;
  else if (is(/\b(hi|hello|hey|good (morning|afternoon|evening))\b/)) a = SAY.hello + ' ' + (r.n ? SAY.good : SAY.iam(m));
  else ((sure = 0), (a = MIND.say(m, SAY.hm(m), w.length) + ' ' + (h2(m.i, w.length) < 0.5 ? m.life[r.s] : MIND.say(m, m.t[1], w.length))));
  r.n++;
  r.at = Date.now();
  store();
  n.wave = 1;
  quiet();
  const told = (a, own, next) => {
    mindPast(n, t, a);
    n.link = 'free';
    bubble(n, a, 3 + a.length * 0.06);
    mindBox(n, a, next);
    return own ? sayFree(n, m, a) : speakEn(a, n.voice, n.i, !!m.g);
  };
  if (n.past?.length && is(/food|eat|hungry|fun|like|hobby|friend|study|course|class|lecture|read|exam|advice|tip|help|news|happen/)) sure = 0; // in the middle of a talk these belong to what was said before
  if (join || (sure && short && !open) || !EASE_URL() || !canAsk()) return void told(a);
  n.talk = 20;
  bubble(n, '…', 9);
  talkBox(m.name, 'Let me think.', [
    [
      'Never mind',
      () => {
        quiet();
        n.talk = 1;
      }
    ]
  ]);
  const run = speech.run; // anything else goes to the small AI on the game's server; the prepared answer stands in when that is silent
  easeAsk('ask', {
    q: t,
    past: (n.past || []).slice(-4),
    who: {
      name: m.name,
      g: m.g,
      year: YEAR[m.year - 1],
      course: m.c[0],
      town: m.town,
      hall: m.hall,
      like: m.like,
      food: m.food,
      temper: m.t[0],
      pal: m.pal.name,
      life: m.life[r.s],
      now: goalText(n)
    }
  }).then(x => {
    if (run !== speech.run || !playing || khutbah()) return;
    if (!x?.a) {
      ASKED.off = performance.now() + (x?.error === 'no more today' ? 36e5 : 2e4);
      return told(a);
    }
    told(x.a, 1, x.next);
  });
}
const ASKED = { off: 0 };
const canAsk = () => performance.now() > ASKED.off;
async function sayFree(n, m, t) {
  // words nobody recorded: a natural voice from the server while the free daily amount lasts, tuned to this person, then the device's own voice
  caption(m.name, t);
  if (!save.sound || !AC) return;
  const run = speech.run,
    b = ASKED.mute > performance.now() || chosenVoice(n.voice) ? null : await easeAsk('voice', { text: t, fem: m.g, i: m.i });
  if (run !== speech.run || khutbah()) return;
  if (!b?.byteLength) {
    if (!chosenVoice(n.voice)) ASKED.mute = performance.now() + 6e5;
    return deviceSay(t, !!m.g, m.i, 1, n.voice);
  }
  const d = await AC.decodeAudioData(b).catch(() => null);
  if (!d || run !== speech.run) return;
  const s = AC.createBufferSource(),
    g = AC.createGain();
  s.buffer = d;
  s.playbackRate.value = 0.93 + h2(m.i, 41) * 0.15;
  g.gain.value = 1.25;
  s.connect(g).connect(master);
  s.start();
  const o = {
    stop() {
      try {
        s.stop();
      } catch (e) {}
      VOX.on.delete(o);
    }
  };
  VOX.on.add(o);
  s.onended = () => VOX.on.delete(o);
}

/* the people at the Islamic Centre (kicminds.js): the game's side of a talk with them */
const kicSoft = t => t.replace(/[“”]/g, '');
function kicSay(who, t, src, own) {
  // over the head with its source, then out loud: a recording, a natural voice from the server, or the device
  who.o.said = t;
  bubble(who.at, t + (src ? ' [' + src + ']' : ''), 4 + t.length * 0.07);
  if (own) chatLine(who.p.name.split(' ')[0], t);
  const key = WHO(who.i),
    run = speech.run,
    dev = !!chosenVoice(key);
  (dev || !AC || !save.sound ? Promise.resolve(1) : voxLoad(fileUrl).then(() => !!voxFind(key, plainWords(t)))).then(ok => {
    if (run !== speech.run || khutbah()) return;
    if (ok || !EASE_URL() || t.length > 220) sayAloud(kicSoft(t), who.fem, who.i);
    else sayFree({ voice: key }, { name: who.p.name, g: who.fem ? 1 : 0, i: who.i }, kicSoft(t));
  });
}
const KICENV = {
  save,
  store,
  online: () => !!EASE_URL() && canAsk(),
  where: () => {
    const p = kicAt();
    return !inB
      ? 'outside, by the front steps'
      : P.y > KIC.G + 2
        ? 'upstairs, behind the glass'
        : P.y < KIC.G - 1
          ? 'in the basement corridor'
          : p && p[1] > 0
            ? 'in the lobby'
            : 'on the carpet of the prayer hall';
  },
  with(p, who) {
    shareSet(p.key, p.name, () => (p.past ||= []), who.at);
    SHARE.now.w = who;
    SHARE.last = '';
  }, // from now on this talk is heard by friends nearby
  join(p, who) {
    if (
      shareJoin(p.key, p.name, l => {
        p.past = l;
        p.at = Date.now();
        p.path = [];
        p.shown = [];
        KICENV.with(p, who);
      })
    )
      return true;
    KICENV.with(p, who);
    return false;
  },
  say: (who, t, src, own) => {
    if (SHARE.now?.key !== who.p.key) KICENV.with(who.p, who);
    quiet();
    kicSay(who, t, src, own);
  },
  wait: who => bubble(who.at, '…', 9),
  stop: () => quiet(),
  ask: () => chatOpen(true),
  up: () => !!dlg,
  hint: b => easeAsk('ask', b).catch(() => null),
  box(n, t, src, l) {
    talkPanel(n, t, src, l);
  },
  think(b) {
    const run = speech.run;
    return easeAsk('ask', b).then(x => {
      if (run !== speech.run || !playing || khutbah()) return null;
      if (!x?.a) ASKED.off = performance.now() + (x?.error === 'no more today' ? 36e5 : 2e4);
      return x || {};
    });
  }
};

/* A talk without breaks: the panel stays open, shows what was asked, and takes the next question right there, also while an answer is on its way. */
function talkPanel(n, t, src, l) {
  const d = $('#dlg'),
    old = dlg && d.querySelector('input'),
    had = old && document.activeElement === old,
    kept = old?.value || '',
    was = had || talkPanel.typed;
  talkBox(n, t, [...easeForm(t), ...l]);
  const p = d.querySelector('p');
  d.classList.toggle('side', !!STAND.use.some(w => w && KICFOLK[w.key].name === n));
  if (KICENV.asked) p.before(el('p', 'mine', KICENV.asked));
  if (!t) {
    p.className = 'dots';
    p.append(el('i'), el('i'), el('i'));
    p.setAttribute('aria-label', n + ' is thinking');
  }
  if (src) p.append(el('small', 'src', src));
  const w = el('div', 'write'),
    i = el('input'),
    b = el('button', 'send', 'Ask');
  i.placeholder = 'Ask ' + n.split(' ').slice(0, 2).join(' ') + ' anything';
  i.maxLength = 140;
  i.setAttribute('aria-label', i.placeholder);
  i.autocomplete = 'off';
  i.value = kept;
  w.append(i, b);
  d.append(w, el('small', 'note', 'A character in this game, not a real person.' + (EASE_URL() ? ' Some answers are written by AI and can be wrong.' : '')));
  b.onclick = () => talkSend(i);
  i.onkeydown = e => {
    e.stopPropagation();
    if (e.isComposing) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      talkSend(i);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const q = [...d.querySelectorAll('button:not(.send)')];
      q[e.key === 'ArrowUp' ? q.length - 1 : 0]?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      cv.focus();
      pickOpt(dlg.length - 1);
    }
  };
  if (was && (had || !touch)) {
    i.focus();
    i.setSelectionRange(kept.length, kept.length);
  }
}
function talkSend(i) {
  // the player's own words, from the panel straight to the person in front of them; shown, never read aloud
  const t = chatText(i.value);
  if (!t || !playing || hushed()) return i.focus();
  i.value = '';
  talkPanel.typed = 1;
  if (EASE_PRIVATE.test(t)) return EASE_URL() ? easeSign({ contact: t.match(EASE_PRIVATE)[0].trim() }) : toast('Not sent', EASE_SIGN.no, 6); // an address or a number goes to the form only
  if (canTalk()) {
    net.say = [Date.now(), t];
    net.last = '';
    net.t = 0;
  }
  chatLine('You', t);
  quiet();
  KICENV.reply?.(t);
}
const standEnv = i0 => ({
  i0,
  P,
  rigs,
  dress: (i, d) => dress(i, robedDay(d)),
  pose: poseRig,
  commit: commitRig,
  hide: hideRig,
  floorAt,
  angd,
  jummah: () => JUM.on,
  dlg: () => !!dlg,
  call: (w, t, vol) => {
    if (!playing || dlg || sheet || inPano || khutbah() || speech.busy) return false;
    w.Y ||= () => w.y + hillH(w.x, w.z);
    bubble(w, t, 4.5);
    sayAloud(t, STAND_FEM.includes(w.k), w.i, vol, w.key);
    return true;
  }, // somebody at a stand calls out
  passer: w => {
    let b = null,
      d = 8;
    for (const n of [...npcs, ...DAY.l]) {
      if (n.x === undefined || (n.pts ? !n.on || n.seg?.k !== 'walk' : !n.sp || n.wait > 0) || n.talk > 0 || n.meet || Math.abs((n.y ?? w.y) - w.y) > 2) continue;
      const q = Math.hypot(n.x - w.x, n.z - w.z);
      if (q < d && q > 1) {
        d = q;
        b = n;
      }
    }
    return b;
  }, // who walks past
  meet: q => {
    if (hushed()) return;
    audio();
    quiet();
    talkPanel.typed = 0;
    const w = kicWho(q.o, q.i, q.key, () => q.o.y, 1),
      a = Math.atan2(q.o.x - P.x, q.o.z - P.z);
    P.yaw = a;
    look.yaw = a + (innerWidth > 1000 ? 0.85 : -0.7);
    look.pitch = 0.1;
    look.d = 2.6;
    kicTalk(KICENV, w.p, w);
  },
  free: (x, z, y) => {
    const o = { x, z };
    resolve(o, 0.27, y);
    return Math.hypot(o.x - x, o.z - z) < 0.02;
  },
  where: (x, z) => {
    let b = null,
      d = 160;
    for (const l of []) {
      const e = Math.hypot(l.x - x, l.z - z);
      if (e < d) {
        d = e;
        b = l.t;
      }
    }
    return b ? 'near ' + b : 'by the road';
  }
});
const kicWho = (o, i, key, y, h) =>
  KICFOLK[key] && {
    o,
    i,
    p: KICFOLK[key],
    fem: femOf(i),
    v: o.pts ? o : null,
    at: (o.kicAt ||= {
      get x() {
        return o.x;
      },
      get z() {
        return o.z;
      },
      h,
      Y: () => y() + hillH(o.x, o.z)
    })
  };
function kicMeet(who) {
  if (hushed()) return;
  audio();
  quiet();
  if (who.v) who.v.talk = 30;
  const run = speech.run;
  mySay('Assalamu alaikum wa rahmatullahi wa barakatuh.', 1);
  setTimeout(() => {
    if (run === speech.run && playing && !khutbah()) kicTalk(KICENV, who.p, who);
  }, 900);
}
const wayTo = v => {
  const a = Math.atan2(v.x - P.x, -(v.z - P.z));
  return ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(a / 0.7854 + 8) % 8];
};

/* ---------- weather ---------- */
const WXN = { auto: 'Changing', clear: 'Clear', cloudy: 'Cloudy', rain: 'Rain', harmattan: 'Harmattan' };
const wx = { set: save.weather || 'auto', now: 'clear', left: 3, rain: 0, dust: 0, cloud: 0, wet: 0, flash: 0, bolt: 9 };
const wetM = [];
const rainG = (() => {
  const n = 2600,
    P1 = new Float32Array(n * 6),
    E1 = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const a = [Math.random() * 36, Math.random() * 22, Math.random() * 36];
    P1.set(a, i * 6);
    P1.set(a, i * 6 + 3);
    E1[i * 2 + 1] = 1;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P1, 3));
  g.setAttribute('e', new THREE.BufferAttribute(E1, 1));
  const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { c: { value: new V3() }, t: { value: 0 }, a: { value: 0 }, col: { value: new THREE.Color(0xc9d6de) } },
      vertexShader:
        'attribute float e;uniform vec3 c;uniform float t;varying float f;void main(){vec3 b=vec3(36.,22.,36.),v=vec3(-1.6,-17.,-.8);vec3 p=mod(position+v*t-c,b)+c-b*.5;f=(1.-e)*smoothstep(18.,6.,length(p.xz-c.xz));p-=v*e*.032;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
      fragmentShader: 'uniform float a;uniform vec3 col;varying float f;void main(){gl_FragColor=vec4(col,a*f*.85);}'
    }),
    L = new THREE.LineSegments(g, m);
  L.frustumCulled = false;
  L.visible = false;
  scene.add(L);
  return L;
})();
function wetInit() {
  for (const k of ['asphalt', 'paver', 'paverGrey', 'slab', 'forecourt', 'kerb', 'track', 'line', 'court', 'concWalk']) {
    const m = M[k]?.mat;
    if (m) wetM.push({ m, c: m.color.clone(), r: m.roughness });
  }
  wetM.push({ m: ground.m, c: ground.m.color.clone(), r: 1, g: 1 });
}
function weather(dt) {
  wx.left -= dt / 40;
  if (wx.set === 'auto' && wx.left <= 0) {
    wx.left = 1.5 + Math.random() * 3;
    wx.now = pick(['clear', 'clear', 'clear', 'cloudy', 'rain', 'harmattan', 'harmattan']);
  }
  if (wx.set !== 'auto') wx.now = wx.set;
  const to = (k, v, s) => {
      wx[k] += clamp(v - wx[k], -dt * s, dt * s);
    },
    w = wx.now;
  to('rain', w === 'rain' && wx.cloud > 0.6 ? 1 : 0, 0.16);
  to('cloud', w === 'rain' ? 1 : w === 'cloudy' ? 0.72 : 0, 0.14);
  to('dust', w === 'harmattan' ? 1 : 0, 0.1);
  to('wet', wx.rain > 0.3 ? 1 : 0, wx.rain > 0.3 ? 0.09 : wx.dust > 0.3 ? 0.03 : 0.012);
  const k = wx.wet;
  if (Math.abs(k - (wx.wk ?? -1)) > 0.02) {
    wx.wk = k;
    for (const o of wetM) {
      o.m.color.copy(o.c).multiplyScalar(1 - k * (o.g ? 0.22 : 0.46));
      if (!o.g) {
        o.m.roughness = lerp(o.r, 0.1, k);
        o.m.envMapIntensity = 0.4 + k * 1.1;
      }
    }
  }
  rainG.visible = wx.rain > 0.02 && !inB;
  rainG.material.uniforms.t.value = T;
  rainG.material.uniforms.a.value = wx.rain * (1 - night * 0.45);
  rainG.material.uniforms.c.value.copy(cam.position);
  if (wx.rain > 0.7 && (wx.bolt -= dt) < 0) {
    wx.bolt = 9 + Math.random() * 22;
    wx.flash = 1;
    setTimeout(() => hiss(160, 0.4, 0.55, 2.6, 'lowpass', 45), 500 + Math.random() * 1800);
  }
  wx.flash = Math.max(0, wx.flash - dt * 3.2);
}
function weatherLight() {
  // called after the clock has set the clear-sky light
  const r = wx.cloud,
    d = wx.dust,
    g = C('#77828a').lerp(C('#0d131c'), night),
    s = C('#d9c49c').lerp(C('#2a231b'), night * 0.9);
  skyU.top.value.lerp(g, r * 0.8).lerp(s, d * 0.72);
  skyU.hor.value.lerp(g.clone().multiplyScalar(1.12), r * 0.75).lerp(s, d * 0.85);
  skyU.glow.value.multiplyScalar(1 - r * 0.85);
  skyU.cover.value = r;
  skyU.dust.value = d;
  sun.intensity *= 1 - r * 0.72 - d * 0.3;
  if (d > 0.01) sun.color.lerp(C('#ffd9a0'), d * 0.5);
  hemi.intensity *= 1 - r * 0.12 + wx.flash * 3;
  scene.fog.color.copy(skyU.hor.value);
  const f = Q[q].far;
  scene.fog.far = lerp(f * (1 - r * 0.25 - wx.rain * 0.3), 330, d);
  scene.fog.near = f * 0.16 * (1 - Math.min(0.94, r * 0.3 + wx.rain * 0.4 + d * 0.92));
  const e = Math.round(r * 4) + Math.round(d * 4) * 10;
  if (e !== wx.env) {
    wx.env = e;
    envT = -99;
  }
}
function setWeather(k) {
  wx.set = k;
  save.weather = k;
  wx.left = 0;
  store();
  toast('Weather: ' + WXN[k]);
  drawExtras();
}

/* ---------- football at Paa Joe ---------- */
/* ---------- the students as a swarm: each one goes by their own day to their own places, walks with a friend, stops to talk, passes news on, gathers and shelters. Needs minds.js ---------- */
const SWARM = { q: [], t: 0, meet: 0, at: new Map(), seen: 0 };
const bubbles = [];
function bubble(n, text, secs = 4.5) {
  if (Math.hypot(n.x - P.x, n.z - P.z) > 16 || !playing || dlg || sheet) return;
  let b = bubbles.find(q => q.n === n) || bubbles.find(q => q.t <= 0);
  if (!b) {
    if (bubbles.length > 2) return;
    b = { e: el('div', 'bub') };
    document.body.append(b.e);
    bubbles.push(b);
  }
  b.n = n;
  b.t = secs;
  b.e.textContent = text;
}
function drawBubbles(dt) {
  for (const b of bubbles) {
    if (b.t <= 0) {
      b.e.hidden = true;
      continue;
    }
    b.t -= dt;
    const n = b.n;
    if (dlg || sheet || inPano || Math.hypot(n.x - P.x, n.z - P.z) > 18) {
      b.e.hidden = true;
      continue;
    }
    tmpB.set(n.X ?? n.x, (n.Y ? n.Y() : surfaceY(n.x, n.z)) + 2.05 * n.h, n.Z ?? n.z).project(cam);
    if (tmpB.z > 1 || Math.abs(tmpB.x) > 1.05) {
      b.e.hidden = true;
      continue;
    }
    b.e.hidden = false;
    b.e.style.transform = `translate(-50%,-100%) translate(${(((tmpB.x + 1) * innerWidth) / 2).toFixed(0)}px,${(((1 - tmpB.y) * innerHeight) / 2).toFixed(0)}px)`;
  }
}
const tmpB = new V3();
const ball = { on: 0, x: 0, y: 0.11, z: 0, a: 0, b: 0, c: 0, noise: 0, score: [0, 0], m: null };

/* ---------- character creator ---------- */
const SK2 = [0x3d261a, 0x4a2f20, 0x5a3a28, 0x6b4630, 0x7a5138, 0x94674a, 0xb98a68, 0xd9b08f];
const CL = [0xf4f1ea, 0x17181a, 0xc8372d, 0xe27a2c, 0xf0c43a, 0x2f8a4c, 0x2f6fb0, 0x24477f, 0x7b4a9e, 0xf1b6c4, 0x66b3b0, 0x8a7a5c];
const robedDay = d => {
  const { robeC, scarfC } = d;
  if (!d.robe) return d;
  d = robed({ ...d });
  d.robeC = d.shirt = d.legs = robeC;
  d.scarfC = scarfC;
  if (d.fem) d.hair = scarfC;
  return d;
};
function robed(d) {
  // the figure under a robe takes its colours, so nothing else shows at the neck, wrists or ankles
  if (!d.robe) return d;
  if (d.robe.startsWith('hoodie')) {
    if (d.fem) {
      d.hs = 1;
      d.hair = d.hoodC;
    }
    d.shirt = d.robeC = d.hoodC;
    d.scarfC = 0xf0eee8;
    d.cut = 0;
    return d;
  }
  if (d.robe === 'thobe') {
    d.robeC = 0xf1ede2;
    d.scarfC = 0xf6f3ea;
    d.hasBag = false;
    d.hs = d.hs === 1 ? 1 : 0;
  } else {
    if (d.robe === 'abaya') {
      d.robeC = KIC_ROBE[0];
      d.scarfC = KIC_SCARF[0];
      d.hasBag = false;
    }
    d.hs = 1;
    d.hair = d.scarfC;
    d.sk = false;
  }
  d.shirt = d.legs = d.robeC;
  d.cut = 0;
  return d;
}
let atKic = false;
const HOODC = [0x23252b, 0x8b8f96, 0x24477f, 0x8b2e3d, 0x24583f, 0x6b4a2f, 0xe9dcc3, 0xc8742d, 0x7b4a9e, 0xf1b6c4];
const GOWN = [0x5b3a6e, 0x8b2e3d, 0x24583f, 0x24477f, 0xc8742d, 0xd9b45a, 0xe9dcc3, 0x17181d, 0xc98a9b, 0x4f8f92];
function redressMe() {
  const a = rigs[0].root.position.clone(),
    w = rigs[0].wu;
  dress(0, wear());
  rigs[0].root.position.copy(a);
  if (WUDU.on) rigs[0].wu = w;
  net.last = '';
}

// look from the open side of the room, so the hands and the tap can be seen
function wuduView(T) {
  fp = false;
  look.yaw = T.yaw + rigs[0].wu.side * 2.5;
  look.pitch = 0.3;
  look.d = 1.6;
}
function wearMe() {
  dress(0, wear());
  poseRig(rigs[0], P.x, P.y, P.z, P.yaw, 0, 0);
  commitRig(0);
  flushCrowd();
}
let meA = 0.5;
function drawPreview(dt) {
  meA += dt * 0.5;
  poseRig(rigs[0], P.x, P.y, P.z, P.yaw, 0, 0);
  commitRig(0);
  flushCrowd();
  const wide = innerWidth > 760,
    d = wide ? 3.3 : 4.6,
    a = P.yaw + Math.sin(meA) * 0.9,
    y = P.y + hillH(P.x, P.z);
  cam.position.set(P.x + Math.sin(a) * d, y + 1.35, P.z + Math.cos(a) * d);
  goal.visible = false;
  cam.lookAt(P.x, y + 0.95, P.z);
  if (wide) cam.setViewOffset(innerWidth, innerHeight, -innerWidth * 0.19, 0, innerWidth, innerHeight);
  else cam.setViewOffset(innerWidth, innerHeight, 0, innerHeight * 0.17, innerWidth, innerHeight);
  const hi = hemi.intensity;
  hemi.intensity = hi * 2.1 + 0.4;
  renderer.render(scene, cam);
  hemi.intensity = hi;
  cam.clearViewOffset();
}

/* ---------- friends: everyone with this page open shares one campus ---------- */
const net = { room: null, on: false, peers: new Map(), t: 0, last: '' };
const roomLink = () => location.origin + location.pathname + '?room=' + net.room.code;
function joinRoom(code) {
  code = cleanCode(code);
  if (!ROOM_CODE.test(code)) return toast('Check the room code', 'It has six letters and numbers.', 4);
  try {
    sessionStorage.setItem('knust-room', code);
  } catch (e) {}
  net.last = '';
  if (!net.room) return void netStart();
  net.room.join(code);
  drawExtras();
}
function leaveRoom() {
  mic.off();
  try {
    sessionStorage.removeItem('knust-room');
  } catch (e) {}
  if (location.search) history.replaceState(null, '', location.pathname + location.hash);
  net.room.leave();
  drawExtras();
}
const num = (v, a, b, d = 0) => (typeof v === 'number' && isFinite(v) ? clamp(v, a, b) : d);
const col = v => num(v, 0, 0xffffff, 0x888888) | 0;
const nickOf = n => (typeof n === 'string' && n.trim() ? n.replace(/[^\p{L}\p{N} ._-]/gu, '').slice(0, 14) || 'Student' : 'Student');

/* ---------- speaking out loud: the player, friends and everybody else have a voice of their own from the device, with the words over their heads. Nobody else speaks while the imam gives the khutbah. ---------- */
const khutbah = () => JUM.on && !!JUM.env && jumHear() > 0.15;
function hushed() {
  if (!khutbah()) return false;
  toast('The imam is giving the khutbah', 'Everyone else is quiet now. You can speak on a normal day (K) or away from the Islamic Centre.', 4);
  return true;
}
const speech = { f: null, m: null, busy: 0, run: 0 };
const meB = {
  me: 1,
  h: 1,
  get x() {
    return P.x;
  },
  get z() {
    return P.z;
  },
  Y: () => P.y + hillH(P.x, P.z)
};
const peerB = o =>
  (o.bub ||= {
    h: 1,
    get x() {
      return o.x;
    },
    get z() {
      return o.z;
    },
    Y: () => (o.y || 0) + hillH(o.x, o.z)
  });
const plainWords = t =>
  t
    .replace(/^[^()]*\(([^)]*)\)\s+/, '$1. ')
    .replace(/ɛ/g, 'e')
    .replace(/Ɛ/g, 'E')
    .replace(/ɔ/g, 'o')
    .replace(/["“”]/g, '')
    .trim();
const NATURAL_VOICE = /natural|neural|premium|enhanced|siri/i;
function deviceVoices() {
  // the device's natural English voices, women and men apart where their names tell
  const l = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang) && NATURAL_VOICE.test(v.name));
  if (!l.length) return false;
  if (speech.n === l.length) return true;
  speech.n = l.length;
  const W =
      /female|woman|aria|\bava|jenny|michelle|zira|hazel|susan|samantha|karen|moira|tessa|fiona|victoria|\bkate|serena|allison|joanna|salli|natasha|clara|libby|maisie|sonia|neerja|catherine|linda|heera|emma|google us english/i,
    M =
      /\bmale|\bguy|\beric|david|\bmark|george|daniel|\balex|\bfred|\btom\b|oliver|james|ravi|\bsean|ryan|christopher|brian|andrew|roger|steffan|william|liam|thomas|prabhat|arthur|aaron|gordon|rishi/i;
  speech.f = l.filter(v => W.test(v.name));
  speech.m = l.filter(v => M.test(v.name) && !/female/i.test(v.name));
  if (!speech.f.length) speech.f = l;
  if (!speech.m.length) speech.m = l;
  return true;
}
function sayAloud(text, fem, i, vol = 1, who = WHO(i)) {
  // resolves when the words have been spoken; false if nothing was said. Own recorded voice first, then the device, then claude.ai
  text = plainWords(text);
  if (!text || vol < 0.05 || khutbah()) return Promise.resolve(false);
  caption(whoName(who, i), text);
  if (!save.sound) return Promise.resolve(false);
  const run = speech.run;
  speech.busy++;
  return voxSay(AC, master, who, text.startsWith('Looking for the photo spots?') ? SAY.photo : text, vol, fileUrl, () => run === speech.run && !khutbah())
    .finally(() => speech.busy--)
    .then(ok => (ok || run !== speech.run ? ok : deviceSay(text, fem, i, vol, who)))
    .then(ok => {
      if (!ok && ttsCap && AC && run === speech.run && vol > 0.5)
        ttsCap.speak(text, { voice: (fem ? ['airy', 'glassy'] : ['rounded', 'buttery'])[i % 2], language: 'en' }).catch(() => {});
      return ok;
    });
}
async function deviceSay(text, fem, i, vol, who) {
  // Arabic words by this person's Arabic voice, where the browser has it
  const av = arabicVoice(who),
    l = av ? arSplit(text) : null;
  if (!l?.some(q => q.ar)) return deviceOne(text, fem, i, vol, who);
  const run = speech.run;
  let ok = false;
  for (const q of l) {
    if (run !== speech.run) return true;
    ok = (await deviceOne(q.ar || q.t, fem, i, vol, who, q.ar ? av : null)) || ok;
  }
  return ok;
}
function deviceOne(text, fem, i, vol, who, voice) {
  try {
    if (!deviceVoices()) return Promise.resolve(false);
  } catch (e) {
    return Promise.resolve(false);
  }
  return new Promise(ok => {
    const l = fem ? speech.f : speech.m,
      u = new SpeechSynthesisUtterance(text),
      end = v => {
        clearTimeout(tm);
        if (u.on) speech.busy--;
        u.on = 0;
        ok(v);
      },
      tm = setTimeout(() => end(true), 2500 + text.length * 110);
    u.on = 1;
    speech.busy++;
    u.voice = l[Math.floor(h2(i, 5) * l.length)];
    u.lang = u.voice.lang;
    u.pitch = 1;
    u.rate = 0.94 + h2(i, 7) * 0.12;
    const own = voice || chosenVoice(who);
    if (own) {
      u.voice = own.v;
      u.lang = own.v.lang;
      u.pitch = own.p;
      u.rate = own.r;
    }
    u.volume = Math.min(1, vol);
    u.onend = () => end(true);
    u.onerror = () => end(false);
    speechSynthesis.speak(u);
  });
}
function quiet() {
  speech.run++;
  voxQuiet();
  try {
    speechSynthesis.cancel();
  } catch (e) {}
}
const mySay = (t, over) => {
  if (over) bubble(meB, t, 2.5 + t.length * 0.05);
  return sayAloud(t, me.fem, 900, 1);
};
const femOf = i => !!rigs[i >= 800 && i < 900 ? HM.rec + i - 800 : i]?.d?.fem;

/* ---------- shared talks ----------
   In a room everybody hears the talks that a friend near them has with the game's people: question and answer in the chat, over their heads and in the person's own voice.
   Whoever goes to the same person joins that talk: it goes on from the last answer, and each sees at once what the other asks. */
const SHARE = { now: null, off: 0, seq: 0, last: '', at: 0 };
const sharePeer = key => (key && net.on ? [...net.peers.values()].find(o => !o.mute && Array.isArray(o.s?.b) && o.s.b[0] === key) : null);
function shareWho(key) {
  // that person here in this player's own campus: { at, i, fem, who, n } or null
  const c = String(key)[0],
    k = +String(key).slice(1);
  if (c === 's') {
    const n = typeof npcs === 'object' ? npcs.find(n => n.i === k) : null;
    return n && typeof MINDS === 'object' && MINDS[k] ? { at: n, i: k, fem: !!MINDS[k].g, n, voice: key } : null;
  }
  if (typeof LIBFOLK === 'object' && Object.hasOwn(LIBFOLK, key)) {
    const w = LIB.l.find(w => w.p.key === key);
    return { at: w?.on && !w.hid ? w.at : null, i: w?.i ?? 0, fem: !!LIBFOLK[key].fem, w, p: LIBFOLK[key], voice: key };
  }
  if (!Object.hasOwn(KICFOLK, key)) return null;
  let o = null,
    i = 0,
    y = () => 0,
    h = 1;
  if (c === 'r') {
    const q = reciters[k];
    if (q) {
      o = q;
      i = 800 + k;
      y = () => q.y;
      h = 0.62;
    }
  } else if (c === 't') {
    const w = STAND.l?.find(w => w.key === key);
    if (w?.on) {
      o = w;
      i = w.i;
      y = () => w.y;
    }
  } else {
    const v = [...(DAY.l || []), ...(DAY.sit || [])].find(v => v.key === key);
    if (v?.on && !v.hid) {
      o = v;
      i = v.i;
      y = () => v.y;
      h = v.sit || v.pose === 9 ? 0.72 : 1;
    }
  }
  return o ? { ...kicWho(o, i, key, y, h), w: o, voice: key } : { at: null, i: 0, fem: (STAND_FEM.includes(k) && c === 't') || femKey(key), p: KICFOLK[key], voice: key };
}
const femKey = key => ({ r: k => k > 17, v: k => k === 1 || k === 3 || k === 5, q: k => [2, 5, 11, 12, 13, 14].includes(k) })[key[0]]?.(+key.slice(1)) || false;
function shareSet(key, name, past, o) {
  SHARE.now = { key, name, past, o };
}
function shareOut(name, text) {
  // called for everything that stands in the talk panel
  const T = SHARE.now;
  if (SHARE.off || !T || T.name !== name || !text || text === 'Let me think.') return;
  const l = T.past()?.at(-1),
    q = l && l[1] === text ? l[0] : '',
    sig = T.key + '|' + q + '|' + text;
  if (sig === SHARE.last || (!q && T.told)) return;
  T.told = 1;
  SHARE.last = sig;
  if (!net.on || !net.peers.size || khutbah()) return;
  const p = KICFOLK[T.key] || (typeof LIBFOLK === 'object' && LIBFOLK[T.key]),
    r = n => Math.round(n * 10) / 10;
  shareSend({ k: T.key, n: name, q: chatText(q), a: text.slice(0, 440), u: p && p.last && !p.ai ? p.last : '', x: r(T.o?.x ?? P.x), z: r(T.o?.z ?? P.z) });
  if (!save.sharedTalk && net.site) {
    save.sharedTalk = 1;
    store();
    toast('Your friends can listen', 'In a room, friends near you see what you ask here, and they can join in.', 6);
  }
}
function shareSend(b) {
  b.s = ++SHARE.seq;
  if (net.site) net.room.tellTalk(b);
  else {
    SHARE.b = [Date.now(), b];
    net.last = '';
    net.t = 0;
  }
}
const shareState = () => {
  const T = SHARE.now;
  if (!T) return {};
  if (dlg || talk.open) SHARE.at = T_now();
  else if (T_now() - SHARE.at > 4000) {
    SHARE.now = null;
    SHARE.last = '';
    return {};
  }
  return { b: [T.key, T.name], ...(SHARE.b && Date.now() - SHARE.b[0] < 4000 ? { bt: SHARE.b[1] } : {}) };
};
const T_now = () => performance.now();
function shareHeard(id, b) {
  // a friend asked something, or was answered
  const o = net.peers.get(id);
  if (!o || !b || typeof b !== 'object' || !playing) return;
  const line = (t, n) =>
      typeof t === 'string'
        ? t
            .replace(/[\p{C}\s]+/gu, ' ')
            .trim()
            .slice(0, n)
        : '',
    key = line(b.k, 5),
    w = /^[a-z]\d{1,3}$/.test(key) ? shareWho(key) : null;
  if (!w || o.bseq === b.s) return;
  o.bseq = b.s;
  const name = w.p?.name || MINDS[w.i].name,
    q = line(b.q, 140),
    a = line(b.a, 440),
    nick = nickOf(o.s?.n),
    fresh = o.talk?.key !== key || T_now() - o.talk.at > 6e5;
  if (fresh) o.talk = { key, past: [] };
  const t = o.talk;
  t.at = T_now();
  t.u = line(b.u, 24);
  t.x = num(b.x, -HALF, HALF);
  t.z = num(b.z, -HALF, HALF);
  if (a) {
    t.a = a;
    if (q) {
      t.past.push([q, a]);
      if (t.past.length > 6) t.past.shift();
    }
  }
  if (o.mute || khutbah()) return;
  const mine = !!SHARE.now && SHARE.now.key === key && (!!dlg || talk.open),
    far = Math.hypot(o.x - P.x, o.z - P.z);
  if (far > 28 && !mine) return;
  if (b.j) {
    if (mine) {
      toast(nick + ' joined your talk', 'You are both speaking with ' + name + ' now.', 4);
      chime();
    }
    return;
  }
  if (!a) return;
  if (q && (o.typed !== q || T_now() - o.typedAt > 6e4)) chatLine(nick + ' to ' + name, q);
  if (!q && !mine) toast(nick + ' is talking with ' + name, 'Go to them to join in.', 4);
  chatLine(name + ' to ' + nick, a);
  if (mine) return shareMerge(w, name, nick, q, a, t.u);
  if (dlg || sheet || talk.open || (speech.busy > 0 && SHARE.now)) return;
  const at = w.at && Math.hypot(w.at.x - o.x, w.at.z - o.z) < 9 ? w.at : peerB(o);
  quiet();
  const run = speech.run;
  if (q) bubble(peerB(o), q, 2.5 + q.length * 0.05);
  setTimeout(
    () => {
      if (run !== speech.run || !playing || khutbah()) return;
      bubble(at, a, 4 + a.length * 0.06);
      sayAloud(kicSoft(a), w.fem, w.i, clamp(1.15 - far / 26, 0.12, 1), w.voice);
    },
    q ? 900 : 100
  );
}
function shareMerge(w, name, nick, q, a, u) {
  // the friend's question and its answer appear in this player's open talk
  const T = SHARE.now,
    past = T.past();
  if (q) {
    past.push([q, a]);
    if (past.length > 6) past.shift();
  }
  const d = $('#dlg'),
    at = w.at || meB;
  if (!dlg) {
    quiet();
    bubble(at, a, 4 + a.length * 0.06);
    return void sayAloud(kicSoft(a), w.fem, w.i, 1, w.voice);
  }
  if (d.querySelector('p.dots') || d.querySelector('p')?.textContent === 'Let me think.') return; // an answer of one's own is on its way: that one is shown
  quiet();
  shareShow(w, a, q ? nick + ': ' + q : '', u);
  sayAloud(kicSoft(a), w.fem, w.i, 1, w.voice);
}
function shareShow(w, a, q, u) {
  // the panel of a talk that a friend led so far
  SHARE.off = 1;
  try {
    if (w.n) {
      w.n.link = q ? 'free' : 'life';
      mindBox(w.n, a);
      if (q) $('#dlg p').before(el('p', 'mine', q));
      return;
    }
    const p = w.p,
      lib = typeof LIBFOLK === 'object' && LIBFOLK[p.key] === p,
      who = SHARE.now.w;
    p.turn = (p.turn || 0) + 1;
    p.ai = u ? 0 : 1;
    p.last = u;
    p.more = false;
    p.next = !u && q && KICENV.online() ? KICWIDE.slice() : null;
    KICENV.asked = q;
    if (lib) KICENV.box(p.name, a, '', libMenu(KICENV, p, who));
    else KICENV.box(p.name, a, '', kicMenu(KICENV, p, who).menu());
  } finally {
    SHARE.off = 0;
  }
}
function shareJoin(key, name, set) {
  // this player comes to somebody a friend is talking with: true if the talk goes on together
  const o = sharePeer(key),
    t = o?.talk;
  if (!t || t.key !== key || !t.a) return false;
  const w = shareWho(key);
  if (!w) return false;
  set(t.past.map(l => l.slice()));
  SHARE.now.told = 1;
  const l = t.past.at(-1),
    nick = nickOf(o.s?.n);
  shareShow(w, t.a, l && l[1] === t.a ? nick + ': ' + l[0] : '', t.u);
  shareSend({ k: key, n: name, q: '', a: '', j: 1 });
  toast('You joined the talk', nick + ' and ' + name + ' hear what you ask.', 4);
  return true;
}
function shareTick() {
  // whoever a friend talks with stands still beside that friend, here too
  if (!net.on) return;
  for (const o of net.peers.values()) {
    const b = o.s?.b,
      t = o.talk;
    if (o.mute || !Array.isArray(b) || !t || b[0] !== t.key) {
      if (o.held) {
        const n = o.held;
        o.held = null;
        n.to = null;
        if (SHARE.now?.key !== 's' + n.i) n.talk = Math.min(n.talk, 0.5);
        if (n.moved) {
          n.moved = 0;
          n.job = 1;
          SWARM.q.push(n);
        }
      }
      continue;
    }
    if (Math.hypot(o.x - P.x, o.z - P.z) > 70 || SHARE.now?.key === t.key) continue;
    const w = shareWho(t.key);
    if (!w) continue;
    if (!w.n) {
      if (w.w && 'talk' in w.w) w.w.talk = Math.max(w.w.talk || 0, 1);
      continue;
    }
    const n = w.n;
    if (n.x === undefined || n.sitY !== undefined) continue;
    o.held = n;
    n.to = o;
    n.talk = Math.max(n.talk || 0, 1);
    if (n.sp && Math.hypot(n.x - t.x, n.z - t.z) > 2.5) {
      n.x = t.x;
      n.z = t.z;
      n.lead = null;
      n.rt = [{ x: t.x, z: t.z }];
      n.ri = 0;
      n.wait = 0;
      n.act = null;
      n.goal ||= { name: 'here', why: '', act: 'talk', tx: t.x, tz: t.z };
      n.rest = 1;
      n.moved = 1;
    }
  }
}

/* ---------- talking: typed messages everywhere, voice on the website ---------- */
const mic = new Mic();
const talk = { open: false, busy: false };
const chatText = t =>
  typeof t === 'string'
    ? t
        .replace(/[\p{C}\s]+/gu, ' ')
        .trim()
        .slice(0, 140)
    : '';
function chatLine(name, text) {
  const l = $('#log'),
    p = el('p');
  p.append(el('b', '', name + ': '), text);
  l.append(p);
  while (l.children.length > 40) l.firstChild.remove();
  setTimeout(() => p.classList.add('old'), 14000);
  l.scrollTop = l.scrollHeight;
}
function chatOpen(on) {
  if (on && (!playing || hushed())) return;
  talk.open = on;
  const i = $('#chatIn');
  $('#talk').classList.toggle('open', on);
  i.hidden = !on;
  if (on) {
    document.exitPointerLock?.();
    for (const k in keys) keys[k] = 0;
    i.value = '';
    i.focus();
    $('#log').scrollTop = 1e5;
  } else {
    i.blur();
    cv.focus();
  }
}
function chatSend(t) {
  t = chatText(t);
  if (!t || !playing || hushed()) return;
  if (canTalk()) {
    net.say = [Date.now(), t];
    net.last = '';
    net.t = 0;
  }
  chatLine('You', t);
  audio();
  quiet();
  const run = speech.run;
  bubble(meB, t, 2.5 + t.length * 0.05);
  setTimeout(() => {
    if (run === speech.run && playing && !khutbah()) answerTo(t);
  }, 600);
}
const canTalk = () => net.on && playing && (!!net.site || net.peers.size > 0);
async function micSet(on) {
  if (talk.busy || on === mic.live) return;
  if (!on) {
    mic.off();
    return drawTalk();
  }
  if (!net.site || !canTalk() || hushed()) return;
  if (!save.sound) return toast('Sound is off', 'Turn sound on in the Menu to talk.', 4);
  talk.busy = true;
  try {
    audio();
    await mic.on(AC, b => {
      if (net.on && net.peers.size) net.room.voice(b);
    });
    mic.lost = () => toast('The microphone stopped', 'It was unplugged or taken by another app. Press B to turn it on again.', 6);
    if (!canTalk()) mic.off();
    else toast('Microphone on', net.peers.size ? 'Your friends in the room can hear you.' : 'Friends hear you as soon as they are in the room.', 3);
  } catch (e) {
    toast('The microphone did not start', micWhy(e), 6);
  }
  talk.busy = false;
  drawTalk();
}
function hearPeer(id, b) {
  const o = net.peers.get(id);
  if (!o || o.mute || !save.sound || b.byteLength < 8 || khutbah()) return;
  if (!AC) audio();
  if (!AC) return;
  if (AC.state === 'suspended') AC.resume().catch(() => {});
  playVoice(AC, o, b);
}
const speaking = () => {
  const t = performance.now();
  for (const o of net.peers.values()) if (t - o.spoke < 700) return true;
  return false;
};
let duck = 0.5;
const gameLoud = on => (duck += ((!on ? 0 : speaking() ? 0.17 : 0.5) - duck) * 0.15);

/* what stands beside the microphone button */
function voiceNote(sp) {
  if (sp.length) return sp.join(', ') + (sp.length > 1 ? ' are speaking' : ' is speaking');
  if (!mic.live) return '';
  if (!net.on) return 'Connecting again. Your microphone stays on.';
  if (performance.now() - mic.heardAt > 6000) return 'No sound comes from your microphone. Check it in the Menu, Friends.';
  if (!net.peers.size) return 'Nobody else is in the room yet';
  const deaf = [...net.peers.values()].filter(o => o.s?.d).map(o => nickOf(o.s.n));
  return deaf.length ? deaf.join(', ') + ' can’t hear you now: ' + (deaf.length > 1 ? 'their' : 'the') + ' sound is off there, or the khutbah is on' : '';
}

/* the microphone card in the menu: which microphone, a level, and a test that plays back what friends would hear */
let micBox = null;
function micCard() {
  if (micBox) return micBox;
  const E = (t, c, x) => {
      const n = document.createElement(t);
      if (c) n.className = c;
      if (x) n.textContent = x;
      return n;
    },
    sel = E('select'),
    bar = E('div', 'level'),
    fill = E('i'),
    go = E('button', '', 'Test my microphone'),
    say = E('small', '', 'Speak for four seconds, then hear yourself as your friends hear you.');
  bar.append(fill);
  bar.setAttribute('aria-hidden', 'true');
  say.setAttribute('role', 'status');
  sel.setAttribute('aria-label', 'Which microphone');
  sel.onkeydown = e => e.stopPropagation();
  const list = async () => {
    let l = [];
    try {
      l = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput' && d.label && d.deviceId && !/^(default|communications)$/.test(d.deviceId));
    } catch (e) {}
    sel.replaceChildren(
      ...[['', 'Usual microphone'], ...l.map(d => [d.deviceId, d.label])].map(([v, t]) => {
        const o = E('option', '', t);
        o.value = v;
        return o;
      })
    );
    sel.value = l.some(d => d.deviceId === Mic.device) ? Mic.device : '';
    sel.hidden = l.length < 2;
  };
  sel.onchange = () => {
    Mic.pick(sel.value);
    mic.again().catch(() => {});
  };
  go.onclick = async () => {
    audio();
    if (!AC) {
      say.textContent = 'Sound is off. Turn it on in the Settings part of this menu.';
      return;
    }
    go.disabled = true;
    const m = new Mic(),
      got = [];
    let best = 0;
    try {
      await m.on(AC, b => got.push(b));
    } catch (e) {
      say.textContent = micWhy(e);
      go.disabled = false;
      return;
    }
    list();
    tick.checked = Mic.ears === '1';
    say.textContent = 'Speak now.';
    await new Promise(ok => {
      const t = setInterval(() => {
        best = Math.max(best, m.loud);
        fill.style.width = Math.min(100, Math.sqrt(m.loud / 0.2) * 100) + '%';
      }, 60);
      setTimeout(() => {
        clearInterval(t);
        ok();
      }, 4000);
    });
    m.off();
    fill.style.width = 0;
    if (!got.length)
      say.textContent =
        best > 0.0004
          ? 'It works, but it is very quiet. Go closer, or choose another microphone.'
          : 'No sound came. Check that the microphone is not muted, or choose another one.';
    else {
      say.textContent = 'This is how your friends hear you.';
      const o = { all: 1 };
      for (const b of got) playVoice(AC, o, b);
      await new Promise(ok => setTimeout(ok, Math.max(0, o.next - AC.currentTime) * 1000 + 200));
      say.textContent = 'If you heard yourself, your microphone works.';
    }
    go.disabled = false;
  };
  const ears = E('label', 'ck'),
    tick = E('input');
  tick.type = 'checkbox';
  tick.checked = Mic.ears === '1';
  tick.onchange = () => {
    Mic.wear(tick.checked);
    mic.again().catch(() => {});
  };
  ears.append(tick, ' I wear earphones (truest voice, no echo filter)');
  list();
  micBox = menuCard('Microphone', [go, sel, ears, bar, say]);
  return micBox;
}
const micWhy = e =>
  e?.name === 'NotAllowedError'
    ? 'Allow the microphone for this site in your browser, then try again.'
    : e?.name === 'NotFoundError'
      ? 'No microphone was found on this device.'
      : 'Close other apps that use it, then try again.';

/* Gather: one player calls everybody in the room. The others go there after five seconds, or stay if they say so. In the presence: h = [number of the call]. */
function gatherCall() {
  if (!net.on || !net.peers.size) return toast('Nobody else is in the room yet', '', 3);
  const left = 15 - (Date.now() - (net.call || 0)) / 1000;
  if (left > 0) return toast('You have just called everybody', 'Try again in ' + Math.ceil(left) + ' seconds.', 3);
  net.call = Date.now();
  net.last = '';
  net.t = 0;
  closeSheet();
  chime();
  toast('Everybody is called', (net.peers.size > 1 ? net.peers.size + ' friends come' : '1 friend comes') + ' to you in a few seconds, unless they choose to stay.', 5);
}
const gatherSay = () => (net.call && Date.now() - net.call < 9000 ? { h: net.call } : {});
function gatherHeard(o) {
  const h = o.s?.h;
  if (!h || h === o.call) return;
  o.call = h;
  if (!playing) return;
  const n = nickOf(o.s.n),
    run = (net.gather = {});
  let s = 5;
  closeSheet();
  chime();
  const go = () => {
      if (net.gather !== run) return;
      net.gather = null;
      if (![...net.peers.values()].includes(o)) return;
      const a = o.yaw + Math.PI * (0.75 + (parseInt(MY_KEY.slice(0, 6), 36) % 7) / 12);
      if (!WUDU.on) {
        warp(o.x + Math.sin(a) * 1.5, o.z + Math.cos(a) * 1.5, a + Math.PI, Math.max(0, o.y));
        toast('You are with ' + n, '', 3);
      }
    },
    stay = () => {
      if (net.gather === run) net.gather = null;
      toast('You stay where you are', '', 2.5);
    },
    box = () => {
      const l = [
        ['Go now', go],
        ['Stay here', stay]
      ];
      talkBox(n, 'I am calling everybody together. You come to me in ' + s + (s > 1 ? ' seconds.' : ' second.'), l);
    };
  box();
  const t = setInterval(() => {
    if (net.gather !== run) return clearInterval(t);
    if (--s <= 0) {
      clearInterval(t);
      if (dlg) {
        dlg = null;
        document.querySelector('#dlg').hidden = true;
      }
      return go();
    }
    const p = document.querySelector('#dlg p');
    if (p && dlg) p.textContent = 'I am calling everybody together. You come to me in ' + s + (s > 1 ? ' seconds.' : ' second.');
  }, 1000);
}

/* how many people are in the room: said whenever somebody comes or goes, and always to be read in the menu */
const inRoom = (n = net.peers.size + 1) => n + (n > 1 ? ' people' : ' person') + ' in the room now';
let roomS = 0;
function drawRoom() {
  const n = net.on && playing && (net.site ? net.room?.code : 1) ? net.peers.size + 1 : 0;
  if (n === roomS) return;
  roomS = n;
  const b = document.querySelector('#mtabs [data-t=Friends]');
  if (b) b.textContent = n ? 'Friends (' + n + ')' : 'Friends';
}
let talkS = '';
function drawTalk() {
  // the row under the messages; also called a few times a second
  drawRoom();
  const on = playing,
    hush = khutbah(),
    t = performance.now(),
    sp = [...net.peers.values()].filter(o => t - o.spoke < 600).map(o => nickOf(o.s?.n)),
    note = voiceNote(sp),
    k = [on, hush, canTalk(), net.site, mic.live, mic.talking, note, talk.open].join('|');
  if (k === talkS) return;
  talkS = k;
  $('#talk').hidden = !on;
  if (!on) {
    if (talk.open) chatOpen(false);
    if (mic.live && !net.room?.code) mic.off();
    return;
  }
  if (mic.live && !canTalk() && !net.room?.code) mic.off();
  /* a line that dropped comes back by itself, and the microphone waits for it */ $('#bChat').firstChild.textContent = hush ? 'Quiet during the khutbah ' : 'Speak ';
  const m = $('#bMic');
  m.hidden = !net.site || (!canTalk() && !mic.live) || hush;
  m.setAttribute('aria-pressed', mic.live);
  m.firstChild.textContent = mic.live ? 'Microphone on ' : 'Microphone off ';
  m.classList.toggle('loud', mic.talking);
  $('#speaks').textContent = note;
}

/* ---------- people: the reciters on the carpet, the sisters upstairs and a few visitors on the drive ---------- */
const CREW = { rec: 1, peer: 28, walk: 40, wud: 48, day: 51, stand: 66, all: 74 },
  visitors = [];
const RECITER_SHIRT = [0xf1ede2, 0x9c8f7c, 0x3b4a66, 0xe9e4d6, 0x7d6a52, 0x2f3f6b, 0xb9b4a6, 0x4f3f3a, 0xf4f1ea, 0x5f7d9a];
function dressReciters() {
  const sis0 = reciters.findIndex(q => q.k === 2);
  reciters.forEach((s, k) => {
    const f = s.k === 2,
      c = RECITER_SHIRT[(k * 7 + 2) % 10],
      skin = SKIN[(k * 3 + 1) % 5];
    dress(CREW.rec + k, {
      fem: f,
      sk: f,
      hs: f ? 1 : 0,
      face: f ? 0 : k % 2,
      cut: 0,
      h: f ? 0.93 : 0.97 + (k % 4) * 0.015,
      skin,
      shirt: f ? KIC_ROBE[k % 5] : c,
      legs: f ? KIC_ROBE[k % 5] : k % 3 ? c : 0x24262c,
      shoe: skin,
      hair: f ? KIC_SCARF[k % 5] : k % 3 === 0 ? 0xf3f0e6 : 0x17120f,
      bag: 0,
      hasBag: false,
      robe: f ? 'abaya' : 0,
      veil: f ? KIC_VEIL[k - sis0] || 0 : 0,
      robeC: KIC_ROBE[k % 5],
      scarfC: KIC_SCARF[k % 5]
    });
  });
}
function buildPeople() {
  initCrowd(scene, CREW.all);
  dress(0, wear());
  dressReciters();
  // visitors walk between the road and the front steps; each has a line of points in the building's own frame
  const way = [
    [
      [0, 52],
      [3, 30],
      [3, 17.6]
    ],
    [
      [-2, 50],
      [-2.4, 32],
      [-9, 22]
    ],
    [
      [3, 53],
      [2.6, 34],
      [8, 20]
    ],
    [
      [-1, 49],
      [-1.4, 27],
      [1.1, 17.6]
    ],
    [
      [2, 47],
      [10, 28],
      [12, 20]
    ],
    [
      [-3, 46],
      [-11, 29],
      [-12, 21]
    ]
  ];
  way.forEach((l, k) => {
    const f = k % 2 === 1,
      skin = SKIN[k % 5];
    dress(
      CREW.walk + k,
      (k ? robed : d => d)({
        fem: f,
        sk: f,
        hs: f ? 1 : 0,
        face: f ? 0 : k % 3 ? 0 : 1,
        cut: 0,
        h: f ? 0.94 : 1,
        skin,
        shirt: RECITER_SHIRT[k],
        legs: 0x24262c,
        shoe: 0x2a221c,
        hair: 0x17120f,
        bag: 0,
        hasBag: false,
        robe: f ? 'abaya' : k ? 'thobe' : 0
      })
    );
    const pts = l.map(p => KIC.S.w(...p)),
      a = pts[0];
    visitors.push({ i: CREW.walk + k, pts, x: a[0], z: a[1], n: 1, dir: 1, wait: k * 5, yaw: 0, ph: 0, sp: 1.15 + k * 0.07, talk: 0, fem: f });
  });
}
function peopleTick(dt) {
  const c = cam.position,
    late = hour > 22.5 || hour < 4.5;
  if (!JUM.on)
    reciters.forEach((s, k) => {
      const i = CREW.rec + k;
      if (Math.hypot(s.x - c.x, s.z - c.z) > 45) return hideRig(i);
      poseRig(rigs[i], s.x, s.y, s.z, s.yaw, 0, 0, s.k === 1 ? 5 : 4);
      commitRig(i);
    });
  for (const v of visitors) {
    if (late) {
      hideRig(v.i);
      continue;
    }
    const near = Math.hypot(v.x - P.x, v.z - P.z) < 2 || v.talk > 0;
    v.talk = Math.max(0, v.talk - dt);
    let sp = 0;
    if (near) v.yaw += angd(v.yaw, Math.atan2(P.x - v.x, P.z - v.z)) * Math.min(1, dt * 5);
    else if ((v.wait -= dt) <= 0) {
      const [x, z] = v.pts[v.n],
        d = Math.hypot(x - v.x, z - v.z);
      if (d < 0.3) {
        if (!v.pts[v.n + v.dir]) {
          v.dir *= -1;
          v.wait = 4 + Math.random() * 10;
        }
        v.n += v.dir;
      } else {
        sp = v.sp;
        v.yaw += angd(v.yaw, Math.atan2(x - v.x, z - v.z)) * Math.min(1, dt * 6);
        v.x += Math.sin(v.yaw) * sp * dt;
        v.z += Math.cos(v.yaw) * sp * dt;
      }
    }
    v.ph += sp * dt * strideRate(sp);
    poseRig(rigs[v.i], v.x, floorAt(v.x, v.z, 0.4), v.z, v.yaw, v.ph, sp);
    commitRig(v.i);
  }
}

/* ---------- the visit: nine things to do, in any order ---------- */
const VISIT = [
  { id: 'board', t: 'Read the board outside', d: 'It shows what is on each floor.', at: [9.6, 17.4, 0], r: 2.6 },
  { id: 'shoes', t: 'Go in without shoes', d: 'They come off at the door and wait on the rack.', at: [3, 13, 0.72] },
  { id: 'signs', t: 'Look at a Signs stand', d: 'They stand outside, at the car parks and on every floor.', at: [3.8, 6.6, 0.72] },
  {
    id: 'wudu',
    t: 'Make wudu',
    get d() {
      return me.fem ? 'Go up the stairs to the sisters’ ablution room and sit at a tap.' : 'Go past the stairs to the ablution room and sit at a tap.';
    },
    get at() {
      return [12.9, -6.2, me.fem ? 4.22 : 0.72];
    }
  },
  { id: 'mihrab', t: 'Stand before the mihrab', d: 'Cross the carpet to the far end of the prayer hall.', at: [-2.7, -13.6, 0.72], r: 2.4 },
  { id: 'sit', t: 'Sit in the prayer hall', d: 'Find a place on the carpet and listen.', at: [-1.5, -6, 0.72] },
  { id: 'guide', t: 'Read the guide to Islam', d: 'A copy stands on the shelf in the hall.', at: [4, -12.6, 0.72] },
  { id: 'library', t: 'Find the library', d: 'Take the stairs down. It is on the right of the corridor.', at: [-3.7, -13.2, -2.78], r: 2.4 },
  { id: 'up', t: 'Climb to the first floor', d: 'Take the stairs up to the corridor.', at: [7, -7, 4.22], r: 1.8 }
];
save.done ??= {};
const seen = id => !!save.done[id],
  leftToSee = () => VISIT.filter(v => !seen(v.id));
function tick(id) {
  if (seen(id)) return;
  save.done[id] = 1;
  store();
  chime();
  const n = leftToSee().length,
    v = VISIT.find(v => v.id === id);
  toast(n ? v.t + ': done' : 'Alhamdulillah', n ? VISIT.length - n + ' of ' + VISIT.length : 'You have seen the whole centre. Stay as long as you like.', n ? 3 : 7);
  task();
}
function visitTick() {
  const p = KIC.local(P.x, P.z);
  for (const v of VISIT) if (v.r && !seen(v.id) && Math.hypot(p[0] - v.at[0], p[1] - v.at[1]) < v.r && Math.abs(P.y - v.at[2]) < 0.8) tick(v.id);
}
function nextStop() {
  const l = leftToSee();
  return l.find(v => v.id === save.goal) || l[0];
}
function task() {
  const v = nextStop(),
    a = el('b', '', v ? v.t : 'The visit is complete'),
    b = el('div', 't', v ? v.d : 'Walk around, sit, read or listen.');
  ui.task.replaceChildren(a, b);
}
function drawVisit() {
  $('#visit').replaceChildren(
    ...VISIT.map(v => {
      const b = el('button', seen(v.id) || nextStop() !== v ? 'q' : '', (seen(v.id) ? '✓ ' : '') + v.t);
      b.disabled = seen(v.id);
      b.onclick = () => {
        save.goal = v.id;
        store();
        task();
        closeSheet();
      };
      return b;
    })
  );
}

/* ---------- shoes and ablution ---------- */
let barefoot = false; // shoes come off at any doorway and go back on outside
function shoes(off) {
  barefoot = off;
  const a = rigs[0].root.position.clone();
  dress(0, wear());
  rigs[0].root.position.copy(a);
  KIC.myShoes(scene, me.shoe, off);
  if (off) tick('shoes');
  hiss(900, 1, 0.12, 0.15);
  toast(off ? 'Shoes off' : 'Shoes on', off ? 'Your shoes are on the rack by the entrance.' : '', off ? 3 : 1.6);
}
function roomTick(dt) {
  const inside = KIC.indoors(KIC.local(P.x, P.z), barefoot);
  if (inside !== barefoot) shoes(inside);
  kicDayTick(dt);
  standTick(dt);
  wuduTick(dt);
}

const SALAM = 'Assalamu alaikum wa rahmatullahi wa barakatuh',
  REPLY = 'Wa alaikumus salam wa rahmatullahi wa barakatuh';
/* ---------- greeting people: both speak out loud ---------- */
function kicNearby(r = 1.9) {
  // the nearest person to talk to, inside or outside
  let b = null,
    d = r;
  for (const v of visitors) {
    const e = Math.hypot(v.x - P.x, v.z - P.z);
    if (e < Math.max(d, r > 3 ? 0 : 2.2) && crowd.vis[v.i] && Math.abs(P.y) < 1.4) {
      d = e;
      const k = v.i - CREW.walk;
      b = kicWho(v, v.i, 'v' + k, () => 0, 1);
    }
  }
  if (!JUM.on)
    reciters.forEach((q, k) => {
      const e = Math.hypot(q.x - P.x, q.z - P.z);
      if (e < d && Math.abs(q.y - P.y) < 1) {
        d = e;
        b = kicWho(q, CREW.rec + k, 'r' + k, () => q.y, 0.62);
      }
    });
  const q = dayNearby(d) || (b ? null : standNearby(r));
  return q ? kicWho(q.o, q.i, q.key, () => q.o.y, q.h) : b;
}
function answerTo(t) {
  const w = !EASE_PRIVATE.test(t) && kicNearby(5);
  if (w) kicReply(KICENV, w.p, w, t);
} // the nearest person answers what the player says
function askSomebody() {
  // from the menu: straight to somebody who likes questions
  closeSheet();
  if (JUM.want || JUM.on) jumToggle(false);
  const k = me.fem
      ? Math.max(
          0,
          reciters.findIndex((q, k) => KICFOLK['r' + k]?.name === 'Rahma')
        )
      : 0,
    s = reciters[k],
    a = s.yaw;
  if (P.sitting) standUp();
  warp(s.x + Math.sin(a) * 1.4, s.z + Math.cos(a) * 1.4, a + Math.PI, s.y + 0.1);
  look.yaw = a + Math.PI - 0.5;
  look.pitch = 0.1;
  look.d = 2.6;
  setTimeout(() => {
    const w = kicNearby(3);
    if (w) kicMeet(w);
  }, 500);
}

/* ---------- what the player can do here ---------- */
let acts = [],
  actKey = '';
function findActs() {
  acts = [];
  const p = KIC.local(P.x, P.z);
  if (dlg) {
  } else if (PRAY.on) prayActs(CORE, acts);
  else if (!wuduActs(acts)) {
    if (P.sitting) acts.push(['X', 'Stand up', standUp], ...(JUM.on ? [] : [['E', 'Open the Quran', () => openSheet('quran')]]));
    else {
      const far = l => Math.min(1.7, ...(l || []).filter(q => Math.abs(q[2] - P.y) < 1).map(q => Math.hypot(q[0] - p[0], q[1] - p[1]))),
        dq = far(KIC.mushaf),
        dg = far(KIC.guide),
        v = visitors.find(v => crowd.vis[v.i] && Math.hypot(v.x - P.x, v.z - P.z) < 2.2);
      if (Math.min(dq, dg) < 1.7)
        acts.push(
          ...(dg < dq
            ? [
                [
                  'E',
                  'Read the guide to Islam',
                  () => {
                    tick('guide');
                    readBook('islam');
                  }
                ],
                ['Q', 'Read the prayer booklet', () => readBook('salah')]
              ]
            : [['E', 'Open the Quran', () => openSheet('quran')]])
        );
      else if (
        signsActs(acts, p, P.y, n => {
          tick('signs');
          openSheet(n);
        })
      );
      {
        const w = kicNearby(),
          E = acts.some(a => a[0] === 'E') ? 'F' : 'E';
        if (khutbah() ? v : w && !dlg && !acts.some(a => a[1].startsWith('Talk to ')))
          acts.push(khutbah() ? [E, 'Leave the khutbah and talk', () => jumToggle(false)] : [E, 'Talk to ' + w.p.name, () => kicMeet(w)]);
      }
      if (inB && !KIC.wet(p) && P.y > KIC.B + 0.5 && p[1] < 13 && Math.abs(P.vy) < 0.1)
        acts.push(
          JUM.on
            ? [
                'X',
                'Sit and listen',
                () => {
                  if (jumSit()) tick('sit');
                }
              ]
            : [
                'X',
                'Sit and recite',
                () => {
                  P.sitting = true;
                  P.v = 0;
                  tick('sit');
                  if (!quran.now && save.sound) quranPlay('ar');
                }
              ]
        );
      if (inB || Math.abs(P.vy) < 0.1) seatActs(acts);
      prayActs(CORE, acts);
    }
  }
  const k = acts.map(a => a[1]).join('|');
  if (k !== actKey) {
    actKey = k;
    ui.prompt.replaceChildren(
      ...acts.map((a, i) => {
        const b = el('button'),
          kb = el('kbd', '', a[0]);
        b.append(kb, a[1]);
        b.onclick = () => {
          acts[i]?.[2]();
          cv.focus();
        };
        return b;
      })
    );
  }
}

/* ---------- sound: footsteps, birds, wind, rain and crickets are made here; the recitations are recordings ---------- */
let AC, master;
function audio() {
  if (AC || !save.sound) return;
  try {
    AC = new (window.AudioContext || webkitAudioContext)();
    master = AC.createGain();
    master.gain.value = 0.5;
    master.connect(AC.destination);
    sounds();
  } catch (e) {
    AC = null;
  }
}
function footstep() {
  const s = inB ? 9 : surface(P.x, P.z),
    v = (P.v > 4 ? 1.5 : 1) * (barefoot ? 0.45 : 1);
  if (s === 9) {
    hiss(420, 1.2, 0.16 * v, 0.07);
    beep(95, 0.06, 'sine', 0.07 * v, 60);
  } else if (s === 0 || s === 4) hiss(2300, 0.5, 0.05 * v, 0.12);
  else {
    hiss(1500, 0.9, 0.1 * v, 0.055);
    beep(130, 0.04, 'triangle', 0.03 * v, 70);
  }
  if (wx.wet > 0.4 && !inB) hiss(3200, 0.6, 0.05, 0.1);
}
function soundscape(dt) {
  if (!AC || !loop.on) return;
  master.gain.value = gameLoud(save.sound);
  const S = (l, v) => {
      l.g.value += (v - l.g.value) * Math.min(1, dt * 2.5);
    },
    inn = inB ? 0.3 : 1;
  S(loop.rain, wx.rain * 0.16 * inn);
  loop.rain.f.value = inB ? 500 : 1400;
  S(loop.wind, (0.012 + wx.dust * 0.06 + wx.rain * 0.03) * inn);
  S(loop.cricket, night > 0.5 && !wx.rain ? 0.012 * inn : 0);
}
const pause = () => {
  mic.off();
  if (hallSound.a) {
    hallSound.v = 0;
    for (const a of hallSound.a) a.pause();
  }
};

/* ---------- the player's clothes ---------- */
const LOOK0 = {
  fem: false,
  hood: false,
  hoodC: 0x23252b,
  gown: true,
  robeC: 0x5b3a6e,
  scarfC: 0xd9b45a,
  sk: false,
  face: 1,
  hs: 0,
  cut: 0,
  skin: SKIN[1],
  legs: 0x4a5a78,
  shirt: 0x2f6fb0,
  hair: 0x17120f,
  bag: 0x23262e,
  shoe: 0x2a221c,
  hasBag: false,
  h: 1
};
let me = Object.assign({}, LOOK0, save.look || {});
const fileUrl = async f => f,
  WHO = i =>
    i === 900
      ? me.fem
        ? 'meF'
        : 'meM'
      : i >= 700
        ? (femOf(i - 700) ? 'pF' : 'pM') + ((i - 700) % 4)
        : i >= CREW.stand
          ? 't' + STAND.use[i - CREW.stand]?.k
          : i >= CREW.day
            ? 'q' + (i - CREW.day)
            : i >= CREW.walk
              ? 'v' + (i - CREW.walk)
              : 'r' + (i - CREW.rec); // whose recordings
const whoName = (w, i) =>
  KICFOLK[w]
    ? KICFOLK[w].name
    : w.startsWith('me')
      ? 'You'
      : /^p[FM]/.test(w)
        ? nickOf([...net.peers.values()].find(o => o.i === i - 700)?.s?.n)
        : femOf(i)
          ? 'A sister'
          : 'A brother';
const wear = () => {
  if (WUDU.on && !me.fem) return wuduWear(me);
  const d = { ...me };
  d.robe = atKic ? (d.fem ? 'abaya' : 'thobe') : d.fem && d.gown ? 'gown' : d.hood ? (d.fem ? 'hoodieF' : 'hoodie') : 0;
  if (barefoot) d.shoe = d.skin;
  return robed(d);
};
function kicClothes() {
  // Islamic dress from the forecourt inwards, the player's own clothes further out
  const p = KIC.local(P.x, P.z),
    m = atKic ? 3 : 0,
    now = Math.abs(p[0]) < 24 + m && p[1] > -34 - m && p[1] < 38 + m;
  if (now === atKic) return;
  atKic = now;
  const a = rigs[0].root.position.clone();
  dress(0, wear());
  rigs[0].root.position.copy(a);
  if (now) toast('Islamic Centre', me.fem ? 'You are wearing an abaya and a khimar here.' : 'You are wearing a white jalabiya and a cap here.', 4);
}
function drawMe() {
  const hx = n => '#' + n.toString(16).padStart(6, '0'),
    up = p => {
      Object.assign(me, p);
      save.look = me;
      store();
      wearMe();
      drawMe();
    };
  const seg = (t, o) => {
      const r = el('div', 'opt');
      r.append(
        el('b', '', t),
        ...o.map(([n, p, on]) => {
          const b = el('button', on ? '' : 'q', n);
          b.setAttribute('aria-pressed', !!on);
          b.onclick = () => up(p);
          return b;
        })
      );
      return r;
    },
    sw = (t, key, l) => {
      const r = el('div', 'opt');
      r.append(
        el('b', '', t),
        ...l.map(v => {
          const b = el('button', 'sw');
          b.style.background = hx(v);
          b.setAttribute('aria-label', t + ' ' + hx(v));
          b.setAttribute('aria-pressed', me[key] === v);
          b.onclick = () => up({ [key]: v });
          return b;
        })
      );
      return r;
    };
  const gown = me.fem && me.gown,
    hood = !gown && me.hood,
    note = el('p', '', 'In the centre and its grounds you wear Islamic dress. These clothes are for the road outside.');
  note.style.margin = 0;
  $('#meopts').replaceChildren(
    seg('Gender', [
      ['Male', { fem: false }, !me.fem],
      ['Female', { fem: true }, me.fem]
    ]),
    sw('Skin', 'skin', SK2),
    note,
    seg('Clothes', [
      ...(me.fem ? [['Long dress and scarf', { gown: true }, gown]] : []),
      ['Hoodie', { gown: false, hood: true }, hood],
      ...(me.fem ? [] : [['Shirt', { hood: false }, !hood]])
    ]),
    ...(gown ? [sw('Dress colour', 'robeC', GOWN), sw('Scarf colour', 'scarfC', GOWN)] : hood ? [sw('Hoodie colour', 'hoodC', HOODC)] : [sw('Shirt colour', 'shirt', CL)]),
    sw('Shoes', 'shoe', [0xf0eee8, 0x17181a, 0x2a221c, 0x6a4128, 0x2f6fb0])
  );
}

/* ---------- friends: up to twelve people in one room ---------- */
const EMO = [SALAM, REPLY, 'Follow me', 'Wait for me', 'Meet in the lobby', 'Sit here', 'JazakAllahu khairan', 'Alhamdulillah'];
const poseOf = n => ([0, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12].includes(n) ? n : 0);
async function netStart() {
  if (net.tried || !ON_SITE) return;
  net.tried = 1;
  net.room = new SiteRoom();
  net.site = 1;
  net.room.onVoice(hearPeer);
  net.room.onTalk(shareHeard);
  net.room.onConnection(c => {
    net.on = c;
    net.last = '';
    net.t = 0;
    if (c && playing) netSend();
    /* the others know at once who came, also when this page is in the background */ if (!c && ['out', 'blocked', 'other'].includes(net.room.why))
      toast('You left the room', WHY[net.room.why], 7);
    drawFriends();
  });
  net.room.onPeers(({ peers, left }) => {
    for (const p of left) dropPeer(p.peer);
    for (const p of peers) gotPeer(p);
    if (peers.length || left.length) drawFriends();
  });
  let c = new URLSearchParams(location.search).get('room');
  try {
    c ||= sessionStorage.getItem('knust-room');
  } catch (e) {}
  if (c) joinRoom(c);
  else drawFriends();
}
function gotPeer(p) {
  const s = p.presence?.k;
  if (!s || typeof s !== 'object') return;
  let o = net.peers.get(p.peer);
  if (!o) {
    const used = [...net.peers.values()].map(q => q.i);
    let i = CREW.peer;
    while (used.includes(i)) i++;
    if (i >= CREW.walk) return;
    o = { i, x: num(s.x, -150, 150), z: num(s.z, -150, 150), y: num(s.y, -4, 12), yaw: 0, ph: 0, v: 0 };
    net.peers.set(p.peer, o);
    net.last = '';
    net.t = 0;
    toast(nickOf(s.n) + ' joined', inRoom() + '. Find them on the small map.', 4);
    chime();
  }
  o.s = s;
  gatherHeard(o);
  const lk = JSON.stringify(s.l || {}) + nickOf(s.n);
  if (lk !== o.lk) {
    o.lk = lk;
    const l = s.l && typeof s.l === 'object' ? s.l : {};
    dress(o.i, {
      fem: !!l.f,
      sk: !!l.k,
      roll: l.k === 2,
      face: l.a ? 1 : 0,
      hs: num(l.h, 0, 3) | 0,
      cut: 0,
      skin: col(l.s),
      shirt: col(l.t),
      legs: col(l.g),
      hair: col(l.r),
      shoe: col(l.o),
      bag: 0,
      hasBag: false,
      h: num(l.z, 0.85, 1.12, 1),
      robe: ['abaya', 'gown', 'thobe', 'hoodie', 'hoodieF'].includes(l.d) ? l.d : 0,
      robeC: col(l.e),
      scarfC: col(l.i)
    });
    if (o.tag) scene.remove(o.tag);
    const nm = nickOf(s.n),
      t = tex(
        canvas(512, 96, (x, W) => {
          x.font = '800 52px Archivo,Arial';
          x.textAlign = 'center';
          x.lineWidth = 10;
          x.lineJoin = 'round';
          x.strokeStyle = 'rgba(8,40,26,.85)';
          x.strokeText(nm, W / 2, 66);
          x.fillStyle = '#ffd23c';
          x.fillText(nm, W / 2, 66);
        })
      );
    o.tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
    o.tag.scale.set(1.5, 0.28, 1);
    scene.add(o.tag);
  }
  if (s.m && s.m[1] !== o.mt) {
    if (o.mt !== undefined && Date.now() - num(s.m[1], 0, 1e14) < 15000) {
      say(nickOf(s.n) + ': ' + EMO[num(s.m[0], 0, 7) | 0]);
      chime();
    }
    o.mt = s.m[1];
  } else if (!s.m) o.mt = 0;
  if (Array.isArray(s.t) && s.t[0] !== o.tt) {
    const t = chatText(s.t[1]);
    if (o.tt !== undefined && t && !o.mute && !(o.talk?.past.at(-1)?.[0] === t && T_now() - o.talk.at < 9000)) {
      o.typed = t;
      o.typedAt = T_now();
      chatLine(nickOf(s.n), t);
      chime();
      bubble(peerB(o), t, 5);
    }
    o.tt = s.t[0];
  } else if (!s.t) o.tt ??= 0;
}
function dropPeer(id) {
  const o = net.peers.get(id);
  if (!o) return;
  hideRig(o.i);
  if (o.tag) scene.remove(o.tag);
  o.gain?.disconnect();
  net.peers.delete(id);
  if (net.on && playing && o.s) toast(nickOf(o.s.n) + ' left', inRoom() + '.', 3);
}
function sendEmo(i) {
  net.emo = [i, Date.now()];
  net.last = '';
  toast('You: ' + EMO[i], '', 1.8);
  closeSheet();
}
function netTick(dt) {
  for (const o of net.peers.values()) {
    const s = o.s,
      k = 1 - Math.exp(-dt * 9),
      x = num(s.x, -150, 150),
      z = num(s.z, -150, 150),
      y = num(s.y, -4, 12),
      px = o.x,
      pz = o.z,
      u = poseOf(s.u);
    if (Math.hypot(x - o.x, z - o.z) > 12 || Math.abs(y - o.y) > 2.5) {
      o.x = x;
      o.z = z;
      o.y = y;
    }
    o.x = lerp(o.x, x, k);
    o.z = lerp(o.z, z, k);
    o.y = lerp(o.y, y, k);
    o.yaw += angd(o.yaw, num(s.w, -1e4, 1e4)) * k;
    o.v = lerp(o.v, Math.min(9, Math.hypot(o.x - px, o.z - pz) / Math.max(dt, 0.001)), 0.2);
    o.ph += o.v * dt * strideRate(o.v);
    poseRig(rigs[o.i], o.x, o.y, o.z, o.yaw, o.ph, o.v < 0.15 ? 0 : o.v, u);
    commitRig(o.i);
    o.tag.position.set(o.x, o.y + (u === 4 || u === 5 ? 1.45 : 2.1), o.z);
  }
  shareTick();
  drawRoom();
  if (net.on && playing && (net.t -= dt) <= 0) netSend();
}
function netSend() {
  net.t = 0.1;
  const w = wear(),
    r = n => Math.round(n * 100) / 100;
  const k = {
      n: nickOf(save.nick),
      x: r(P.x),
      z: r(P.z),
      y: r(P.y),
      w: r(P.yaw),
      ...(WUDU.on ? { j: WUDU.on.st } : {}),
      u: myPose(),
      m: net.emo || 0,
      ...shareState(),
      ...gatherSay(),
      ...(!save.sound || khutbah() ? { d: 1 } : {}),
      ...(net.say && Date.now() - net.say[0] < 4000 ? { t: net.say } : {}),
      l: {
        f: +w.fem,
        k: w.roll ? 2 : +!!w.sk,
        a: +!!w.face,
        h: w.hs,
        s: w.skin,
        t: w.shirt,
        g: w.legs,
        r: w.hair,
        o: w.shoe,
        z: w.h,
        ...(w.robe ? { d: w.robe, e: w.robeC, i: w.scarfC } : {})
      }
    },
    j = JSON.stringify(k);
  if (j === net.last) return;
  net.last = j;
  net.room.presence({ k }).catch(() => {});
}
function drawFriends() {
  drawRoom();
  if (sheet !== 'menu') return;
  const f = $('#friends'),
    ps = [...net.peers.values()],
    code = net.room?.code;
  const st = el(
    'p',
    '',
    !ON_SITE
      ? 'Friends meet on the website: mhobgstudio.github.io/knust-islamic-centre'
      : !code
        ? (WHY[net.room?.why] || '') + 'Make a room and send the link to your friends, or type the code of a friend.'
        : !net.on
          ? 'Connecting…'
          : ps.length
            ? ps.length + (ps.length > 1 ? ' friends are' : ' friend is') + ' here with you.' + (net.room.own ? ' You made this room, so you can remove or block people.' : '')
            : 'Nobody else is here yet. Send the link or the code to your friends.'
  );
  st.style.cssText = 'margin:0;flex:1 1 100%';
  st.setAttribute('role', 'status');
  const nm = el('input');
  nm.placeholder = 'Your name';
  nm.maxLength = 14;
  nm.value = save.nick || '';
  nm.setAttribute('aria-label', 'Your name');
  nm.onchange = () => {
    save.nick = nickOf(nm.value);
    nm.value = save.nick;
    store();
    net.last = '';
  };
  nm.onkeydown = e => e.stopPropagation();
  const row = [st],
    people = [];
  let cur = row;
  const but = (t, fn, q) => {
    const b = el('button', q ? 'q' : '', t);
    b.onclick = fn;
    cur.push(b);
    return b;
  };
  if (ON_SITE && !code) {
    but('Make a room', () => joinRoom(makeCode()));
    const ci = el('input');
    ci.placeholder = 'Room code';
    ci.maxLength = 8;
    ci.autocapitalize = 'characters';
    ci.autocomplete = 'off';
    ci.setAttribute('aria-label', 'Room code');
    ci.oninput = () => (ci.value = cleanCode(ci.value));
    const go = () => {
      ci.blur();
      joinRoom(ci.value);
    };
    ci.onkeydown = e => {
      e.stopPropagation();
      if (e.key === 'Enter') go();
    };
    row.push(ci);
    but('Join', go);
  }
  if (code) {
    row.unshift(el('p', 'code', 'Room ' + code));
    if (ps.length) but('Gather everybody here', gatherCall);
    const cp = but('Copy the invite link', () =>
      navigator.clipboard.writeText(roomLink()).then(
        () => {
          cp.textContent = 'Link copied';
        },
        () => {
          st.textContent = roomLink();
          st.style.userSelect = 'text';
        }
      )
    );
    but('Leave the room', leaveRoom, 1);
  }
  for (const [id, o] of net.peers) {
    const n = nickOf(o.s.n);
    cur = [];
    but('Go to ' + n, () => {
      closeSheet();
      warp(o.x + 0.9, o.z + 0.9, look.yaw, o.y);
    });
    but(
      (o.mute ? 'Unmute ' : 'Mute ') + n,
      () => {
        o.mute = !o.mute;
        drawFriends();
      },
      1
    );
    if (code && net.room.own)
      for (const [t, what] of [
        ['Remove ', 'kick'],
        ['Block ', 'block']
      ]) {
        const k = but(
          t + n,
          () => {
            if (k.dataset.sure) return net.room.order(what, id);
            k.dataset.sure = 1;
            k.textContent = 'Press again to ' + what.replace('kick', 'remove') + ' ' + n;
            setTimeout(() => {
              delete k.dataset.sure;
              k.textContent = t + n;
            }, 4000);
          },
          1
        );
      }
    people.push(menuFriend(n, cur));
  }
  cur = [];
  if (code && net.room.own) for (const q1 of net.room.blocked) but('Unblock ' + nickOf(q1.n), () => net.room.order('unblock', q1.id), 1);
  const gone = cur;
  cur = [];
  if (net.on) EMO.forEach((t, i) => but(t, () => sendEmo(i), 1));
  const card = (t, l, k, id) => {
    const c = menuCard(t, l, k);
    c.sig = c.textContent + id;
    return c;
  };
  menuCards(f, [
    menuCard('Your name', [nm]),
    menuCard(net.on && code ? inRoom() : 'Room', row),
    ...(ON_SITE ? [micCard()] : []),
    ...(people.length ? [card('In the room with you', people, 'ml', [...net.peers.keys()])] : []),
    ...(gone.length
      ? [
          card(
            'Blocked',
            gone,
            'row',
            net.room.blocked.map(b => b.id)
          )
        ]
      : []),
    ...(cur.length ? [menuCard('Quick messages', cur)] : [])
  ]);
}
$('#bChat').onclick = () => chatOpen(!talk.open);
$('#bMic').onclick = () => {
  micSet(!mic.live);
  cv.focus();
};
setInterval(drawTalk, 250);
setInterval(() => {
  if (!khutbah()) return;
  if (speech.busy) quiet();
  if (mic.live) {
    mic.off();
    hushed();
  }
  if (talk.open) {
    chatOpen(false);
    hushed();
  }
}, 300);
$('#chatIn').onkeydown = e => {
  e.stopPropagation();
  if (e.key === 'Enter' && !e.isComposing) {
    chatSend(e.target.value);
    chatOpen(false);
    e.preventDefault();
  } else if (e.key === 'Escape') chatOpen(false);
};

/* ---------- input ---------- */
let sheet = null,
  playing = false,
  fp = false,
  inB = null;
const lock = () => {
  if (touch || !playing || sheet || VR.on || VR.asking) return;
  try {
    cv.requestPointerLock?.()?.catch?.(() => {});
  } catch (e) {}
};
function toggleView() {
  fp = !fp;
  toast(fp ? 'First person view' : 'Third person view', '', 1.4);
}
addEventListener('keydown', e => {
  if ((e.target.closest?.('button,select,input') && ['Space', 'Enter'].includes(e.code)) || e.ctrlKey || e.metaKey || !playing) return;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code) && !sheet) e.preventDefault();
  if (e.repeat) return;
  if (dlg && !sheet) {
    if (dlgKey(e)) return;
    if (e.code === 'Escape') return pickOpt(dlg.length - 1);
  }
  if (sheet) {
    if (e.code === 'Escape' || e.code === 'KeyO') closeSheet();
    return;
  }
  if (e.code === 'KeyO') return openSheet('menu');
  keys[e.code] = 1;
  const a = acts.find(a => 'Key' + a[0] === e.code);
  if (a) a[2]();
  if (e.code === 'KeyV') toggleView();
  if (e.code === 'KeyG') {
    const k = Object.keys(WXN);
    setWeather(k[(k.indexOf(wx.set) + 1) % k.length]);
  }
  if (e.code === 'KeyB') micSet(!mic.live);
  if (e.code === 'Enter') {
    e.preventDefault();
    chatOpen(true);
  }
  if (e.code === 'KeyT' && JUM.on) toast('It is Jummah time here', 'Choose Normal day to change the time.');
  else if (e.code === 'KeyT') {
    hour = (hour + 3) % 24;
    night = setTime(hour);
    toast(clockText(), 'Time moved on');
  }
});
addEventListener('keyup', e => {
  keys[e.code] = 0;
});
addEventListener('blur', () => {
  for (const k in keys) keys[k] = 0;
});
let drag = null;
const turn = (dx, dy) => {
  look.yaw -= dx * 0.0028;
  look.pitch = clamp(look.pitch + dy * 0.0024, -0.75, 1.25);
};
cv.addEventListener('pointerdown', e => {
  audio();
  if (e.pointerType === 'mouse' && document.pointerLockElement !== cv) lock();
  if (!drag || e.isPrimary) {
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    try {
      cv.setPointerCapture(e.pointerId);
    } catch (err) {}
  }
});
cv.addEventListener('pointermove', e => {
  if (document.pointerLockElement === cv) return turn(clamp(e.movementX, -120, 120), clamp(e.movementY, -120, 120));
  if (!drag || e.pointerId !== drag.id) return;
  const k = touch ? 1.9 : 1.2;
  turn((e.clientX - drag.x) * k, (e.clientY - drag.y) * k);
  drag.x = e.clientX;
  drag.y = e.clientY;
});
for (const n of ['pointerup', 'pointercancel'])
  cv.addEventListener(n, e => {
    if (drag && e.pointerId === drag.id) drag = null;
  });
addEventListener(
  'wheel',
  e => {
    if (playing && !sheet) look.d = clamp(look.d + e.deltaY * 0.006, 1.6, 16);
  },
  { passive: true }
);
for (const b of document.querySelectorAll('#tb button')) {
  const k = b.dataset.k;
  b.onpointerdown = e => {
    e.preventDefault();
    audio();
    if (k === 'view') toggleView();
    else if (k === 'run') {
      keys.ShiftLeft = keys.ShiftLeft ? 0 : 1;
      b.classList.toggle('on', !!keys.ShiftLeft);
    } else keys.Space = 1;
  };
  b.onpointerup = b.onpointercancel = () => {
    if (k === 'jump') keys.Space = 0;
  };
}

/* ---------- sheets ---------- */
function openSheet(n) {
  document.exitPointerLock?.();
  for (const k in keys) keys[k] = 0;
  if (sheet) $('#' + sheet).hidden = true;
  sheet = n;
  $('#' + n).hidden = false;
  document.body.classList.toggle('dressing', n === 'me');
  if (n === 'quran') renderQuran();
  if (n === 'guide') openGuide(guide.n);
  if (n === 'signs') signsDraw();
  if (n === 'menu') {
    drawVisit();
    drawExtras();
    easeMenu(CORE);
    drawPrayers();
  }
  if (n === 'me') drawMe();
  $('#' + n + ' [data-x]').focus({ preventScroll: true });
  scrollTo(0, 0);
}
function closeSheet() {
  if (!sheet) return;
  if (sheet === 'me') camP.set(0, -99, 0);
  document.body.classList.remove('dressing');
  $('#' + sheet).hidden = true;
  sheet = null;
  clock.getDelta();
  cv.focus();
}
for (const b of document.querySelectorAll('[data-x]')) b.onclick = closeSheet;
$('#bAsk').onclick = askSomebody;
$('#bMenu').onclick = () => openSheet('menu');
$('#bMe').onclick = () => openSheet('me');
$('#bView').onclick = () => {
  toggleView();
  cv.focus();
};
$('#snd').onclick = e => {
  save.sound = !save.sound;
  e.target.textContent = save.sound ? 'On' : 'Off';
  if (!save.sound) quranStop();
  else audio();
  store();
};
$('#snd').textContent = save.sound ? 'On' : 'Off';
$('#wipe').onclick = () => {
  save.done = {};
  delete save.goal;
  store();
  drawVisit();
  task();
  toast('The visit starts again');
};
function drawExtras() {
  $('#wx').replaceChildren(
    ...Object.entries(WXN).map(([k, n]) => {
      const b = el('button', wx.set === k ? '' : 'q', n);
      b.onclick = () => setWeather(k);
      return b;
    })
  );
  drawFriends();
}

/* ---------- prayer times, the lesson, and what makes the game easier: shared with the campus game ---------- */
const CORE = {
  app: 'centre',
  P,
  look,
  save,
  store,
  toast,
  keys,
  stick,
  touch,
  turn,
  chime,
  resolve,
  q: () => q,
  hour: () => hour,
  acts: () => acts,
  dlg: () => dlg,
  playing: () => playing,
  view: toggleView,
  horn() {},
  open: n => (sheet ? closeSheet() : openSheet(n === 'map' ? 'menu' : n)),
  close: closeSheet,
  chat: () => chatOpen(true),
  hush: () => khutbah(),
  qibla: () => KIC.S.rot + Math.PI,
  fatiha: 'snd/quran/ar/001.mp3',
  kicFar: () => Math.hypot(P.x - KIC.S.x, P.z - KIC.S.z),
  canPray: () => {
    const p = KIC.local(P.x, P.z);
    return !!inB && !P.sitting && !JUM.on && P.y > KIC.B + 0.5 && p[1] < 13 && !KIC.wet(p);
  },
  lesson() {
    closeSheet();
    if (JUM.want || JUM.on) jumToggle(false);
    if (!this.canPray()) {
      const [x, z] = KIC.S.w(-1, -4);
      warp(x, z, this.qibla(), KIC.G);
    }
    prayBegin(this);
  },
  booklet: () => readBook('salah')
}; // the lesson needs a quiet hall, so it switches to a normal day
function drawPrayers() {
  const p = el('p'),
    b = el('button', '', 'Learn how to pray');
  p.style.margin = 0;
  b.onclick = () => CORE.lesson();
  prayOpen({
    close() {},
    talk: (h, t) => {
      p.textContent = h + ': ' + t;
    }
  });
  const r = el('button', 'q', 'Read the prayer booklet');
  r.onclick = () => readBook('salah');
  $('#prayers').replaceChildren(p, b, r);
}

/* ---------- one step of the world ---------- */
const clock = new THREE.Clock(),
  camP = new V3(0, -99, 0),
  camT = new V3();
let stepS = 0,
  fpsA = 0,
  fpsN = 0,
  fpsD = 0,
  tickT = 0,
  hudT = 0;
const clockText = () => {
  const h = Math.floor(hour),
    m = Math.floor((hour % 1) * 60);
  return (h % 12 || 12) + ':' + String(m).padStart(2, '0') + (h < 12 ? ' am' : ' pm');
};
function warp(x, z, yaw, y = 0) {
  standUp();
  tickInteriors(x, z, 90, true);
  P.x = x;
  P.z = z;
  P.y = y;
  P.vy = P.v = 0;
  P.yaw = look.yaw = yaw;
  resolve(P, 0.4, P.y);
  P.y = floorAt(P.x, P.z, P.y + 0.4);
  moveGrass(P.x, P.z, 1);
  camP.set(0, -99, 0);
}
function step(dt) {
  if ((tickT -= dt) < 0) {
    tickT = 0.15;
    tickInteriors(playing ? P.x : 0, playing ? P.z : 0, 200);
    inB = playing ? indoors(P.x, P.z, P.y) : null;
  }
  T += dt;
  if (!JUM.on) {
    hour = (hour + dt / 40) % 24;
    save.time = hour;
  }
  if (Math.floor(T * 4) !== Math.floor((T - dt) * 4)) night = setTime(hour);
  skyU.t.value = wind.value = T;
  weather(dt);
  soundscape(dt);
  hallRecite(dt);
  peopleTick(dt);
  netTick(dt);
  let f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - stick.y,
    s = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick.x;
  if (!playing) f = s = 0;
  if (P.sitting && (Math.abs(f) + Math.abs(s) > 0.3 || keys.Space)) standUp();
  const l = Math.hypot(f, s),
    want = l > 0.1 ? (keys.ShiftLeft || keys.ShiftRight ? (inB ? 4.5 : 7) : inB ? 2.4 : 3) * Math.min(1, l) : 0;
  if (l > 0.1) P.yaw += angd(P.yaw, look.yaw + Math.atan2(-s, f)) * (VR.on ? 1 : 1 - Math.exp(-dt * 11));
  P.v = lerp(P.v, want, 1 - Math.exp(-dt * 9));
  if (P.v < 0.02) P.v = 0;
  P.x += Math.sin(P.yaw) * P.v * dt;
  P.z += Math.cos(P.yaw) * P.v * dt;
  const far = Math.hypot(P.x, P.z);
  if (far > 150) {
    P.x *= 150 / far;
    P.z *= 150 / far;
  }
  if (playing) {
    resolve(P, 0.3, P.y);
    if (
      !P.sitting &&
      !PRAY.on &&
      salahKeep(P, salahNow([...net.peers].filter(([, o]) => [6, 8, 11, 12].includes(o.s?.u)).map(([id, o]) => ({ id, x: o.x, z: o.z, y: o.y, yaw: o.yaw }))), T, toast)
    )
      resolve(P, 0.3, P.y);
  }
  const gy = floorAt(P.x, P.z, P.y),
    on = P.y <= gy + 0.02;
  if (keys.Space && on && playing) P.vy = 5;
  if (on && P.vy <= 0) {
    P.y = P.y < gy ? Math.min(gy, P.y + dt * 9) : gy;
    P.vy = 0;
  } else if (P.vy <= 0 && P.y - gy < 0.4 && P.air < 0.05) {
    P.y = Math.max(gy, P.y - dt * 7);
    P.vy = 0;
  } else {
    P.vy -= 14 * dt;
    P.y = Math.max(gy, P.y + P.vy * dt);
  }
  P.air = P.y > gy + 0.3 ? (P.air || 0) + dt : 0;
  P.ph += P.v * dt * strideRate(P.v);
  if (P.v > 0.6 && !P.air && Math.floor(P.ph / Math.PI) !== stepS) {
    stepS = Math.floor(P.ph / Math.PI);
    footstep();
  }
  seatHold();
  const hide = !playing || fp || look.cd < 0.62;
  poseRig(rigs[0], P.x, hide ? -40 : P.y, P.z, P.yaw, P.ph, P.v, myPose());
  if (PRAY.on) prayAfter(CORE, rigs[0]);
  if (hide) crowd.vis[0] = 0;
  else commitRig(0);
  flushCrowd();
  if (playing) {
    drawBubbles(dt);
    kicClothes();
    jumTick(dt);
    roomTick(dt);
    visitTick();
    birds(dt);
    prayTick(CORE, dt);
  }
  if (sayT > 0 && (sayT -= dt) <= 0) ui.say.hidden = true;
  if (toastT > 0 && (toastT -= dt) <= 0) ui.toast.classList.remove('on');
}
const myPose = () => (WUDU.on ? 10 : PRAY.on ? prayFigure(CORE, rigs[0]) : P.seat ? 9 : P.sitting ? (JUM.on ? 5 : 4) : P.air > 0.06 ? 2 : 0);
let birdT = 3;
function birds(dt) {
  if ((birdT -= dt) < 0) {
    birdT = rr(1.5, 6);
    if (night < 0.5 && !wx.rain) birdsong();
  }
}
function camera(dt) {
  if (!playing) {
    const a = T * 0.03 + 0.15,
      d = 46,
      S = KIC.S,
      [x, z] = S.w(Math.sin(a) * d, Math.cos(a) * d + 2);
    cam.position.set(x, 15 + Math.sin(T * 0.1) * 2, z);
    cam.lookAt(S.x, innerWidth < 700 ? -6 : -1, S.z);
    shadowAt(S.x, S.z);
    return;
  }
  if (T - nearAt > 0.4) {
    nearAt = T;
    near.length = 0;
    for (const s of solids) if (s.h > 2 && Math.hypot(s.x - P.x, s.z - P.z) < Math.hypot(s.hw, s.hd) + 22) near.push(s);
  }
  const ty = P.y + (WUDU.on ? 0.72 : PRAY.on ? 1 : P.seat ? 1.24 : P.sitting ? 0.95 : 1.55),
    cp = Math.cos(look.pitch),
    dx = -Math.sin(look.yaw) * cp,
    dz = -Math.cos(look.yaw) * cp,
    dy = Math.sin(look.pitch),
    want = fp ? 0.01 : inB ? Math.min(look.d, 2.7) : look.d;
  let d = want;
  for (let r = 0.3; r <= want; r += 0.15)
    if (camBlocked(P.x + dx * r, ty + dy * r, P.z + dz * r)) {
      d = Math.max(0.25, r - 0.3);
      break;
    }
  look.cd = lerp(look.cd, d, 1 - Math.exp(-dt * (d < look.cd ? 18 : 4)));
  camT.set(P.x, ty, P.z);
  if (camP.y < -50) {
    camP.copy(camT);
    look.cd = d;
  }
  camP.lerp(camT, 1 - Math.exp(-dt * 14));
  const X = camP.x + dx * look.cd,
    Z = camP.z + dz * look.cd,
    sh = (fp ? 0 : inB ? 0.22 : 0.45) * Math.min(1, look.cd / 3);
  cam.position.set(X - Math.cos(look.yaw) * sh, Math.max(0.35 + pitH(X, Z), camP.y + (fp ? 0.08 : 0) + dy * look.cd), Z + Math.sin(look.yaw) * sh);
  cam.lookAt(cam.position.x - dx * 10, cam.position.y - dy * 10, cam.position.z - dz * 10);
  shadowAt(P.x + Math.sin(look.yaw) * Q[q].shadow * 0.45, P.z + Math.cos(look.yaw) * Q[q].shadow * 0.45);
  moveGrass(P.x, P.z);
}
function shadowAt(x, z) {
  const t = ((Q[q].shadow * 2) / Q[q].sh) * 4,
    d = sun.userData.dir;
  x = Math.round(x / t) * t;
  z = Math.round(z / t) * t;
  sun.target.position.set(x, 0, z);
  sun.position.set(x + d.x * 200, d.y * 200, z + d.z * 200);
}
const goal = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 10, 40).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0.9 }));
goal.visible = false;
scene.add(goal);
const floorName = y => (y < -1 ? 'Basement' : y > 3.4 ? 'First floor' : 'Ground floor'),
  mg = $('#mini').getContext('2d');
function hud(dt) {
  const v = nextStop();
  if (v) {
    const [x, z] = KIC.S.w(v.at[0], v.at[1]);
    goal.visible = true;
    goal.position.set(x, v.at[2] + 0.12 + Math.sin(T * 2.4) * 0.05, z);
  } else goal.visible = false;
  hudT -= dt;
  if (hudT > 0) return;
  hudT = 0.08;
  const z = inB ? 5 : 2.6,
    k = z * (devicePixelRatio > 1 ? 1 : 1);
  mg.setTransform(1, 0, 0, 1, 0, 0);
  mg.fillStyle = '#8db35c';
  mg.fillRect(0, 0, 336, 336);
  mg.translate(168, 168);
  mg.rotate(look.yaw + Math.PI);
  mg.scale(k, k);
  mg.drawImage(mapCanvas, -HALF - P.x, -HALF - P.z, FULL, FULL);
  if (goal.visible) {
    let x = goal.position.x - P.x,
      y = goal.position.z - P.z;
    const l = Math.hypot(x, y),
      m = 146 / k;
    if (l > m) {
      x *= m / l;
      y *= m / l;
    }
    mg.beginPath();
    mg.arc(x, y, 11 / k, 0, 7);
    mg.fillStyle = '#f5c518';
    mg.fill();
    mg.lineWidth = 3 / k;
    mg.strokeStyle = '#14261c';
    mg.stroke();
  }
  for (const o of net.peers.values()) {
    mg.beginPath();
    mg.arc(o.x - P.x, o.z - P.z, 7 / k, 0, 7);
    mg.fillStyle = '#ffd23c';
    mg.fill();
    mg.lineWidth = 2 / k;
    mg.strokeStyle = '#14261c';
    mg.stroke();
  }
  mg.rotate(-P.yaw);
  mg.beginPath();
  mg.moveTo(0, 13 / k);
  mg.lineTo(8 / k, -9 / k);
  mg.lineTo(0, -4 / k);
  mg.lineTo(-8 / k, -9 / k);
  mg.fillStyle = '#c8302a';
  mg.fill();
  ui.where.children[0].textContent = inB
    ? floorName(P.y)
    : atKic
      ? 'Islamic Centre'
      : KIC.local(P.x, P.z)[1] < 55 && Math.abs(KIC.local(P.x, P.z)[0]) < 12
        ? 'The drive'
        : 'The road outside';
  ui.where.children[1].textContent = clockText() + (wx.rain > 0.3 ? ', rain' : wx.dust > 0.4 ? ', harmattan' : '');
  findActs();
}
const inMirror = on => {
  poseRig(rigs[0], P.x, on ? P.y : -40, P.z, P.yaw, P.ph, P.v, myPose());
  commitRig(0);
  flushCrowd();
};
function drawView() {
  kicMirrors.draw(renderer, scene, cam, playing && rigs[0].root.position.y < -20 ? inMirror : null);
  renderer.render(scene, VR.on ? VR.cam : cam);
}
let cullN = 0;
function cullPlants(now) {
  if (!now && cullN++ % 20) return;
  for (const c of plantCells) {
    const d = Math.hypot(c.x - cam.position.x, c.z - cam.position.z);
    if (c.far) c.I.visible = d >= Q[q].tree + 125;
    else c.I.visible = d < (Q[q].tree + 125) * c.r;
  }
}
for (const k of ['keydown', 'pointerdown', 'pointermove', 'touchmove', 'wheel'])
  addEventListener(
    k,
    () => {
      PACE.act = performance.now();
    },
    { passive: true }
  );
function frame(t, f) {
  if (VR.on) return vrFrame(t, f);
  if (!pace(P.v > 0.1 || P.air > 0 || !!WUDU.on || !!PRAY.on)) return;
  const raw = clock.getDelta(),
    dt = Math.min(raw, PACE.hz < 20 ? 0.08 : 0.05);
  EASE.frame?.();
  easePad(dt);
  if (sheet) {
    hallRecite(dt);
    netTick(dt);
    if (sheet === 'me') drawPreview(dt);
    return;
  }
  step(dt);
  camera(dt);
  sky.position.copy(cam.position);
  if (playing) hud(dt);
  cullPlants();
  paceShadows();
  drawView();
  paceQuality(raw);
}

/* ---------- start ---------- */
function begin(r) {
  $('#title').hidden = true;
  $('#hud').hidden = $('#touch').hidden = false;
  playing = true;
  const [x, z] = KIC.S.w(3, 41);
  if (r) warp(r.x, r.z, r.yaw, r.y);
  else warp(x, z, KIC.S.rot + Math.PI);
  wearMe();
  store();
  task();
  cv.focus();
  if (!r) toast(SALAM, touch ? 'Use the stick to walk and swipe the screen to look around.' : 'WASD to walk, mouse to look, E to use things.', 6);
}
$('#sex').replaceChildren(
  ...[
    ['Male', false],
    ['Female', true]
  ].map(([n, v]) => {
    const b = el('button', '', n);
    b.setAttribute('aria-pressed', me.fem === v);
    b.onclick = () => {
      me.fem = v;
      save.look = me;
      store();
      for (const o of $('#sex').children) o.setAttribute('aria-pressed', o === b);
    };
    return b;
  })
);
async function boot() {
  const L = new THREE.TextureLoader(),
    ph = {},
    go = $('#go'),
    names = ['s_lawn', 's_asphalt', 's_paver', 's_paverGrey', 's_concWalk', ...Object.values(REAL).map(r => 'r_' + r[0]), 't_palm', 't_shade', 't_big', 't_mast'];
  const get = (k, q) =>
    L.loadAsync('tex/' + k + (k[0] === 't' ? '.webp' : '.jpg') + (q ? '?again=' + q : '')).then(t => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      ph[k.replace(/^s_/, '')] = t;
    });
  await firstPics(
    names.map(
      k => q =>
        get(k, q)
          .catch(() => get(k, q + 2))
          .catch(() => {})
    ),
    (n, all) => LOAD(48 + (n / all) * 7, 'Loading the pictures')
  );
  try {
    await Promise.race([document.fonts.load('800 40px Archivo'), new Promise(r => setTimeout(r, 2500))]);
  } catch (e) {}
  const wait = (p, t) =>
    new Promise(r => {
      LOAD(p, t);
      setTimeout(r, 30);
    });
  await wait(56, 'Raising the walls');
  makeMaterials();
  applyPhotos(ph);
  solid('hTree', 0x2c4a2a);
  solid('hBark', 0x5d4a3a);
  islamicCentre();
  buildGround(scene);
  buildRoads();
  buildFurniture();
  await wait(66, 'Planting the trees');
  buildMaps();
  buildPlants(scene, ph);
  warmLight();
  flush(scene);
  maskGround();
  const o = new THREE.Object3D();
  glow.count = lampPos.length;
  lampPos.forEach((p, i) => {
    o.position.set(p[0], 0.3, p[1]);
    o.updateMatrix();
    glow.setMatrixAt(i, o.matrix);
  });
  glow.frustumCulled = false;
  scene.add(glow);
  await wait(74, 'Furnishing the rooms');
  iScene = scene;
  for (const b of places3D) openUp(b);
  await wait(80, 'Calling the reciters');
  buildPeople();
  await wait(94);
  wetInit();
  wearMe();
  signsInit({
    open: openSheet,
    read: b => {
      if (b === 'islam') tick('guide');
      readBook(b);
    },
    close: closeSheet
  });
  easeInit(CORE);
  dayInit({
    i0: CREW.day,
    P,
    scene,
    rigs,
    dress: (i, d) => dress(i, robedDay(d)),
    pose: poseRig,
    commit: commitRig,
    hide: hideRig,
    floorAt,
    angd,
    stride: strideRate,
    jummah: () => JUM.on,
    dlg: () => !!dlg,
    hiss
  });
  standInit(standEnv(CREW.stand));
  wuduInit({
    P,
    scene,
    rigs,
    crew: [0, 1, 2].map(k => CREW.wud + k),
    hide: hideRig,
    dress: (i, k, f) => dress(i, wuduCrewDress(k, f)),
    pose: (R, x, y, z, yaw) => poseRig(R, x, y, z, yaw, 0, 0, 10),
    commit: commitRig,
    peers: () => [...net.peers.values()].filter(o => o.s?.u === 10).map(o => [rigs[o.i], o.s.j]),
    sit: sitOn,
    standUp,
    redress: redressMe,
    toast,
    audio,
    hiss,
    fem: () => !!me.fem,
    quiet: () => khutbah(),
    say: t => mySay(t),
    view: wuduView,
    done: () => {
      tick('wudu');
      toast('Your wudu is complete', 'The prayer hall is past the stairs, through the lobby.', 5);
    }
  });
  jumBuild(scene);
  JUM.meshes.visible = false;
  jumInit({
    greeted: true,
    P,
    cam,
    scene,
    rec: CREW.rec,
    n: 26,
    hide: hideRig,
    url: u => Promise.resolve(u),
    toast,
    standUp,
    audio,
    resolve: () => resolve(P, 0.3, P.y),
    redress: dressReciters,
    here: () => playing && Math.hypot(P.x - KIC.S.x, P.z - KIC.S.z) < 70,
    ready: () => playing && !sheet,
    fem: () => me.fem,
    hour: () => hour,
    setHour: h => {
      if (hour !== h) {
        hour = h;
        night = setTime(h);
      }
    },
    quiet: quranStop,
    sound: () => save.sound && playing,
    reading: () => !!quran.now,
    focus: () => cv.focus()
  });
  initGrass();
  setQ(q);
  night = setTime(hour);
  LOAD();
  go.textContent = 'Enter the grounds';
  go.disabled = false;
  go.onclick = () => {
    audio();
    begin();
    lock();
    netStart();
  };
  window.BOOT?.ok();
  live3D(cv, renderer.getContext());
  const r = liveBack();
  liveInit({
    toast,
    store,
    playing: () => playing,
    busy: () => !!(VR.on || dlg || sheet || P.busy || PRAY.on || WUDU.on || mic.live || talk.open || quran.now || (JUM.on && P.sitting)),
    snap: () => ({ x: P.x, y: P.y, z: P.z, yaw: look.yaw, hour, fp, jum: JUM.want })
  });
  if (r) {
    hour = r.hour;
    night = setTime(hour);
    if (!r.jum) JUM.want = false;
    begin(r);
    fp = !!r.fp;
    netStart();
    const wake = () => {
      audio();
      AC?.resume?.().catch(() => {});
      removeEventListener('pointerdown', wake);
      removeEventListener('keydown', wake);
    };
    addEventListener('pointerdown', wake);
    addEventListener('keydown', wake);
  } // sound may start only after a touch or a key
  vrInit({
    c: CORE,
    renderer,
    scene,
    cam,
    clock,
    size,
    setQ,
    q: () => q,
    playing: () => playing,
    begin: () => $('#go').click(),
    hill: hillH,
    draw: drawView,
    fp: v => (v === undefined ? fp : (fp = v)),
    pose: () => !!(PRAY.on || WUDU.on),
    away: () => !!(PRAY.on || WUDU.on),
    world(dt) {
      EASE.frame?.();
      easePad(dt);
      step(dt);
      camera(dt);
    },
    after(dt) {
      sky.position.copy(cam.position);
      hud(dt);
      cullPlants();
      paceShadows();
    },
    rest(dt) {
      easePad(dt);
      hallRecite(dt);
      netTick(dt);
    },
    less(n) {
      sun.castShadow = n < 3;
    }
  });
  if (!window.TEST) renderer.setAnimationLoop(frame);
}
if (!renderer.getContext()) $('#go').textContent = 'This browser cannot show 3D';
boot().catch(e => {
  console.error(e);
  if (window.BOOT) return BOOT.fail('Something went wrong while the building was being made.');
  LOAD();
  $('#go').textContent = 'Something failed to load. Refresh to try again.';
});
if (window.TEST)
  window.GAME = {
    STAND,
    DAY,
    dayWhere,
    dayTask,
    dayNearby,
    KICENV,
    kicNearby,
    kicMeet,
    kicTalk,
    kicReply,
    KICFOLK,
    askSomebody,
    answerTo,
    pickOpt,
    get dlg() {
      return dlg;
    },
    CORE,
    WUDU,
    pace,
    PACE,
    net,
    mic,
    talk,
    chatSend,
    P,
    look,
    cam,
    scene,
    renderer,
    sky,
    rigs,
    keys,
    step,
    camera,
    hud,
    begin,
    warp,
    findActs,
    get acts() {
      return acts;
    },
    inMirror,
    drawView,
    frame,
    wx,
    setWeather,
    save,
    me,
    seen,
    VISIT,
    openSheet,
    closeSheet,
    visitors,
    hallSound,
    quran,
    setTime: h => {
      hour = h;
      night = setTime(h);
    },
    drawPreview,
    shot(n = 1, dt = 0.033) {
      for (let i = 0; i < n; i++) {
        step(dt);
        camera(dt);
      }
      sky.position.copy(cam.position);
      hudT = 0;
      if (playing) hud(1);
      cullPlants(1);
      drawView();
      return cv.toDataURL('image/jpeg', 0.85);
    }
  };
