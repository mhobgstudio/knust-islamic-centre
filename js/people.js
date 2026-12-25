// One walking and one running stride, from motion capture: 24 samples of joint angles (radians) per cycle.
// The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.
const GAIT = {
  walk: {
    th: [
      -0.173, -0.34, -0.464, -0.541, -0.552, -0.568, -0.596, -0.587, -0.57, -0.527, -0.401, -0.281, -0.165, -0.086, -0.052, 0.024, 0.181, 0.295, 0.373, 0.457, 0.533, 0.4, 0.181,
      -0.014
    ],
    sh: [1.141, 1.157, 1.061, 0.848, 0.534, 0.303, 0.289, 0.377, 0.466, 0.526, 0.44, 0.35, 0.258, 0.227, 0.28, 0.253, 0.078, 0.0, -0.0, -0.0, -0.0, 0.368, 0.786, 1.042],
    ua: [
      -0.11, -0.024, 0.081, 0.192, 0.286, 0.361, 0.41, 0.449, 0.445, 0.405, 0.343, 0.244, 0.137, 0.015, -0.097, -0.21, -0.318, -0.396, -0.439, -0.425, -0.383, -0.306, -0.242,
      -0.183
    ],
    fa: [
      -0.497, -0.429, -0.361, -0.303, -0.234, -0.144, -0.095, -0.081, -0.068, -0.077, -0.114, -0.141, -0.205, -0.284, -0.387, -0.449, -0.518, -0.575, -0.63, -0.705, -0.751, -0.76,
      -0.704, -0.6
    ],
    th2: [
      -0.197, -0.12, -0.051, 0.053, 0.152, 0.281, 0.406, 0.478, 0.492, 0.319, 0.13, -0.042, -0.195, -0.328, -0.437, -0.503, -0.531, -0.581, -0.63, -0.597, -0.585, -0.544, -0.425,
      -0.304
    ],
    sh2: [0.445, 0.413, 0.394, 0.31, 0.236, 0.105, 0.0, 0.0, 0.087, 0.495, 0.861, 1.082, 1.184, 1.179, 1.085, 0.893, 0.625, 0.461, 0.456, 0.482, 0.579, 0.661, 0.601, 0.517],
    ua2: [
      0.185, 0.122, 0.074, 0.012, -0.052, -0.102, -0.142, -0.152, -0.117, -0.071, -0.034, -0.007, 0.042, 0.098, 0.171, 0.246, 0.306, 0.353, 0.393, 0.382, 0.338, 0.3, 0.271, 0.236
    ],
    fa2: [
      -0.305, -0.369, -0.48, -0.571, -0.635, -0.701, -0.737, -0.735, -0.734, -0.715, -0.664, -0.599, -0.563, -0.549, -0.564, -0.591, -0.58, -0.542, -0.509, -0.395, -0.266, -0.2,
      -0.212, -0.248
    ],
    to: [
      -0.069, -0.056, -0.045, -0.032, -0.03, -0.027, -0.031, -0.035, -0.032, -0.028, -0.022, -0.024, -0.034, -0.044, -0.042, -0.041, -0.045, -0.056, -0.062, -0.06, -0.069, -0.075,
      -0.068, -0.068
    ],
    bob: [
      0.014, 0.013, 0.009, 0.008, 0.002, -0.004, -0.012, -0.017, -0.014, -0.008, 0.004, 0.018, 0.026, 0.026, 0.018, 0.009, 0.001, -0.005, -0.014, -0.023, -0.024, -0.021, -0.01,
      0.003
    ]
  },
  run: {
    th: [
      0.109, -0.116, -0.309, -0.479, -0.585, -0.648, -0.729, -0.702, -0.64, -0.567, -0.493, -0.449, -0.428, -0.346, -0.223, -0.066, 0.091, 0.23, 0.473, 0.639, 0.566, 0.506, 0.392,
      0.259
    ],
    sh: [1.472, 1.718, 1.82, 1.809, 1.68, 1.474, 1.441, 1.118, 0.778, 0.518, 0.402, 0.454, 0.648, 0.72, 0.714, 0.638, 0.523, 0.404, 0.181, 0.0, 0.29, 0.558, 0.868, 1.19],
    ua: [0.356, 0.447, 0.53, 0.593, 0.65, 0.706, 0.794, 0.814, 0.805, 0.755, 0.68, 0.576, 0.436, 0.262, 0.101, 0.006, -0.053, -0.093, 0.135, 0.145, 0.165, 0.204, 0.257, 0.301],
    fa: [
      -1.454, -1.423, -1.418, -1.444, -1.47, -1.495, -1.783, -1.82, -1.853, -1.856, -1.857, -1.872, -1.898, -1.905, -1.91, -1.961, -2.032, -2.092, -1.795, -1.804, -1.775, -1.714,
      -1.63, -1.528
    ],
    th2: [
      -0.428, -0.346, -0.223, -0.066, 0.091, 0.23, 0.473, 0.639, 0.566, 0.506, 0.392, 0.259, 0.109, -0.116, -0.309, -0.479, -0.585, -0.648, -0.729, -0.702, -0.64, -0.567, -0.493,
      -0.449
    ],
    sh2: [0.648, 0.72, 0.714, 0.638, 0.523, 0.404, 0.181, 0.0, 0.29, 0.558, 0.868, 1.19, 1.472, 1.718, 1.82, 1.809, 1.68, 1.474, 1.441, 1.118, 0.778, 0.518, 0.402, 0.454],
    ua2: [0.436, 0.262, 0.101, 0.006, -0.053, -0.093, 0.135, 0.145, 0.165, 0.204, 0.257, 0.301, 0.356, 0.447, 0.53, 0.593, 0.65, 0.706, 0.794, 0.814, 0.805, 0.755, 0.68, 0.576],
    fa2: [
      -1.898, -1.905, -1.91, -1.961, -2.032, -2.092, -1.795, -1.804, -1.775, -1.714, -1.63, -1.528, -1.454, -1.423, -1.418, -1.444, -1.47, -1.495, -1.783, -1.82, -1.853, -1.856,
      -1.857, -1.872
    ],
    to: [0.197, 0.234, 0.243, 0.251, 0.251, 0.238, 0.22, 0.194, 0.198, 0.191, 0.195, 0.194, 0.197, 0.234, 0.243, 0.251, 0.251, 0.238, 0.22, 0.194, 0.198, 0.191, 0.195, 0.194],
    bob: [
      -0.023, -0.034, -0.034, -0.022, -0.001, 0.021, 0.01, 0.024, 0.028, 0.023, 0.013, -0.006, -0.023, -0.034, -0.034, -0.022, -0.001, 0.021, 0.01, 0.024, 0.028, 0.023, 0.013,
      -0.006
    ]
  }
};

// People and vehicles
const rigs = [];
const SKIN = [0x5a3a28, 0x6b4630, 0x4a2f20, 0x7a5138, 0x3d261a];

// People: one sculpted, softly jointed body drawn for everybody at once, with hand-painted skin and cloth in the manner of an early-2000s city game.
// Every person is a row in a small data texture: 11 joints (3 texels each), 6 colours, then flags.
const BONES = ['hip', 'torso', 'head', 'uaL', 'uaR', 'faL', 'faR', 'thL', 'thR', 'shL', 'shR'];
const REST = [
  [0, 0.92, 0],
  [0, 0.94, 0],
  [0, 1.66, 0],
  [0.198, 1.44, 0],
  [-0.198, 1.44, 0],
  [0.198, 1.16, 0],
  [-0.198, 1.16, 0],
  [0.1, 0.92, 0],
  [-0.1, 0.92, 0],
  [0.1, 0.49, 0],
  [-0.1, 0.49, 0]
];
const PW = 41;
const SLOTS = ['skin', 'shirt', 'legs', 'shoe', 'hair', 'bag'];
const [bHip, bTor, bHead, bUL, bUR, bFL, bFR, bTL, bTR, bSL, bSR] = BONES.map((_, i) => i);
const sst = (a, b, x) => {
  x = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
const gs = (x, y, cx, cy, sx, sy) => Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));

