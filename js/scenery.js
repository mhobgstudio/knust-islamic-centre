// Every painted (non-photo) surface in the game is drawn here on small canvases.
// M[key] = {mat, tile:[metres wide, metres high]} - boxes repeat a texture by those metres.
const M = {};
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const rr = (a, b) => a + rnd() * (b - a);
const pick = a => a[Math.floor(rnd() * a.length)];
function canvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
}
function tex(c, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function speckle(g, w, h, n, cols, a = 0.3, s = 2) {
  for (let i = 0; i < n; i++) {
    g.globalAlpha = rnd() * a;
    g.fillStyle = pick(cols);
    g.fillRect(rnd() * w, rnd() * h, rr(1, s), rr(1, s));
  }
  g.globalAlpha = 1;
}
function solid(key, color, o = {}) {
  M[key] = { mat: new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o }), tile: [4, 4] };
}
function painted(key, tile, w, h, draw, o = {}) {
  M[key] = { mat: new THREE.MeshStandardMaterial({ map: tex(canvas(w, h, draw)), roughness: 0.92, ...o }), tile };
}

// A facade bay: one tile = `bays` windows wide, 2 floors high. Lit windows go in the emissive map.
const facades = [];
function facade(key, o) {
  const W = 512,
    H = 512,
    n = o.bays || 4,
    bw = W / n,
    fh = H / 2;
  const wins = [];
  const map = canvas(W, H, g => {
    g.fillStyle = o.wall;
    g.fillRect(0, 0, W, H);
    speckle(g, W, H, 2500, ['#000', '#fff'], 0.05, 5);
    for (let f = 0; f < 2; f++)
      for (let b = 0; b < n; b++) {
        const x = b * bw,
          y = f * fh;
        const wx = x + bw * 0.14,
          ww = bw * 0.72,
          wy = y + fh * (o.balcony ? 0.1 : 0.2),
          wh = fh * (o.balcony ? 0.58 : 0.46);
        g.fillStyle = o.deep || '#2b3338';
        g.fillRect(wx, wy, ww, wh);
        g.fillStyle = o.glass || '#50636b';
        if (o.door) {
          g.fillRect(wx + ww * 0.48, wy + 6, ww * 0.46, wh * 0.5);
          g.fillStyle = o.door;
          g.fillRect(wx + ww * 0.06, wy + 6, ww * 0.34, wh - 6);
          wins.push([wx + ww * 0.48, wy + 6, ww * 0.46, wh * 0.5]);
        } else {
          for (let k = 0; k < 2; k++) g.fillRect(wx + 5 + (k * ww) / 2, wy + 5, ww / 2 - 9, wh - 10);
          // louvre blades, the look of almost every window on campus
          g.strokeStyle = 'rgba(230,238,240,.35)';
          g.lineWidth = 2;
          for (let l = wy + 12; l < wy + wh - 6; l += 11) {
            g.beginPath();
            g.moveTo(wx + 5, l);
            g.lineTo(wx + ww - 5, l);
            g.stroke();
          }
          wins.push([wx + 5, wy + 5, ww - 10, wh - 10]);
        }
        const sh = g.createLinearGradient(0, wy, 0, wy + wh * 0.4);
        sh.addColorStop(0, 'rgba(0,0,0,.5)');
        sh.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = sh;
        g.fillRect(wx, wy, ww, wh * 0.4);
        if (o.panel) {
          g.fillStyle = o.panel;
          g.fillRect(wx, wy + wh + 6, ww, fh * 0.17);
        }
        if (o.ac && rnd() < 0.4) {
          g.fillStyle = '#e9e9e4';
          g.fillRect(wx + 8, wy + wh + 8, bw * 0.28, fh * 0.11);
          g.fillStyle = '#9a9a95';
          g.beginPath();
          g.arc(wx + 8 + bw * 0.1, wy + wh + 8 + fh * 0.055, fh * 0.04, 0, 7);
          g.fill();
        }
      }
    if (o.fin)
      for (let b = 0; b <= n * (o.fins || 1); b++) {
        const x = (b * bw) / (o.fins || 1);
        g.fillStyle = o.fin;
        g.fillRect(x - 7, 0, 14, H);
        g.fillStyle = 'rgba(0,0,0,.25)';
        g.fillRect(x + 7, 0, 5, H);
      }
    if (o.slab)
      for (let f = 0; f < 2; f++) {
        g.fillStyle = o.slab;
        g.fillRect(0, f * fh, W, fh * 0.075);
        g.fillStyle = 'rgba(0,0,0,.3)';
        g.fillRect(0, f * fh + fh * 0.075, W, 5);
      }
    if (o.balcony)
      for (let f = 0; f < 2; f++) {
        g.fillStyle = 'rgba(0,0,0,.18)';
        g.fillRect(0, f * fh, W, fh * 0.1);
      }
  });
  const em = canvas(W, H, g => {
    g.fillStyle = '#000';
    g.fillRect(0, 0, W, H);
    for (const w of wins)
      if (rnd() < 0.6) {
        g.fillStyle = pick(['#ffd58a', '#ffe9bd', '#e8f2ff']);
        g.fillRect(...w);
      }
  });
  const mat = new THREE.MeshStandardMaterial({ map: tex(map), emissiveMap: tex(em), emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.8 });
  facades.push(mat);
  M[key] = { mat, tile: [n * (o.bay || 3), 6.4], fit: true };
}
function makeMaterials(photo) {
  painted('grass', [9, 9], 512, 512, (g, w, h) => {
    g.fillStyle = '#60803a';
    g.fillRect(0, 0, w, h);
    speckle(g, w, h, 16000, ['#466526', '#768f45', '#8a9a55', '#38531f', '#978c55'], 0.55, 4);
  });
  painted('lawn', [10, 10], 512, 512, (g, w, h) => {
    g.fillStyle = '#5f8534';
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,170,.05)';
    g.fillRect(0, 0, w / 2, h);
    speckle(g, w, h, 15000, ['#4d7428', '#7fa446', '#446823', '#93ad56'], 0.5, 3);
  });
  painted('asphalt', [8, 8], 512, 512, (g, w, h) => {
    g.fillStyle = '#6d6862';
    g.fillRect(0, 0, w, h);
    speckle(g, w, h, 16000, ['#4c4844', '#8d867d', '#a0988c', '#3a3734'], 0.5, 3);
    speckle(g, w, h, 14, ['#a08064'], 0.12, 150);
  });
  painted('paver', [1.7, 1.7], 512, 512, (g, w, h) => {
    g.fillStyle = '#6f6255';
    g.fillRect(0, 0, w, h);
    const c = ['#a8927b', '#9b8570', '#b29d87', '#8f7b68', '#a48b75'],
      u = 64;
    for (let y = -2; y < 10; y++)
      for (let x = -2; x < 10; x++) {
        // herringbone, as on the hall forecourts
        const k = (((x - y) % 4) + 4) % 4;
        g.fillStyle = pick(c);
        if (k === 0) g.fillRect(x * u + 2, y * u + 2, u * 2 - 4, u - 4);
        else if (k === 2) g.fillRect(x * u + 2, y * u + 2 - u, u - 4, u * 2 - 4);
      }
    speckle(g, w, h, 5000, ['#5b4d40', '#d6c8b6'], 0.3, 3);
  });
  painted('paverGrey', [1.8, 1.8], 256, 256, (g, w, h) => {
    g.fillStyle = '#6e747b';
    g.fillRect(0, 0, w, h);
    const c = ['#969da5', '#8a9199', '#a3a9b0'];
    for (let y = 0; y < 8; y++)
      for (let x = -1; x < 4; x++) {
        g.fillStyle = pick(c);
        g.fillRect(x * 64 + (y % 2) * 32 + 1, y * 32 + 1, 62, 30);
      }
    speckle(g, w, h, 2000, ['#4d5359', '#c6ccd2'], 0.3, 3);
  });
  painted('slab', [4, 4], 256, 256, (g, w, h) => {
    g.fillStyle = '#c9b9a2';
    g.fillRect(0, 0, w, h);
    speckle(g, w, h, 3000, ['#8b7a64', '#efe4d2'], 0.3, 4);
    g.strokeStyle = '#8d7f6c';
    g.lineWidth = 3;
    g.strokeRect(0, 0, 128, 128);
    g.strokeRect(128, 0, 128, 128);
    g.strokeRect(0, 128, 128, 128);
    g.strokeRect(128, 128, 128, 128);
  });
  painted('hedge', [1.6, 1.6], 256, 256, (g, w, h) => {
    g.fillStyle = '#2f4f1e';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) {
      g.save();
      g.translate(rnd() * w, rnd() * h);
      g.rotate(rnd() * 6.28);
      g.fillStyle = rnd() < 0.035 ? '#c93a3a' : pick(['#4a7429', '#5d8a34', '#3b6122', '#6f9c42']);
      g.beginPath();
      g.ellipse(0, 0, 9, 4, 0, 0, 7);
      g.fill();
      g.restore();
    }
  });
  painted('kerb', [2, 2], 64, 8, g => {
    g.fillStyle = '#efefe8';
    g.fillRect(0, 0, 32, 8);
    g.fillStyle = '#23242a';
    g.fillRect(32, 0, 32, 8);
  });

  for (const [k, a, b] of [
    ['rRust', 122, 0.86],
    ['rPale', 190, 0.87],
    ['rRed', 128, 0.5],
    ['rGrey', 140, 1]
  ])
    painted(k, [2, 2], 128, 128, (g, w, h) => {
      for (let i = 0; i < 128; i++) {
        const v = a + a * 0.13 * Math.sin((i / 128) * Math.PI * 20);
        g.fillStyle = `rgb(${v},${v * (k === 'rRed' ? 0.48 : k === 'rGrey' ? 1 : b)},${v * (k === 'rRed' ? 0.42 : k === 'rGrey' ? 1.02 : k === 'rPale' ? 0.7 : 0.74)})`;
        g.fillRect(i, 0, 1, h);
      }
      speckle(g, w, h, 900, ['#3a332a', '#d8cbb8'], 0.22, 9);
    });
  for (const [k, R, Gn, Bl] of [
    ['rTeal', 128, 178, 166],
    ['rGreen', 40, 112, 92],
    ['rBlue', 118, 156, 182],
    ['rPaleG', 186, 200, 172]
  ])
    painted(
      k,
      [2, 2],
      128,
      128,
      (g, w, h) => {
        for (let i = 0; i < 128; i++) {
          const v = 1 + 0.09 * Math.sin((i / 128) * Math.PI * 12);
          g.fillStyle = `rgb(${R * v},${Gn * v},${Bl * v})`;
          g.fillRect(i, 0, 1, h);
        }
        speckle(g, w, h, 500, ['#38433c', '#e8efe8'], 0.14, 9);
      },
      { roughness: 0.6 }
    );

  for (const [k, c, o] of [
    ['white', 0xf2efe8],
    ['yellow', 0xdfa53a],
    ['cream', 0xe9dfc6],
    ['sand', 0xcdb78f],
    ['grey', 0x8b8d90],
    ['dark', 0x2c2e33],
    ['blue', 0x2f7fb5],
    ['green', 0x2c7a45],
    ['red', 0xa03a45],
    ['brown', 0x6a3a26],
    ['steel', 0x9aa1a6, { metalness: 0.6, roughness: 0.4 }],
    ['gold', 0xe0a020, { metalness: 0.8, roughness: 0.32 }],
    ['unity', 0xc3b6a2],
    ['lampOn', 0xfff3d2, { emissive: 0xffdf9a, emissiveIntensity: 0 }],
    ['stone', 0xa58f78],
    ['brown2', 0x5a3a26],
    ['bin', 0x24477f],
    ['bench', 0xc9972e],
    ['water', 0x4aa0c4, { roughness: 0.08, metalness: 0.25 }],
    ['pond', 0x35564a, { roughness: 0.07, metalness: 0.1 }],
    ['mud', 0x6b5539],
    ['poolT', 0x58b4cf, { roughness: 0.4 }],
    ['line', 0xf1ede2],
    ['court', 0x4d86b8],
    ['trunk', 0x6e5a48],
    ['seatR', 0xb5333a],
    ['seatY', 0xe0b62c],
    ['seatG', 0x2f8a4c],
    ['foldW', 0xeeebe2, { emissive: 0x55524c, emissiveIntensity: 0.35 }],
    ['black2', 0x202226],
    ['ochre2', 0xc8883a],
    ['unityEnd', 0xc9bba9],
    ['pitchB', 0x2b3a63],
    ['courtR', 0xb5615e],
    ['wallB', 0x7f8f98],
    ['glazeD', 0x2b3438, { roughness: 0.12, metalness: 0.5 }],
    ['ochre', 0xc9822b],
    ['bronze', 0x7a4a34, { metalness: 0.5, roughness: 0.42 }],
    ['fenceG', 0x2c6b46]
  ])
    solid(k, c, o);

  // Annex towers and ribbon-window blocks, drawn from the campus photos
  const ribbon2 = (key, o) => {
    const W = 512,
      H = 256;
    const map = canvas(W, H, g => {
      g.fillStyle = o.wall;
      g.fillRect(0, 0, W, H);
      const y = H * 0.12,
        h = H * (o.wh || 0.5);
      g.fillStyle = o.deep || '#23282b';
      g.fillRect(0, y, W, h);
      for (let i = 0; i < (o.n || 8); i++) {
        const w = W / (o.n || 8),
          x = i * w;
        if (o.door && i % 4 === 1) {
          g.fillStyle = o.door;
          g.fillRect(x + 8, y + 6, w - 16, H * 0.72);
          continue;
        }
        g.fillStyle = o.glass || '#4d5d62';
        g.fillRect(x + 6, y + 8, w - 12, h - 14);
        g.strokeStyle = 'rgba(225,235,235,.32)';
        g.lineWidth = 2;
        for (let l = y + 16; l < y + h - 8; l += 9) {
          g.beginPath();
          g.moveTo(x + 6, l);
          g.lineTo(x + w - 6, l);
          g.stroke();
        }
        g.fillStyle = o.frame || '#e6e2d8';
        g.fillRect(x - 3, y, 6, h);
        if (o.ac && rnd() < 0.3) {
          g.fillStyle = '#ecebe6';
          g.fillRect(x + 12, y + h - 30, w * 0.55, 26);
          g.fillStyle = '#8f908c';
          g.beginPath();
          g.arc(x + 12 + w * 0.2, y + h - 17, 9, 0, 7);
          g.fill();
        }
      }
      g.fillStyle = 'rgba(0,0,0,.38)';
      g.fillRect(0, y, W, 14);
      if (o.band) {
        g.fillStyle = o.band;
        g.fillRect(0, y + h, W, H * 0.2);
      }
      if (o.cols)
        for (let i = 0; i <= o.cols; i++) {
          g.fillStyle = o.wall;
          g.fillRect((i * W) / o.cols - 13, 0, 26, H);
          g.fillStyle = 'rgba(0,0,0,.2)';
          g.fillRect((i * W) / o.cols + 13, y, 6, h);
        }
      speckle(g, W, H, 1600, ['#000', '#fff'], 0.05, 4);
      const s = g.createLinearGradient(0, H * 0.7, 0, H);
      s.addColorStop(0, 'rgba(60,50,35,0)');
      s.addColorStop(1, 'rgba(60,50,35,.16)');
      g.fillStyle = s;
      g.fillRect(0, 0, W, H);
    });
    const em = canvas(W, H, g => {
      g.fillStyle = '#000';
      g.fillRect(0, 0, W, H);
      for (let i = 0; i < 8; i++)
        if (rnd() < 0.55) {
          g.fillStyle = '#ffe3a8';
          g.fillRect(i * 64 + 6, H * 0.15, 52, H * 0.4);
        }
    });
    const mat = new THREE.MeshStandardMaterial({ map: tex(map), emissiveMap: tex(em), emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.85 });
    facades.push(mat);
    M[key] = { mat, tile: [o.w || 11, 3.2], own: [o.w || 11, 3.2] };
  };
  const rail2 = (key, col, hole, o = {}) => {
    painted(key, [3.6, o.h || 1.3], 256, 96, (g, W, H) => {
      g.fillStyle = col;
      g.fillRect(0, 0, W, H);
      if (hole)
        for (let i = 0; i < 2; i++)
          for (let k = 0; k < 2; k++)
            for (let j = 0; j < 2; j++) {
              const x = 40 + i * 128 + k * 22,
                y = 28 + j * 22;
              g.fillStyle = '#1d3340';
              g.fillRect(x, y, 14, 14);
              g.fillStyle = 'rgba(255,255,255,.35)';
              g.fillRect(x, y + 14, 14, 2);
            }
      if (o.line) {
        g.fillStyle = o.line;
        g.fillRect(0, 0, W, 12);
        g.fillRect(0, H - 12, W, 12);
      }
      g.fillStyle = 'rgba(0,0,0,.16)';
      g.fillRect(0, H - 7, W, 7);
      g.fillStyle = 'rgba(255,255,255,.2)';
      g.fillRect(0, 0, W, 5);
      speckle(g, W, H, 500, ['#000', '#fff'], 0.06, 3);
    });
  };
  ribbon2('fQAnnex', { wall: '#3aa3dc', deep: '#38352f', door: '#c9a63e', frame: '#2b8fc9', n: 8 });
  rail2('qRail', '#36a9e6', 1);
  ribbon2('fIAnnex', { wall: '#a1453f', deep: '#2e2422', door: '#7c3a30', frame: '#8f3a36' });
  rail2('iRail', '#a8483f', 0, { line: '#f1ece4' });
  ribbon2('fKAnnex', { wall: '#efe3bf', deep: '#3a3328', door: '#8a5a2c', frame: '#e0a630' });
  rail2('kRail', '#e6ae35', 0, { line: '#f4ead0' });
  ribbon2('fRAnnex', { wall: '#e9ede4', deep: '#2d332c', door: '#5d7a4a', frame: '#4fa348' });
  rail2('rRail', '#55ad4a', 0, { line: '#f3f5ee' });
  ribbon2('fCas2', { wall: '#ddd2bb', deep: '#26292a', glass: '#454f52', frame: '#c9bea6', n: 6, ac: 1, wh: 0.46, cols: 2, w: 9 });
  painted('fHosp', [9, 3.2], 512, 192, (g, W, H) => {
    g.fillStyle = '#efece3';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#3f8f52';
    g.fillRect(0, H * 0.74, W, H * 0.26);
    for (let i = 0; i < 3; i++) {
      const x = 40 + i * 165;
      g.fillStyle = '#dcd8cc';
      g.fillRect(x - 8, 34, 116, 78);
      g.fillStyle = '#2f3b40';
      g.fillRect(x, 42, 100, 62);
      g.fillStyle = '#7f959c';
      for (let k = 0; k < 3; k++) g.fillRect(x + 4 + k * 32, 46, 28, 54);
      if (i === 1) {
        g.fillStyle = '#f2f1ec';
        g.fillRect(x + 108, 84, 38, 26);
        g.fillStyle = '#85878a';
        g.beginPath();
        g.arc(x + 122, 97, 9, 0, 7);
        g.fill();
      }
    }
    g.fillStyle = 'rgba(0,0,0,.22)';
    g.fillRect(0, 0, W, 12);
    speckle(g, W, H, 900, ['#000', '#fff'], 0.05, 3);
  });
  painted('fOsei', [8, 3.2], 512, 205, (g, W, H) => {
    g.fillStyle = '#eceae2';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#5fa9d6';
    g.fillRect(0, 0, W * 0.38, H);
    for (const x of [40, 290, 410]) {
      g.fillStyle = '#dfe3e3';
      g.fillRect(x - 6, 44, 92, 92);
      g.fillStyle = '#43565e';
      g.fillRect(x, 50, 80, 80);
      g.fillStyle = '#90a7ae';
      g.fillRect(x + 4, 54, 34, 72);
      g.fillRect(x + 42, 54, 34, 72);
    }
    g.fillStyle = '#f1f0ea';
    g.fillRect(180, 110, 44, 34);
    g.fillStyle = '#7f8285';
    g.beginPath();
    g.arc(196, 127, 11, 0, 7);
    g.fill();
    speckle(g, W, H, 900, ['#000', '#fff'], 0.05, 3);
  });
  M.fHosp.own = M.fHosp.tile;
  M.fOsei.own = M.fOsei.tile;

  painted('meshG', [1, 1], 64, 64, g => {
    g.clearRect(0, 0, 64, 64);
    g.strokeStyle = '#2f7a4f';
    g.lineWidth = 2;
    for (let i = 0; i <= 64; i += 8) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 64);
      g.stroke();
    }
    g.lineWidth = 3;
    for (const y of [2, 32, 62]) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(64, y);
      g.stroke();
    }
  });
  M.meshG.mat.alphaTest = 0.3;
  M.meshG.mat.side = 2;

  // Inside surfaces glow very slightly so rooms are never pitch dark
  const inside = (k, tile, w, h, draw, g = 0.3) => {
      painted(k, tile, w, h, draw);
      const m = M[k].mat;
      m.emissiveMap = m.map;
      m.emissive.set(0xffffff);
      m.emissiveIntensity = g;
    },
    plain = (k, c, g = 0.22) => {
      solid(k, c, { emissive: c, emissiveIntensity: g });
    };
  tourMaterials(inside, plain);

  inside(
    'books',
    [2, 2.1],
    256,
    256,
    (g, w, h) => {
      g.fillStyle = '#4b2f1d';
      g.fillRect(0, 0, w, h);
      for (let r = 0; r < 5; r++) {
        let x = 6;
        while (x < w - 8) {
          const b = rr(5, 12),
            t = rr(30, 42);
          g.fillStyle = pick(['#8c2b2b', '#2b4c7e', '#3f6b3a', '#c79a3a', '#e6dfcf', '#5a3a6e', '#2d2f35']);
          g.fillRect(x, r * 51 + 47 - t, b - 1, t);
          x += b;
        }
      }
    },
    0.2
  );
  plain('inWall', 0xeae4d4, 0.3);
  plain('woodT', 0xa9713f);
  plain('board', 0x274a3a);
  ['#ff8c1a', '#1f4fbf', '#e23aa0', '#d8e02a', '#28a838', '#1a6fd6'].forEach((c, i) => plain('lk' + i, c, 0.25));
}

