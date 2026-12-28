'use strict';
/* VR: the game through a headset (WebXR). Both games use this file; vrInit(e) gets what it needs from the game.
   The page cannot be seen inside a headset, so its menus, talks and messages are painted onto panels in the world and a pointer presses the real buttons.
   The player's head is VR.cam inside VR.rig. The game's own camera follows the head, so everything that asks for its place (sounds, distances, trees) goes on working. */
const VR = {
  on: false,
  ok: null,
  rig: null,
  cam: null,
  rot: 0,
  n: new THREE.Vector3(),
  h: new THREE.Vector3(),
  hq: new THREE.Quaternion(),
  wait: 0,
  raf: [],
  hands: [],
  fov: 100,
  lev: 0,
  pics: {}
};
const VR_UP = new THREE.Vector3(0, 1, 0),
  vrA = new THREE.Vector3(),
  vrB = new THREE.Vector3(),
  vrQ = new THREE.Quaternion(),
  vrM = new THREE.Matrix4();
const vrFlat = (o, more) => {
  const m = new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false, ...o, ...more });
  m.defines = { ...m.defines, NO_HILL: '' };
  return m;
};
const vrYaw = q => {
  vrB.set(0, 0, -1).applyQuaternion(q);
  return Math.abs(vrB.y) > 0.97 ? null : Math.atan2(vrB.x, vrB.z);
}; // null: looking straight up or down
const vrTurn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