/* ---------- the painted atlas: colour in RGB, and in alpha how much the person's own colour tints it ---------- */
function paintPeople() {
  const W = 2048,
    H = 1024,
    mk = () => {
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      return c.getContext('2d', { willReadFrequently: true });
    },
    c = mk(),
    m = mk();
  m.fillStyle = '#fff';
  m.fillRect(0, 0, W, H);
  c.fillStyle = '#d8d4ce';
  c.fillRect(0, 0, W, H);
  let sd = 7;
  const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const box = (x, y, w, h, f) => {
    for (const g of [c, m]) {
      g.save();
      g.beginPath();
      g.rect(x, y, w, h);
      g.clip();
      g.translate(x, y);
    }
    f(w, h);
    for (const g of [c, m]) g.restore();
  };
  const blob = (g, x, y, rx, ry, col, a) => {
    g.save();
    g.translate(x, y);
    g.scale(1, ry / rx);
    const q = g.createRadialGradient(0, 0, 0, 0, 0, rx);
    q.addColorStop(0, `rgba(${col},${a})`);
    q.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = q;
    g.fillRect(-rx, -rx, rx * 2, rx * 2);
    g.restore();
  };
  const grain = (w, h, n, a, s = 2) => {
    for (let i = 0; i < n; i++) {
      c.fillStyle = R() < 0.5 ? `rgba(0,0,0,${a * R()})` : `rgba(255,255,255,${a * R()})`;
      c.fillRect(R() * w, R() * h, s + R() * s, s + R() * s);
    }
  };
  const line = (g, p, w, st) => {
    g.strokeStyle = st;
    g.lineWidth = w;
    g.lineCap = g.lineJoin = 'round';
    g.beginPath();
    p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])));
    g.stroke();
  };
  const fold = (x0, y0, x1, y1, w, a) => {
    const nx = y1 - y0,
      ny = x0 - x1,
      l = Math.hypot(nx, ny) || 1;
    c.save();
    c.filter = `blur(${w * 0.55}px)`;
    const mid = [(x0 + x1) / 2 + (nx / l) * w * 0.8, (y0 + y1) / 2 + (ny / l) * w * 0.8];
    line(c, [[x0, y0], mid, [x1, y1]], w, `rgba(20,16,20,${a})`);
    const o = w * 0.9;
    line(
      c,
      [
        [x0 + (nx / l) * o, y0 + (ny / l) * o],
        [mid[0] + (nx / l) * o, mid[1] + (ny / l) * o],
        [x1 + (nx / l) * o, y1 + (ny / l) * o]
      ],
      w * 0.7,
      `rgba(255,252,245,${a * 0.8})`
    );
    c.restore();
  };
  /* faces, painted in metres on the sculpted head */
  const F = (x, y) => {
    const b = Math.acos(Math.min(0.99, Math.max(-0.99, y / 0.122))),
      a = Math.asin(Math.min(0.99, Math.max(-0.99, x / (0.083 * Math.sin(b))))),
      t = Math.sign(a) * Math.pow(Math.abs(a) / Math.PI, 1 / 1.7);
    return [(t * 0.5 + 0.5) * 512, (b / Math.PI) * 512];
  };
  for (let k = 0; k < 3; k++)
    box(k * 512, 0, 512, 512, (w, h) => {
      c.fillStyle = '#e9dccf';
      c.fillRect(0, 0, w, h);
      const fem = k === 2,
        S = (x, y, rx, ry, col, a) => {
          const p = F(x, y),
            q = F(x + (x < 0 ? -rx : rx), y),
            r = F(x, y - ry);
          blob(c, p[0], p[1], Math.max(6, Math.abs(q[0] - p[0])), Math.max(5, Math.abs(r[1] - p[1])), col, a);
        };
      const poly = (pts, col, mask) => {
        for (const s of [-1, 1]) {
          for (const [g, f] of [
            [c, col],
            [m, mask]
          ]) {
            if (f == null) continue;
            g.fillStyle = f;
            g.beginPath();
            pts.forEach((p, i) => {
              const q = F(p[0] * s, p[1]);
              i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]);
            });
            g.closePath();
            g.fill();
          }
        }
      };
      // light and shade modelled into the skin
      S(0, 0.06, 0.05, 0.03, '255,240,222', 0.5);
      for (const s of [-1, 1]) {
        S(s * 0.043, -0.008, 0.022, 0.017, '255,232,210', 0.55);
        S(s * 0.031, 0.018, 0.024, 0.017, '30,10,4', 0.5);
        S(s * 0.05, -0.045, 0.022, 0.03, '50,20,8', 0.22);
        S(s * 0.012, -0.03, 0.006, 0.008, '40,14,6', 0.6);
        S(s * 0.07, 0.02, 0.016, 0.05, '50,20,10', 0.4);
        line(c, [F(s * 0.019, -0.03), F(s * 0.027, -0.043), F(s * 0.031, -0.055)], 5, 'rgba(50,18,8,.28)');
      }
      S(0, -0.008, 0.009, 0.03, '255,240,225', 0.6);
      S(0, -0.036, 0.018, 0.006, '30,8,2', 0.62);
      S(0, -0.069, 0.02, 0.006, '40,14,6', 0.5);
      S(0, -0.088, 0.017, 0.011, '255,232,212', 0.32);
      S(0, -0.115, 0.07, 0.022, '30,10,4', 0.55);
      for (const s of [-1, 1]) {
        const q = F(s * 0.0075, -0.034);
        blob(c, q[0], q[1], 7, 4, '15,4,2', 0.95);
      }
      // lips
      const lip = fem ? 'rgba(150,58,62,.85)' : 'rgba(120,66,56,.62)';
      poly(
        [
          [0, -0.0455],
          [0.006, -0.0435],
          [0.014, -0.0475],
          [0.0235, -0.053],
          [0.012, -0.0535],
          [0, -0.0535]
        ],
        lip,
        'rgba(200,200,200,1)'
      );
      poly(
        [
          [0, -0.054],
          [0.012, -0.054],
          [0.0225, -0.0535],
          [0.014, -0.0615],
          [0, -0.064]
        ],
        fem ? 'rgba(185,84,84,.9)' : 'rgba(168,100,86,.7)',
        'rgba(200,200,200,1)'
      );
      line(c, [F(-0.024, -0.0525), F(-0.01, -0.0545), F(0, -0.053), F(0.01, -0.0545), F(0.024, -0.0525)], 3.2, 'rgba(25,6,4,.9)');
      S(0, -0.059, 0.009, 0.003, '255,225,215', 0.45);
      // eyes
      poly(
        [
          [0.0185, 0.013],
          [0.024, 0.0195],
          [0.031, 0.0215],
          [0.039, 0.0185],
          [0.0445, 0.013],
          [0.038, 0.0095],
          [0.03, 0.0085],
          [0.023, 0.0095]
        ],
        '#cfc6bb',
        '#000'
      );
      for (const s of [-1, 1]) {
        const e = F(s * 0.0312, 0.0152),
          r = Math.abs(F(0.0312 + 0.0055, 0.0152)[0] - F(0.0312, 0.0152)[0]);
        for (const [g, col] of [
          [c, '#2b1810'],
          [m, '#000']
        ]) {
          g.fillStyle = col;
          g.beginPath();
          g.ellipse(e[0], e[1], r, r * 1.05, 0, 0, 7);
          g.fill();
        }
        c.fillStyle = '#090605';
        c.beginPath();
        c.arc(e[0], e[1], r * 0.5, 0, 7);
        c.fill();
        c.fillStyle = '#f4efe8';
        c.fillRect(e[0] - 4, e[1] - 5, 3, 3);
        line(
          c,
          [F(s * 0.0175, 0.0125), F(s * 0.024, 0.02), F(s * 0.031, 0.0222), F(s * 0.039, 0.0193), F(s * (fem ? 0.049 : 0.0455), fem ? 0.0165 : 0.0125)],
          fem ? 5.5 : 4,
          'rgba(14,6,4,.95)'
        );
        line(c, [F(s * 0.0445, 0.0125), F(s * 0.038, 0.0088), F(s * 0.03, 0.0078), F(s * 0.022, 0.009)], 2, 'rgba(40,14,8,.7)');
        line(c, [F(s * 0.021, 0.0245), F(s * 0.031, 0.0275), F(s * 0.042, 0.024)], 2.5, 'rgba(40,14,8,.45)');
        const br = fem
          ? [
              [0.016, 0.0325],
              [0.028, 0.039],
              [0.04, 0.0385],
              [0.05, 0.031]
            ]
          : [
              [0.0135, 0.031],
              [0.024, 0.0365],
              [0.038, 0.0375],
              [0.051, 0.0305]
            ];
        line(
          c,
          br.map(p => F(s * p[0], p[1])),
          fem ? 6 : 10,
          'rgba(18,10,7,.86)'
        );
      }
      // beard on the second face, faint stubble on the first
      if (k < 2) {
        const n = k ? 6500 : 1500;
        for (let i = 0; i < n; i++) {
          const x = (R() - 0.5) * 0.15,
            y = -0.115 + R() * 0.085,
            j = Math.abs(x);
          const on =
            (y < -0.066 && j < 0.022) ||
            (y < -0.041 && y > -0.047 && j < 0.027) ||
            (y < -0.047 && j > 0.024 && j < 0.03) ||
            y < -0.086 - (0.06 - j) * 0.15 ||
            (k === 0 && y < -0.07);
          if (!on || (j < 0.025 && y > -0.064 && y < -0.047)) continue;
          const p = F(x, y);
          c.fillStyle = `rgba(14,9,7,${k ? 0.42 : 0.2})`;
          c.fillRect(p[0], p[1], 2, 2 + R() * 2);
        }
      }
      grain(w, h, 1800, 0.05);
      c.fillStyle = 'rgba(16,10,8,.5)';
      c.filter = 'blur(9px)';
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(w, 0);
      for (let i = 24; i >= 0; i--) {
        const t = i / 12 - 1,
          a = Math.PI * Math.abs(t) ** 1.7;
        c.lineTo((t * 0.5 + 0.5) * w, (hairline(a) / Math.PI) * h + 3);
      }
      c.fill();
      c.filter = 'none';
    });
  /* shirts: plain tee, polo with placket, striped tee. u .5 is the middle of the chest */
  for (let k = 0; k < 3; k++)
    box(k * 512, 512, 512, 512, (w, h) => {
      c.fillStyle = '#dedad4';
      c.fillRect(0, 0, w, h);
      if (k === 2) {
        for (const [y, hh, col] of [
          [190, 34, '#f4f1ea'],
          [232, 12, '#1e2230'],
          [252, 34, '#f4f1ea']
        ]) {
          c.fillStyle = col;
          c.fillRect(0, y, w, hh);
          m.fillStyle = '#000';
          m.fillRect(0, y, w, hh);
        }
      }
      blob(c, 128, 200, 90, 300, '10,8,14', 0.3);
      blob(c, 384, 200, 90, 300, '10,8,14', 0.3);
      blob(c, 205, 200, 48, 40, '255,252,244', 0.5);
      blob(c, 307, 200, 48, 40, '255,252,244', 0.5);
      blob(c, 256, 262, 110, 26, '10,8,14', 0.26);
      blob(c, 256, 210, 9, 70, '10,8,14', 0.24);
      blob(c, 0, 160, 60, 70, '255,252,244', 0.25);
      blob(c, 512, 160, 60, 70, '255,252,244', 0.25);
      blob(c, 0, 300, 14, 200, '10,8,14', 0.22);
      blob(c, 512, 300, 14, 200, '10,8,14', 0.22);
      for (let i = 0; i < 17; i++) {
        const s = i % 2 ? 1 : -1,
          x = 256 + s * (20 + R() * 100),
          y = 285 + R() * 180;
        fold(x, y, x - s * (40 + R() * 50), y + 14 + R() * 36, 4 + R() * 5, 0.13 + R() * 0.12);
      }
      for (const s of [0, 512]) for (let i = 0; i < 6; i++) fold(s + (R() - 0.5) * 60, 290 + i * 34, s + (R() - 0.5) * 110, 310 + i * 34, 6, 0.16);
      fold(150, 120, 210, 170, 6, 0.2);
      fold(362, 120, 302, 170, 6, 0.2);
      c.fillStyle = 'rgba(0,0,0,.18)';
      c.fillRect(0, 488, w, 3);
      c.fillRect(0, 28, w, 26);
      c.fillStyle = 'rgba(255,255,255,.14)';
      c.fillRect(0, 26, w, 3);
      if (k === 1) {
        c.fillStyle = 'rgba(255,255,255,.22)';
        c.fillRect(0, 0, w, 64);
        c.fillStyle = 'rgba(0,0,0,.35)';
        c.fillRect(0, 62, w, 4);
        c.fillStyle = 'rgba(255,255,255,.14)';
        c.fillRect(247, 60, 18, 128);
        line(
          c,
          [
            [247, 60],
            [247, 188],
            [265, 188],
            [265, 60]
          ],
          2,
          'rgba(0,0,0,.4)'
        );
        for (const y of [90, 126, 162]) {
          c.fillStyle = m.fillStyle = '#f2efe8';
          c.beginPath();
          c.arc(256, y, 3.6, 0, 7);
          c.fill();
          m.fillStyle = '#000';
          m.beginPath();
          m.arc(256, y, 3.6, 0, 7);
          m.fill();
        }
      }
      grain(w, h, 5000, 0.05, 1);
    });
  /* arm skin, sleeve, hand, shoe, hair, bag */
  box(1536, 0, 256, 512, (w, h) => {
    c.fillStyle = '#e4d6c8';
    c.fillRect(0, 0, w, h);
    blob(c, 190, 130, 60, 110, '255,236,214', 0.55);
    blob(c, 60, 170, 50, 130, '30,10,4', 0.34);
    blob(c, 128, 175, 26, 70, '255,236,214', 0.35);
    blob(c, 128, 262, 70, 14, '30,10,4', 0.3);
    blob(c, 170, 350, 40, 90, '255,236,214', 0.4);
    blob(c, 80, 370, 24, 100, '30,10,4', 0.3);
    line(
      c,
      [
        [120, 300],
        [132, 380],
        [122, 480]
      ],
      4,
      'rgba(255,236,214,.22)'
    );
    grain(w, h, 1600, 0.05);
  });
  box(1792, 0, 256, 256, (w, h) => {
    c.fillStyle = '#dedad4';
    c.fillRect(0, 0, w, h);
    blob(c, 180, 70, 70, 60, '255,252,244', 0.45);
    blob(c, 60, 130, 50, 120, '10,8,14', 0.32);
    for (let i = 0; i < 9; i++) fold(R() * w, 60 + R() * 140, R() * w, 80 + R() * 150, 6, 0.15);
    c.fillStyle = 'rgba(0,0,0,.3)';
    c.fillRect(0, 224, w, 3);
    c.fillStyle = 'rgba(255,255,255,.16)';
    c.fillRect(0, 228, w, 28);
    grain(w, h, 1200, 0.05, 1);
  });
  box(1792, 256, 128, 128, (w, h) => {
    c.fillStyle = '#e0d0c0';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++)
      line(
        c,
        [
          [i * 16, 62],
          [i * 16, 128]
        ],
        4,
        'rgba(30,8,2,.5)'
      );
    c.fillStyle = 'rgba(30,8,2,.22)';
    for (const y of [58, 84]) c.fillRect(0, y, w, 5);
    blob(c, 96, 40, 30, 24, '255,232,210', 0.4);
  });
  box(1920, 256, 128, 128, (w, h) => {
    c.fillStyle = '#d6d2cc';
    c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(0,0,0,.35)';
    for (const x of [30, 74]) c.fillRect(x, 0, 2, h);
    c.fillStyle = m.fillStyle = '#efece4';
    for (let i = 0; i < 5; i++) c.fillRect(24, 38 + i * 9, 20, 3);
    /* sole */ c.fillRect(66, 0, 62, h);
    m.fillStyle = '#222';
    m.fillRect(66, 0, 62, h);
    c.fillStyle = 'rgba(0,0,0,.45)';
    c.fillRect(66, 0, 4, h);
    grain(w, h, 300, 0.08);
  });
  box(1792, 384, 128, 128, (w, h) => {
    c.fillStyle = '#b9b2ac';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const l = R() < 0.5;
      c.strokeStyle = l ? 'rgba(255,245,235,.5)' : 'rgba(0,0,0,.6)';
      c.lineWidth = 1;
      c.beginPath();
      c.arc(R() * w, R() * h, 1.6, 0, 4);
      c.stroke();
    }
  });
  box(1920, 384, 128, 128, (w, h) => {
    c.fillStyle = '#d4d0ca';
    c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(0,0,0,.3)';
    c.fillRect(0, 26, w, 3);
    c.fillRect(0, 70, w, 3);
    c.strokeStyle = 'rgba(0,0,0,.4)';
    c.lineWidth = 2;
    for (const x of [-22, 106]) c.strokeRect(x, 76, 44, 40);
    blob(c, 0, 20, 40, 20, '255,255,255', 0.4);
    blob(c, 128, 20, 40, 20, '255,255,255', 0.4);
    blob(c, 64, 64, 26, 80, '0,0,0', 0.4);
    grain(w, h, 700, 0.1, 1);
  });
  /* trousers and a bare leg, hip at the top and ankle at the bottom */
  box(1536, 512, 256, 512, (w, h) => {
    c.fillStyle = '#d2d0cf';
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) {
      c.fillStyle = `rgba(0,0,0,${0.03 + R() * 0.05})`;
      c.fillRect(0, y, w, 1);
    }
    blob(c, 128, 130, 56, 130, '255,255,255', 0.42);
    blob(c, 128, 262, 44, 34, '255,255,255', 0.4);
    blob(c, 128, 380, 40, 90, '255,255,255', 0.2);
    for (const x of [0, 256]) blob(c, x, 150, 60, 200, '8,8,18', 0.34);
    for (const x of [64, 192]) {
      line(
        c,
        [
          [x, 0],
          [x, 512]
        ],
        2,
        'rgba(0,0,0,.3)'
      );
      line(
        c,
        [
          [x + 4, 0],
          [x + 4, 512]
        ],
        1,
        'rgba(255,255,255,.2)'
      );
    }
    for (let i = 0; i < 6; i++) fold(70 + R() * 20, 8 + i * 12, 130 + R() * 40, 30 + i * 14, 6, 0.2);
    for (let i = 0; i < 6; i++) fold((R() - 0.2) * w, 235 + i * 12, (R() + 0.2) * w, 240 + i * 13, 6, 0.22);
    for (let i = 0; i < 10; i++) fold((R() - 0.2) * w, 400 + i * 10, (R() + 0.3) * w, 408 + i * 10, 7, 0.24);
    c.fillStyle = 'rgba(0,0,0,.3)';
    c.fillRect(0, 498, w, 3);
    grain(w, h, 3000, 0.07, 1);
  });
  box(1792, 512, 256, 512, (w, h) => {
    c.fillStyle = '#e4d6c8';
    c.fillRect(0, 0, w, h);
    blob(c, 128, 380, 24, 130, '255,236,214', 0.5);
    blob(c, 128, 262, 26, 24, '255,236,214', 0.4);
    blob(c, 128, 292, 40, 12, '30,10,4', 0.3);
    for (const x of [0, 256]) blob(c, x, 350, 60, 160, '30,10,4', 0.3);
    grain(w, h, 1500, 0.05);
  });
  const A = c.getImageData(0, 0, W, H).data,
    K = m.getImageData(0, 0, W, H).data,
    D = new Uint8Array(A);
  for (let i = 3; i < D.length; i += 4) D[i] = K[i - 3];
  const t = new THREE.DataTexture(D, W, H, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

// where hair stops, as an angle down from the crown, by angle round from the nose
function hairline(a) {
  const T = [
    [0, 0.93],
    [0.55, 0.9],
    [0.95, 1.0],
    [1.12, 1.5],
    [1.3, 1.62],
    [1.45, 1.3],
    [1.75, 1.32],
    [2.0, 1.85],
    [2.4, 1.98],
    [3.15, 2.02]
  ];
  for (let i = 1; i < T.length; i++)
    if (a <= T[i][0]) {
      const k = (a - T[i - 1][0]) / (T[i][0] - T[i - 1][0]);
      return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * k;
    }
  return 2.02;
}

/* ---------- the body ---------- */
function headAt(a, b, f) {
  let x = Math.sin(b) * Math.sin(a),
    y = Math.cos(b) * 0.122,
    z = Math.sin(b) * Math.cos(a),
    jaw = sst(-0.015, -0.112, y);
  x = Math.sign(x) * Math.pow(Math.abs(x), 0.9) * 0.083;
  z *= z > 0 ? 0.095 : 0.104;
  x *= 1 - (f ? 0.36 : 0.22) * jaw;
  z *= z < 0 ? 1 - 0.5 * jaw : 1 + 0.04 * jaw;
  const w = sst(0.01, 0.055, z);
  if (w > 0) {
    const X = Math.abs(x),
      n = f ? 0.8 : 1;
    z +=
      w *
      (0.02 * n * gs(x, y, 0, -0.022, 0.0125 * n, 0.013) +
        0.012 * gs(x, y, 0, -0.002, 0.009, 0.02) +
        0.006 * n * n * gs(X, y, 0.024, 0.034, 0.024, 0.009) -
        0.0095 * gs(X, y, 0.031, 0.015, 0.013, 0.0105) +
        0.004 * gs(X, y, 0.031, 0.015, 0.009, 0.006) +
        0.005 * gs(X, y, 0.044, -0.012, 0.016, 0.014) +
        0.0085 * gs(x, y, 0, -0.047, 0.019, 0.0055) +
        0.0085 * gs(x, y, 0, -0.059, 0.017, 0.0055) -
        0.003 * gs(x, y, 0, -0.0535, 0.02, 0.002) -
        0.005 * gs(x, y, 0, -0.071, 0.02, 0.006) +
        0.008 * n * gs(x, y, 0, -0.093, 0.018, 0.012) -
        0.005 * gs(X, y, 0.042, -0.045, 0.014, 0.017));
    x += Math.sign(x) * w * 0.0065 * n * gs(X, y, 0.012, -0.028, 0.007, 0.008);
  }
  return [x, y + 1.66, z + 0.012];
}
function bodyParts(f) {
  const P = [],
    AR = (x, y, w, h) => [x / 2048, y / 1024, w / 2048, h / 1024],
    arm = AR(1540, 4, 248, 504),
    leg = AR(1540, 516, 248, 504),
    q = (y, rx, zf, zb, o = {}) => ({ y, rx, zf, zb, cx: 0, cz: 0, a: 0, b: 0, w: 0, p: 1, ...o });
  const loft = (slot, uv, rings, o = {}) => P.push({ slot, uv, rings, seg: o.seg || 12, vis: o.vis || 0, bump: o.bump, ax: o.ax, v: o.v });
  const fw = f ? 0.9 : 1,
    T = { a: bTor, b: bTor };
  /* pelvis and shirt */
  loft(
    2,
    leg,
    [
      q(1.0, 0.15 * fw, 0.1, 0.1, { a: bHip, b: bHip }),
      q(0.93, f ? 0.16 : 0.155, 0.1, 0.115, { a: bHip, b: bHip }),
      q(0.86, f ? 0.168 : 0.155, 0.1, 0.118, { a: bHip, b: bHip }),
      q(0.8, 0.09, 0.07, 0.08, { a: bHip, b: bHip }),
      q(0.79, 0.01, 0.01, 0.01, { a: bHip, b: bHip })
    ],
    { seg: 16, v: [0, 0.1, 0.2, 0.25, 0.26] }
  );
  const S = f
    ? [
        [0.872, 0.196, 0.142, 0.16],
        [0.94, 0.188, 0.13, 0.142],
        [1.04, 0.146, 0.108, 0.102],
        [1.13, 0.14, 0.108, 0.096],
        [1.22, 0.152, 0.122, 0.1],
        [1.31, 0.166, 0.136, 0.106],
        [1.39, 0.176, 0.12, 0.108],
        [1.445, 0.178, 0.094, 0.1],
        [1.48, 0.15, 0.074, 0.086],
        [1.508, 0.092, 0.06, 0.068],
        [1.524, 0.062, 0.055, 0.062]
      ]
    : [
        [0.862, 0.196, 0.146, 0.156],
        [0.94, 0.187, 0.134, 0.142],
        [1.04, 0.165, 0.116, 0.108],
        [1.13, 0.168, 0.12, 0.108],
        [1.22, 0.182, 0.132, 0.116],
        [1.31, 0.196, 0.142, 0.126],
        [1.39, 0.203, 0.132, 0.126],
        [1.45, 0.2, 0.104, 0.11],
        [1.487, 0.172, 0.08, 0.094],
        [1.518, 0.105, 0.066, 0.078],
        [1.536, 0.068, 0.058, 0.064]
      ];
  loft(
    1,
    AR(4, 516, 504, 504),
    S.slice()
      .reverse()
      .map(([y, rx, zf, zb]) => q(y, rx, zf, zb, y < 0.97 ? { a: bHip, b: -1, w: 0.62 * (1 - sst(0.85, 1, y)), p: 0.9 } : { a: bHip, b: bTor, w: sst(0.96, 1.1, y), p: 0.9 })),
    {
      seg: 20,
      bump: (x, y, z, a) => {
        const X = Math.abs(x);
        return z > 0
          ? f
            ? 0.03 * gs(X, y, 0.068, 1.3, 0.05, 0.055)
            : 0.016 * gs(X, y, 0.08, 1.36, 0.055, 0.045) - 0.005 * gs(x, y, 0, 1.34, 0.02, 0.06)
          : 0.01 * gs(X, y, 0.085, 1.38, 0.05, 0.07) - 0.008 * gs(x, y, 0, 1.3, 0.025, 0.14);
      }
    }
  );
  loft(
    0,
    arm,
    [
      q(1.6, 0.05 * fw, 0.05, 0.05, { a: bHead, b: bHead, cz: -0.006 }),
      q(1.555, 0.054 * fw, 0.052, 0.054, { a: bTor, b: bHead, w: 0.6, cz: -0.008 }),
      q(1.51, 0.064 * fw, 0.054, 0.062, { ...T, cz: -0.006 }),
      q(1.47, 0.1, 0.06, 0.07, T)
    ],
    { v: [0.5, 0.55, 0.6, 0.65] }
  );
  /* arms */
  for (const s of [1, -1]) {
    const X = s * 0.198,
      U = s > 0 ? bUL : bUR,
      Fo = s > 0 ? bFL : bFR,
      k = f ? 0.8 : 1,
      r = (y, rx, zf, zb, w, cz = 0, cx = 0) => q(1.44 + y, rx * k, zf * k, zb * k, { cx: X + s * cx, cz, a: U, b: Fo, w });
    loft(
      0,
      arm,
      [
        r(0.03, 0.03, 0.03, 0.03, 0),
        r(0, 0.054, 0.056, 0.056, 0),
        r(-0.06, 0.056, 0.058, 0.058, 0),
        r(-0.13, 0.05, 0.06, 0.054, 0, 0.003),
        r(-0.2, 0.044, 0.052, 0.05, 0),
        r(-0.255, 0.04, 0.043, 0.046, 0.25),
        r(-0.29, 0.041, 0.044, 0.046, 0.75),
        r(-0.335, 0.046, 0.049, 0.046, 1, 0.003, 0.002),
        r(-0.4, 0.041, 0.043, 0.042, 1),
        r(-0.47, 0.031, 0.033, 0.033, 1),
        r(-0.53, 0.025, 0.029, 0.029, 1)
      ],
      { v: [0, 0.06, 0.16, 0.27, 0.38, 0.47, 0.52, 0.6, 0.72, 0.86, 1] }
    );
    loft(
      0,
      AR(1796, 258, 120, 124),
      [
        r(-0.525, 0.025, 0.029, 0.029, 1),
        r(-0.555, 0.022, 0.038, 0.034, 1, 0.002),
        r(-0.595, 0.021, 0.048, 0.042, 1, 0.004),
        r(-0.63, 0.02, 0.046, 0.04, 1, 0.008, -0.004),
        r(-0.665, 0.018, 0.038, 0.034, 1, 0.012, -0.012),
        r(-0.695, 0.014, 0.028, 0.026, 1, 0.014, -0.022),
        r(-0.7, 0.003, 0.01, 0.01, 1, 0.014, -0.024)
      ],
      { seg: 10 }
    );
    loft(
      0,
      arm,
      [
        r(-0.55, 0.013, 0.013, 0.013, 1, 0.03, -0.006),
        r(-0.585, 0.013, 0.014, 0.014, 1, 0.05, -0.012),
        r(-0.62, 0.011, 0.012, 0.012, 1, 0.057, -0.018),
        r(-0.645, 0.003, 0.004, 0.004, 1, 0.058, -0.02)
      ],
      { seg: 6, v: [0.9, 0.93, 0.96, 1] }
    );
    const sl = (y, rx, z, w, o = {}) => q(1.44 + y, rx * (f ? 0.86 : 1), z * (f ? 0.86 : 1), z * (f ? 0.86 : 1), { cx: X, a: bTor, b: U, w, ...o });
    loft(
      1,
      AR(1794, 2, 252, 252),
      [
        sl(0.046, 0.03, 0.04, 0.3, { cx: X - s * 0.055 }),
        sl(0.036, 0.056, 0.058, 0.6, { cx: X - s * 0.026 }),
        sl(0.004, 0.066, 0.069, 0.85, { cx: X - s * 0.003 }),
        sl(-0.045, 0.068, 0.072, 1),
        sl(-0.1, 0.066, 0.07, 1),
        sl(-0.165, 0.069, 0.072, 1, { cx: X + s * 0.003 }),
        sl(-0.168, 0.045, 0.048, 1)
      ],
      { v: [0, 0.12, 0.3, 0.5, 0.72, 1, 1] }
    );
  }
  /* legs */
  for (const s of [1, -1]) {
    const X = s * 0.1,
      H = s > 0 ? bTL : bTR,
      K = s > 0 ? bSL : bSR,
      k = f ? 0.76 : 1,
      r = (y, rx, zf, zb, w, o = {}) => q(0.92 + y, rx * k, zf * k, zb * k, { cx: X * (f ? 0.92 : 1), a: H, b: K, w, ...o });
    loft(
      2,
      leg,
      [
        r(0.05, 0.07, 0.09, 0.1, 0, { a: bHip, b: H, w: 0.4 }),
        r(-0.03, f ? 0.1 : 0.084, 0.1, 0.112, 0, { a: bHip, b: H, w: 0.75 }),
        r(-0.1, f ? 0.114 : 0.096, 0.108, 0.114, 0),
        r(-0.2, 0.089, 0.1, 0.1, 0),
        r(-0.31, 0.08, 0.088, 0.085, 0),
        r(-0.4, 0.074, 0.08, 0.074, 0.3),
        r(-0.45, 0.073, 0.078, 0.074, 0.7),
        r(-0.52, 0.072, 0.073, 0.08, 1),
        r(-0.61, 0.071, 0.07, 0.083, 1, { cz: -0.005 }),
        r(-0.71, 0.068, 0.068, 0.076, 1),
        r(-0.79, f ? 0.064 : 0.073, 0.074, 0.076, 1),
        r(-0.84, f ? 0.06 : 0.079, 0.086, 0.08, 1, { cz: 0.004 }),
        r(-0.842, 0.04, 0.045, 0.045, 1)
      ],
      { v: [0, 0.06, 0.12, 0.24, 0.37, 0.48, 0.53, 0.61, 0.72, 0.84, 0.93, 1, 1] }
    );
    const z = (z, rx, h, y = 0.0) => ({ ax: 'z', y: z, rx: rx * (f ? 0.86 : 1), zf: h, zb: 0.001, cx: X * (f ? 0.92 : 1), cz: y, a: K, b: K, w: 0, p: 0.72 });
    loft(
      3,
      AR(1922, 258, 124, 124),
      [
        z(-0.098, 0.02, 0.05),
        z(-0.092, 0.038, 0.078),
        z(-0.05, 0.043, 0.1),
        z(0.0, 0.044, 0.1),
        z(0.05, 0.047, 0.082),
        z(0.1, 0.052, 0.064),
        z(0.145, 0.049, 0.052),
        z(0.172, 0.036, 0.04),
        z(0.182, 0.012, 0.022)
      ],
      { ax: 'z', seg: 12 }
    );
    loft(
      0,
      arm,
      Array.from({ length: 5 }, (_, i) => {
        const t = (i / 4) * Math.PI;
        return q(1.665 + Math.cos(t) * 0.03, 0.009 * Math.sin(t) + 0.001, 0.017 * Math.sin(t) + 0.001, 0.015 * Math.sin(t) + 0.001, {
          cx: s * (f ? 0.08 : 0.083),
          cz: 0.004 - i * -0.002,
          a: bHead,
          b: bHead
        });
      }),
      { seg: 8, v: [0.3, 0.3, 0.3, 0.3, 0.3] }
    );
  }
  /* skirt, bag, straps, bun */
  loft(
    2,
    leg,
    [
      q(1.0, 0.15, 0.105, 0.108, { a: bHip, b: bHip }),
      q(0.9, 0.188, 0.128, 0.142, { a: bHip, b: bHip }),
      q(0.75, 0.208, 0.16, 0.165, { a: bHip, b: -1, w: 0.35 }),
      q(0.6, 0.226, 0.185, 0.185, { a: bHip, b: -1, w: 0.5 }),
      q(0.47, 0.238, 0.2, 0.2, { a: bHip, b: -1, w: 0.55 })
    ],
    { vis: 1, seg: 18, v: [0, 0.1, 0.24, 0.36, 0.49] }
  );
  const G = (y, rx, zf, zb, cz = -0.2) => q(y, rx, zf, zb, { ...T, cz, p: 0.6 });
  loft(
    5,
    AR(1922, 386, 124, 124),
    [
      G(1.475, 0.03, 0.01, 0.01, -0.18),
      G(1.465, 0.105, 0.045, 0.035, -0.175),
      G(1.42, 0.14, 0.075, 0.06, -0.185),
      G(1.3, 0.152, 0.08, 0.082, -0.19),
      G(1.17, 0.155, 0.08, 0.105, -0.19),
      G(1.05, 0.15, 0.075, 0.1, -0.19),
      G(1.02, 0.13, 0.05, 0.07, -0.185),
      G(1.018, 0.02, 0.01, 0.01, -0.185)
    ],
    { vis: 2, seg: 16 }
  );
  for (const s of [1, -1])
    loft(
      5,
      AR(1950, 420, 20, 20),
      [
        [0.098, 1.46, -0.125],
        [0.1, 1.497, -0.085],
        [0.102, 1.532, -0.02],
        [0.106, 1.516, 0.046],
        [0.11, 1.47, 0.1],
        [0.112, 1.38, f ? 0.158 : 0.148],
        [0.12, 1.28, f ? 0.16 : 0.142],
        [0.134, 1.19, 0.12],
        [0.158, 1.12, 0.076],
        [0.176, 1.08, -0.02],
        [0.14, 1.06, -0.12]
      ].map(([x, y, z], i) => q(y, 0.019, 0.006, 0.006, { ...T, cx: s * x * (f && i > 6 ? 0.9 : 1), cz: z, flat: 1 })),
      { vis: 2, seg: 6 }
    );
  loft(
    4,
    AR(1794, 386, 124, 124),
    Array.from({ length: 7 }, (_, i) => {
      const t = (i / 6) * Math.PI,
        r = 0.062 * Math.sin(t) + 0.001;
      return q(1.765 + Math.cos(t) * 0.055, r, r, r, { cz: -0.075, a: bHead, b: bHead });
    }),
    { vis: 3, seg: 12 }
  );
  return P;
}
function bodyGeo() {
  const out = { pos: [], nor: [], pf: [], nf: [], uv: [], s: [], b: [], idx: [] },
    both = [bodyParts(0), bodyParts(1)];
  let base = 0;
  const add = (M, N, pts, meta, idx, gridW, open) => {
    // pts: male and female positions on the same grid
    const nrm = pts.map(p => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p.flat(), 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const n = g.attributes.normal.array,
        R = n.length / 3 / gridW;
      for (let r = 0; r < R; r++) {
        const a = r * gridW * 3,
          b = a + (gridW - 1) * 3;
        let l = 0;
        const v = [0, 1, 2].map(k => n[a + k] + n[b + k]);
        l = Math.hypot(...v) || 1;
        for (let k = 0; k < 3; k++) n[a + k] = n[b + k] = v[k] / l;
      }
      return n;
    });
    pts[0].forEach((p, i) => {
      out.pos.push(...p);
      out.pf.push(...pts[1][i]);
      const m = meta[i];
      out.uv.push(m[0], m[1]);
      out.s.push(m[2], m[6]);
      out.b.push(m[3], m[4], m[5]);
    });
    out.nor.push(...nrm[0]);
    out.nf.push(...nrm[1]);
    for (const i of idx) out.idx.push(i + base);
    base += pts[0].length;
  };
  const grid = (rows, w, flip) => {
    const d = [];
    for (let r = 0; r < rows - 1; r++)
      for (let i = 0; i < w - 1; i++) {
        const a = r * w + i,
          b = a + 1,
          c = a + w,
          e = c + 1;
        flip ? d.push(a, b, c, b, e, c) : d.push(a, c, b, b, c, e);
      }
    return d;
  };
  both[0].forEach((p, k) => {
    const w = p.seg + 1,
      meta = [],
      pts = both.map((B, f) => {
        const q = B[k],
          o = [];
        let len = 0;
        q.rings.forEach((r, j) => {
          for (let i = 0; i < w; i++) {
            const t = i / p.seg,
              a = (t - 0.5) * 6.28318,
              sn = Math.sin(a),
              cs = Math.cos(a),
              X = Math.sign(sn) * Math.pow(Math.abs(sn), r.p) * r.rx,
              Z = Math.sign(cs) * Math.pow(Math.abs(cs), r.p) * (cs > 0 ? r.zf : r.zb);
            let P3 = r.ax === 'z' ? [r.cx + X, r.cz + (cs > 0 ? Z : 0) + 0.002, r.y] : [r.cx + X, r.y, r.cz + Z];
            if (r.flat) {
              const n = q.rings[Math.min(j + 1, q.rings.length - 1)],
                b = q.rings[Math.max(j - 1, 0)],
                ty = n.y - b.y,
                tz = n.cz - b.cz,
                l = Math.hypot(ty, tz);
              P3 = [r.cx + X, r.y + ((Z * -tz) / l) * -1, r.cz + ((Z * ty) / l) * -1];
            }
            if (q.bump) {
              const d = q.bump(P3[0], P3[1], P3[2], a);
              P3[2] += Math.sign(P3[2]) * d;
            }
            o.push(P3);
            if (!f) {
              const v = p.v ? p.v[j] : j / (p.rings.length - 1),
                b = r.b < 0 ? (X >= 0 ? bTL : bTR) : r.b;
              meta.push([
                p.uv[0] + (r.ax === 'z' ? Math.abs(t - 0.5) * 2 : t) * p.uv[2],
                p.uv[1] + v * p.uv[3],
                p.slot,
                r.a,
                b,
                r.b < 0 ? r.w * Math.min(1, Math.abs(X) / 0.06) : r.w,
                p.vis
              ]);
            }
          }
        });
        return o;
      });
    add(0, 0, pts, meta, grid(p.rings.length, w, p.rings[0].ax === 'z'), w);
  });
  // head and hair share one surface, so hair follows the skull
  for (const hair of [0, 1]) {
    const w = hair ? 25 : 33,
      h = hair ? 9 : 27,
      meta = [],
      pts = [0, 1].map(f => {
        const o = [];
        for (let j = 0; j < h; j++)
          for (let i = 0; i < w; i++) {
            const t = (i / (w - 1)) * 2 - 1,
              a = Math.PI * Math.sign(t) * Math.abs(t) ** (hair ? 1.2 : 1.7),
              e = j / (h - 1),
              b = hair ? 0.02 + (hairline(Math.abs(a)) - 0.02) * e : 0.02 + 3.1 * e,
              p = headAt(a, b, f);
            if (hair) {
              const d = (f ? 0.02 : 0.0095) * (1 - e ** 6) + 0.0012,
                l = Math.hypot(p[0], p[1] - 1.66, p[2]) || 1;
              p[0] += (p[0] / l) * d;
              p[1] += ((p[1] - 1.66) / l) * d;
              p[2] += (p[2] / l) * d;
            }
            o.push(p);
            if (!f)
              meta.push(
                hair
                  ? [(1794 + (i / (w - 1)) * 124) / 2048, (386 + e * 124) / 1024, 4, bHead, bHead, 0, 0]
                  : [((t * 0.5 + 0.5) * 510) / 2048 + 1 / 2048, (b / Math.PI) * 0.5, 6, bHead, bHead, 0, 0]
              );
          }
        return o;
      });
    add(0, 0, pts, meta, grid(h, w), w);
  }
  const g = new THREE.BufferGeometry(),
    A = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k));
  A('position', out.pos, 3);
  A('normal', out.nor, 3);
  A('pF', out.pf, 3);
  A('nF', out.nf, 3);
  A('uv', out.uv, 2);
  A('aS', out.s, 2);
  A('aB', out.b, 3);
  g.setIndex(out.idx);
  return g;
}