// Real surfaces: straight-down views of the ground and flattened walls, cut from the campus panoramas at true scale
const SURF = {
  lawn: [3.03, 3.11],
  asphalt: [2.79, 1.81],
  paver: [1.46, 1.71],
  paverGrey: [2.01, 1.52],
  track: [1.62, 1.58],
  woodFloor: [2.38, 1.62],
  terrDark: [1.51, 0.93],
  terrTan: [1.01, 1.12],
  concWalk: [1.61, 1.9],
  tin: [3.4, 1.4],
  sand: [2.4, 2.4],
  admin: [5.5, 3.2]
};
function varied(m, amt) {
  // stops a small photo from looking like wallpaper over a wide area
  m.onBeforeCompile = s => {
    s.fragmentShader =
      'float h3(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}\nfloat n3(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h3(i),h3(i+vec2(1,0)),f.x),mix(h3(i+vec2(0,1)),h3(i+1.),f.x),f.y);}\n' +
      s.fragmentShader.replace(
        '#include <map_fragment>',
        `vec4 pa=texture2D(map,vMapUv),pb=texture2D(map,vMapUv.yx*.37+.31);float k3=n3(vMapUv*.83)*.6+n3(vMapUv*.21)*.4;diffuseColor*=mix(pa,pb,${amt > 0.5 ? 'smoothstep(.38,.62,k3)*.85' : '0.'});diffuseColor.rgb*=mix(${(1 - 0.22 * amt).toFixed(2)},${(1 + 0.16 * amt).toFixed(2)},n3(vMapUv*.13+5.));`
      );
  };
}

