/* Made easier for everybody: larger text, captions for everything that is said, a game controller, progress on another device, and counts that show
   which devices struggle. easeInit(c) gets what it needs from the game; both games use it. */
const EASE = { cap: null, capT: 0, pad: {}, sync: { t: 0, last: '' } };
const EASE_URL = () =>
  /(^|\.)knust-open-world\.pages\.dev$|^mhobgstudio\.github\.io$|^(localhost|127\.0\.0\.1)$/.test(location.hostname)
    ? (window.FRIENDS_URL || 'wss://knust-friends.mhobgstudio.workers.dev').replace(/^ws/, 'http')
    : '';
async function easeAsk(what, body) {
  // one question to the game's small server; null when there is none or it does not answer
  const u = EASE_URL();
  if (!u) return null;
  const c = new AbortController(),
    t = setTimeout(() => c.abort(), 9000);
  try {
    const r = await fetch(u + '/' + what, { method: 'POST', body: JSON.stringify(body), signal: c.signal });
    return !r.ok ? null : /audio/.test(r.headers.get('Content-Type')) ? await r.arrayBuffer() : await r.json();
  } catch (e) {
    return null;
  } finally {
    clearTimeout(t);
  }
}
function easeText(c) {
  document.body.dataset.text = c.save.text || 0;
}
function caption(who, text) {
  // the words of whoever speaks, at the bottom of the screen
  const c = EASE.c;
  if (!c?.save.captions || !text) return;
  let e = EASE.cap;
  if (!e) {
    e = EASE.cap = document.createElement('div');
    e.id = 'caps';
    e.setAttribute('role', 'status');
    document.body.append(e);
  }
  e.replaceChildren();
  if (who) {
    const b = document.createElement('b');
    b.textContent = who + ': ';
    e.append(b);
  }
  e.append(text);
  e.hidden = false;
  clearTimeout(EASE.capT);
  EASE.capT = setTimeout(
    () => {
      e.hidden = true;
    },
    2200 + text.length * 65
  );
}
/* ---------- controller: left stick moves, right stick looks ---------- */
function easePad(dt) {
  const c = EASE.c,
    p = [...(navigator.getGamepads?.() || [])].find(g => g && g.connected && g.mapping === 'standard'),
    S = EASE.pad;
  if (!p) {
    if (S.on) {
      S.on = 0;
      c.stick.x = c.stick.y = 0;
    }
    return;
  }
  const ax = v => (Math.abs(v) < 0.16 ? 0 : (v - Math.sign(v) * 0.16) / 0.84),
    [lx, ly, rx, ry] = p.axes.map(ax),
    b = p.buttons.map(q => q.pressed),
    was = S.b || [],
    hit = i => b[i] && !was[i];
  if (!S.on && !b.some(Boolean) && !lx && !ly && !rx && !ry) return;
  if (!S.on) {
    S.on = 1;
    c.toast('Controller connected', 'A jumps or brakes, X is the first choice on screen, Y gets in and out, Start opens the menu.', 6);
  }
  S.b = b;
  if (lx || ly || rx || ry || b.some(Boolean)) dispatchEvent(new Event('wheel')); // counts as playing, so the pictures do not slow down
  const btn = [
    ...document.querySelectorAll('.sheet:not([hidden]) button, .sheet:not([hidden]) select, .sheet:not([hidden]) a, #dlg:not([hidden]) button, #title:not([hidden]) button')
  ].filter(e => e.offsetParent && !e.disabled);
  if (btn.length) {
    // a menu, a talk or the title is open: the cross moves through it, A chooses, B goes back
    c.stick.x = c.stick.y = 0;
    const i = btn.indexOf(document.activeElement);
    if (hit(13) || hit(15)) btn[(i + 1) % btn.length].focus();
    if (hit(12) || hit(14)) btn[(i + btn.length - 1) % btn.length].focus();
    if (hit(0)) i < 0 ? btn[0].focus() : btn[i].click();
    if (hit(1)) document.querySelector('.sheet:not([hidden]) [data-x]')?.click();
    if (ry) {
      const s = document.querySelector('.sheet:not([hidden])');
      if (s) s.scrollTop += ry * 900 * dt;
    }
    return;
  }
  if (!c.playing()) return;
  const car = !!c.P.car;
  c.stick.x = lx;
  c.stick.y = car ? p.buttons[6].value - p.buttons[7].value || ly : ly;
  if (rx || ry) c.turn(rx * 620 * dt, ry * 520 * dt);
  c.keys.Space = b[0] ? 1 : 0;
  c.keys.ShiftLeft = (car ? b[5] : b[7] || b[10]) ? 1 : 0;
  const act = k => {
    const a = c.acts().find(a => k.includes(a[0]));
    if (a) a[2]();
    return !!a;
  };
  if (hit(2)) act('E') || act('XFGI');
  if (hit(3)) act('F');
  if (hit(1)) act('X');
  if (hit(4)) c.view();
  if (hit(8)) c.open('map');
  if (hit(9)) c.open('menu');
  if (hit(11) && car) c.horn();
  if (hit(12)) act('I');
  if (hit(15)) c.chat?.();
}
/* ---------- progress on another device: kept under a code that only the player knows ---------- */
const easeData = c => {
  const { cloud, ...d } = c.save;
  return { ...d, app: c.app || 'campus' };
};
async function easePush(c, soon) {
  const code = c.save.cloud,
    S = EASE.sync;
  if (!code || !EASE_URL()) return;
  const d = easeData(c),
    s = JSON.stringify({ ...d, time: 0 });
  if (s === S.last || (!soon && Date.now() - S.t < 9e4)) return;
  S.t = Date.now();
  const r = await easeAsk('save', { code, data: { ...d, savedAt: Date.now() } });
  if (r?.code) S.last = s;
}
async function easePull(c, code) {
  const r = await easeAsk('save', { code });
  if (!r?.data) return r ? 'There is no progress under that code. Check the letters.' : 'The server did not answer. Try again in a minute.';
  if ((r.data.app || 'campus') !== (c.app || 'campus')) return 'That code belongs to the other game.';
  for (const k of Object.keys(c.save)) delete c.save[k];
  Object.assign(c.save, r.data, { cloud: r.code });
  c.store();
  return '';
}
/* the menu in parts: a list of names, one part at a time; both games */
function menuInit() {
  const nav = document.querySelector('#mtabs'),
    l = [...document.querySelectorAll('#menu .mp')];
  if (!nav) return;
  nav.replaceChildren(
    ...l.map((m, i) => {
      const b = document.createElement('button'),
        n = m.dataset.t;
      b.textContent = n;
      b.dataset.t = n;
      b.id = 'mt' + i;
      m.id = 'mp' + i;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', m.id);
      m.setAttribute('role', 'tabpanel');
      m.setAttribute('aria-labelledby', b.id);
      b.onclick = () => menuPart(n);
      return b;
    })
  );
  nav.onkeydown = e => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    e.stopPropagation();
    const b = [...nav.children].filter(q => q.offsetParent),
      k = b[(b.indexOf(document.activeElement) + d + b.length) % b.length];
    k.focus();
    k.click();
  };
  menuPart(l[0].dataset.t);
}
function menuPart(n) {
  for (const m of document.querySelectorAll('#menu .mp')) m.hidden = m.dataset.t !== n;
  for (const b of document.querySelectorAll('#mtabs button')) {
    const on = b.dataset.t === n;
    b.setAttribute('aria-selected', on);
    b.tabIndex = on ? 0 : -1;
    if (on && b.parentElement.scrollWidth > b.parentElement.clientWidth) b.parentElement.scrollLeft = b.offsetLeft - 60;
  }
  document.querySelector('#menu').scrollTop = 0;
}
function menuCard(t, l, k = 'row') {
  const c = document.createElement('div'),
    h = document.createElement('h3'),
    r = document.createElement('div');
  c.className = 'mc';
  h.textContent = t;
  r.className = k;
  r.append(...l);
  c.append(h, r);
  return c;
}
/* puts the cards into the box and leaves those alone that say the same as before, so that a text field or a button in use is not lost when the list changes */
function menuCards(box, l) {
  const old = [...box.children],
    act = box.contains(document.activeElement) ? document.activeElement : null,
    words = act?.textContent;
  l = l.map(c => {
    c.sig ||= c.textContent;
    return old.includes(c) ? c : old.find(o => o.sig === c.sig) || c;
  });
  for (const o of old) if (!l.includes(o)) o.remove();
  l.forEach((c, i) => {
    if (box.children[i] !== c) box.insertBefore(c, box.children[i] || null);
  });
  if (act && !act.isConnected)
    ([...box.querySelectorAll('button')].find(b => b.textContent === words) || document.querySelector('#menu [data-x]') || document.body).focus({ preventScroll: true });
}
function menuTile(name, text, go, label = 'Start') {
  const d = document.createElement('div'),
    b = document.createElement('b'),
    s = document.createElement('small'),
    g = document.createElement('button');
  d.className = 'mt';
  b.textContent = name;
  s.textContent = text;
  g.className = 'q';
  g.textContent = label;
  g.setAttribute('aria-label', label + ': ' + name);
  g.onclick = go;
  d.append(b, s, g);
  return d;
}
function menuFriend(n, l) {
  const d = document.createElement('div'),
    b = document.createElement('b');
  d.className = 'mf';
  b.textContent = n;
  d.append(b, ...l);
  return d;
}
function easeMenu(c) {
  const box = document.querySelector('#ease');
  if (!box) return;
  const el = (t, k, x) => {
    const e = document.createElement(t);
    if (k) e.className = k;
    if (x !== undefined) e.textContent = x;
    return e;
  };
  const row = (name, l, note) => {
    const r = el('div', 'row'),
      s = el('span', 'row');
    s.append(
      ...l.map(([t, on, f]) => {
        const b = el('button', on ? '' : 'q', t);
        b.setAttribute('aria-pressed', !!on);
        b.onclick = () => {
          f();
          c.store();
          easeText(c);
          easeMenu(c);
        };
        return b;
      })
    );
    r.append(el('b', '', name), s);
    if (note) r.append(el('small', '', note));
    return r;
  };
  const out = [
    row(
      'Text size',
      ['Normal', 'Large', 'Largest'].map((t, i) => [
        t,
        (c.save.text || 0) === i,
        () => {
          c.save.text = i;
        }
      ])
    ),
    row(
      'Captions',
      [
        [
          'On',
          c.save.captions,
          () => {
            c.save.captions = 1;
          }
        ],
        [
          'Off',
          !c.save.captions,
          () => {
            c.save.captions = 0;
          }
        ]
      ],
      'Shows the words of everybody who speaks near you.'
    )
  ];
  if (EASE_URL()) {
    const d = el('div', 'row'),
      say = el('small'),
      i = el('input');
    i.placeholder = 'Code from your other device';
    i.maxLength = 14;
    i.autocomplete = 'off';
    i.setAttribute('aria-label', 'Code from your other device');
    i.onkeydown = e => e.stopPropagation();
    say.setAttribute('role', 'status');
    d.append(el('b', '', 'Play on another device'));
    if (c.save.cloud) {
      const k = el('span', 'code', c.save.cloud.replace(/(.{5})/, '$1 '));
      k.style.cssText = 'font-weight:850;font-size:21px;letter-spacing:.08em;user-select:text;-webkit-user-select:text';
      const s = el('button', '', 'Save now'),
        f = el('button', 'q', 'Stop using this code');
      s.onclick = async () => {
        EASE.sync.last = '';
        await easePush(c, 1);
        say.textContent = EASE.sync.last ? 'Saved.' : 'The server did not answer. Try again in a minute.';
      };
      f.onclick = () => {
        delete c.save.cloud;
        c.store();
        easeMenu(c);
      };
      d.append(k, s, f);
      say.textContent = 'Type this code in the Menu of your other device. Keep it to yourself: whoever has it can open your progress.';
    } else {
      const m = el('button', '', 'Get my code');
      m.onclick = async () => {
        m.disabled = true;
        const r = await easeAsk('save', { make: 1, data: easeData(c) });
        if (r?.code) {
          c.save.cloud = r.code;
          c.store();
          easeMenu(c);
        } else {
          m.disabled = false;
          say.textContent = 'The server did not answer. Try again in a minute.';
        }
      };
      d.append(m);
      say.textContent = 'No name or email is needed. Your progress is kept under a secret code.';
    }
    const g = el('button', 'q', 'Open');
    g.onclick = async () => {
      if (!i.value.trim()) return i.focus();
      g.disabled = true;
      const e = await easePull(c, i.value);
      if (e) {
        say.textContent = e;
        g.disabled = false;
      } else location.reload();
    };
    d.append(i, g, say);
    const home = document.querySelector('#easeSave');
    if (home) home.replaceChildren(d);
    else out.push(d);
    {
      const r = el('div', 'row'),
        b = el('button', 'q', c.save.signed ? 'See or remove' : 'Leave my contact');
      b.onclick = () => easeSign();
      r.append(el('b', '', 'Hear from the maker of this game'), b);
      out.push(r);
    }
    out.push(
      row(
        'Help improve the game',
        [
          [
            'On',
            !c.save.noStats,
            () => {
              c.save.noStats = 0;
            }
          ],
          [
            'Off',
            c.save.noStats,
            () => {
              c.save.noStats = 1;
            }
          ]
        ],
        'Sends the speed of the game and error messages, without your name.'
      )
    );
    if (c.ai)
      out.push(
        el('small', '', 'What you type to students that has no prepared answer is answered by an AI program at Cloudflare. Do not type private things. The answers can be wrong.')
      );
  }
  box.replaceChildren(...out);
}
/* ---------- the sign-up list ----------
   People in the game are made up and cannot put anybody on a list. Who wants to be contacted fills in this form; it goes straight to the game's server, never to the AI or to friends in the room. */