/* ---------- the page as a picture ---------- */
const VR_PRESS = 'button, a, select, input, canvas#big, [role=button], label:has(input[type=checkbox])';
function vrPaint(x, root, ox, oy, hits) {
  // paints what is visible of root so that its corner lies at ox, oy; hits: what can be pressed, topmost last
  const R0 = root.getBoundingClientRect(),
    dx = ox - R0.left,
    dy = oy - R0.top,
    box = r => [r.left + dx, r.top + dy, r.width, r.height];
  const cut = (a, b) => {
    const l = Math.max(a[0], b[0]),
      t = Math.max(a[1], b[1]);
    return [l, t, Math.min(a[0] + a[2], b[0] + b[2]) - l, Math.min(a[1] + a[3], b[1] + b[3]) - t];
  };
  const clear = c => !c || c === 'transparent' || /,\s*0\)$/.test(c);
  const words = (n, cs, z) => {
    // one text, line by line, where the browser has put it
    const s = n.data;
    if (!s.trim()) return;
    const g = document.createRange();
    g.selectNodeContents(n);
    const rc = g.getClientRects();
    if (!rc.length) return;
    x.font = `${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize) * z}px ${cs.fontFamily}`;
    x.fillStyle = cs.color;
    x.textBaseline = 'middle';
    x.textAlign = 'left';
    x.direction = cs.direction;
    if ('letterSpacing' in x) x.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
    const up = t => (cs.textTransform === 'uppercase' ? t.toUpperCase() : t),
      put = (t, l, y, w) => {
        t = up(t.replace(/\s+/g, ' '));
        const m = x.measureText(t).width;
        x.fillText(t, l + dx, y + dy, m > w + 1 ? w + 1 : undefined);
      };
    const lines = new Set([...rc].map(r => Math.round(r.top)));
    if (lines.size === 1) return put(s.trim(), Math.min(...[...rc].map(r => r.left)), rc[0].top + rc[0].height / 2, rc.length === 1 ? rc[0].width : 1e4);
    let line = null;
    const done = () => line && put(line.t.trim(), line.l, line.y, line.r - line.l + 6);
    for (const m of s.matchAll(/\S+\s*/g)) {
      g.setStart(n, m.index);
      g.setEnd(n, m.index + m[0].trimEnd().length);
      const r = g.getBoundingClientRect();
      if (!r.width) continue;
      if (line && Math.abs(r.top - line.top) < r.height * 0.6) {
        line.t += m[0];
        line.l = Math.min(line.l, r.left);
        line.r = Math.max(line.r, r.right);
      } else {
        done();
        line = { t: m[0], l: r.left, r: r.right, top: r.top, y: r.top + r.height / 2 };
      }
    }
    done();
  };
  const walk = (e, clip) => {
    const cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden' || (cs.opacity === '0' && e !== root)) return;
    const r = box(e.getBoundingClientRect()),
      see = cut(clip, r),
      z = e.currentCSSZoom || 1;
    const shut = cs.overflowX !== 'visible' || cs.overflowY !== 'visible';
    if (
      cs.display !== 'contents' &&
      (see[2] <= 0 || see[3] <= 0) &&
      (shut || cs.position !== 'static' || (r[3] > 0 && r[2] > 0 && (r[1] > clip[1] + clip[3] + 40 || r[1] + r[3] < clip[1] - 40)))
    )
      return;
    x.save();
    x.globalAlpha *= +cs.opacity;
    const rad = Math.min(parseFloat(cs.borderTopLeftRadius) * (cs.borderTopLeftRadius.endsWith('%') ? Math.min(r[2], r[3]) / 100 : 1) || 0, r[2] / 2, r[3] / 2),
      shape = () => {
        x.beginPath();
        x.roundRect(...r, rad);
      };
    if (!clear(cs.backgroundColor)) {
      shape();
      x.fillStyle = cs.backgroundColor;
      x.fill();
    }
    const pic = /^url\("([^"]+)"\)$/.exec(cs.backgroundImage);
    if (pic) {
      const im = (VR.pics[pic[1]] ||= Object.assign(new Image(), {
        src: pic[1],
        onload: () => {
          VR.dirty = 3;
        }
      }));
      if (im.complete && im.naturalWidth) {
        const px = (v, all) => (v.endsWith('%') ? (parseFloat(v) / 100) * all : parseFloat(v)),
          [sw, sh] = cs.backgroundSize.split(' '),
          k = im.naturalHeight / im.naturalWidth;
        let w = px(sw, r[2]) * (sw.endsWith('%') ? 1 : z),
          h = sh ? px(sh, r[3]) * (sh.endsWith('%') ? 1 : z) : NaN;
        if (!(w > 0)) w = h > 0 ? h / k : im.naturalWidth;
        if (!(h > 0)) h = w * k;
        const at = (v, box, len) => (v.endsWith('%') ? (parseFloat(v) / 100) * (box - len) : (parseFloat(v) || 0) * z);
        x.save();
        shape();
        x.clip();
        x.drawImage(im, r[0] + at(cs.backgroundPositionX, r[2], w), r[1] + at(cs.backgroundPositionY, r[3], h), w, h);
        x.restore();
      }
    }
    const bw = parseFloat(cs.borderTopWidth) || 0;
    if (bw && cs.borderTopStyle !== 'none' && !clear(cs.borderTopColor)) {
      shape();
      x.lineWidth = bw;
      x.strokeStyle = cs.borderTopColor;
      x.stroke();
    }
    const T = e.tagName;
    if (hits && e.matches(VR_PRESS) && !e.disabled && see[2] > 0 && see[3] > 0) hits.push({ e, r: see });
    if (T === 'IMG' || T === 'CANVAS') {
      try {
        if (T === 'CANVAS' ? e.width : e.complete && e.naturalWidth) {
          if (rad) {
            shape();
            x.clip();
          }
          x.drawImage(e, ...r);
        }
      } catch (_) {}
    } else if (T === 'INPUT' || T === 'TEXTAREA' || T === 'SELECT') {
      const c = [r[0] + r[2] / 2, r[1] + r[3] / 2];
      if (e.type === 'checkbox' || e.type === 'radio') {
        x.fillStyle = '#fff';
        x.fillRect(...r);
        if (e.checked) {
          x.fillStyle = '#0f4a2f';
          x.fillRect(r[0] + 3, r[1] + 3, r[2] - 6, r[3] - 6);
        }
      } else if (e.type === 'range') {
        x.fillStyle = 'rgba(255,255,255,.4)';
        x.fillRect(r[0], c[1] - 2, r[2], 4);
        const p = (e.value - (e.min || 0)) / ((e.max || 100) - (e.min || 0));
        x.fillStyle = '#f5c518';
        x.beginPath();
        x.arc(r[0] + p * r[2], c[1], 9, 0, 7);
        x.fill();
      } else {
        const t = T === 'SELECT' ? (e.selectedOptions[0]?.text || '') + '  ▾' : e.value || e.placeholder || '';
        x.beginPath();
        x.rect(...r);
        x.clip();
        x.font = `${cs.fontWeight} ${parseFloat(cs.fontSize) * z}px ${cs.fontFamily}`;
        x.fillStyle = cs.color;
        x.globalAlpha *= T !== 'SELECT' && !e.value ? 0.6 : 1;
        x.textBaseline = 'middle';
        x.textAlign = 'left';
        x.fillText(t, r[0] + (parseFloat(cs.paddingLeft) || 6), c[1]);
        if (document.activeElement === e) {
          x.globalAlpha = 1;
          x.strokeStyle = '#f5c518';
          x.lineWidth = 3;
          x.strokeRect(...r);
        }
      }
    } else if (T !== 'SVG' && T !== 'svg' && T !== 'IFRAME') {
      let c = clip;
      if (shut) {
        c = see;
        x.beginPath();
        x.rect(...c);
        x.clip();
      }
      for (const n of e.childNodes)
        if (n.nodeType === 3) words(n, cs, z);
        else if (n.nodeType === 1) walk(n, c);
    }
    x.restore();
  };
  walk(root, [ox, oy, R0.width, R0.height]);
}