// Real walls: flattened to scale out of the university's own tour panoramas. [file, metres wide, metres high, separate ground-floor wall]
const REAL = {
  kicGuide: ['kicGuide', 1, 1],
  kicSalah: ['kicSalah', 1, 1],
  kicBand: ['kicBand', 1, 1],
  kicBrick: ['kicBrick', 1, 1],
  kicCarpet: ['kicCarpet', 1, 1],
  kicCband: ['kicCband', 1, 1],
  kicCorner: ['kicCorner', 1, 1],
  kicFin: ['kicFin', 1, 1],
  kicLat: ['kicLat', 1, 1],
  kicMedN: ['kicMedN', 1, 1],
  kicMedS: ['kicMedS', 1, 1],
  kicMihA: ['kicMihA', 1, 1],
  kicMihB: ['kicMihB', 1, 1],
  kicMihS: ['kicMihS', 1, 1],
  kicScroll: ['kicScroll', 1, 1],
  kicVerse: ['kicVerse', 1, 1]
};
function applyReal(ph) {
  for (const [k, [f, w, h, base]] of Object.entries(REAL)) {
    const t = ph['r_' + f];
    if (!t) continue;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    const m = new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.4, roughness: 0.92 });
    m.userData.real = 1;
    if (w > 1) m.color.setScalar(1.45);
    M[k] = { mat: m, tile: [w, h], real: { w, h, base: base && ph['r_' + REAL[base]?.[0]] ? base : null } };
  }
}
function applyPhotos(ph) {
  applyReal(ph);
  if (!ph.asphalt) M.forecourt = M.asphalt;
  const set = (key, file, o = {}) => {
    const t = ph[file];
    if (!t || !M[key]) return;
    const m = M[key].mat;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    m.map = t;
    Array.isArray(o.tint) ? m.color.setRGB(...o.tint) : m.color.set(o.tint || 0xffffff);
    if (m.emissiveMap) m.emissiveMap = t;
    m.bumpMap = t;
    m.bumpScale = o.bump ?? 1.2;
    m.roughness = o.rough ?? 0.95;
    M[key].tile = SURF[file];
    if (o.vary) varied(m, o.vary);
    m.needsUpdate = true;
  };
  set('lawn', 'lawn', { vary: 1, tint: 0xe6efd8 });
  M.forecourt = { mat: M.asphalt.mat.clone(), tile: [1, 1] };
  set('forecourt', 'asphalt', { vary: 1, tint: [1.12, 1.24, 1.36] });
  set('asphalt', 'asphalt', { vary: 1, bump: 0.5, tint: [0.5, 0.72, 0.98] });
  set('grass', 'lawn', { vary: 1, tint: 0xe6efd8 });
  set('paver', 'paver', { vary: 0.5, bump: 2.5, tint: [1.17, 1.04, 0.86] });
  set('paverGrey', 'paverGrey', { vary: 0.5, bump: 2.5, tint: [1.5, 1.28, 1.02] });
  set('slab', 'concWalk', { vary: 1, tint: [2, 1.98, 1.9] });
}
const h2x = (a, b) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
function warmLight() {
  for (const m of Object.values(M)) if (m.mat.metalness < 0.3) m.mat.envMapIntensity = 0.35;
}
function signTexture(text, bg, fg, w, h, sub) {
  const c = canvas(1024, Math.max(64, Math.round((1024 * h) / w)), (g, W, H) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);
    g.strokeStyle = fg;
    g.globalAlpha = 0.5;
    g.lineWidth = 6;
    g.strokeRect(12, 12, W - 24, H - 24);
    g.globalAlpha = 1;
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    let s = H * (sub ? 0.46 : 0.6);
    const f = () => (g.font = `800 ${s}px Archivo, Arial, sans-serif`);
    f();
    while (g.measureText(text).width > W * 0.9 && s > 8) {
      s -= 2;
      f();
    }
    g.fillText(text, W / 2, H * (sub ? 0.4 : 0.53));
    if (sub) {
      s = H * 0.2;
      g.font = `600 ${s}px Archivo, Arial, sans-serif`;
      g.fillText(sub, W / 2, H * 0.77);
    }
  });
  const t = tex(c);
  return t;
}

// Leaf cards: clusters of leaves with transparent gaps
function leafTexture(cols, long) {
  return tex(
    canvas(256, 256, (g, w, h) => {
      for (let i = 0; i < 420; i++) {
        const a = rnd() * 6.283,
          r = Math.sqrt(rnd()) * 104;
        g.save();
        g.translate(128 + Math.cos(a) * r, 128 + Math.sin(a) * r);
        g.rotate(rnd() * 6.283);
        g.fillStyle = pick(cols);
        g.beginPath();
        g.ellipse(0, 0, long ? 19 : 10, long ? 4 : 5.5, 0, 0, 7);
        g.fill();
        g.restore();
      }
    })
  );
}
function frondTexture() {
  return tex(
    canvas(256, 128, (g, w, h) => {
      g.strokeStyle = '#6f8a3a';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(0, 64);
      g.lineTo(250, 64);
      g.stroke();
      for (let x = 6; x < 250; x += 5) {
        const l = 60 * Math.sin(Math.min(1, x / 60 + 0.3) * 1.57) * (1 - Math.pow(x / 262, 4));
        g.strokeStyle = pick(['#4f7a2c', '#648f38', '#3f6824']);
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(x, 64);
        g.lineTo(x + 20, 64 - l);
        g.moveTo(x, 64);
        g.lineTo(x + 20, 64 + l);
        g.stroke();
      }
    })
  );
}

// Map metres -> game metres: the campus middle (map x = 370) sits at the game origin.
const solids = [];
const circles = [];
const shapes = [];
const labels = [];
const batches = {};

/* ---------- geometry batching: everything static with one material becomes one mesh ---------- */
function push(key, geo, mtx) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (mtx) g.applyMatrix4(mtx);
  g.computeBoundingBox();
  const c = g.boundingBox,
    id = key + '@' + Math.floor((c.min.x + c.max.x) / 80) + '_' + Math.floor((c.min.z + c.max.z) / 80);
  (batches[id] ||= []).push(g);
}

// Long pieces (walls, hedges, kerbs, fences) are cut where the land bends under them, so none hangs over a dip or sinks into a rise. Bridge decks stay straight.
function layDown(g) {
  const c = g.boundingBox;
  if (!c || Math.max(c.max.x - c.min.x, c.max.z - c.min.z) < 5 || c.min.y > 14) return g;
  const P = g.attributes.position.array,
    bad = [];
  for (let t = 0; t < P.length; t += 9) {
    let hit = 0;
    for (let j = 0; j < 3 && !hit; j++) {
      const a = t + j * 3,
        b = t + ((j + 1) % 3) * 3,
        x = P[a],
        z = P[a + 2],
        X = P[b] - x,
        Z = P[b + 2] - z;
      if (X * X + Z * Z < 25) continue;
      const h0 = hillH(x, z),
        h1 = hillH(x + X, z + Z),
        n = X * X + Z * Z > 900 ? 6 : 4;
      for (let i = 1; i < n; i++)
        if (Math.abs(h0 + ((h1 - h0) * i) / n - hillH(x + (X * i) / n, z + (Z * i) / n)) > 0.05) {
          hit = 1;
          break;
        }
    }
    bad.push(hit);
  }
  if (!bad.includes(1)) return g;
  const N = g.attributes.normal.array,
    U = g.attributes.uv.array,
    k = [[], [], []],
    q = [[], [], []];
  bad.forEach((b, t) => {
    const o = b ? q : k;
    for (let i = 0; i < 9; i++) {
      o[0].push(P[t * 9 + i]);
      o[1].push(N[t * 9 + i]);
    }
    for (let i = 0; i < 6; i++) o[2].push(U[t * 6 + i]);
  });
  const r = bendG(...q),
    o = new THREE.BufferGeometry();
  ['position', 'normal', 'uv'].forEach((n, i) => {
    const A = k[i].concat(r[i]);
    o.setAttribute(n, new THREE.Float32BufferAttribute(A, i < 2 ? 3 : 2));
  });
  g.dispose();
  return o;
}
function flush(scene) {
  for (const [bk, list0] of Object.entries(batches)) {
    const key = bk.split('@')[0],
      list = /^jf/.test(key) ? list0 : list0.map(g => (key.startsWith('mb') && onMecca(g.boundingBox.min.x, g.boundingBox.min.z, 40) ? g : layDown(g)));
    let n = 0,
      big = 0;
    for (const g of list0) if (g.boundingBox) big = Math.max(big, g.boundingBox.min.distanceTo(g.boundingBox.max));
    for (const g of list) n += g.attributes.position.count;
    const P = new Float32Array(n * 3),
      N = new Float32Array(n * 3),
      U = new Float32Array(n * 2);
    let o = 0;
    for (const g of list) {
      P.set(g.attributes.position.array, o * 3);
      N.set(g.attributes.normal.array, o * 3);
      U.set(g.attributes.uv.array, o * 2);
      o += g.attributes.position.count;
      g.dispose();
    }
    const b = new THREE.BufferGeometry();
    b.setAttribute('position', new THREE.BufferAttribute(P, 3));
    b.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    b.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    const m = new THREE.Mesh(b, M[key].mat);
    m.receiveShadow = true;
    m.userData.big = big || 1e3; // the largest single part: parts too small to be seen from far away are left out there (cullFar in game.js)
    m.castShadow = !/^(asphalt|forecourt|paver|paverGrey|slab|lawn|kerb|line|water|pond|mud)$/.test(key);
    scene.add(m);
    delete batches[bk];
  }
}
function boxGeo(key, w, h, d, seg) {
  const g =
      seg && Math.max(w, d) > seg * 1.5
        ? new THREE.PlaneGeometry(w, d, Math.ceil(w / seg), Math.ceil(d / seg)).rotateX(-Math.PI / 2).translate(0, h / 2, 0)
        : new THREE.BoxGeometry(w, h, d),
    uv = g.attributes.uv,
    m = M[key],
    t = m.tile;
  if (t)
    for (let f = 0; f < 6; f++) {
      let u = (f < 2 ? d : w) / t[0],
        v = (f === 2 || f === 3 ? d : h) / t[1];
      if (m.fit) {
        u = Math.max(0.25, Math.round(u * 4) / 4);
        v = Math.max(0.5, Math.round(v * 2) / 2);
      }
      if (g.type === 'PlaneGeometry') {
        if (f === 2) for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * u, uv.getY(i) * v);
        continue;
      }
      for (let i = f * 4; i < f * 4 + 4; i++) uv.setXY(i, uv.getX(i) * u, uv.getY(i) * v);
    }
  return g;
}
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3(1, 1, 1);

/* A site is a local frame: +z is the front of the building */
// Whole plots (buildings with their yards) were drawn a few metres off. They move onto the mapped outlines here: x from, x to, z from, z to, dx, dz.
const PLOTS = [
  [-60, 110, 935, 1045, -6.5, -2],
  [690, 800, 1035, 1135, -5, -7.5],
  [640, 730, 951, 992, -6.5, -5.5],
  [955, 1058, 980, 1040, -6, -5.5],
  [-10, 82, -350, -262, -6.5, -8.5],
  [925, 985, 1215, 1300, -5.5, -7.5],
  [120, 163, -505, -458, -9, -8],
  [885, 985, -20, 70, -9, -3.5],
  [-130, -74, 705, 770, -8.5, -5],
  [-66, -20, 735, 800, -7, -3],
  [912, 958, 868, 912, -8, -1],
  [862, 908, 825, 867, -6.5, -3],
  [1095, 1142, 512, 562, -7, -5],
  [704, 736, 386, 456, -6, -5.5],
  [608, 668, 440, 490, -5, -3],
  [60, 160, -245, -176, -10, -3.5],
  [77, 85, 830, 838, -8, 5],
  [122, 130, 818, 826, 8, -5],
  [167, 175, 766, 774, -12, 4],
  [164, 172, 803, 811, -8, -2]
];
let plotsOn = true;
const plotOf = (x, z) => plotsOn && PLOTS.find(p => x >= p[0] && x <= p[1] && z >= p[2] && z <= p[3]);
const site = (x, z, rot = 0) => {
  const p = plotOf(x, z);
  return p ? siteG(x + p[4] - OX, z + p[5], rot) : siteG(x - OX, z, rot);
};
const TREAD = {};
const TC = 16;

/* One place where the ground really falls away: the Islamic Centre stands on a bank, its front level with the car park and its basement open to the lawns behind.
   PIT holds the rectangle in the building's own frame; pitH gives the drop below the usual ground, 0 outside it. */
const PIT = { on: 0 };
function pitH(x, z) {
  if (!PIT.on) return 0;
  const a = x - PIT.x,
    b = z - PIT.z;
  if (a * a + b * b > PIT.R2) return 0;
  return PIT.f(a * PIT.c - b * PIT.s, a * PIT.s + b * PIT.c);
}
const pitMask = v =>
  PIT.on
    ? `{vec2 pq=${v}-vec2(${PIT.x.toFixed(3)},${PIT.z.toFixed(3)});pq=vec2(pq.x*${PIT.c.toFixed(6)}-pq.y*${PIT.s.toFixed(6)},pq.x*${PIT.s.toFixed(6)}+pq.y*${PIT.c.toFixed(6)});if(pq.x>${(PIT.x0 + 0.3).toFixed(3)}&&pq.x<${(PIT.x1 - 0.3).toFixed(3)}&&pq.y>${(PIT.z0 + 0.3).toFixed(3)}&&pq.y<${(PIT.z1 - 0.3).toFixed(3)})discard;}`
    : '';