const EASE_PRIVATE = /[^\s@]+@[^\s@]+\.[a-z]{2,}|(?:\+?\d[\s().-]{0,2}){9,}/i,
  EASE_JOIN =
    /\bsign(?:ing)?[ -]?(?:me |us )?up\b|\bregist(?:er|ration)\b(?! of)|\benrol(?:l|ling|ment)?\b|\bmembership\b|\b(?:add|put) (?:me|my name|us)\b|\b(?:contact|email|call|text) me\b|\bmy (?:email|number|phone)(?: number| address)? is\b/i;
const EASE_SIGN = {
  t: 'If you want to be contacted, leave your name and contact in the form. The maker of this game reads it.',
  no: 'I am only a character in this game, so I cannot sign you up for anything. Please keep your email and number to yourself.'
};
const easeJoin = t => (!EASE_JOIN.test(t) && !EASE_PRIVATE.test(t) ? '' : EASE_URL() ? EASE_SIGN.t : EASE_SIGN.no); // what everybody in the game answers to that
const easeForm = t => (EASE_URL() && /leave your name/.test(t || '') ? [['Leave my name and contact', () => easeSign()]] : []); // the choice under such an answer
function easeSign(o = {}) {
  const c = EASE.c,
    box = document.querySelector('#signup .sg');
  if (!box || !EASE_URL()) return;
  const el = (t, p, ...l) => {
      const e = Object.assign(document.createElement(t), p);
      e.append(...l);
      return e;
    },
    say = el('p', { className: 'say' });
  say.setAttribute('role', 'status');
  const page = document.getElementById('signup'),
    show = () => {
      for (let i = 0; i < 2 && page.hidden; i++) c.open('signup');
    };
  if (c.save.signed && !o.more) {
    const rm = el('button', { className: 'q' }, 'Remove my entry'),
      more = el('button', { className: 'q' }, 'Send another one');
    more.onclick = () => easeSign({ more: 1 });
    rm.onclick = async () => {
      rm.disabled = true;
      let left = [];
      for (const id of [].concat(c.save.signed)) {
        const r = await easeAsk('signup', { remove: id });
        if (!r?.gone) left.push(id);
      }
      if (left.length) {
        c.save.signed = left;
        rm.disabled = false;
        say.textContent = 'The server did not answer. Try again in a minute.';
      } else {
        delete c.save.signed;
      }
      c.store();
      if (!left.length) {
        easeSign();
        document.querySelector('#signup .say').textContent = 'Your entry is deleted.';
      }
    };
    box.replaceChildren(
      el('p', {}, 'Your name and contact are on the list. The maker of this game can read them and may contact you.'),
      el('div', { className: 'row' }, rm, more),
      say
    );
    show();
    return;
  }
  const inp = (label, p) => {
    const i = el('input', { autocomplete: 'off', ...p });
    i.onkeydown = e => {
      e.stopPropagation();
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        go.click();
      }
    };
    return [i, el('label', {}, label, i)];
  };
  const [n, ln] = inp('Your name', { maxLength: 60, autocomplete: 'name' }),
    [k, lk] = inp('Email or phone number', { maxLength: 100, value: o.contact || '' }),
    [w, lw] = inp('What would you like? (you may leave this empty)', { maxLength: 200, value: o.want || '' }),
    ok = el('input', { type: 'checkbox' }),
    go = el('button', {}, 'Send');
  ok.onkeydown = e => e.stopPropagation();
  go.onclick = async () => {
    const name = n.value.trim(),
      contact = k.value.trim(),
      bad = (t, e) => {
        say.textContent = t;
        e.focus();
      };
    if (!name) return bad('Write your name.', n);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact) && !(/^[+\d\s().-]+$/.test(contact) && /^\d{9,15}$/.test(contact.replace(/\D/g, ''))))
      return bad('Write a full email address or phone number.', k);
    if (!ok.checked) return bad('Tick the box if you agree.', ok);
    go.disabled = true;
    say.textContent = 'Sending';
    const r = await easeAsk('signup', { name, contact, want: w.value.trim(), ok: 1, game: c.app === 'centre' ? 'kic' : 'campus' });
    go.disabled = false;
    if (!r?.id)
      return void (say.textContent =
        r?.error === 'no more today' || r?.error === 'slow down'
          ? 'Too many entries for now. Try again later.'
          : 'The server did not answer. Nothing was sent. Try again in a minute.');
    c.save.signed = [...[].concat(c.save.signed || []), r.id].slice(-5);
    c.store();
    easeSign();
  };
  box.replaceChildren(
    el(
      'p',
      {},
      'Would you like to hear from the maker of this game, for example about reading the Quran or a real visit? There is no fixed class or date yet. Leave your contact here.'
    ),
    ln,
    lk,
    lw,
    el('label', { className: 'tick' }, ok, el('span', {}, 'The maker of this game may keep this and contact me about it. I am 18 or older, or my parent or guardian agrees.')),
    el('div', { className: 'row' }, go),
    say,
    el(
      'small',
      {},
      'Only the maker of this game can read your entry, not other players and not the AI. It is stored at Cloudflare and deleted after a year. You can remove it yourself on this page, in this browser.'
    )
  );
  show();
  n.focus({ preventScroll: true });
}
/* ---------- counts ---------- */
function easeCount(c) {
  if (window.TEST && !window.TEST_STATS) return;
  let errs = 0;
  const dev = () => (c.touch ? 'phone' : 'computer'),
    load = Math.round(performance.now() / 1000),
    err = m => {
      if (c.save.noStats || errs++ > 2 || !m) return;
      easeAsk('stat', { dev: dev(), q: c.q(), err: String(m).slice(0, 120) });
    };
  addEventListener('error', e => {
    if (e.message && e.filename) err(e.message + ' ' + e.filename.split('/').pop() + ':' + e.lineno);
  });
  addEventListener('unhandledrejection', e => {
    const r = e.reason;
    if (r instanceof Error && !/Abort|NotAllowed|interrupted/i.test(r.name + r.message)) err(r.message);
  });
  let n = 0,
    t0 = 0,
    sent = 0;
  EASE.frame = () => {
    if (!c.playing() || document.hidden || sent > 3) {
      n = 0;
      t0 = 0;
      return;
    }
    const t = performance.now();
    if (!t0) {
      t0 = t;
      n = 0;
      return;
    }
    n++;
    if (t - t0 > 60e3) {
      sent++;
      if (!c.save.noStats) easeAsk('stat', { dev: dev(), q: c.q(), fps: Math.round((n / (t - t0)) * 1000), load: sent === 1 ? load : 0 });
      n = 0;
      t0 = 0;
    }
  };
}
function easeInit(c) {
  EASE.c = c;
  menuInit();
  easeText(c);
  easeCount(c);
  setInterval(() => {
    if (c.playing()) easePush(c);
  }, 3e4);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) easePush(c, 1);
  });
}