/* ---------- panels ---------- */
function vrPanel(w, h, order) {
  // a sheet of glass in the world, w and h in pixels of the page
  const c = document.createElement('canvas'),
    k = 1.4;
  c.width = w * k;
  c.height = h * k;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = false;
  t.minFilter = THREE.LinearFilter;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), vrFlat({ map: t }));
  m.renderOrder = order;
  m.frustumCulled = false;
  m.visible = false;
  return {
    c,
    k,
    w,
    h,
    t,
    m,
    x: c.getContext('2d'),
    hits: [],
    start() {
      this.x.setTransform(k, 0, 0, k, 0, 0);
      this.x.clearRect(0, 0, w, h);
      this.hits = [];
    },
    size(q, W, H) {
      this.uw = W;
      this.uh = H;
      m.scale.set(W * q, H * q, 1);
      t.repeat.set(W / w, H / h);
      t.offset.set(0, 1 - H / h);
      t.needsUpdate = true;
    }
  };
}
const VR_ROWS = '#adhan #toast #gm #task #navbox #pray #wudu #verse #khutbah #say #caps #log #speed #prompt';
function vrLook() {
  // paints again what has changed, a few times a second at most
  VR.map.visible = !VR.sheet;
  const e = VR.e,
    now = performance.now(),
    sheet = document.querySelector('.sheet:not([hidden])') || document.querySelector('#dlg:not([hidden])'),
    big = VR.big,
    hud = VR.hud,
    bar = VR.bar;
  if (sheet !== VR.sheet) {
    VR.sheet = sheet;
    big.m.visible = false;
    VR.dirty = 3;
    VR.at = 0;
    if (sheet) {
      const y = vrYaw(vrQ.copy(VR.hq)) ?? 0;
      VR.place(big.m, y, sheet.id === 'dlg' ? 1.25 : 1.75, sheet.id === 'dlg' ? -0.22 : 0);
    }
  }
  if (sheet) {
    // a menu can be moved out of the way by turning far from it
    if ((VR.dirty & 1 || now - VR.at > 1000) && now - VR.at > 120) {
      VR.at = now;
      VR.dirty &= ~1;
      const r = sheet.getBoundingClientRect(),
        W = Math.min(big.w, r.width),
        H = Math.min(big.h, r.height);
      if (W && H) {
        big.start();
        const x = big.x;
        x.fillStyle = '#0a3221';
        x.beginPath();
        x.roundRect(0, 0, W, H, 16);
        x.fill();
        x.save();
        x.clip();
        vrPaint(x, sheet, 0, 0, big.hits);
        x.restore();
        big.size(sheet.id === 'dlg' ? 0.00145 : 0.00175, W, H);
        big.m.visible = true;
      }
    }
  }
  if ((VR.dirty & 2 || now - VR.at2 > 700) && now - VR.at2 > 160) {
    VR.at2 = now;
    VR.dirty &= ~2;
    hud.start();
    let y = 6,
      wide = 40;
    const l = [];
    if (!sheet || sheet.id === 'dlg')
      for (const s of VR_ROWS.split(' ')) {
        const q = document.querySelector(s);
        if (!q || q.hidden || (s === '#prompt' && sheet) || (s === '#toast' && !q.classList.contains('on')) || (s === '#log' && !q.children.length)) continue;
        const r = q.getBoundingClientRect();
        if (r.width > 4 && r.height > 4 && q.textContent.trim()) l.push([q, r]);
      }
    let all = 0;
    for (const [, r] of l) all += r.height + 10;
    const drop = all > hud.h - 12 ? l.findIndex((_, i) => l.slice(i).reduce((a, q) => a + q[1].height + 10, 0) <= hud.h - 12) : 0; // too much to say: the last rows matter most
    for (const [q, r] of l.slice(Math.max(0, drop))) {
      const X = Math.max(0, (hud.w - r.width) / 2);
      if (/^(speed|log)$/.test(q.id)) {
        hud.x.fillStyle = 'rgba(8,40,26,.72)';
        hud.x.beginPath();
        hud.x.roundRect(X - 10, y - 4, r.width + 20, r.height + 8, 10);
        hud.x.fill();
      }
      vrPaint(hud.x, q, X, y, hud.hits);
      y += r.height + 10;
      wide = Math.max(wide, r.width);
    }
    hud.m.visible = l.length > 0;
    if (l.length) hud.size(0.0017, hud.w, Math.min(hud.h, y));
    bar.start();
    const b = document.querySelector('#vrbar'),
      r = b.getBoundingClientRect();
    vrPaint(bar.x, b, 0, 0, bar.hits);
    bar.size(0.0011, Math.min(bar.w, r.width), Math.min(bar.h, r.height));
    bar.m.visible = !sheet;
  }
  const mini = document.querySelector('#mini');
  if (mini && VR.map.visible && now - VR.at3 > 250) {
    VR.at3 = now;
    VR.map.material.map.needsUpdate = true;
  }
}
VR.place = (m, yaw, d, dy) => {
  const h = VR.h;
  m.position.set(h.x + Math.sin(yaw) * d, h.y + dy, h.z + Math.cos(yaw) * d);
  m.rotation.set(0, yaw + Math.PI, 0);
  m.userData.yaw = yaw;
};
function vrFollow(dt) {
  // the small messages stay low in front of the eyes and come along slowly; the row of buttons lies below them
  const y = vrYaw(VR.hq),
    H = VR.hud,
    B = VR.bar;
  if (y !== null) {
    const d = vrTurn(VR.hy ?? y, y);
    if (VR.hy === undefined) VR.hy = y;
    else if (Math.abs(d) > 0.42 || VR.slide) {
      VR.slide = Math.abs(d) > 0.05;
      VR.hy += d * (1 - Math.exp(-dt * 5));
    }
  }
  VR.place(H.m, VR.hy || 0, 1.5, -0.52 + ((H.uh || 0) * 0.0017) / 2 - 0.16);
  H.m.rotateX(-0.22);
  VR.place(B.m, VR.hy || 0, 0.95, -0.82);
  B.m.rotateX(-0.75);
  if (VR.big.m.visible && VR.moved) VR.place(VR.big.m, VR.big.m.userData.yaw, VR.sheet?.id === 'dlg' ? 1.25 : 1.75, VR.sheet?.id === 'dlg' ? -0.22 : 0);
  VR.moved = 0;
}