/* everything outside that could be a seat or a backrest, by place; seatNear in interiors.js decides which of it can be sat on */
const SEATG = {};
const SC = 8;
function seatBox(o) {
  const R = o.R || Math.hypot(o.w, o.d) / 2;
  for (let i = Math.floor((o.x - R) / SC); i <= Math.floor((o.x + R) / SC); i++)
    for (let j = Math.floor((o.z - R) / SC); j <= Math.floor((o.z + R) / SC); j++) (SEATG[i + '_' + j] ||= []).push(o);
}
function seatGeo(key, g, X, y, Z, r) {
  const q = g.parameters;
  if (!q) return;
  if (g.type === 'BoxGeometry') {
    if (q.height > 0.02 && Math.max(q.width, q.depth) >= 0.3) {
      const b = g.boundingBox || (g.computeBoundingBox(), g.boundingBox),
        cx = (b.min.x + b.max.x) / 2,
        cz = (b.min.z + b.max.z) / 2,
        c = Math.cos(r),
        s = Math.sin(r);
      seatBox({ k: key, x: X + cx * c + cz * s, z: Z - cx * s + cz * c, r, w: b.max.x - b.min.x, d: b.max.z - b.min.z, y0: y + b.min.y, y1: y + b.max.y });
    }
  } else if (g.type === 'CylinderGeometry' && q.radiusTop >= 0.14 && q.radiusTop < 4)
    seatBox(
      q.radiusTop < 0.6
        ? { k: key, x: X, z: Z, r, w: q.radiusTop * 1.8, d: q.radiusTop * 1.8, y0: y - q.height / 2, y1: y + q.height / 2, round: 1 }
        : { k: key, x: X, z: Z, R: q.radiusTop, y0: y - q.height / 2, y1: y + q.height / 2 }
    );
}
function tread(x, z, hw, hd, r, top, arc) {
  const t = arc ? { x, z, r: hw, top, f: arc[0], a: arc[1] } : { x, z, hw, hd, c: Math.cos(r), s: Math.sin(r), top },
    R = arc ? hw : Math.hypot(hw, hd);
  for (let i = Math.floor((x - R) / TC); i <= Math.floor((x + R) / TC); i++)
    for (let j = Math.floor((z - R) / TC); j <= Math.floor((z + R) / TC); j++) (TREAD[i + '_' + j] ||= []).push(t);
}
function treadAt(x, z, y, reach = 0.56) {
  const l = TREAD[Math.floor(x / TC) + '_' + Math.floor(z / TC)];
  let g = -9;
  if (l)
    for (const t of l) {
      if (t.top > y + reach || t.top <= g) continue;
      const dx = x - t.x,
        dz = z - t.z;
      if (t.r) {
        if (dx * dx + dz * dz > t.r * t.r) continue;
        if (t.a < 3.1) {
          let q = Math.atan2(dx, dz) - t.f;
          q = Math.atan2(Math.sin(q), Math.cos(q));
          if (Math.abs(q) > t.a) continue;
        }
      } else if (Math.abs(dx * t.c - dz * t.s) > t.hw + 0.06 || Math.abs(dx * t.s + dz * t.c) > t.hd + 0.06) continue;
      g = t.top;
    }
  return g;
}
const NOSTEP = /hedge|hTree|glass|Glass|mesh|dark|steel|line|bougain/;

// Two pavings at nearly the same height flicker through each other. A new one is laid at least 12 mm above or below every paving it overlaps.
const LAYERS = {};
function layerY(x, z, w, d, r, y) {
  if (y > 0.06 && y < 0.072) y = y > 0.066 ? 0.072 : 0.06;
  if (w * d < 0.3) return y;
  const c = Math.cos(r),
    s = Math.sin(r),
    ex = (Math.abs(c) * w) / 2 + (Math.abs(s) * d) / 2,
    ez = (Math.abs(s) * w) / 2 + (Math.abs(c) * d) / 2,
    me = { x, z, w, d, c, s, y },
    near = new Set(),
    cells = [];
  for (let i = Math.floor((x - ex) / 40); i <= (x + ex) / 40; i++)
    for (let j = Math.floor((z - ez) / 40); j <= (z + ez) / 40; j++) {
      const L = (LAYERS[i + '_' + j] ||= []);
      cells.push(L);
      for (const o of L) near.add(o);
    }
  const inside = (a, b) => {
    for (let i = -2; i < 3; i++)
      for (let j = -2; j < 3; j++) {
        const u = ((i / 2.04) * a.w) / 2,
          v = ((j / 2.04) * a.d) / 2,
          p = a.x + u * a.c + v * a.s - b.x,
          q = a.z - u * a.s + v * a.c - b.z;
        if (Math.abs(p * b.c - q * b.s) < b.w / 2 && Math.abs(p * b.s + q * b.c) < b.d / 2) return true;
      }
    return false;
  };
  const L = [...near].filter(o => Math.abs(o.y - y) < 0.08 && (inside(me, o) || inside(o, me))).sort((a, b) => a.y - b.y);
  for (const o of L) if (Math.abs(o.y - me.y) < 0.0115) me.y = y < o.y - 0.001 && me.y <= y ? o.y - 0.012 : o.y + 0.012;
  const ROAD = roadLevels.near;
  if (ROAD) {
    const ys = new Set(),
      R = 6;
    for (let i = Math.floor((x - ex) / 8); i <= (x + ex) / 8; i++)
      for (let j = Math.floor((z - ez) / 8); j <= (z + ez) / 8; j++) for (const o of ROAD[i + '_' + j] || []) ys.add(o.y0);
    if (ys.size && ys.size < R) {
      const bad = v => [...ys].some(q => Math.abs(q - v) < 0.0035);
      if (bad(me.y))
        for (const e of [0.004, -0.004, 0.0055, -0.0055, 0.007])
          if (!bad(me.y + e)) {
            me.y += e;
            break;
          }
    }
  }
  for (const c of cells) c.push(me);
  return me.y;
}

// Roads that meet get different heights, 7 to 9 mm apart, so that crossings do not flicker
function roadLevels() {
  const cell = {},
    KIND = { main: [0.127, 0.135, 0.143, 0.151, 0.159], lane: [0.1, 0.108, 0.116], osm: [0.079, 0.086, 0.093], foot: [0.0785, 0.0855, 0.0925, 0.0995] };
  for (const r of Object.values(roads)) {
    const k = r.osm ? (r.foot ? 'foot' : 'osm') : r.lane ? 'lane' : 'main',
      met = new Map(),
      mine = new Set();
    for (const p of r.pts)
      for (let a = -1; a < 2; a++)
        for (let b = -1; b < 2; b++) {
          const id = Math.floor(p.x / 8) + a + '_' + (Math.floor(p.z / 8) + b);
          for (const o of cell[id] || []) met.set(o, (met.get(o) || 0) + (a || b ? 1 : 4));
          if (!a && !b) mine.add(id);
        }
    let best = 0,
      c = 1e9;
    KIND[k].forEach((y, i) => {
      let n = 0;
      for (const [o, m] of met) if (Math.abs(o.y0 - y) < 0.005) n += m;
      if (n < c) {
        c = n;
        best = i;
      }
    });
    r.y0 = KIND[k][best];
    for (const id of mine) (cell[id] ||= []).push(r);
  }
  roadLevels.near = cell;
}
function siteG(x, z, rot = 0) {
  const c = Math.cos(rot),
    s = Math.sin(rot);
  const S = {
    x,
    z,
    rot,
    w: (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c],
    put(key, geo, lx, y, lz, ry = 0, rx = 0, rz = 0) {
      const [X, Z] = S.w(lx, lz);
      _q.setFromEuler(_e.set(rx, ry, rz));
      _q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot));
      push(key, geo, new THREE.Matrix4().compose(new THREE.Vector3(X, y, Z), _q, _s));
      if (Math.abs(rx) < 0.35 && !rz) seatGeo(key, geo, X, y, Z, rot + ry);
    },
    // box standing on height y0
    box(key, w, h, d, lx, y0, lz, ry = 0, hard = false) {
      S.put(key, boxGeo(key, w, h, d), lx, y0 + h / 2, lz, ry);
      const step = Math.min(w, d) >= 0.28 && w * d > 0.25 && !NOSTEP.test(key);
      if (step) {
        const [X, Z] = S.w(lx, lz);
        tread(X, Z, w / 2, d / 2, rot + ry, y0 + h);
      }
      if (hard) {
        S.hard(w, d, lx, lz, ry, y0 + h);
        const o = solids[solids.length - 1];
        if (y0 > 1) o.y0 = y0;
        if (step) o.step = 1;
      }
    },
    hard(w, d, lx, lz, ry = 0, h = 4) {
      const [X, Z] = S.w(lx, lz),
        r = rot + ry;
      solids.push({ x: X, z: Z, hw: w / 2, hd: d / 2, c: Math.cos(r), s: Math.sin(r), h });
      shapes.push({ cls: 3, x: X, z: Z, w, d, r });
    },
    ground(key, w, d, lx, lz, y = 0.05, ry = 0, cls = 2) {
      {
        const [X, Z] = S.w(lx, lz);
        y = layerY(X, Z, w, d, rot + ry, y);
      }
      const g = boxGeo(key, w, 0.1, d);
      S.put(key, g, lx, y - 0.05, lz, ry);
      const [X, Z] = S.w(lx, lz);
      shapes.push({ cls, x: X, z: Z, w, d, r: rot + ry });
    },
    cyl(key, r1, r2, h, lx, y0, lz, seg = 12) {
      const g = new THREE.CylinderGeometry(r1, r2, h, seg);
      if (key === 'kerb') {
        const u = g.attributes.uv,
          n = Math.round(r2 * Math.PI);
        for (let i = 0; i < u.count; i++) u.setX(i, i < (seg + 1) * 2 ? u.getX(i) * n : 0.1);
      }
      S.put(key, g, lx, y0 + h / 2, lz);
      if (r1 >= 0.7 && !NOSTEP.test(key)) {
        const [X, Z] = S.w(lx, lz);
        tread(X, Z, r1, 0, 0, y0 + h, [0, 4]);
      }
    },
    photo(key, w, h, lx, y0, lz, ry = 0) {
      S.put('p_' + key, new THREE.PlaneGeometry(w, h), lx, y0 + h / 2, lz, ry);
    },
    sign(text, bg, fg, w, h, lx, y, lz, ry = 0, sub) {
      const k = 'sign' + labels.length + '_' + Object.keys(M).length;
      M[k] = { mat: new THREE.MeshStandardMaterial({ map: signTexture(text, bg, fg, w, h, sub), roughness: 0.7 }), tile: null };
      S.put(k, new THREE.PlaneGeometry(w, h), lx, y, lz, ry);
      S.put('dark', new THREE.BoxGeometry(w + 0.1, h + 0.1, 0.12), lx - Math.sin(ry) * 0.08, y, lz - Math.cos(ry) * 0.08, ry);
    },
    label(t, lx = 0, lz = 0, big = 1) {
      const [X, Z] = S.w(lx, lz);
      labels.push({ t, x: X, z: Z, big });
    }
  };
  return S;
}
function sampleRoads() {
  for (const r of Object.values(roads)) {
    const c = new THREE.CatmullRomCurve3(
      r.p.map(p => new THREE.Vector3(p[0], 0, p[1])),
      false,
      'centripetal'
    );
    r.len = c.getLength();
    const n = Math.round(r.len / 2.5);
    r.pts = c.getSpacedPoints(n).map((p, i) => ({ x: p.x, z: p.z }));
    r.pts.forEach((p, i, a) => {
      const q = a[Math.min(i + 1, a.length - 1)],
        o = a[Math.max(i - 1, 0)],
        l = Math.hypot(q.x - o.x, q.z - o.z);
      p.tx = (q.x - o.x) / l;
      p.tz = (q.z - o.z) / l;
    });
    const X = r.pts.map(p => p.x),
      Z = r.pts.map(p => p.z),
      w = r.w / 2;
    r.bb = [Math.min(...X) - w, Math.max(...X) + w, Math.min(...Z) - w, Math.max(...Z) + w];
  }
}