/* ---------- the start and updates ---------- */
/* The first pictures: each job fetches one and never fails. When nothing comes for 9 seconds the missing ones are asked for again, after 25 the game goes on without them. */
function firstPics(jobs, tell) {
  return new Promise(ok => {
    const open = new Set(jobs);
    let n = 0,
      last = Date.now(),
      again = 0;
    const done = j => {
      if (!open.delete(j)) return;
      last = Date.now();
      tell(++n, jobs.length);
      if (!open.size) {
        clearInterval(t);
        ok();
      }
    };
    const t = setInterval(() => {
      const s = Date.now() - last;
      if (s > 25000) {
        clearInterval(t);
        ok();
      } else if (s > 9000 && !again) {
        again = 1;
        for (const j of open) j(1).then(() => done(j));
      }
    }, 1000);
    for (const j of jobs) j(0).then(() => done(j));
  });
}
/* 3D that does not start with the best settings gets a second chance with plain ones; window.NO3D tells the page why it stopped */
function start3D(canvas) {
  for (const o of [{ antialias: true, powerPreference: 'high-performance' }, { antialias: false }])
    try {
      return new THREE.WebGLRenderer({ canvas, ...o });
    } catch (e) {}
  window.NO3D = 1;
  throw new Error('no 3D');
}
/* A new version on the website: the open game notices it within half a minute, fetches the new files, waits until the player is not in the middle of something, and starts again at the same spot. */
const LIVE = { e: null, next: null, told: 0, near: 0, tried: {} };
const liveStore = (k, v) => {
  try {
    if (v === undefined) return JSON.parse(sessionStorage.getItem(k) || 'null');
    v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
  return null;
};
const liveBack = () => {
  const r = liveStore('knust-resume');
  liveStore('knust-resume', null);
  return r && Date.now() - r.t < 6e5 ? r : null;
}; // where the player stood before the update
function liveInit(e) {
  // e: playing, busy (in the middle of something), snap (what to keep), toast
  LIVE.e = e;
  if (!window.BOOT?.v) return;
  LIVE.tried = liveStore('knust-tried') || {};
  setInterval(liveLook, 30000);
  setInterval(liveTry, 1000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) liveLook();
  });
}
async function liveLook() {
  if (LIVE.next || LIVE.asking) return;
  LIVE.asking = 1;
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }),
      j = r.ok ? await r.json() : null;
    if (j?.v && j.v !== BOOT.v && !(Date.now() - (LIVE.tried[j.v] || 0) < 3e5)) {
      await Promise.all(j.files.map(f => fetch(f).then(r => r.arrayBuffer())));
      LIVE.next = j.v;
      LIVE.near = 0;
    }
  } catch (e) {}
  LIVE.asking = 0;
}
function liveTry() {
  if (!LIVE.next || LIVE.going) return;
  const e = LIVE.e;
  if (!e.playing()) return liveGo();
  if (e.busy()) {
    LIVE.near = 0;
    if (!LIVE.told) {
      LIVE.told = 1;
      e.toast('An update is ready', 'It loads by itself when you finish what you are doing.', 5);
    }
    return;
  }
  if (!LIVE.near) e.toast('The game is updating', 'New things are ready. You will be back here in a moment.', 4);
  if (++LIVE.near > 3 || document.hidden) liveGo();
}
function liveGo() {
  LIVE.going = 1;
  if (LIVE.next) liveStore('knust-tried', { ...LIVE.tried, [LIVE.next]: Date.now() });
  if (LIVE.e.playing()) liveStore('knust-resume', { ...LIVE.e.snap(), t: Date.now() });
  LIVE.e.store();
  location.reload();
}
/* the graphics chip took the picture away and does not give it back: start again at the same spot */
function live3D(canvas, gl) {
  canvas.addEventListener('webglcontextlost', () =>
    setTimeout(() => {
      if (!gl.isContextLost() || !window.BOOT || Date.now() - (liveStore('knust-lost') || 0) < 12e4) return;
      liveStore('knust-lost', Date.now());
      liveGo();
    }, 5000)
  );
}