/* ---------- drawing them ---------- */
let crowd;
let NP = 0;
const VHEAD = `
uniform highp sampler2D uP; attribute vec3 pF, nF, aB; attribute vec2 aS; varying vec3 vTint;
mat4 bone(int i){ int r = gl_InstanceID; vec4 a = texelFetch(uP, ivec2(i*3, r), 0), b = texelFetch(uP, ivec2(i*3+1, r), 0), c = texelFetch(uP, ivec2(i*3+2, r), 0); return mat4(a.x,b.x,c.x,0., a.y,b.y,c.y,0., a.z,b.z,c.z,0., a.w,b.w,c.w,1.); }
mat4 skinM(){ return bone(int(aB.x)) * (1. - aB.z) + bone(int(aB.y)) * aB.z; }`;
const VPOS = `vec4 fl = texelFetch(uP, ivec2(40, gl_InstanceID), 0); vec3 transformed = mix(position, pF, fl.x); if (int(aS.x + .5) == 0 && abs(transformed.x) > .13 && transformed.y > 1.3 && transformed.y < 1.5) { float ax = sign(transformed.x) * .198; transformed.x = ax + (transformed.x - ax) * .7; transformed.z *= .7; transformed.y = min(transformed.y, 1.44); } if (fl.y > .5 && int(aS.x + .5) == 2 && aS.y < .5 && transformed.y < .7) { float cx = sign(transformed.x) * .092, k = mix(.66, .82, exp(-pow((transformed.y - .36) / .09, 2.))) * mix(.78, 1., smoothstep(.06, .3, transformed.y)); transformed.x = cx + (transformed.x - cx) * k; transformed.z *= k; } if (fl.y > .3 && fl.y < .5 && int(aS.x + .5) == 2 && aS.y < .5) { float cx = sign(transformed.x) * .1, k = transformed.y < .3 ? .72 : transformed.y < .36 ? 1.12 : 1.; transformed.x = cx + (transformed.x - cx) * k; transformed.z *= k; } if (int(aS.x + .5) == 4 && aS.y < .5) { vec3 hd = transformed - vec3(0., 1.67, -.01); transformed += normalize(hd) * texelFetch(uP, ivec2(39, gl_InstanceID), 0).z * (.35 + .65 * smoothstep(-.02, .1, hd.y)); } transformed = (skinM() * vec4(transformed, 1.)).xyz; { int v = int(aS.y); if ((v == 1 && fl.y < .5) || (v == 2 && fl.z < .5) || (v == 3 && fl.w < .5)) transformed = vec3(0., -90., 0.); }`;
function makeRig() {
  const o = p => {
      const g = new THREE.Object3D();
      p && p.add(g);
      return g;
    },
    R = { root: o() };
  R.hip = o(R.root);
  R.torso = o(R.hip);
  R.head = o(R.torso);
  for (const s of ['L', 'R']) {
    const k = s === 'L' ? 1 : -1;
    R['ua' + s] = o(R.torso);
    R['ua' + s].position.set(0.198 * k, 0.5, 0);
    R['fa' + s] = o(R['ua' + s]);
    R['fa' + s].position.y = -0.28;
    R['th' + s] = o(R.hip);
    R['th' + s].position.set(0.1 * k, 0, 0);
    R['sh' + s] = o(R['th' + s]);
    R['sh' + s].position.y = -0.43;
  }
  R.hip.position.y = 0.92;
  R.head.position.y = 0.72;
  R.torso.position.y = 0.02;
  R.off = rigs.length * 1.7;
  return R;
}
function initCrowd(scene, n) {
  NP = n;
  const data = new Float32Array(PW * n * 4),
    tex = new THREE.DataTexture(data, PW, n, THREE.RGBAFormat, THREE.FloatType);
  tex.needsUpdate = true;
  const patch = depth => s => {
    s.uniforms.uP = { value: tex };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + VHEAD).replace('#include <begin_vertex>', VPOS);
    if (depth) return;
    s.vertexShader = s.vertexShader
      .replace(
        '#include <uv_vertex>',
        `#include <uv_vertex>
      { vec4 w = texelFetch(uP, ivec2(39, gl_InstanceID), 0), k = texelFetch(uP, ivec2(40, gl_InstanceID), 0); int s = int(aS.x + .5); bool bare = s == 2 && aS.y < .5 && k.y > .3 && position.y < (k.y > .5 ? .78 : .3); vTint = texelFetch(uP, ivec2(33 + (s == 6 || bare ? 0 : s), gl_InstanceID), 0).rgb; if (s == 6) vMapUv.x += .25 * w.x; if (s == 1 && uv.x < .26) vMapUv.x += .25 * w.y; if (bare) vMapUv.x += .125; if (s == 3 && distance(vTint, texelFetch(uP, ivec2(33, gl_InstanceID), 0).rgb) < .004) vMapUv = vec2(1920. / 2048., 616. / 1024.); }`
      )
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = mat3(skinM()) * mix(normal, nF, texelFetch(uP, ivec2(40, gl_InstanceID), 0).x);');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTint;')
      .replace('#include <map_fragment>', 'vec4 pt = texture2D(map, vMapUv); diffuseColor.rgb *= pt.rgb * mix(vec3(1.), vTint * 1.12, pt.a);');
  };
  const mat = new THREE.MeshStandardMaterial({ map: paintPeople(), roughness: 0.92, side: THREE.DoubleSide }),
    dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
  mat.onBeforeCompile = patch(0);
  dm.onBeforeCompile = patch(1);
  const I = new THREE.InstancedMesh(bodyGeo(), mat, n),
    e = new THREE.Matrix4();
  for (let i = 0; i < n; i++) I.setMatrixAt(i, e);
  I.customDepthMaterial = dm;
  I.castShadow = true;
  I.frustumCulled = false;
  scene.add(I);
  crowd = { mesh: I, data, tex, master: new Float32Array(data.length), vis: new Uint8Array(n), n };
}
const tintCol = new THREE.Color();
function tint(i, slot, col) {
  tintCol.set(col);
  crowd.master.set([tintCol.r, tintCol.g, tintCol.b, 1], (i * PW + 33 + SLOTS.indexOf(slot)) * 4);
}
function dress(i, d) {
  for (const s of SLOTS) tint(i, s, d[s]);
  const o = (i * PW + 39) * 4;
  crowd.master.set(
    [
      d.fem ? 2 : d.face || 0,
      d.cut || 0,
      [0, -0.03, 0.05, 0][d.hs || 0],
      0,
      d.fem ? 1 : 0,
      d.fem && d.sk ? 1 : d.roll ? 0.4 : 0,
      d.hasBag ? 1 : 0,
      d.hs === 3 || (d.hs === undefined && d.fem && d.bun) ? 1 : 0
    ],
    o
  );
  rigs[i] = Object.assign(makeRig(), { d });
  rigs[i].root.scale.setScalar(d.h || 1);
}