// The land is drawn in 10 m triangles (hills.js). A long flat piece laid over a bend in the land hangs above it or sinks into it, so everything on a road is cut along the same lines and then lies on the ground exactly.
function bendG(P, N, U) {
  const OP = [],
    ON = [],
    OU = [],
    F = [v => (v[0] - H0) / HS, v => (v[2] - H0) / HS, v => (v[0] + v[2] - 2 * H0) / HS],
    mix = (a, b, t) => a.map((q, i) => q + (b[i] - q) * t);
  for (let t = 0; t < P.length / 9; t++) {
    let L = [
      [0, 1, 2].map(c => {
        const i = t * 3 + c;
        return [P[i * 3], P[i * 3 + 1], P[i * 3 + 2], N[i * 3], N[i * 3 + 1], N[i * 3 + 2], U[i * 2], U[i * 2 + 1]];
      })
    ];
    for (const f of F) {
      const M2 = [];
      for (let g of L) {
        const q = g.map(f),
          k1 = Math.floor(Math.min(...q) + 1e-4) + 1,
          k2 = Math.ceil(Math.max(...q) - 1e-4) - 1;
        for (let k = k1; k <= k2 && g.length > 2; k++) {
          const lo = [],
            hi = [];
          g.forEach((v, i) => {
            const b = g[(i + 1) % g.length],
              a0 = f(v) - k,
              b0 = f(b) - k;
            if (a0 <= 0) lo.push(v);
            if (a0 >= 0) hi.push(v);
            if (a0 * b0 < 0) {
              const m = mix(v, b, a0 / (a0 - b0));
              lo.push(m);
              hi.push(m);
            }
          });
          if (lo.length > 2) M2.push(lo);
          g = hi;
        }
        if (g.length > 2) M2.push(g);
      }
      L = M2;
    }
    for (const g of L)
      for (let i = 1; i < g.length - 1; i++)
        for (const v of [g[0], g[i], g[i + 1]]) {
          OP.push(v[0], v[1], v[2]);
          ON.push(v[3], v[4], v[5]);
          OU.push(v[6], v[7]);
        }
  }
  return [OP, ON, OU];
}
function ribbon(key, pts, o1, o2, y, uv, keep) {
  let P = [],
    N = [],
    U = [],
    v = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i],
      b = pts[i + 1],
      L = Math.hypot(b.x - a.x, b.z - a.z),
      v2 = v + L;
    if (!keep || keep(a, b)) {
      // right-hand normal of travel is (-tz, tx)
      const A = [a.x - a.tz * o1, a.z + a.tx * o1],
        B = [a.x - a.tz * o2, a.z + a.tx * o2],
        C = [b.x - b.tz * o1, b.z + b.tx * o1],
        D = [b.x - b.tz * o2, b.z + b.tx * o2];
      const ya = typeof y === 'function' ? y(a) : y,
        yb = typeof y === 'function' ? y(b) : y,
        q = (p, u, w) => {
          P.push(p[0], p === A || p === B ? ya : yb, p[1]);
          N.push(0, 1, 0);
          U.push(u, w);
        };
      const u1 = uv ? o1 / uv : 0,
        u2 = uv ? o2 / uv : 1,
        k = uv || 2;
      if (uv) {
        q(A, u1, v / k);
        q(C, u1, v2 / k);
        q(B, u2, v / k);
        q(B, u2, v / k);
        q(C, u1, v2 / k);
        q(D, u2, v2 / k);
      } else {
        q(A, v / k, 0);
        q(C, v2 / k, 0);
        q(B, v / k, 1);
        q(B, v / k, 1);
        q(C, v2 / k, 0);
        q(D, v2 / k, 1);
      }
    }
    v = v2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  // make sure faces point up
  const p = g.attributes.position;
  if (P.length) {
    const ax = p.getX(1) - p.getX(0),
      az = p.getZ(1) - p.getZ(0),
      bx = p.getX(2) - p.getX(0),
      bz = p.getZ(2) - p.getZ(0);
    if (az * bx - ax * bz < 0) {
      const arr = [p.array, g.attributes.uv.array];
      for (let t = 0; t < P.length / 9; t++)
        for (let c = 0; c < 3; c++) {
          let s = arr[0][t * 9 + 3 + c];
          arr[0][t * 9 + 3 + c] = arr[0][t * 9 + 6 + c];
          arr[0][t * 9 + 6 + c] = s;
          if (c < 2) {
            s = arr[1][t * 6 + 2 + c];
            arr[1][t * 6 + 2 + c] = arr[1][t * 6 + 4 + c];
            arr[1][t * 6 + 4 + c] = s;
          }
        }
    }
    push(key, g);
  }
}
function kerbSide(pts, o, s, top, keep, out, key = 'kerb') {
  // upright face of a kerb or of the asphalt's edge, down to just below the turf
  let P = [],
    N = [],
    U = [],
    v = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i],
      b = pts[i + 1],
      L = Math.hypot(b.x - a.x, b.z - a.z);
    if (keep(a, b)) {
      const A = [a.x - a.tz * o, a.z + a.tx * o],
        B = [b.x - b.tz * o, b.z + b.tx * o],
        n = [-a.tz * s * out, a.tx * s * out],
        q = (p, y, u, w) => {
          P.push(p[0], y, p[1]);
          N.push(n[0], 0, n[1]);
          U.push(u / 2, w);
        },
        f = s * out > 0;
      if (f) {
        q(A, -0.1, v, 0);
        q(B, top, v + L, 1);
        q(B, -0.1, v + L, 0);
        q(A, -0.1, v, 0);
        q(A, top, v, 1);
        q(B, top, v + L, 1);
      } else {
        q(A, -0.1, v, 0);
        q(B, -0.1, v + L, 0);
        q(B, top, v + L, 1);
        q(A, -0.1, v, 0);
        q(B, top, v + L, 1);
        q(A, top, v, 1);
      }
    }
    v += L;
  }
  if (!P.length) return;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  push(key, g);
}

/* ---------- North side fronts, from the tour and photo-map panoramas ---------- */
// KNUST Islamic Centre: see kic.js
const reciters = [];

/* ---------- bus stops, after photographs of the CBG and SRC shelters ---------- */
const hS = (a, b) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5;
  return v - Math.floor(v);
};
function paintSign(id, w, h, draw) {
  const k = 'bs_' + id;
  if (!M[k])
    M[k] = {
      mat: new THREE.MeshStandardMaterial({
        map: tex(
          canvas(w, h, g => {
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            draw(g, w, h);
          })
        ),
        roughness: 0.75
      }),
      tile: null
    };
  return k;
}
function paintMap(g, pal, k) {
  g.save();
  g.scale(k, k);
  g.translate(HALF, HALF);
  g.lineCap = g.lineJoin = 'round';
  const roadsS = shapes.filter(s => s.road);
  const line = (r, w) => {
    g.lineWidth = w;
    g.beginPath();
    r.pts.forEach((p, i) => (i ? g.lineTo(p.x, p.z) : g.moveTo(p.x, p.z)));
    g.stroke();
  };
  g.strokeStyle = pal[2];
  for (const s of roadsS) line(s.road, s.road.w + (s.road.foot ? 0 : s.road.lane || s.road.hw || s.road.one ? 0.7 : 5.6));
  const rest = shapes.filter(s => !s.road),
    dr = s => {
      g.fillStyle = pal[s.cls];
      if (s.poly) {
        g.beginPath();
        s.poly.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p)));
        g.fill();
      } else if (s.r !== undefined && s.cx !== undefined) {
        g.beginPath();
        g.arc(s.cx, s.cz, s.r, 0, 7);
        g.fill();
      } else {
        g.save();
        g.translate(s.x, s.z);
        g.rotate(-s.r);
        g.fillRect(-s.w / 2, -s.d / 2, s.w, s.d);
        g.restore();
      }
    };
  rest.filter(s => s.cls === 5 && s.cx !== undefined).forEach(dr);
  rest
    .filter(s => s.cls !== 3 && s.cx === undefined)
    .sort((a, b) => b.w * b.d - a.w * a.d)
    .forEach(dr);
  g.strokeStyle = pal[1];
  for (const s of roadsS) if (!s.road.foot) line(s.road, s.road.w);
  rest.filter(s => s.cx !== undefined && s.cls !== 5).forEach(dr);
  rest.filter(s => s.cls === 3).forEach(dr);
  g.restore();
}
function buildMaps() {
  const c = canvas(MAPN, MAPN, g => {
    g.fillStyle = '#000';
    g.fillRect(0, 0, MAPN, MAPN);
    paintMap(
      g,
      [0, 1, 2, 3, 4, 5].map(i => `rgb(${i * 40},0,0)`),
      1 / S2M
    );
  });
  maskData = c.getContext('2d').getImageData(0, 0, MAPN, MAPN).data;
  mapCanvas = canvas(2400, 2400, g => {
    g.fillStyle = '#8db35c';
    g.fillRect(0, 0, 2400, 2400);
    paintMap(g, ['#8db35c', '#f7f3e6', '#d9c6a4', '#7c3a2c', '#a9cd6d', '#5fb2d6'], 2400 / (HALF * 2));
  });
}
function surface(x, z) {
  const i = Math.floor((x + HALF) / S2M),
    j = Math.floor((z + HALF) / S2M);
  if (i < 0 || j < 0 || i >= MAPN || j >= MAPN) return 0;
  return Math.round(maskData[(j * MAPN + i) * 4] / 40);
}
function clearFor(x, z, r) {
  for (let a = 0; a < 6.28; a += 0.785) if (surface(x + Math.cos(a) * r, z + Math.sin(a) * r)) return false;
  return surface(x, z) === 0;
}

/* ---------- plants ---------- */
const wind = { value: 0 };
const plantCells = [];

// Leaf cards keep the canopy's own normals on both sides, so their backs are not black
const softBack = s => {
  s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;');
};
function sway(mat, amt) {
  mat.onBeforeCompile = s => {
    softBack(s);
    s.uniforms.uT = wind;
    s.vertexShader =
      'uniform float uT;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>\n#ifdef USE_INSTANCING\n float ph=instanceMatrix[3][0]*.13+instanceMatrix[3][2]*.17;\n transformed.x+=sin(uT*1.3+ph+position.y*.4)*${amt}*max(0.,position.y-1.);\n transformed.z+=cos(uT*1.1+ph+position.x*.5)*${amt}*max(0.,position.y-1.);\n#endif`
      );
  };
}
function cards(list) {
  // list of {p:[x,y,z], n:[x,y,z], s, tilt}: crossed quads, lit as one soft canopy
  const P = [],
    N = [],
    U = [],
    up = new THREE.Vector3(),
    a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    q = new THREE.Quaternion();
  for (const c of list) {
    q.setFromEuler(new THREE.Euler(rr(-0.9, 0.9), rr(0, 6.28), rr(-0.9, 0.9)));
    a.set(c.s, 0, 0).applyQuaternion(q);
    b.set(0, c.s, 0).applyQuaternion(q);
    up.set(...c.n).normalize();
    for (const [i, j] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, -1],
      [1, 1],
      [-1, 1]
    ]) {
      P.push(c.p[0] + (a.x * i) / 2 + (b.x * j) / 2, c.p[1] + (a.y * i) / 2 + (b.y * j) / 2, c.p[2] + (a.z * i) / 2 + (b.z * j) / 2);
      N.push(up.x, up.y, up.z);
      U.push((i + 1) / 2, (j + 1) / 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  return g;
}
function canopy(n, cx, cy, cz, rx, ry, rz, s) {
  const l = [];
  for (let i = 0; i < n; i++) {
    const u = rr(-0.55, 1),
      t = rnd() * 6.283,
      k = Math.sqrt(1 - u * u),
      r = rr(0.72, 1);
    l.push({ p: [cx + Math.cos(t) * k * rx * r, cy + u * ry * r, cz + Math.sin(t) * k * rz * r], n: [Math.cos(t) * k, u + 0.55, Math.sin(t) * k], s: s * rr(0.8, 1.25) });
  }
  return l;
}
function mergeRaw(list) {
  let n = 0;
  list = list.map(g => (g.index ? g.toNonIndexed() : g));
  for (const g of list) n += g.attributes.position.count;
  const o = new THREE.BufferGeometry();
  for (const [k, s] of [
    ['position', 3],
    ['normal', 3],
    ['uv', 2]
  ]) {
    const A = new Float32Array(n * s);
    let i = 0;
    for (const g of list) {
      A.set(g.attributes[k].array, i);
      i += g.attributes[k].array.length;
    }
    o.setAttribute(k, new THREE.BufferAttribute(A, s));
  }
  return o;
}
function limb(r1, r2, a, b, seg = 7) {
  const A = new THREE.Vector3(...a),
    B = new THREE.Vector3(...b),
    g = new THREE.CylinderGeometry(r2, r1, A.distanceTo(B), seg, 1, true);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()));
  g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2);
  return g;
}