/* ---------- pointing and pressing ---------- */
const vrRay = new THREE.Raycaster();
function vrAim(o) {
  // what a controller, a hand or the eyes point at
  o.hit = null;
  const g = o.gaze;
  if (g) {
    vrRay.ray.origin.copy(VR.cam0.position);
    vrRay.ray.direction.set(0, 0, -1).applyQuaternion(VR.cam0.quaternion);
  } else {
    vrRay.ray.origin.setFromMatrixPosition(o.g.matrixWorld);
    vrRay.ray.direction.set(0, 0, -1).transformDirection(o.g.matrixWorld);
  }
  const m = [VR.big, VR.hud, VR.bar].filter(p => p.m.visible),
    i = vrRay
      .intersectObjects(
        m.map(p => p.m),
        false
      )
      .sort((a, b) => a.distance - b.distance);
  for (const q of i) {
    const p = m.find(p => p.m === q.object),
      X = q.point.clone().applyMatrix4(vrM.copy(p.m.matrixWorld).invert()),
      x = (X.x + 0.5) * p.uw,
      y = (0.5 - X.y) * p.uh;
    let h = null;
    for (const k of p.hits) if (x >= k.r[0] && x <= k.r[0] + k.r[2] && y >= k.r[1] && y <= k.r[1] + k.r[3]) h = k;
    if (!h && p !== VR.big) continue;
    o.hit = { p, x, y, h, d: q.distance };
    break;
  }
}
function vrPress(o) {
  // the real button of the page is pressed
  const { p, x, y, h } = o.hit;
  if (!h) return;
  const e = h.e,
    r = e.getBoundingClientRect();
  o.pulse?.();
  if (e.tagName === 'A' && e.href) return VR.e.c.toast('This opens outside VR', 'Take the headset off and press it on the page.', 5);
  if (e.tagName === 'SELECT') {
    let n = e.selectedIndex;
    do n = (n + 1) % e.options.length;
    while (e.options[n].disabled && n !== e.selectedIndex);
    e.selectedIndex = n;
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
  } else if (e.type === 'range') {
    e.value = +(e.min || 0) + ((x - h.r[0]) / h.r[2]) * ((e.max || 100) - (e.min || 0));
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
  } else if (e.tagName === 'INPUT' && !/checkbox|radio|button/.test(e.type)) {
    e.focus();
    if (!VR.keys) VR.e.c.toast('Type on a keyboard', 'This headset has no keyboard inside VR.', 4);
  } else if (e.tagName === 'CANVAS') {
    const at = {
      bubbles: true,
      cancelable: true,
      pointerId: 77,
      button: 0,
      isPrimary: true,
      pointerType: 'mouse',
      clientX: r.left + ((x - h.r[0]) / h.r[2]) * r.width,
      clientY: r.top + ((y - h.r[1]) / h.r[3]) * r.height
    };
    e.dispatchEvent(new PointerEvent('pointerdown', at));
    e.dispatchEvent(new PointerEvent('pointerup', at));
  } else e.click();
  VR.dirty = 3;
}
function vrScroll(v, o) {
  // v: pixels, down is positive
  const s = VR.sheet;
  if (!s || !v) return;
  let l = [s, ...s.querySelectorAll('*')].filter(e => e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY));
  if (!l.length) return;
  let e = l[0];
  if (o?.hit?.p === VR.big) {
    const R = s.getBoundingClientRect(),
      x = R.left + o.hit.x,
      y = R.top + o.hit.y;
    e =
      l
        .filter(q => {
          const r = q.getBoundingClientRect();
          return x > r.left && x < r.right && y > r.top && y < r.bottom;
        })
        .pop() || e;
  }
  e.scrollTop += v;
  VR.dirty |= 1;
}

