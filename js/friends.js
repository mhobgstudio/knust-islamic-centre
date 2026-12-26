/* ---------- friends on the website ----------
   Players who enter the same code meet through the small server in
   friends-server/ of the KNUST Open World repository (Cloudflare). The rooms of the two games are separate. */
const ON_SITE = /^(localhost|127\.0\.0\.1|mhobgstudio\.github\.io)$/.test(location.hostname);
const ROOM_CODE = /^[A-HJ-NP-Z2-9]{6}$/;
const cleanCode = s =>
  String(s || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);
const newCode = () => {
  const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from(crypto.getRandomValues(new Uint8Array(6)), b => L[b % 32]).join('');
};

// One browser is one person in a room: a random key, kept in this browser and never shown to the others. The server uses it to replace an old connection and to know who made the room.
const MY_KEY = (() => {
  const n = () => Array.from(crypto.getRandomValues(new Uint8Array(24)), b => (b % 36).toString(36)).join('');
  try {
    let k = localStorage.getItem('knust-key');
    if (!/^[a-z0-9]{24}$/.test(k || '')) localStorage.setItem('knust-key', (k = n()));
    return k;
  } catch (e) {
    return n();
  }
})();
const madeRooms = code => {
  let l = [];
  try {
    l = JSON.parse(localStorage.getItem('knust-made')) || [];
    if (code) localStorage.setItem('knust-made', JSON.stringify((l = [code, ...l].slice(0, 20))));
  } catch (e) {
    if (code) l = [code];
  }
  return l;
};
const makeCode = () => {
  const c = newCode();
  madeRooms(c);
  return c;
};
const WHY = {
  full: 'That room is full. It holds 12 players. ',
  out: 'The person who made the room removed you. You can join again with the code. ',
  blocked: "The person who made the room blocked you. You can't join this room. ",
  other: 'You opened the game in another tab or window, so this one left the room. '
};
class SiteRoom {
  constructor() {
    addEventListener('pagehide', () => this.#ws?.close(1000));
    const back = () => {
      if (!this.#ws && this.code && !document.hidden) {
        clearTimeout(this.#timer);
        this.#open();
      }
    };
    document.addEventListener('visibilitychange', back);
    addEventListener('online', back);
  } // closing the page takes the player out at once
  order(what, id) {
    if (this.own && this.#ws?.readyState === 1) this.#ws.send(JSON.stringify([what, id]));
  } // kick, block or unblock, for the one who made the room
  code = '';
  why = '';
  own = false;
  blocked = [];
  #ws = null;
  #tries = 0;
  #timer = 0;
  #beat = 0;
  #peers = new Set();
  #conn = () => {};
  #seen = () => {};
  #heard = () => {};
  #told = () => {};
  onVoice(f) {
    this.#heard = f;
  } // f(peer, sound)
  voice(b) {
    if (this.#ws?.readyState === 1 && this.#ws.bufferedAmount < 20000) this.#ws.send(b);
  }
  onConnection(f) {
    this.#conn = f;
  }
  onPeers(f) {
    this.#seen = f;
  }
  onTalk(f) {
    this.#told = f;
  } // f(peer, talk): a talk with one of the game's people, for everybody in the room
  tellTalk(b) {
    if (this.#ws?.readyState === 1) this.#ws.send(JSON.stringify(['talk', b]));
  }
  presence({ k }) {
    if (this.#ws?.readyState === 1) this.#ws.send(JSON.stringify(k));
    return Promise.resolve();
  }
  join(code) {
    this.leave();
    this.code = code;
    this.why = '';
    this.own = false;
    this.blocked = [];
    this.#tries = 0;
    this.#open();
  }
  leave() {
    clearTimeout(this.#timer);
    const w = this.#ws;
    this.#ws = null;
    this.code = '';
    if (w) w.close(1000);
    this.#off();
  }
  #off() {
    clearInterval(this.#beat);
    const left = [...this.#peers].map(peer => ({ peer }));
    this.#peers.clear();
    this.#conn(false);
    this.#seen({ peers: [], left });
  } // first that the line is gone, so that nobody is said to have left
  #open() {
    const w = (this.#ws = new WebSocket(
      (window.FRIENDS_URL || 'wss://knust-friends.mhobgstudio.workers.dev') + '/kic/' + this.code + '?key=' + MY_KEY + (madeRooms().includes(this.code) ? '&made' : '')
    ));
    let last = Date.now();
    w.binaryType = 'arraybuffer';
    w.onopen = () => {
      if (w !== this.#ws) return;
      last = Date.now();
      this.#beat = setInterval(() => {
        if (Date.now() - last > 70000) w.close();
        else if (w.readyState === 1) w.send('ping');
      }, 25000);
      this.#conn(true);
    };
    w.onmessage = e => {
      if (w !== this.#ws) return;
      last = Date.now();
      this.#tries = 0;
      if (e.data === 'pong') return;
      if (typeof e.data !== 'string') {
        if (e.data.byteLength > 12) this.#heard(String.fromCharCode(...new Uint8Array(e.data, 0, 8)), e.data.slice(8));
        return;
      }
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      if (m.talk) return this.#told(m.talk.peer, m.talk.b);
      if ('own' in m) this.own = !!m.own;
      if (Array.isArray(m.blocked)) {
        this.blocked = m.blocked;
        this.#conn(true);
      }
      const peers = (m.peers || []).map(p => ({ peer: p.peer, kind: 'viewer', presence: { k: p.k } })),
        left = (m.left || []).map(peer => ({ peer }));
      for (const p of peers) this.#peers.add(p.peer);
      for (const p of left) this.#peers.delete(p.peer);
      this.#seen({ peers, left });
    };
    w.onclose = e => {
      if (w !== this.#ws) return;
      this.#ws = null;
      const end = { 4001: 'full', 4003: 'other', 4005: 'out', 4006: 'blocked' }[e.code];
      if (end) {
        this.why = end;
        this.code = '';
        try {
          sessionStorage.removeItem('knust-room');
        } catch (e) {}
        return this.#off();
      }
      this.#off();
      this.#timer = setTimeout(() => this.#open(), Math.min(20000, 1000 * 2 ** this.#tries++));
    };
  }
}

/* ---------- voice ----------
   The microphone is cut into pieces of a fifth of a second at 16 kHz, packed to 4 bits a sample (IMA ADPCM, 1.6 KB a piece) and passed on by the server.
   Silence is not sent. Nothing is kept. */
const STEPS = Array.from(
  { length: 89 },
  (_, i) =>
    [
      7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337,
      371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484,
      7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767
    ][i]
);
const JUMP = [-1, -1, -1, -1, 2, 4, 6, 8];
function adpcmStep(s, code) {
  const q = STEPS[s.i];
  let d = q >> 3;
  if (code & 4) d += q;
  if (code & 2) d += q >> 1;
  if (code & 1) d += q >> 2;
  s.p = Math.max(-32768, Math.min(32767, s.p + (code & 8 ? -d : d)));
  s.i = Math.max(0, Math.min(88, s.i + JUMP[code & 7]));
  return s.p;
}
function packVoice(x, s) {
  // s: { p, i }, carried from piece to piece
  const b = new ArrayBuffer(4 + x.length / 2),
    v = new DataView(b),
    o = new Uint8Array(b);
  v.setInt16(0, s.p, true);
  o[2] = s.i;
  for (let n = 0; n < x.length; n++) {
    const t = Math.max(-1, Math.min(1, x[n])) * 32767,
      q = STEPS[s.i];
    let d = t - s.p,
      c = 0;
    if (d < 0) {
      c = 8;
      d = -d;
    }
    if (d >= q) {
      c |= 4;
      d -= q;
    }
    if (d >= q >> 1) {
      c |= 2;
      d -= q >> 1;
    }
    if (d >= q >> 2) c |= 1;
    adpcmStep(s, c);
    o[4 + (n >> 1)] |= n & 1 ? c << 4 : c;
  }
  return b;
}
function unpackVoice(b) {
  const v = new DataView(b),
    o = new Uint8Array(b),
    s = { p: v.getInt16(0, true), i: Math.min(88, o[2]) },
    x = new Float32Array((o.length - 4) * 2);
  for (let n = 0; n < x.length; n++) x[n] = adpcmStep(s, n & 1 ? o[4 + (n >> 1)] >> 4 : o[4 + (n >> 1)] & 15) / 32768;
  return x;
}
class Mic {
  #stream = null;
  #node = null;
  #src = null;
  #ctx = null;
  #send = null;
  live = false;
  loud = 0;
  talking = false;
  heardAt = 0;
  lost = null;
  async on(ctx, send) {
    const want = Mic.device,
      audio = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
    this.#ctx = ctx;
    this.#send = send;
    try {
      this.#stream = await navigator.mediaDevices.getUserMedia({ audio: want ? { ...audio, deviceId: { exact: want } } : audio });
    } catch (e) {
      if (!want || !/Overconstrained|NotFound/.test(e?.name)) throw e;
      Mic.pick('');
      this.#stream = await navigator.mediaDevices.getUserMedia({ audio });
    } // the chosen microphone is gone: take the usual one
    try {
      if (ctx.state === 'suspended') await ctx.resume();
      await (Mic.ready ||= ctx.audioWorklet.addModule('voice-worklet.js'));
    } catch (e) {
      Mic.ready = null;
      this.off();
      throw e;
    }
    for (const t of this.#stream.getTracks())
      t.onended = () => {
        if (this.live) {
          this.off();
          this.lost?.();
        }
      }; // the headset was pulled out, or the browser took the microphone away
    const s = { p: 0, i: 0 },
      hush = ctx.createGain();
    hush.gain.value = 0;
    let before = null,
      hang = 0,
      floor = 0.002,
      boost = 1;
    this.heardAt = performance.now();
    this.#src = ctx.createMediaStreamSource(this.#stream);
    this.#node = new AudioWorkletNode(ctx, 'mic16');
    this.#src.connect(this.#node).connect(hush).connect(ctx.destination);
    this.live = true;
    this.#node.port.onmessage = ({ data: x }) => {
      if (!this.live) return;
      let e = 0,
        top = 0;
      for (const v of x) {
        e += v * v;
        top = Math.max(top, Math.abs(v));
      }
      this.loud = Math.sqrt(e / x.length);
      if (this.loud > 0.0004) this.heardAt = performance.now();
      floor += (this.loud - floor) * (this.loud < floor ? 0.5 : 0.015);
      const gate = Math.min(0.01, Math.max(0.0018, floor * 2));
      this.talking = this.loud > gate; // speech is what stands out from this room's own noise, so a quiet microphone is heard too
      if (this.talking) {
        const w = Math.min(8, Math.max(1, 0.09 / this.loud), 0.9 / Math.max(0.001, top));
        boost += (w - boost) * (w < boost ? 0.7 : 0.25);
      } // weak voices are lifted, loud ones left alone
      const out = y =>
        send(
          packVoice(
            y.map(v => v * boost),
            s
          )
        );
      if (this.talking) {
        if (!hang && before) out(before);
        hang = 4;
      } else if (hang) hang--;
      if (hang) {
        out(x);
        before = null;
      } else before = x;
    };
  }
  async again() {
    if (!this.live) return;
    const c = this.#ctx,
      f = this.#send;
    this.off();
    await this.on(c, f);
  } // after another microphone was chosen
  off() {
    this.live = this.talking = false;
    this.loud = 0;
    this.#src?.disconnect();
    this.#node?.disconnect();
    if (this.#node) this.#node.port.onmessage = null;
    for (const t of this.#stream?.getTracks() || []) {
      t.onended = null;
      t.stop();
    }
    this.#stream = this.#node = this.#src = null;
  }
  static device = (() => {
    try {
      return localStorage.getItem('knust-mic') || '';
    } catch (e) {
      return '';
    }
  })();
  static pick(id) {
    Mic.device = id;
    try {
      localStorage.setItem('knust-mic', id);
    } catch (e) {}
  }
}

/* What friends say, played without holes: each voice has a short waiting line, longer where the internet is uneven, and a limiter keeps loud voices clean. */
function voiceBus(AC) {
  if (AC.voices) return AC.voices;
  const c = (AC.voices = AC.createDynamicsCompressor());
  c.threshold.value = -14;
  c.knee.value = 10;
  c.ratio.value = 8;
  c.attack.value = 0.003;
  c.release.value = 0.2;
  c.connect(AC.destination);
  return c;
}
function playVoice(AC, o, b) {
  const x = unpackVoice(b),
    a = AC.createBuffer(1, x.length, 16000),
    s = AC.createBufferSource(),
    now = AC.currentTime;
  if (!o.gain) {
    o.gain = AC.createGain();
    o.gain.connect(voiceBus(AC));
  }
  o.gain.gain.value = 1.25;
  if (!(o.next > now)) {
    const gap = now - (o.next || -9);
    o.lead = Math.min(0.8, Math.max(0.2, gap < 0.7 ? (o.lead || 0.2) + 0.12 : (o.lead || 0.2) - 0.03));
    if (gap < 0.7) o.holes = (o.holes || 0) + 1;
    o.next = now + o.lead;
    for (let i = 0; i < 80; i++) x[i] *= i / 80;
  } // it ran dry: start again a little later, with a longer line if that was in the middle of a word
  const wait = o.next - now;
  if (wait > 2.4) return;
  a.copyToChannel(x, 0);
  s.buffer = a;
  s.playbackRate.value = wait > o.lead + 0.5 ? 1.08 : 1;
  s.connect(o.gain);
  s.start(o.next);
  o.next += a.duration / s.playbackRate.value;
  o.spoke = performance.now();
  o.heard = (o.heard || 0) + 1; // a long line is caught up by speaking a little faster
}