// Cut-outs of real campus trees. They stay upright and turn to face the viewer; shadows are cast by the same outline.
function photoTree(t, W, H, lift = 1) {
  const g = new THREE.PlaneGeometry(W, H);
  g.translate(0, H / 2 - 0.08, 0);
  const n = g.attributes.normal;
  for (let i = 0; i < 4; i++) n.setXYZ(i, 0, 1, 0);
  const face = dir => s => {
    s.vertexShader = s.vertexShader.replace(
      '#include <project_vertex>',
      `vec3 bc = instanceMatrix[3].xyz; float bs = length(instanceMatrix[1].xyz), bf = sin(instanceMatrix[0].x * 40. + bc.x) > 0. ? 1. : -1.; vec2 bd = ${dir}; vec3 bp = bc + vec3(bd.y, 0., -bd.x) * position.x * length(instanceMatrix[0].xyz) * bf + vec3(0., position.y * bs, 0.); vec4 mvPosition = viewMatrix * vec4(bp, 1.); gl_Position = projectionMatrix * mvPosition;`
    );
  };
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const m = new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.42, side: THREE.DoubleSide });
  m.color.setScalar(lift);
  {
    const f = face('normalize(cameraPosition.xz - bc.xz + vec2(.001))');
    m.onBeforeCompile = s => {
      f(s);
      s.fragmentShader = s.fragmentShader.replace(
        '#include <normal_fragment_begin>',
        'float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;'
      );
    };
  }
  m.customProgramCacheKey = () => 'tree';
  const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.42, side: THREE.DoubleSide });
  d.onBeforeCompile = face('vec2(.6, .8)');
  d.customProgramCacheKey = () => 'treeD';
  return { l: g, lm: m, dm: d, flat: 1 };
}
function buildPlants(scene, ph = {}) {
  const leaf = (cols, long) => {
    const m = new THREE.MeshLambertMaterial({ map: leafTexture(cols, long), alphaTest: 0.45, side: THREE.DoubleSide });
    sway(m, 0.012);
    return m;
  };
  const bark = new THREE.MeshLambertMaterial({ color: 0x75614e }),
    palmBark = new THREE.MeshLambertMaterial({ color: 0xcfc7ba, emissive: 0x3a3631 }),
    paint = new THREE.MeshLambertMaterial({ color: 0xf0ede4 });
  const K = {
    shade: {
      // big spreading rain tree
      w: mergeRaw([
        limb(0.55, 0.4, [0, 0, 0], [0.2, 3.2, 0]),
        limb(0.36, 0.14, [0.2, 3, 0], [3.4, 6.2, 1]),
        limb(0.34, 0.14, [0.2, 3, 0], [-3, 6.4, 1.6]),
        limb(0.32, 0.12, [0.2, 3, 0], [0.4, 6.6, -3.4]),
        limb(0.3, 0.12, [0.2, 3, 0], [0.6, 7.4, 1])
      ]),
      wm: bark,
      l: cards([...canopy(60, 0, 7.4, 0, 6.2, 2.4, 6.2, 3), ...canopy(18, 3.4, 6.6, 1.4, 3, 1.5, 3, 2.6), ...canopy(18, -3.2, 6.8, -1, 3, 1.5, 3, 2.6)]),
      lm: leaf(['#3f6a26', '#56842f', '#2f5520', '#6d9a3d', '#4a7529']),
      r: 0.6
    },
    round: {
      w: mergeRaw([limb(0.32, 0.24, [0, 0, 0], [0, 3, 0]), limb(0.2, 0.1, [0, 2.8, 0], [1.2, 4.6, 0.4]), limb(0.2, 0.1, [0, 2.8, 0], [-1, 4.8, -0.5])]),
      wm: bark,
      l: cards(canopy(62, 0, 5.4, 0, 3.1, 2.7, 3.1, 2.3)),
      lm: leaf(['#4c7b2c', '#699a3a', '#37601f', '#7fae47']),
      r: 0.4
    },
    mast: {
      w: mergeRaw([limb(0.24, 0.1, [0, 0, 0], [0, 8, 0])]),
      wm: bark,
      l: cards(
        Array.from({ length: 56 }, (_, i) => {
          const y = 1.8 + (i / 56) * 9,
            t = rnd() * 6.283,
            r = 1.15 * (1 - (y - 1.8) / 10.4) + 0.15;
          return { p: [Math.cos(t) * r, y, Math.sin(t) * r], n: [Math.cos(t), 0.4, Math.sin(t)], s: 1.7 * (1 - (y - 2) / 15) };
        })
      ),
      lm: leaf(['#2f5a22', '#46752b', '#244a1b', '#5b8a36'], 1),
      r: 0.35
    },
    shrub: {
      w: limb(0.06, 0.04, [0, 0, 0], [0, 0.5, 0], 5),
      wm: bark,
      l: cards(canopy(20, 0, 0.6, 0, 0.75, 0.6, 0.75, 0.85)),
      lm: leaf(['#4f7f2d', '#6a9b3b', '#d2333a', '#3c6623', '#5b8c33', '#466f28', '#729f42', '#4f7f2d']),
      r: 0
    }
  };
  // royal palm: grey trunk, white-painted foot, arching fronds
  const fr = [];
  for (let i = 0; i < 15; i++) {
    const a = (i / 15) * 6.283 + rr(-0.1, 0.1),
      up = i % 3 === 0 ? 0.9 : rr(0.1, 0.5),
      P = [],
      N = [],
      U = [];
    let pr = null;
    for (let k = 0; k <= 5; k++) {
      const t = k / 5,
        d = t * 3.6,
        y = 11 + Math.sin(t * 2.2) * up * 1.5 - t * t * 1.9,
        c = Math.cos(a),
        s = Math.sin(a),
        w = 0.75;
      const L = [c * d - s * w, y - 0.15, s * d + c * w],
        R = [c * d + s * w, y - 0.15, s * d - c * w];
      if (pr) {
        for (const [p, u, v] of [
          [pr[0], (k - 1) / 5, 0],
          [L, t, 0],
          [pr[1], (k - 1) / 5, 1],
          [pr[1], (k - 1) / 5, 1],
          [L, t, 0],
          [R, t, 1]
        ]) {
          P.push(...p);
          U.push(u, v);
          N.push(c * 0.3, 0.9, s * 0.3);
        }
      }
      pr = [L, R];
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
    fr.push(g);
  }
  const pm = new THREE.MeshLambertMaterial({ map: frondTexture(), alphaTest: 0.4, side: THREE.DoubleSide });
  sway(pm, 0.01);
  K.palm = {
    w: mergeRaw([limb(0.34, 0.28, [0, 1.6, 0], [0, 6, 0], 9), limb(0.28, 0.2, [0, 6, 0], [0, 10, 0], 9), limb(0.2, 0.16, [0, 10, 0], [0, 11.1, 0], 9)]),
    wm: palmBark,
    x: limb(0.37, 0.34, [0, 0, 0], [0, 1.6, 0], 9),
    xm: paint,
    l: mergeRaw(fr),
    lm: pm,
    r: 0.4
  };

  for (const [k, f, W, H, c, r] of [
    ['shade', 't_shade', 17.1, 11, 1.2, 0.6],
    ['round', 't_big', 11.7, 7.5, 1.15, 0.35],
    ['mast', 't_mast', 1.85, 11.5, 1.1, 0.4],
    ['palm', 't_palm', 3.9, 13.2, 1.3, 0.4]
  ])
    if (ph[f]) K[k] = { ...photoTree(ph[f], W, H, c), r };
  if (ph.t_mast) K.mast.lm.color.setRGB(0.72, 0.98, 0.66);
  // tall street trees as on the campus photos: a bare trunk with a white-painted foot under a dense dark crown put together from the photographed foliage
  if (ph.t_big)
    for (const [k, seed] of [
      ['tall', 11],
      ['tall2', 47]
    ]) {
      const R = rng(seed),
        src = ph.t_big.image,
        iw = src.width,
        ih = src.height,
        bits = Array.from({ length: 9 }, () =>
          canvas(170, 130, g => {
            g.drawImage(src, iw * (0.24 + R() * 0.16), ih * (0.1 + R() * 0.14), iw * 0.36, ih * 0.4, 0, 0, 170, 130);
            g.globalCompositeOperation = 'destination-in';
            g.translate(85, 65);
            g.scale(1, 0.76);
            const q = g.createRadialGradient(0, 0, 30, 0, 0, 84);
            q.addColorStop(0, '#000');
            q.addColorStop(0.55, 'rgba(0,0,0,.95)');
            q.addColorStop(1, 'rgba(0,0,0,0)');
            g.fillStyle = q;
            g.beginPath();
            for (let i = 0; i <= 26; i++) g.lineTo(Math.cos((i / 26) * 6.283) * (60 + R() * 26), Math.sin((i / 26) * 6.283) * (60 + R() * 26));
            g.fill();
          })
        ),
        t = new THREE.CanvasTexture(
          canvas(512, 420, (g, w, h) => {
            const C = [[0.5, 0.5, 0.5, 0.5]];
            for (let i = 0; i < 6; i++) {
              const a = i * 1.05 + R();
              C.push([0.5 + Math.cos(a) * 0.26, 0.47 + Math.sin(a) * 0.2, 0.3, 0.32]);
            }
            g.lineCap = 'round';
            g.strokeStyle = '#3b3126';
            for (const [x, y] of C) {
              g.lineWidth = 9;
              g.beginPath();
              g.moveTo(w / 2, h);
              g.quadraticCurveTo(w / 2, h * 0.75, x * w, y * h);
              g.stroke();
            }
            for (let n = 0; n < 130; n++) {
              const c = C[n % 7],
                a = R() * 6.283,
                q = Math.sqrt(R()) * 0.5,
                x = (c[0] + Math.cos(a) * q * c[2]) * w * 0.78 + w * 0.11,
                y = (c[1] + Math.sin(a) * q * c[3] * 1.2) * h * 0.74 + h * 0.15,
                S = w * (0.2 + R() * 0.13),
                f = R() < 0.5 ? -1 : 1;
              g.save();
              g.translate(x, y);
              g.rotate((R() - 0.5) * 0.9);
              g.scale(f, 1);
              const L = y / h;
              g.filter = `brightness(${(1.3 - L * 0.75 + R() * 0.2).toFixed(2)})`;
              g.drawImage(bits[n % 9], -S / 2, -S * 0.38, S, S * 0.76);
              g.restore();
            }
          })
        );
      const q = photoTree(t, 15.4, 12, 1.1);
      q.l.translate(0, 2.7, 0);
      K[k] = {
        ...q,
        w: mergeRaw([limb(0.3, 0.24, [0, 1.35, 0], [0, 4.6, 0], 8), limb(0.17, 0.1, [0, 4, 0], [1.5, 6.4, 0.5], 5), limb(0.17, 0.1, [0, 4, 0], [-1.3, 6.4, -0.6], 5)]),
        wm: bark,
        x: limb(0.35, 0.3, [0, 0, 0], [0, 1.4, 0], 8),
        xm: new THREE.MeshLambertMaterial({ color: 0xf0ede4, emissive: 0x55534c }),
        r: 0.35
      };
    }
  const put = { shade: [], round: [], mast: [], shrub: [], palm: [], ...(K.tall && { tall: [], tall2: [] }) };
  const add = (k, x, z, s = 1, force) => {
    const [lx, lz] = KIC.local(x, z);
    if ((Math.abs(lx) < 7.5 && lz > 12 && lz < 64) || (lx > -21 && lx < 21 && lz > -32 && lz < 34)) if (!force) return;
    if (!force && !clearFor(x, z, k === 'shrub' ? 1 : 1.7)) return;
    for (const o of put[k]) if (Math.abs(o.x - x) < 2.5 && Math.abs(o.z - z) < 2.5) return;
    put[k].push({ x, z, s, r: rnd() * 6.28 });
    if (K[k].r) circles.push({ x, z, r: K[k].r * s });
  };
  const at = (k, x, z, s) => add(k, ...KIC.S.w(x, z), s, true); // in the building's own frame
  for (const e of [-1, 1]) {
    for (const z of [35, 41, 47]) at('palm', e * 9.4, z, 0.8);
    at('mast', e * 18.5, 20, 1);
    at('mast', e * 18.5, 26, 1.1);
    at('round', e * 21, 34, 1);
    at('shade', e * 30, 44, 1);
  }
  for (const [k, x, z, s] of [
    ['shade', -34, 6, 1.1],
    ['round', -31, -14, 1],
    ['shade', -30, -34, 1.2],
    ['round', 6, -42, 1.1],
    ['shade', 24, -40, 1.1],
    ['round', 41, -22, 1],
    ['shade', 44, 4, 1.1],
    ['round', 36, 22, 1]
  ])
    at(k, x, z, s);
  roads.chapel.pts.forEach((p, i) => {
    if (i % 9 === 4) for (const s of [-1, 1]) add(pick(['shade', 'round', 'mast']), p.x - p.tz * 8 * s, p.z + p.tx * 8 * s, rr(0.9, 1.15));
  });
  for (let i = 0; i < 900; i++) {
    const a = rnd() * 6.283,
      d = 48 + 150 * Math.sqrt(rnd()),
      x = Math.cos(a) * d,
      z = Math.sin(a) * d;
    if (
      rnd() < (d > 105 ? 0.75 : 0.1) &&
      (Math.max(Math.abs(x), Math.abs(z)) > HALF - 6 ? Object.values(roads).every(r => r.pts.every(p => Math.hypot(p.x - x, p.z - z) > 8)) : clearFor(x, z, 5))
    )
      add(pick(['shade', 'shade', 'round', 'round', 'mast']), x, z, rr(0.85, 1.5));
  }
  for (let i = 0; i < 160; i++) add('shrub', rr(-110, 110), rr(-110, 110), rr(0.7, 1.4));

  const o = new THREE.Object3D();
  for (const [k, list] of Object.entries(put)) {
    const cells = {};
    for (const t of list) (cells[Math.floor(t.x / 180) + '_' + Math.floor(t.z / 180)] ||= []).push(t);
    for (const c of Object.values(cells))
      for (const [g, m] of [
        [K[k].w, K[k].wm],
        [K[k].l, K[k].lm],
        [K[k].x, K[k].xm]
      ]) {
        if (!g) continue;
        const I = new THREE.InstancedMesh(g, m, c.length);
        c.forEach((t, i) => {
          o.position.set(t.x, pitH(t.x, t.z), t.z);
          o.rotation.y = t.r;
          o.scale.set(t.w || t.s, t.s, t.w || t.s);
          o.updateMatrix();
          I.setMatrixAt(i, o.matrix);
          if (g === K[k].l) I.setColorAt(i, K[k].flat ? new THREE.Color().setScalar(rr(0.78, 1.08)) : new THREE.Color().setHSL(rr(0.2, 0.3), 0.2, rr(0.82, 1)));
        });
        I.castShadow = k !== 'shrub';
        I.receiveShadow = !K[k].flat;
        if (K[k].dm) I.customDepthMaterial = K[k].dm;
        I.computeBoundingSphere();
        scene.add(I);
        plantCells.push({
          I,
          x: (Math.floor(c[0].x / 180) + 0.5) * 180,
          z: (Math.floor(c[0].z / 180) + 0.5) * 180,
          sh: I.castShadow,
          r: k === 'shrub' ? 0.5 : K[k].flat && g === K[k].l ? 9 : 1
        });
      }
  }
  // simple rounded crowns stand in for trees that are far away
  const far = new THREE.IcosahedronGeometry(1, 1),
    fm = new THREE.MeshLambertMaterial({ color: 0x47702c }),
    cells = {};
  for (const [k, l] of Object.entries(put)) if (k !== 'shrub' && !K[k].flat) for (const t of l) (cells[Math.floor(t.x / 180) + '_' + Math.floor(t.z / 180)] ||= []).push([k, t]);
  const dim = { shade: [6, 2.8, 7], round: [3.4, 3, 5.4], mast: [1.3, 5, 6.4], palm: [2.6, 1, 11] };
  for (const c of Object.values(cells)) {
    const I = new THREE.InstancedMesh(far, fm, c.length);
    c.forEach(([k, t], i) => {
      const [w, h, y] = dim[k];
      o.position.set(t.x, y * t.s + pitH(t.x, t.z), t.z);
      o.rotation.y = t.r;
      o.scale.set(w * t.s, h * t.s, w * t.s);
      o.updateMatrix();
      I.setMatrixAt(i, o.matrix);
      I.setColorAt(i, new THREE.Color().setHSL(0.25, 0.15, rr(0.7, 1)));
    });
    I.computeBoundingSphere();
    I.visible = false;
    scene.add(I);
    const t = c[0][1];
    plantCells.push({ I, x: (Math.floor(t.x / 180) + 0.5) * 180, z: (Math.floor(t.z / 180) + 0.5) * 180, far: 1 });
  }
}

/* ---------- street lamps, bins, benches ---------- */
const lampPos = [];

/* ---------- ground and far hills ---------- */
let ground;
function maskGround() {
  // no turf is drawn under roads, paving, buildings or water, so nothing pokes through on a slope
  const n = MAPN,
    a = new Uint8Array(n * n),
    c = k => maskData[k * 4];
  for (let j = 2; j < n - 2; j++)
    for (let i = 2; i < n - 2; i++) {
      const k = j * n + i,
        v = c(k);
      a[k] =
        v > 185
          ? 255
          : v &&
              c(k - 1) &&
              c(k + 1) &&
              c(k - n) &&
              c(k + n) &&
              c(k - 2) &&
              c(k + 2) &&
              c(k - 2 * n) &&
              c(k + 2 * n) &&
              c(k - n - 1) &&
              c(k - n + 1) &&
              c(k + n - 1) &&
              c(k + n + 1)
            ? 150
            : 0;
    }
  const t = new THREE.DataTexture(a, n, n, THREE.RedFormat);
  t.needsUpdate = true;
  ground.mask.value = t;
}

// Walkable buildings. A shell (outside walls with real door openings) is always present;
// its rooms, corridors, stairs and furniture are made when you come near and removed when you leave.
const places3D = [];
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
class Emit {
  // collects boxes in a building's own frame: x along the front, z towards the front
  constructor() {
    this.b = {};
    this.sol = [];
    this.fl = [];
    this.cam = [];
    this.extra = [];
  }
  box(k, x, y, z, w, h, d, hard) {
    const a = (this.b[k] ||= { p: [], n: [], u: [] }),
      t = M[k].tile || [1, 1],
      X = w / 2,
      Z = d / 2,
      x0 = x - X,
      x1 = x + X,
      z0 = z - Z,
      z1 = z + Z,
      y1 = y + h;
    const f = (p, n, U, V) => {
      for (const i of [0, 1, 2, 0, 2, 3]) {
        a.p.push(...p[i]);
        a.n.push(...n);
        a.u.push((i === 1 || i === 2 ? U : 0) / t[0], (i > 1 ? V : 0) / t[1]);
      }
    };
    f(
      [
        [x0, y, z1],
        [x1, y, z1],
        [x1, y1, z1],
        [x0, y1, z1]
      ],
      [0, 0, 1],
      w,
      h
    );
    f(
      [
        [x1, y, z0],
        [x0, y, z0],
        [x0, y1, z0],
        [x1, y1, z0]
      ],
      [0, 0, -1],
      w,
      h
    );
    f(
      [
        [x1, y, z1],
        [x1, y, z0],
        [x1, y1, z0],
        [x1, y1, z1]
      ],
      [1, 0, 0],
      d,
      h
    );
    f(
      [
        [x0, y, z0],
        [x0, y, z1],
        [x0, y1, z1],
        [x0, y1, z0]
      ],
      [-1, 0, 0],
      d,
      h
    );
    f(
      [
        [x0, y1, z1],
        [x1, y1, z1],
        [x1, y1, z0],
        [x0, y1, z0]
      ],
      [0, 1, 0],
      w,
      d
    );
    f(
      [
        [x0, y, z0],
        [x1, y, z0],
        [x1, y, z1],
        [x0, y, z1]
      ],
      [0, -1, 0],
      w,
      d
    );
    if (Math.max(w, d) >= 0.3) (this.bx ||= []).push([x, z, w, d, y, y1, k]);
    if (hard) this.sol.push([x0, x1, z0, z1, y, y1]);
  }
  slab(k, x0, x1, z0, z1, y, t = 0.2) {
    if (x1 - x0 < 0.05 || z1 - z0 < 0.05) return;
    this.box(k, (x0 + x1) / 2, y - t, (z0 + z1) / 2, x1 - x0, t, z1 - z0);
    if (y - t > 2) this.box('inWall', (x0 + x1) / 2, y - t - 0.014, (z0 + z1) / 2, x1 - x0, 0.012, z1 - z0);
    this.fl.push([x0, x1, z0, z1, y, y, 0]);
    this.cam.push([x0, x1, z0, z1, y - t, y]);
  }
  ramp(x0, x1, z0, z1, ya, yb, ax) {
    this.fl.push([x0, x1, z0, z1, ya, yb, ax]);
  } // ax 1: rises along x, 2: along z (ya at the low edge x0/z0)
  steps(k, x0, x1, z0, z1, ya, yb, ax, n = 15) {
    this.ramp(x0, x1, z0, z1, ya, yb, ax);
    const L = ax === 1 ? x1 - x0 : z1 - z0,
      h = (yb - ya) / n;
    for (let i = 0; i < n; i++) {
      const c = ((i + 0.5) / n) * L,
        y = ya + h * (yb > ya ? i : i + 0);
      ax === 1
        ? this.box(k, x0 + c, Math.min(y, y + h) - 0.06, (z0 + z1) / 2, L / n, Math.abs(h) + 0.06, z1 - z0)
        : this.box(k, (x0 + x1) / 2, Math.min(y, y + h) - 0.06, z0 + c, x1 - x0, Math.abs(h) + 0.06, L / n);
    }
  }
  chair(x, y, z, r, c) {
    (this.ch ||= []).push([x, y, z, r, c]);
  }
  group() {
    const g = new THREE.Group();
    for (const [k, a] of Object.entries(this.b)) {
      const o = new THREE.BufferGeometry();
      for (const [n, s, q] of [
        ['position', 3, 'p'],
        ['normal', 3, 'n'],
        ['uv', 2, 'u']
      ])
        o.setAttribute(n, new THREE.BufferAttribute(new Float32Array(a[q]), s));
      const m = new THREE.Mesh(o, M[k].mat);
      m.receiveShadow = true;
      m.castShadow = !!this.cast;
      g.add(m);
    }
    if (this.ch) {
      const I = new THREE.InstancedMesh(
          Emit.chairGeo(),
          (Emit.cm ||= new THREE.MeshStandardMaterial({ roughness: 0.8, emissive: 0xffffff, emissiveIntensity: 0.05 })),
          this.ch.length
        ),
        o = new THREE.Object3D(),
        c = new THREE.Color();
      this.ch.forEach(([x, y, z, r, k], i) => {
        o.position.set(x, y, z);
        o.rotation.y = r;
        o.updateMatrix();
        I.setMatrixAt(i, o.matrix);
        I.setColorAt(i, c.set(k));
      });
      I.frustumCulled = false;
      g.add(I);
    }
    for (const e of this.extra) g.add(e);
    this.b = null;
    return g;
  }
  static chairGeo() {
    if (Emit.cg) return Emit.cg;
    const l = [],
      b = (w, h, d, x, y, z) => {
        const g = new THREE.BoxGeometry(w, h, d);
        g.translate(x, y, z);
        l.push(g);
      };
    b(0.46, 0.07, 0.46, 0, 0.45, 0);
    b(0.46, 0.42, 0.06, 0, 0.74, -0.22);
    for (const s of [-1, 1]) b(0.04, 0.45, 0.44, s * 0.2, 0.22, 0);
    return (Emit.cg = mergeRaw(l));
  }
}

/* ---------- sitting: every chair, bench, sofa, bed, step of a stand or stool can be used, and a desk where no chair is near ---------- */
function looseBoxes(l) {
  const o = [],
    m = new THREE.Matrix4(),
    v = new THREE.Vector3();
  for (const e of l || []) {
    if (!e.isMesh || !e.geometry) continue;
    const g = e.geometry;
    g.boundingBox || g.computeBoundingBox();
    e.updateMatrix();
    for (let i = 0; i < (e.isInstancedMesh ? e.count : 1); i++) {
      if (e.isInstancedMesh) {
        e.getMatrixAt(i, m);
        m.premultiply(e.matrix);
      } else m.copy(e.matrix);
      const b = new THREE.Box3();
      for (let c = 0; c < 8; c++)
        b.expandByPoint(
          v
            .set(c & 1 ? g.boundingBox.max.x : g.boundingBox.min.x, c & 2 ? g.boundingBox.max.y : g.boundingBox.min.y, c & 4 ? g.boundingBox.max.z : g.boundingBox.min.z)
            .applyMatrix4(m)
        );
      const w = b.max.x - b.min.x,
        d = b.max.z - b.min.z;
      if (w > 0.27 && d > 0.27 && w < 3 && d < 3) o.push([(b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2, w, d, b.min.y, b.max.y, 'loose']);
    }
  }
  return o;
}
const NOSEAT = /leaf|hedge|grass|water|bush|glass|plant|soil|crop|flower|lamp|glow|food|car|tyre|roof|roadT|mushaf|book|bin$/i;
const seatTaken = (x, z, y) =>
  rigs.some((R, i) => i && R && crowd.vis[i] && Math.hypot(R.root.position.x - x, R.root.position.z - z) < 0.42 && Math.abs(R.root.position.y - y) < 1.1);
function seatNear(px, pz, py, solidsBy, circlesBy) {
  const near = new Set(),
    chairs = [],
    reach = 2.4,
    chairsOnly = b => /islamic|mosque/i.test(b.o?.name || b.name || '');
  for (const b of active) {
    const [a, c] = loc(b, px, pz);
    if (Math.abs(a) > b.w / 2 + 2 || Math.abs(c) > b.d / 2 + 2) continue;
    const L = b.S.lift || 0,
      only = chairsOnly(b);
    for (const h of b.E.ch || [])
      if (Math.abs(h[0] - a) < 1.3 && Math.abs(h[2] - c) < 1.3 && Math.abs(h[1] + L - py) < 0.7) {
        const [x, z] = b.S.w(h[0], h[2]);
        if (dayTaken(x, z, h[1] + L)) continue;
        chairs.push({ x, z, top: h[1] + L + 0.485, yaw: b.S.rot + h[3] });
      }
    for (const q of b.E.bx)
      if (Math.abs(q[0] - a) < q[2] / 2 + reach && Math.abs(q[1] - c) < q[3] / 2 + reach && q[5] + L > py - 0.2 && q[4] + L < py + 2) {
        const [x, z] = b.S.w(q[0], q[1]);
        near.add({ k: q[6], x, z, r: b.S.rot, w: q[2], d: q[3], y0: q[4] + L, y1: q[5] + L, no: only });
      }
  }
  for (let i = Math.floor((px - reach) / SC); i <= Math.floor((px + reach) / SC); i++)
    for (let j = Math.floor((pz - reach) / SC); j <= Math.floor((pz + reach) / SC); j++)
      for (const o of SEATG[i + '_' + j] || []) if (o.y1 > py - 0.2 && o.y0 < py + 2 && Math.hypot(o.x - px, o.z - pz) < (o.R || Math.hypot(o.w, o.d) / 2) + reach) near.add(o);
  const inside = (o, x, z, e = 0) => {
    const dx = x - o.x,
      dz = z - o.z;
    if (o.R) return Math.hypot(dx, dz) < o.R + e;
    const c = Math.cos(o.r),
      s = Math.sin(o.r);
    return Math.abs(dx * c - dz * s) < o.w / 2 + e && Math.abs(dx * s + dz * c) < o.d / 2 + e;
  };
  const wall = (x, z, top) =>
    solidsBy(x, z).some(s => {
      if (s.h < top + 0.7 || (s.y0 || 0) > top + 0.5) return false;
      const dx = x - s.x,
        dz = z - s.z;
      return Math.abs(dx * s.c - dz * s.s) < s.hw && Math.abs(dx * s.s + dz * s.c) < s.hd;
    });
  let best = null;
  const offer = (score, t) => {
    if ((!best || score > best.score) && !seatTaken(t.x, t.z, t.top - 0.5)) best = { ...t, score };
  };
  for (const h of chairs) {
    const d = Math.hypot(h.x - px, h.z - pz);
    if (d < 1.3) offer(6 - d * 2, h);
  }
  for (const o of near) {
    const desk = o.y1 - py > 0.66;
    if (o.no || NOSEAT.test(o.k) || o.y1 - py > 0.86 || (!o.R && (Math.min(o.w, o.d) < 0.28 || Math.min(o.w, o.d) > 2.6))) continue;
    const c = o.R ? 1 : Math.cos(o.r),
      s = o.R ? 0 : Math.sin(o.r),
      dx = px - o.x,
      dz = pz - o.z,
      u = dx * c - dz * s,
      v = dx * s + dz * c,
      W = o.w / 2,
      D = o.d / 2,
      sides = [];
    if (o.R) {
      const l = Math.hypot(u, v) || 1;
      if (l < o.R + 1.2) sides.push([u / l, v / l, o.R, 0]);
    } else {
      if (D >= 0.17 && W <= D * 1.4 + 0.1) sides.push([1, 0, W, D], [-1, 0, W, D]);
      if (W >= 0.17 && D <= W * 1.4 + 0.1) sides.push([0, 1, D, W], [0, -1, D, W]);
    }
    for (const [i, j, H, l] of sides) {
      const e = Math.max(0, l - 0.26),
        t = o.R ? 0 : Math.max(-e, Math.min(e, i ? v : u)),
        hip = o.R && !o.ring ? H - 0.3 : o.ring ? H - 0.32 : Math.max(H - 0.4, 0.17 - H),
        at = q => {
          const a = i * q + (i ? 0 : t),
            b = j * q + (i ? t : 0);
          return [o.x + a * c + b * s, o.z - a * s + b * c];
        },
        [x, z] = at(hip),
        far = Math.hypot(x - px, z - pz);
      if (far > 1.5) continue;
      const [fx, fz] = at(H + 0.32),
        top = o.y1,
        base = floorAt(fx, fz, top - 0.3),
        h = top - base;
      if (h < 0.27 || h > (desk ? 0.84 : 0.66) || Math.abs(base - py) > 0.7) continue;
      let bad = wall(...at(H + 0.12), top) || wall(x, z, top) || circlesBy(x, z).some(q => !q.soft && Math.hypot(q.x - x, q.z - z) < q.r + 0.1),
        back = 0;
      const B = [at(hip - 0.24), at(-H + 0.03), at(-H - 0.08)],
        F = at(H + 0.12);
      for (const q of near)
        if (q !== o && !bad) {
          if (inside(q, x, z) && q.y1 > top + 0.12 && q.y0 < top + 0.78) bad = 1;
          else if (inside(q, ...F) && q.y1 > top + 0.75 && q.y0 < top + 0.5) bad = 1;
          else if (q.y1 > top + 0.15 && q.y0 < top + 0.5 && B.some(p => inside(q, ...p, 0.02))) back = 1;
        }
      if (!bad)
        offer((desk ? -3 : 1) + back * 1.5 + ((fx - x) * (px - x) + (fz - z) * (pz - z)) / (Math.hypot(fx - x, fz - z) * (far || 1)) - far * 1.5, {
          x,
          z,
          top,
          yaw: Math.atan2(fx - x, fz - z),
          desk
        });
    }
  }
  return best;
}

/* ---------- making and removing interiors, walking on floors ---------- */
let iScene;
const active = new Set();
function loc(b, x, z) {
  const S = b.S,
    dx = x - S.x,
    dz = z - S.z,
    c = (b.c ??= Math.cos(S.rot)),
    s = (b.s ??= Math.sin(S.rot));
  return [dx * c - dz * s, dx * s + dz * c];
}
function gapTo(b, x, z) {
  const [a, c] = loc(b, x, z);
  return Math.hypot(Math.max(0, Math.abs(a) - b.w / 2), Math.max(0, Math.abs(c) - b.d / 2));
}
function openUp(b) {
  let E = b.always;
  if (!E) {
    const r = b.gen((E = new Emit()), b);
    if (r) E = r;
  }
  b.E = { sol: E.sol, fl: E.fl, cam: E.cam, ring: E.ring, ch: E.ch, bx: (E.bx || []).concat(looseBoxes(E.extra)) };
  if (!b.group) {
    b.group = E.group();
    b.group.position.set(b.S.x, b.S.lift || 0, b.S.z);
    b.group.rotation.y = b.S.rot;
    iScene.add(b.group);
  }
  b.group.visible = true;
  if (b.imp) b.imp.visible = false;
  active.add(b);
}
function shut(b) {
  if (b.always) {
    return;
  }
  active.delete(b);
  if (b.imp) b.imp.visible = true;
  if (b.keep) {
    b.group.visible = false;
    return;
  }
  b.group.traverse(m => {
    m.isMesh && !m.isInstancedMesh && m.geometry.dispose();
    m.isInstancedMesh && m.dispose();
  });
  iScene.remove(b.group);
  b.group = b.E = null;
}
function tickInteriors(x, z, reach, all) {
  let best = null,
    bd = reach;
  for (const b of places3D) {
    const g = gapTo(b, x, z);
    if (active.has(b)) {
      if (g > reach + 35) shut(b);
    } else if (g < bd || (all && g < 25)) {
      if (all) openUp(b);
      else {
        best = b;
        bd = g;
      }
    }
  }
  if (best) openUp(best);
}
function floorAt(x, z, y) {
  let g = surfaceH(x, z);
  const dk = deckAt(x, z);
  if (dk && dk < y + 1) g = Math.max(g, dk + 0.13);
  for (const b of active) {
    const [a, c] = loc(b, x, z);
    if (Math.abs(a) > b.w / 2 + 1 || Math.abs(c) > b.d / 2 + 1) continue;
    const L = b.S.lift || 0;
    for (const f of b.E.fl)
      if (a >= f[0] && a <= f[1] && c >= f[2] && c <= f[3] && !(f.hr && a * a + c * c < f.hr * f.hr) && !(f.sq && a > f.sq[0] && a < f.sq[1] && c > f.sq[2] && c < f.sq[3])) {
        const h = f[6] === 1 ? f[4] + ((f[5] - f[4]) * (a - f[0])) / (f[1] - f[0]) : f[6] === 2 ? f[4] + ((f[5] - f[4]) * (c - f[2])) / (f[3] - f[2]) : f[4];
        if (h + L <= y + 0.56 && h + L > g) g = h + L;
      }
  }
  const t = treadAt(x, z, y);
  return t > g ? t : g;
}
function hitInside(o, r, y) {
  let hit = 0;
  for (const b of active) {
    let [a, c] = loc(b, o.x, o.z);
    if (Math.abs(a) > b.w / 2 + 2 || Math.abs(c) > b.d / 2 + 2) continue;
    const a0 = a,
      c0 = c,
      yw = y,
      L = b.S.lift || 0;
    y -= L;
    if (b.E.ring)
      for (const [R, y0, y1, gap] of b.E.ring) {
        const q = Math.hypot(a, c),
          t = Math.abs(Math.atan2(a, c));
        if (y + 1.4 > y0 && y + 0.02 < y1 && Math.abs(q - R) < r + 0.06 && !(gap && t < gap - 0.05)) {
          const k = (q > R ? R + r + 0.06 : R - r - 0.06) / q;
          a *= k;
          c *= k;
        }
      }
    for (const s of b.E.sol) {
      if (a < s[0] - r || a > s[1] + r || c < s[2] - r || c > s[3] + r || y + 0.5 >= s[5] || y + 1.6 <= s[4]) continue;
      const qx = Math.max(s[0], Math.min(s[1], a)),
        qz = Math.max(s[2], Math.min(s[3], c));
      let ex = a - qx,
        ez = c - qz,
        d = Math.hypot(ex, ez);
      if (d >= r) continue;
      if (d < 1e-5) {
        const L = a - s[0],
          Rr = s[1] - a,
          B = c - s[2],
          F = s[3] - c,
          m = Math.min(L, Rr, B, F);
        if (m === L) a = s[0] - r;
        else if (m === Rr) a = s[1] + r;
        else if (m === B) c = s[2] - r;
        else c = s[3] + r;
      } else {
        a = qx + (ex / d) * r;
        c = qz + (ez / d) * r;
      }
    }
    y = yw;
    const da = a - a0,
      dc = c - c0;
    if (da || dc) {
      hit = Math.max(hit, Math.hypot(da, dc));
      o.x += da * b.c + dc * b.s;
      o.z += -da * b.s + dc * b.c;
    }
  }
  return hit;
}
function camInside(x, y, z) {
  for (const b of active) {
    const [a, c] = loc(b, x, z);
    if (Math.abs(a) > b.w / 2 + 1 || Math.abs(c) > b.d / 2 + 1) continue;
    const e = 0.14,
      yl = y - (b.S.lift || 0);
    for (const L of [b.E.sol, b.E.cam])
      for (const s of L) if (s[5] - s[4] > 1.2 || L === b.E.cam) if (a > s[0] - e && a < s[1] + e && c > s[2] - e && c < s[3] + e && yl > s[4] - e && yl < s[5] + e) return true;
  }
  return false;
}
function indoors(x, z, y) {
  for (const b of active) {
    const [a, c] = loc(b, x, z);
    if (Math.abs(a) < b.w / 2 && Math.abs(c) < b.d / 2 && y < b.h + (b.S.lift || 0)) return b;
  }
  return null;
}
const surfaceH = (x, z) => {
  const s = surface(x, z);
  return (s === 1 ? 0.13 : s === 2 ? 0.09 : 0.04) + pitH(x, z);
};

// Interiors copied from the university's virtual tour panoramas:
// administration (entrance, reception, waiting area), museum, ICT centre, reading hall, sports complex.
function tourMaterials(inside, plain) {
  // Museum balustrade: iron scrolls carrying yellow stamped motifs in the adinkra manner, see-through between
  const rail = tex(
    canvas(1024, 160, (g, w, h) => {
      g.strokeStyle = '#3a2119';
      for (let i = 0; i < 8; i++) {
        const X = i * 128 + 64;
        g.lineWidth = 4;
        for (const r of [20, 34, 48, 62]) {
          g.beginPath();
          g.arc(X, 104, r, Math.PI, 0);
          g.stroke();
          g.beginPath();
          g.arc(X, 60, r * 0.85, 0, Math.PI);
          g.stroke();
        }
        g.fillStyle = '#eec51d';
        g.strokeStyle = '#eec51d';
        g.lineWidth = 9;
        g.save();
        g.translate(X, 84);
        const k = i % 4;
        if (k === 0) {
          for (let a = 0; a < 4; a++) {
            g.rotate(1.5708);
            g.fillRect(-5, -28, 10, 28);
            g.beginPath();
            g.arc(0, -25, 9, 0, 7);
            g.fill();
          }
        } else if (k === 1) {
          g.strokeRect(-20, -20, 40, 40);
          g.beginPath();
          g.arc(0, 0, 9, 0, 7);
          g.fill();
          for (const a of [-1, 1]) for (const b of [-1, 1]) g.fillRect(a * 26 - 6, b * 26 - 6, 12, 12);
        } else if (k === 2) {
          for (let a = 0; a < 8; a++) {
            g.rotate(0.7854);
            g.fillRect(-4, -28, 8, 24);
          }
        } else {
          for (const r of [9, 24]) {
            g.beginPath();
            g.arc(0, 0, r, 0, 7);
            g.stroke();
          }
        }
        g.restore();
        g.strokeStyle = '#3a2119';
      }
      g.fillStyle = '#3a2119';
      g.fillRect(0, 0, w, 10);
      g.fillRect(0, 148, w, 9);
    })
  );
  M.adRail = { mat: new THREE.MeshStandardMaterial({ map: rail, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.6 }), tile: [8, 1] };
  for (const [k, c, g] of [
    ['mYellow', 0xe2a93a, 0.2],
    ['mWall', 0xf0d9a0, 0.28],
    ['mint', 0x7fc0a2, 0.26],
    ['carrel', 0xb87b3c, 0.2],
    ['black', 0x17181b, 0.08],
    ['screen', 0x2a3644, 0.5],
    ['ceilO', 0xd2481a, 0.34],
    ['sofaO', 0xe05a1c, 0.22],
    ['wenge', 0x3a2018, 0.16],
    ['pad', 0x7a3f22, 0.18],
    ['iron', 0xd9dcdd, 0.22],
    ['chairG', 0x68822f, 0.2],
    ['tvG', 0x3f9a3a, 0.7],
    ['lime', 0x9db54a, 0.12],
    ['turf', 0x3f8f35, 0.1],
    ['violet', 0xb9a3c4, 0.35]
  ])
    plain(k, c, g);
}