/* ---------- controllers, hands, or only the eyes ---------- */
function vrHand(i) {
  const g = VR.e.renderer.xr.getController(i),
    o = { g, i, b: [], held: 0 },
    ray = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0016, 0.0026, 1, 6).rotateX(-Math.PI / 2).translate(0, 0, -0.5),
      vrFlat({ color: 0xffffff, opacity: 0.55 }, { depthTest: true })
    ),
    grip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.013, 0.019, 0.12, 14).rotateX(1.05).translate(0, -0.03, 0.05),
      vrFlat({ color: 0x26302b }, { depthTest: true, depthWrite: true, side: THREE.DoubleSide })
    ),
    dot = new THREE.Mesh(new THREE.CircleGeometry(0.009, 20), vrFlat({ color: 0xf5c518 }));
  ray.renderOrder = 1000;
  dot.renderOrder = 1003;
  dot.visible = ray.visible = grip.visible = false;
  ray.frustumCulled = dot.frustumCulled = grip.frustumCulled = false;
  g.add(ray, grip);
  VR.rig.add(g, dot);
  Object.assign(o, { ray, grip, dot });
  g.addEventListener('connected', v => {
    const s = v.data;
    o.src = s;
    o.hand = s.handedness;
    o.gaze = s.targetRayMode === 'gaze' || s.targetRayMode === 'screen';
    o.pad = s.gamepad && s.gamepad.axes.length ? s.gamepad : null;
    o.pulse = () => {
      try {
        s.gamepad?.hapticActuators?.[0]?.pulse?.(0.35, 22);
      } catch (_) {}
    };
    if (o.hand === 'left' && o.pad) g.add(VR.map);
  });
  g.addEventListener('disconnected', () => {
    o.src = o.pad = null;
    o.down = 0;
    o.b = [];
  });
  g.addEventListener('selectstart', () => {
    if (!o.src) return;
    vrAim(o);
    o.down = 1;
    o.t = 0;
    o.used = !!o.hit;
    if (o.hit) vrPress(o);
  });
  g.addEventListener('selectend', () => {
    if (o.down && !o.used && o.t < 0.3 && !o.pad) vrAct('E') || vrAct('');
    o.down = 0;
  });
  return o;
}
function vrAct(k) {
  const l = VR.e.c.acts?.() || [],
    a = k ? l.find(a => k.includes(a[0])) : l[0];
  if (VR.e.c.dlg?.() || VR.sheet) return false;
  if (a) a[2]();
  return !!a;
}
function vrInput(dt) {
  const e = VR.e,
    c = e.c,
    S = c.stick,
    K = c.keys,
    car = !!c.P.car,
    ax = v => (Math.abs(v || 0) < 0.18 ? 0 : (v - Math.sign(v) * 0.18) / 0.82);
  let mx = 0,
    my = 0,
    run = 0,
    jump = 0,
    up = 0,
    down = 0,
    gas = 0,
    any = 0;
  const free = !VR.sheet && !c.dlg?.();
  for (const o of VR.hands) {
    if (!o.src) {
      o.ray.visible = o.grip.visible = o.dot.visible = false;
      continue;
    }
    vrAim(o);
    const v = o.hit;
    o.ray.visible = !o.gaze;
    o.grip.visible = !!o.pad;
    o.ray.scale.z = v ? v.d : free ? 0.5 : 2;
    o.ray.material.opacity = v ? 0.8 : 0.3;
    o.dot.visible = !!v || !!o.gaze;
    if (o.dot.visible) {
      const d = v ? v.d : 1.4;
      vrA.copy(vrRay.ray.origin).addScaledVector(vrRay.ray.direction, d);
      VR.rig.worldToLocal(vrA);
      o.dot.position.copy(vrA);
      o.dot.quaternion.copy(VR.hq);
      o.dot.scale.setScalar(v?.h ? 1.5 : 1);
    }
    if (v?.h && v.h.e !== o.over) o.pulse && o.pad && o.pulse();
    o.over = v?.h?.e;
    if (o.down) o.t += dt;
    if (o.gaze && v?.p === VR.big && free === false) {
      const q = v.y / v.p.uh;
      if (q > 0.9 || q < 0.1) vrScroll((q > 0.5 ? 1 : -1) * 420 * dt, o);
    }
    if (!o.pad) {
      if (o.down && !o.used && o.t > 0.3 && free) {
        my = -1;
        any = 1;
      }
      continue;
    } // no sticks: hold to walk forward, a short press does the first thing on offer
    const p = o.pad,
      A = p.axes,
      x = ax(A.length > 2 ? A[2] : A[0]),
      y = ax(A.length > 2 ? A[3] : A[1]),
      b = p.buttons.map(q => q.pressed),
      hit = i => b[i] && !o.b[i],
      val = i => p.buttons[i]?.value || 0,
      left = o.hand === 'left' || (o.hand !== 'right' && o.i === 1);
    if (x || y || b.some(Boolean)) any = 1;
    if (!free) {
      if (y) vrScroll(y * 1000 * dt, o.hit ? o : VR.hands.find(q => q.hit));
      if (left ? hit(4) : hit(5)) {
        const q = document.querySelector('.sheet:not([hidden]) [data-x]');
        q ? q.click() : dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape' }));
      }
      o.b = b;
      continue;
    }
    if (left) {
      mx += x;
      my += y;
      if (car && !o.used) gas -= val(0);
      if (hit(4)) c.open('menu');
      if (hit(5)) car ? c.view() : c.open('map');
      if (b[3]) run = 1;
      if (b[1]) {
        run = 1;
        down = 1;
      }
    } else {
      if (car && !o.used) gas += val(0);
      if (!car && hit(0) && !o.hit) vrAct('E') || vrAct('XFGI');
      if (b[1]) {
        run = 1;
        up = 1;
      }
      if (hit(3)) VR.wait = 0.01;
      if (hit(5)) vrAct('F') || vrAct('X');
      if (b[4]) jump = 1;
      if (!car && x && c.save.vrSmooth) {
        VR.rot -= x * 1.9 * dt;
      } else if (Math.abs(x) > 0.6 && !o.snap) {
        o.snap = 1;
        VR.rot -= (Math.sign(x) * Math.PI) / 6;
      }
      if (Math.abs(x) < 0.3) o.snap = 0;
    }
    o.b = b;
  }
  if (!any && !VR.used) return;
  VR.used = any;
  S.x = free ? Math.max(-1, Math.min(1, mx)) : 0;
  S.y = free ? Math.max(-1, Math.min(1, my - gas)) : 0;
  const fly = car && c.P.car.t?.fly;
  K.Space = free && (jump || (fly && up)) ? 1 : 0;
  K.ShiftLeft = free && (fly ? down : run) ? 1 : 0;
}

const vrWords = t =>
  VR.on && t
    ? t
        .split(/(?<=\.) /)
        .filter(q => !/\b(?:Press|press|Hold|hold|Use|use|or) [A-Z]\b|^[A-Z] (?:changes|opens|goes)|WASD|[Mm]ouse|\bkeys?\b/.test(q))
        .join(' ')
    : t; // there are no keys in a headset