// ph: stride phase, v: speed m/s, pose: 0 normal, 1 sitting (driving), 2 in the air. Limb angles come from captured motion (motion.js)
const strideRate = v => 6.2832 / (1.59 + Math.min(1, Math.max(0, (v - 2) / 1.6)) * (1.04 + Math.max(0, v - 3.6) * 0.3));
function gait(k, ph, run) {
  const f = ((((ph / 6.28318) % 1) + 1) % 1) * 24,
    i = Math.floor(f),
    t = f - i,
    j = (i + 1) % 24,
    w = GAIT.walk[k],
    r = GAIT.run[k],
    a = w[i % 24] * (1 - t) + w[j] * t;
  return run <= 0 ? a : a * (1 - run) + (r[i % 24] * (1 - t) + r[j] * t) * run;
}
const sjE = new THREE.Euler();
const sjQ = new THREE.Quaternion();
function sajda(R, k, n) {
  // arms in the prostration: palms on the floor beside the head, elbows raised and away from the sides
  const u = R['ua' + k],
    dn = sY.set(0, -1, 0);
  sjQ.setFromEuler(sjE.set(R.hip.rotation.x + R.torso.rotation.x, 0, 0)).invert();
  u.quaternion.setFromUnitVectors(
    dn,
    sD
      .set(0.62 * n, 0.5, 0.45)
      .normalize()
      .applyQuaternion(sjQ)
  );
  R['fa' + k].quaternion.setFromUnitVectors(
    dn,
    sD
      .set(-0.12 * n, -0.92, 0.42)
      .normalize()
      .applyQuaternion(sjQ)
      .applyQuaternion(sQ.copy(u.quaternion).invert())
  );
}
function poseRig(R, x, y, z, yaw, ph, v, pose = 0) {
  R.pose = pose;
  const run = Math.min(1, Math.max(0, (v - 2) / 1.6)),
    m = Math.min(1, v / 1.1),
    s = Math.sin(ph),
    t = performance.now() / 1000 + R.off,
    br = Math.sin(t * 1.7),
    sway = Math.sin(t * 0.55) * (1 - m),
    i = 1 - m,
    w = m * (1 - run * 0.5);
  R.root.position.set(x, y + (gait('bob', ph, run) - 0.015) * m - 0.006 * i, z);
  R.root.rotation.y = yaw;
  R.torso.rotation.set((gait('to', ph, run) + 0.05) * m + 0.02 + br * 0.008 * i, s * 0.13 * m + sway * 0.05, Math.cos(ph) * 0.035 * w - sway * 0.025);
  R.head.rotation.set(-run * 0.16 - 0.02, -s * 0.1 * m + Math.sin(t * 0.31) * 0.22 * i, 0);
  R.hip.rotation.set(0, -s * 0.08 * m, sway * 0.02 - Math.cos(ph) * 0.03 * w);
  R.hip.position.x = sway * 0.015;
  if (pose === 3) {
    const a = t * (v > 0.4 ? 4.2 : 2.1),
      f = v > 0.4 ? 1 : 0;
    R.root.position.y = y;
    R.hip.position.y = 0.92;
    R.torso.rotation.set(0.1 + f * 0.85, 0, 0);
    R.head.rotation.set(-0.1 - f * 0.7, 0, 0);
    for (const [k, n] of [
      ['L', 1],
      ['R', -1]
    ]) {
      const p = a + (n > 0 ? 0 : 3.14);
      R['ua' + k].rotation.set(f ? -1.6 + Math.sin(p) * 1.2 : -0.9 + Math.sin(a) * 0.2, 0, n * (f ? 0.2 : 0.9 + Math.cos(a) * 0.35));
      R['fa' + k].rotation.set(-0.5 - f * 0.3 * (1 + Math.cos(p)), 0, 0);
      R['th' + k].rotation.set(f * 0.5 + Math.sin(p * 1.6) * 0.35, 0, 0.08 * n);
      R['sh' + k].rotation.x = 0.4 + Math.cos(p * 1.6) * 0.3;
    }
    return;
  }
  if (pose === 4 || pose === 5) {
    // cross-legged on the floor; 4 reads aloud from a book and rocks, 5 sits still
    const k0 = pose === 4 ? Math.sin(t * 1.5) * 0.055 : Math.sin(t * 0.6) * 0.012;
    R.root.position.y = y;
    R.hip.position.set(0, 0.125, 0);
    R.hip.rotation.set(0, 0, 0);
    R.torso.rotation.set(0.13 + k0, 0, 0);
    R.head.rotation.set(pose === 4 ? 0.34 : 0.12, Math.sin(t * 0.31) * (pose === 4 ? 0.04 : 0.12), 0);
    for (const [k, n] of [
      ['L', 1],
      ['R', -1]
    ]) {
      seatLeg(R['th' + k], R['sh' + k], [0.74 * n, -0.02, 0.67], [-0.93 * n, -0.05, n > 0 ? 0.16 : -0.02]);
      R['ua' + k].rotation.set(-0.62, 0, 0.2 * n);
      R['fa' + k].rotation.set(-0.95, 0, -0.5 * n);
    }
    return;
  }
  if (pose === 6 || pose === 7) {
    // 6 prostration: knees, hands and forehead on the mat; 7 squatting on the heels of the feet
    const q = pose === 6,
      b2 = Math.sin(t * 0.9) * 0.008;
    R.root.position.y = y;
    R.hip.rotation.set(q ? 0.82 : 0, 0, 0);
    R.hip.position.set(0, q ? 0.5 : 0.34, q ? -0.12 : -0.14);
    R.torso.rotation.set((q ? 1.3 : 0.62) + b2, 0, 0);
    R.head.rotation.set(q ? 0.3 : -0.1, 0, 0);
    for (const [k, n] of [
      ['L', 1],
      ['R', -1]
    ]) {
      R['th' + k].rotation.set(q ? -1.06 : -1.95, 0, (q ? 0.08 : 0.2) * n);
      R['sh' + k].rotation.set(q ? 1.8 : 2.28, 0, 0);
      R['ua' + k].rotation.set(-1.0, 0, 0.1 * n);
      R['fa' + k].rotation.set(-0.5, 0, -0.25 * n);
      if (q) sajda(R, k, n);
    }
    return;
  }
  if (pose === 11 || pose === 12) return prayPose(R, y, pose, t); // bowing and sitting in prayer, see prayer.js
  if (pose === 10) {
    R.root.position.y = y;
    return wuduPose(R);
  } // washing at a tap, see wudu.js
  if (pose === 8) {
    // Qiyam: standing still in prayer, right hand over the left on the chest, eyes on the place of prostration
    const b3 = Math.sin(t * 1.3) * 0.006;
    R.root.position.y = y;
    R.hip.position.set(0, 0.92, 0);
    R.hip.rotation.set(0, 0, 0);
    R.torso.rotation.set(0.02 + b3, 0, 0);
    R.head.rotation.set(0.44, 0, 0);
    for (const [k, n] of [
      ['L', 1],
      ['R', -1]
    ]) {
      const u = R['ua' + k];
      R['th' + k].rotation.set(-0.02, 0, 0.06 * n);
      R['sh' + k].rotation.set(0.03, 0, 0);
      u.rotation.set(n > 0 ? -0.12 : -0.2, 0, 0.2 * n);
      sD.set(-0.21 * n, n > 0 ? 0.06 : 0.09, n > 0 ? 0.11 : 0.15)
        .normalize()
        .applyQuaternion(sQ.copy(u.quaternion).invert());
      R['fa' + k].quaternion.setFromUnitVectors(sY.set(0, -1, 0), sD);
    }
    return;
  }
  for (const k of ['L', 'R']) R['sh' + k].rotation.set(R['sh' + k].rotation.x, 0, 0);
  if (pose === 1 || pose === 9) {
    R.hip.rotation.set(0, 0, 0);
    for (const k of ['L', 'R']) {
      R['th' + k].rotation.set(-1.5, 0, 0);
      R['sh' + k].rotation.x = 1.4;
      R['ua' + k].rotation.set(pose === 9 ? -0.42 : -1.1, 0, 0);
      R['fa' + k].rotation.x = pose === 9 ? -0.95 : -0.4;
    }
    R.hip.position.y = 0.5;
  } // 1: hands on the wheel, 9: hands on the knees
  else {
    R.hip.position.y = 0.92;
    for (const [k, q, n] of [
      ['L', '', 1],
      ['R', '2', -1]
    ]) {
      R['th' + k].rotation.set(pose === 2 ? (n > 0 ? -0.9 : 0.2) : gait('th' + q, ph, run) * m - 0.04 * i, 0.12 * n * i, 0.055 * n * i - sway * 0.02);
      R['sh' + k].rotation.x = pose === 2 ? 0.8 : Math.max(0.05, gait('sh' + q, ph, run) * m);
      R['ua' + k].rotation.set(gait('ua' + q, ph, run) * m + 0.06 * i, 0, (0.13 + br * 0.008 * i) * n);
      R['fa' + k].rotation.set(Math.min(-0.24, gait('fa' + q, ph, run) * m), 0, -0.06 * n);
    }
  }
}
const sM = new THREE.Matrix4();
const sX = new THREE.Vector3();
const sY = new THREE.Vector3();
const sZ = new THREE.Vector3();
const sD = new THREE.Vector3();
const sS = new THREE.Vector3();
const sQ = new THREE.Quaternion();
function seatLeg(th, sh, d, s) {
  // point the thigh along d and the shin along s (both in the hips' frame), bending only at the knee
  sD.set(...d).normalize();
  sS.set(...s).normalize();
  const c = sD.dot(sS),
    a = Math.acos(Math.max(-1, Math.min(1, c)));
  sZ.copy(sD)
    .multiplyScalar(c)
    .sub(sS)
    .divideScalar(Math.sin(a) || 1);
  sY.copy(sD).negate();
  sX.crossVectors(sY, sZ);
  th.quaternion.setFromRotationMatrix(sM.makeBasis(sX, sY, sZ));
  sh.rotation.set(a, 0, 0);
}
function commitRig(i) {
  const R = rigs[i],
    D = crowd.master;
  if (!(crowd.vis[i] = R.root.position.y > -20 ? 1 : 0)) return;
  R.root.updateMatrixWorld(true);
  let o = i * PW * 4;
  for (let b = 0; b < 11; b++) {
    const e = R[BONES[b]].matrixWorld.elements,
      [x, y, z] = REST[b];
    for (let k = 0; k < 3; k++) {
      const p = e[k],
        q = e[4 + k],
        r = e[8 + k];
      D[o++] = p;
      D[o++] = q;
      D[o++] = r;
      D[o++] = e[12 + k] - p * x - q * y - r * z;
    }
  }
}
function flushCrowd() {
  robeTick();
  let k = 0;
  const L = PW * 4;
  for (let i = 0; i < crowd.n; i++)
    if (crowd.vis[i]) {
      crowd.data.set(crowd.master.subarray(i * L, i * L + L), k * L);
      k++;
    }
  crowd.mesh.count = k;
  crowd.tex.needsUpdate = true;
}