/* ---------- one picture ---------- */
function vrFrame(t, f) {
  const e = VR.e,
    c = e.c,
    P = c.P,
    dt = Math.min(e.clock.getDelta(), 0.05),
    xr = e.renderer.xr,
    pose = f?.getViewerPose(xr.getReferenceSpace());
  {
    const l = VR.raf.splice(0);
    for (const g of l)
      try {
        g(performance.now());
      } catch (q) {
        console.error(q);
      }
  }
  if (pose) {
    const p = pose.transform.position,
      q = pose.transform.orientation;
    VR.h.set(p.x, p.y, p.z);
    VR.hq.set(q.x, q.y, q.z, q.w);
  }
  if (pose && VR.wait > 0 && (VR.wait -= dt) <= 0) {
    VR.n.copy(VR.h);
    VR.moved = 1;
    VR.hy = undefined;
    if (P.car) VR.aim(P.car.yaw);
  }
  vrInput(dt);
  const pause = VR.sheet && VR.sheet.id !== 'dlg',
    L = c.look,
    foot = !P.car && !P.busy && !P.sitting && !P.seat && !e.pose();
  if (!pause) {
    const dir = vrYaw(VR.hq),
      car = P.car;
    if (car !== VR.car) {
      if (car) {
        VR.n.copy(VR.h);
        VR.aim(car.yaw);
        e.seat?.(1);
      } else e.seat?.(0);
      VR.car = car;
      VR.cy = car?.yaw;
    }
    if (car) {
      VR.rot += vrTurn(VR.cy, car.yaw);
      VR.cy = car.yaw;
    }
    if (foot) {
      if (!VR.wait) {
        vrA.set(VR.h.x - VR.n.x, 0, VR.h.z - VR.n.z).applyAxisAngle(VR_UP, VR.rot);
        const l = vrA.length();
        if (l < 0.6) {
          P.x += vrA.x;
          P.z += vrA.z;
        }
      }
      VR.n.x = VR.h.x;
      VR.n.z = VR.h.z;
    }
    const far = e.away();
    /* the game shows the player from outside: from behind the vehicle, in the prayer lesson, while washing */ e.fp(!far);
    if (dir !== null) L.yaw = far ? (car ? car.yaw : (VR.far ??= dir + VR.rot)) : dir + VR.rot;
    if (!far) VR.far = null;
    else L.pitch = 0.2;
    if (foot && P.v < 0.1 && dir !== null) P.yaw += vrTurn(P.yaw, L.yaw) * (1 - Math.exp(-dt * 6));
    e.world(dt);
    if (foot || (!far && !car)) {
      const y = P.y + (P.seat ? 1.24 : P.sitting ? 0.95 : 1.62) + (P.bob || 0);
      VR.y = Math.abs(y - VR.y) < 1.2 ? VR.y + (y - VR.y) * (1 - Math.exp(-dt * 14)) : y;
      vrA.set(P.x, VR.y + e.hill(P.x, P.z), P.z);
    } else {
      vrA.copy(e.cam.position);
      VR.y = 1e9;
    }
    if (dir !== null && !far) L.yaw = dir + VR.rot;
    VR.eye.copy(vrA);
    vrSpeed(dt, foot ? P.v / 5 : car ? Math.abs(car.v) / 30 : 0);
  } else {
    VR.tun.visible = false;
    e.rest?.(dt);
  }
  vrRig();
  if (!pause) e.after(dt);
  vrFollow(dt);
  VR.rig.updateMatrixWorld(true);
  vrLook();
  e.draw();
  vrPace(dt);
}
VR.aim = yaw => {
  VR.rot = vrTurn(vrYaw(VR.hq) ?? 0, yaw);
};
function vrRig() {
  // the rig stands so that the head is at the player's eyes; leaning and ducking come on top of that
  const R = VR.rig,
    e = VR.e;
  vrA.copy(VR.n).applyAxisAngle(VR_UP, VR.rot);
  R.position.copy(VR.eye).sub(vrA);
  R.rotation.set(0, VR.rot, 0);
  R.updateMatrix();
  R.updateMatrixWorld(true);
  const k = e.cam;
  k.position.copy(VR.h).applyAxisAngle(VR_UP, VR.rot).add(R.position);
  k.quaternion.setFromAxisAngle(VR_UP, VR.rot).multiply(VR.hq);
  if (k.fov !== VR.fov || k.aspect !== 1) {
    k.fov = VR.fov;
    k.aspect = 1;
  }
  k.updateProjectionMatrix();
  k.updateMatrixWorld(true);
  VR.cam.near = e.c.P.car?.t?.fly ? Math.max(0.15, Math.min(k.near, 0.5)) : 0.15;
  VR.cam.far = k.far;
  VR.tun.position.copy(VR.h);
  VR.tun.quaternion.copy(VR.hq);
}
function vrSpeed(dt, v) {
  // while the stick moves the player, the edge of the view darkens a little; that helps against feeling sick
  const T = VR.tun.material.uniforms.a,
    w = VR.e.c.save.vrOpen ? 0 : Math.min(1, v) * 0.85;
  T.value += (w - T.value) * (1 - Math.exp(-dt * 6));
  VR.tun.visible = T.value > 0.02;
}
function vrPace(dt) {
  // a headset needs many pictures a second: when they do not come, the drawing gets simpler
  const V = VR;
  if ((V.fn = (V.fn || 0) + 1) < 150) {
    V.ft = (V.ft || 0) + dt;
    return;
  }
  const f = V.fn / V.ft;
  V.fps = f;
  V.fn = V.ft = 0;
  if (f < 54 && V.lev < 3) {
    V.lev++;
    if (V.lev === 1 && V.e.q() !== 'Low') V.e.setQ('Low');
    else V.e.less?.(V.lev);
  }
}

/* ---------- in and out ---------- */
async function vrEnter() {
  const e = VR.e;
  if (VR.on || VR.asking) return;
  VR.asking = true;
  const say = (a, b) => {
    e.c.toast(a, b, 6);
    const n = document.querySelector('#vrsay');
    if (n) n.textContent = a + '. ' + b;
  };
  try {
    const s = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor', 'hand-tracking'] }),
      R = e.renderer;
    if (!e.playing()) e.begin();
    document.exitPointerLock?.();
    VR.was = { q: e.q(), fp: e.fp() };
    VR.session = s;
    VR.keys = !!s.isSystemKeyboardSupported;
    if (VR.solo) e.setQ('Low');
    else if (e.q() === 'High') e.setQ('Medium');
    vrBuild();
    s.addEventListener('end', vrEnd);
    R.xr.enabled = true;
    R.xr.setReferenceSpaceType('local');
    R.xr.setFramebufferScaleFactor(VR.solo ? 0.85 : 1);
    await R.xr.setSession(s);
    try {
      R.xr.setFoveation(1);
    } catch (_) {}
    VR.rafWas = window.requestAnimationFrame;
    window.requestAnimationFrame = f => {
      let done = 0;
      const g = t => {
        if (!done) {
          done = 1;
          f(t);
        }
      };
      VR.raf.push(g);
      return VR.rafWas.call(window, g);
    };
    /* the page's own pictures stop inside a headset, the painted ones go on */ document.body.classList.add('vr');
    e.c.close?.();
    VR.on = true;
    VR.wait = 0.6;
    VR.car = null;
    VR.sheet = null;
    VR.dirty = 3;
    VR.at = VR.at2 = VR.at3 = 0;
    VR.y = 1e9;
    VR.lev = VR.fn = VR.ft = 0;
    VR.hy = undefined;
    VR.n.set(0, 0, 0);
    VR.eye.copy(e.cam.position);
    VR.rot = vrTurn(Math.PI, e.c.look.yaw);
    VR.rig.visible = true;
    e.clock.getDelta();
    R.xr.getReferenceSpace()?.addEventListener?.('reset', () => {
      VR.wait = 0.05;
    });
    vrMenu();
    e.c.toast('You are in VR', 'Left stick walks, right stick turns, the trigger does what is written below. Look down for the menu.', 8);
  } catch (q) {
    console.warn('VR', q);
    say(
      'VR did not start',
      q.name === 'NotAllowedError' || q.name === 'SecurityError'
        ? 'Allow this page to use the headset, then try again.'
        : 'Check that the headset is on and connected, then try again.'
    );
    VR.session?.end?.().catch(() => {});
  }
  VR.asking = false;
}
function vrEnd() {
  const e = VR.e,
    c = e.c;
  VR.on = false;
  VR.session = null;
  if (VR.rafWas) {
    window.requestAnimationFrame = VR.rafWas;
  }
  VR.raf.length = 0;
  document.body.classList.remove('vr');
  if (VR.rig) VR.rig.visible = false;
  e.renderer.xr.enabled = false;
  c.stick.x = c.stick.y = 0;
  for (const k in c.keys) c.keys[k] = 0;
  e.fp(VR.was.fp);
  if (c.P.car) e.seat?.(0);
  c.look.pitch = 0.2;
  vrMenu();
  setTimeout(() => {
    e.less?.(0);
    e.setQ(VR.was.q);
    e.cam.near = 0.35;
    e.size();
    e.clock.getDelta();
  }, 0); // the drawing library lets go of the headset first
}
function vrBuild() {
  if (VR.rig) return;
  const e = VR.e,
    G = (VR.rig = new THREE.Group());
  VR.cam = new THREE.PerspectiveCamera(90, 1, 0.12, 3300);
  VR.cam0 = e.cam;
  VR.eye = new THREE.Vector3();
  G.add(VR.cam);
  e.scene.add(G);
  VR.big = vrPanel(1080, 760, 1000);
  VR.hud = vrPanel(760, 520, 998);
  VR.bar = vrPanel(700, 130, 997);
  G.add(VR.big.m, VR.hud.m, VR.bar.m);
  const mini = document.querySelector('#mini'),
    mt = new THREE.CanvasTexture(mini);
  mt.colorSpace = THREE.SRGBColorSpace;
  mt.generateMipmaps = false;
  mt.minFilter = THREE.LinearFilter;
  VR.map = new THREE.Mesh(new THREE.CircleGeometry(0.065, 40).rotateX(-0.4).translate(0, 0.1, 0.03), vrFlat({ map: mt }, { depthTest: true }));
  VR.map.renderOrder = 996;
  const tm = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: { a: { value: 0 } },
    vertexShader: 'varying vec2 d; void main() { d = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform float a; varying vec2 d; void main() { gl_FragColor = vec4(0., 0., 0., a * smoothstep(.45, 1.15, length(d))); }'
  });
  VR.tun = new THREE.Mesh(new THREE.PlaneGeometry(8, 8).translate(0, 0, -1), tm);
  VR.tun.frustumCulled = false;
  VR.tun.renderOrder = 990;
  VR.tun.visible = false;
  G.add(VR.tun);
  VR.hands = [vrHand(0), vrHand(1)];
  const b = document.createElement('div'),
    mk = (t, f) => {
      const n = document.createElement('button');
      n.textContent = t;
      n.onclick = f;
      b.append(n);
    };
  b.id = 'vrbar';
  mk('Menu', () => e.c.open('menu'));
  if (document.querySelector('#map')) mk('Map', () => e.c.open('map'));
  if (e.summon) mk('Car', e.summon);
  mk('Microphone', () => document.querySelector('#bMic')?.click());
  mk('Face forward', () => {
    VR.wait = 0.05;
  });
  mk('Leave VR', () => VR.session?.end());
  document.body.append(b);
  new MutationObserver(l => {
    for (const m of l) {
      const q = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (!q) continue;
      if (q.closest('.sheet, #dlg')) VR.dirty |= 1;
      else VR.dirty |= 2;
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true });
}
/* the choices in the menu; the sentence says what is missing when this device has no VR */
function vrMenu() {
  const page = document.querySelector('.mp[data-t=Settings]');
  if (!page) return;
  const c = VR.e.c;
  let k = document.querySelector('#vrcard');
  if (!k) {
    k = document.createElement('div');
    k.id = 'vrcard';
    k.className = 'mc';
    page.prepend(k);
  }
  const el = (t, x, cl) => {
      const n = document.createElement(t);
      if (cl) n.className = cl;
      if (x) n.textContent = x;
      return n;
    },
    row = (name, l) => {
      const r = el('div', '', 'row'),
        s = el('span', '', 'row');
      s.append(
        ...l.map(([t, on, f]) => {
          const b = el('button', t, on ? '' : 'q');
          b.setAttribute('aria-pressed', !!on);
          b.onclick = () => {
            f();
            c.store();
            vrMenu();
          };
          return b;
        })
      );
      r.append(el('b', name), s);
      return r;
    },
    out = [el('h3', 'VR headset')],
    say = el(
      'small',
      VR.ok
        ? ''
        : VR.ok === null
          ? 'Looking for a headset.'
          : 'This browser finds no headset. Open this page in the browser of the headset (Meta Quest, Pico), in Chrome or Edge on a computer with a headset connected, or in Chrome on an Android phone for a cardboard viewer. iPhones cannot do it.'
    );
  say.id = 'vrsay';
  say.setAttribute('role', 'status');
  if (VR.ok && !VR.on) {
    const r = el('div', '', 'row'),
      b = el('button', 'Play in VR');
    b.onclick = vrEnter;
    r.append(b);
    out.push(r);
  }
  if (VR.on) {
    const r = el('div', '', 'row'),
      b = el('button', 'Leave VR');
    b.onclick = () => VR.session?.end();
    r.append(b);
    out.push(r);
  }
  out.push(say);
  if (VR.ok)
    out.push(
      row('Turning with the stick', [
        [
          'In steps',
          !c.save.vrSmooth,
          () => {
            c.save.vrSmooth = 0;
          }
        ],
        [
          'Smooth',
          c.save.vrSmooth,
          () => {
            c.save.vrSmooth = 1;
          }
        ]
      ]),
      row('Darker edges while moving', [
        [
          'On',
          !c.save.vrOpen,
          () => {
            c.save.vrOpen = 0;
          }
        ],
        [
          'Off',
          c.save.vrOpen,
          () => {
            c.save.vrOpen = 1;
          }
        ]
      ]),
      el('small', 'Darker edges and turning in steps help against feeling sick. Take a break if you feel unwell.')
    );
  k.replaceChildren(...out);
  VR.dirty = 3;
  const keys = document.querySelector('.mp[data-t=Controls]');
  if (VR.ok && keys && !document.querySelector('#vrkeys')) {
    // what the controllers do
    const n = el('div', '', 'mc'),
      d = el('dl', '', 'keys');
    n.id = 'vrkeys';
    for (const [t, x] of [
      ['Left stick', 'Walk, steer'],
      ['Right stick', 'Turn; press it to face forward'],
      ['Trigger', 'Press what you point at, talk'],
      ...(VR.e.summon ? [['Triggers in a car', 'Right drives, left brakes and reverses']] : []),
      ['Grip', VR.e.summon ? 'Run; in the aeroplane right climbs, left goes down' : 'Walk faster'],
      ['A', VR.e.summon ? 'Jump, handbrake' : 'Jump'],
      ['B', VR.e.summon ? 'Get in, get out, sit' : 'Sit, stop'],
      ['X', 'Menu'],
      ...(VR.e.summon ? [['Y', 'Map; in a car another view']] : []),
      ['No controllers', 'Look at a button and tap; hold to walk forward']
    ]) {
      const r = el('div');
      r.append(el('dt', t), el('dd', x));
      d.append(r);
    }
    n.append(el('h3', 'VR headset'), d);
    keys.append(n);
  }
  const g = document.querySelector('#go');
  let b = document.querySelector('#goVR');
  if (VR.ok && g && !b) {
    b = el('button', 'Play in VR');
    b.id = 'goVR';
    b.disabled = g.disabled;
    b.onclick = vrEnter;
    g.after(b);
    new MutationObserver(() => {
      b.disabled = g.disabled;
    }).observe(g, { attributes: true });
  }
}
function vrInit(e) {
  VR.e = e;
  VR.solo = /Quest|Pico|OculusBrowser|Android|Mobile|VisionOS|Wolvic/i.test(navigator.userAgent);
  vrMenu();
  const x = navigator.xr;
  if (!x?.isSessionSupported) {
    VR.ok = false;
    return vrMenu();
  }
  const look = () =>
    x.isSessionSupported('immersive-vr').then(
      v => {
        if (v !== VR.ok) {
          VR.ok = v;
          vrMenu();
        }
      },
      () => {
        VR.ok = false;
        vrMenu();
      }
    );
  look();
  x.addEventListener?.('devicechange', look);
}
