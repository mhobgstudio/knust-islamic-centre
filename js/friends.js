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
      (window.FRIENDS_URL || 'wss://knust-friends.mhobgstudio.workers.dev') + '/kic/' + this.code + '?v=2&key=' + MY_KEY + (madeRooms().includes(this.code) ? '&made' : '')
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
   Friends hear the speaker's own voice: the microphone at 48 kHz, packed with Opus (libopus, 64 kbit/s, the whole range a voice has) in frames of 20 ms, six to a piece,
   passed on by the server as they are. Nothing filters, sharpens, speeds up or squeezes the voice. Only its loudness is set, slowly, so that a quiet microphone is heard too.
   Silence is not sent. Nothing is kept. */
const V_RATE = 48000;
const V_FRAME = 960;
const V_PIECE = 6;
let opusLib = null;
const opusReady = () =>
  (opusReady.p ||= (async () => {
    const none = () => 0,
      w = (
        await WebAssembly.instantiate(await (await fetch('vendor/opus.wasm')).arrayBuffer(), {
          wasi_snapshot_preview1: { fd_seek: none, fd_write: none, fd_close: none, proc_exit: none },
          env: { emscripten_notify_memory_growth: none }
        })
      ).instance.exports;
    w._initialize?.();
    const pcm = w.malloc(5760 * 2),
      box = w.malloc(4000),
      gone = new FinalizationRegistry(p => w.free(p)),
      ok = n => {
        if (n < 0) throw new Error('opus ' + n);
        return n;
      };
    return (opusLib = {
      encoder() {
        const p = w.malloc(w.opus_encoder_get_size(1));
        ok(w.opus_encoder_init(p, V_RATE, 1, 2049));
        w.opus_encoder_ctl_set(p, 4002, 64000);
        w.opus_encoder_ctl_set(p, 4010, 8);
        const o = {
          pack(x) {
            const s = new Int16Array(w.memory.buffer, pcm, V_FRAME);
            for (let i = 0; i < V_FRAME; i++) s[i] = Math.round(Math.max(-1, Math.min(1, x[i])) * 32767);
            return new Uint8Array(w.memory.buffer).slice(box, box + ok(w.opus_encode(p, pcm, V_FRAME, box, 4000)));
          }
        };
        gone.register(o, p);
        return o;
      },
      decoder() {
        const p = w.malloc(w.opus_decoder_get_size(1));
        ok(w.opus_decoder_init(p, V_RATE, 1));
        const o = {
          open(b) {
            new Uint8Array(w.memory.buffer).set(b, box);
            const n = ok(w.opus_decode(p, box, b.length, pcm, 5760, 0));
            return Float32Array.from(new Int16Array(w.memory.buffer, pcm, n), v => v / 32768);
          }
        };
        gone.register(o, p);
        return o;
      }
    });
  })().catch(e => {
    opusReady.p = null;
    throw e;
  }));

/* from the sound card's rate to 48 kHz and back, without a seam between pieces (windowed sinc, 32 points) */
function rateChange(from, to) {
  if (from === to) return x => x;
  const N = 32,
    H = N / 2,
    S = 512,
    step = from / to,
    cut = Math.min(1, to / from) * 0.96,
    t = new Float32Array((S + 1) * N);
  let old = new Float32Array(N),
    at = H;
  for (let s = 0; s <= S; s++) {
    let sum = 0;
    for (let k = 0; k < N; k++) {
      const d = k - H + 1 - s / S,
        a = Math.PI * d * cut,
        q = d / H,
        v = Math.abs(q) >= 1 ? 0 : (a ? Math.sin(a) / a : 1) * (0.42 + 0.5 * Math.cos(Math.PI * q) + 0.08 * Math.cos(2 * Math.PI * q));
      t[s * N + k] = v;
      sum += v;
    }
    for (let k = 0; k < N; k++) t[s * N + k] /= sum;
  }
  return x => {
    const a = new Float32Array(old.length + x.length),
      o = [];
    a.set(old);
    a.set(x, old.length);
    while (Math.floor(at) + H < a.length) {
      const i = Math.floor(at),
        r = Math.round((at - i) * S) * N;
      let v = 0;
      for (let k = 0; k < N; k++) v += a[i - H + 1 + k] * t[r + k];
      o.push(v);
      at += step;
    }
    const cutAt = Math.max(0, Math.floor(at) - H);
    old = a.slice(cutAt);
    at -= cutAt;
    return Float32Array.from(o);
  };
}
const rms = x => {
  let e = 0;
  for (const v of x) e += v * v;
  return Math.sqrt(e / x.length);
};
function packVoice(enc, x) {
  const f = [];
  let n = 4;
  for (let i = 0; i < x.length; i += V_FRAME) {
    const b = enc.pack(x.subarray(i, i + V_FRAME));
    f.push(b);
    n += 2 + b.length;
  }
  const o = new Uint8Array(n);
  o.set([79, 112, f.length, 0]);
  n = 4;
  for (const b of f) {
    o[n] = b.length >> 8;
    o[n + 1] = b.length & 255;
    o.set(b, n + 2);
    n += 2 + b.length;
  }
  return o.buffer;
}
function unpackVoice(dec, b) {
  const o = new Uint8Array(b),
    l = [];
  if (o[0] !== 79 || o[1] !== 112) return l;
  for (let n = 4, k = 0; k < o[2] && n + 2 < o.length; k++) {
    const z = (o[n] << 8) | o[n + 1];
    if (!z || n + 2 + z > o.length) break;
    l.push(dec.open(o.subarray(n + 2, n + 2 + z)));
    n += 2 + z;
  }
  return l;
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
    // the browser's noise filter and automatic loudness change a voice, so both stay off; its echo filter runs only without earphones, or friends would hear themselves come back
    const want = Mic.device,
      audio = { echoCancellation: Mic.ears !== '1', noiseSuppression: false, autoGainControl: false, channelCount: { ideal: 1 }, sampleRate: { ideal: V_RATE } };
    this.#ctx = ctx;
    this.#send = send;
    const lib = opusReady();
    lib.catch(() => {});
    try {
      this.#stream = await navigator.mediaDevices.getUserMedia({ audio: want ? { ...audio, deviceId: { exact: want } } : audio });
    } catch (e) {
      if (!want || !/Overconstrained|NotFound/.test(e?.name)) throw e;
      Mic.pick('');
      this.#stream = await navigator.mediaDevices.getUserMedia({ audio });
    } // the chosen microphone is gone: take the usual one
    if (!Mic.ears && /head ?(set|phone)|ear ?(phone|pod|bud)|airpods|buds|hands-?free/i.test(this.#stream.getAudioTracks()[0]?.label)) {
      for (const t of this.#stream.getTracks()) t.stop();
      Mic.wear(true);
      return this.on(ctx, send);
    } // this microphone hangs on earphones
    try {
      if (ctx.state === 'suspended') await ctx.resume();
      await (Mic.ready ||= ctx.audioWorklet.addModule('voice-worklet.js?v=2'));
      await lib;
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
    const enc = opusLib.encoder(),
      rate = rateChange(ctx.sampleRate, V_RATE),
      hush = ctx.createGain(),
      L = V_FRAME * V_PIECE;
    hush.gain.value = 0;
    let rest = new Float32Array(0),
      before = [],
      hang = 0,
      floor = 0.002,
      voice = 0.08,
      boost = 1;
    this.heardAt = performance.now();
    this.#src = ctx.createMediaStreamSource(this.#stream);
    this.#node = new AudioWorkletNode(ctx, 'micraw');
    this.#src.connect(this.#node).connect(hush).connect(ctx.destination);
    this.live = true;
    const piece = x => {
      let top = 0;
      for (const v of x) top = Math.max(top, Math.abs(v));
      this.loud = rms(x);
      if (this.loud > 0.0002) this.heardAt = performance.now();
      floor += (this.loud - floor) * (this.loud < floor ? 0.4 : 0.01);
      const gate = Math.min(0.02, Math.max(0.0012, floor * 2));
      this.talking = this.loud > gate; // speech is what stands out from this room's own noise, so a quiet microphone is heard too
      if (this.talking) voice += (this.loud - voice) * 0.04;
      const was = boost,
        to = Math.min(8, Math.max(1, 0.09 / voice));
      boost = Math.min(was + Math.max(-0.03, Math.min(0.03, to - was)) * was, 0.95 / Math.max(0.05, top)); // over seconds, like turning a knob once, so the ups and downs of the voice stay
      const y = new Float32Array(L);
      for (let i = 0; i < L; i++) y[i] = x[i] * (top * was > 0.95 ? boost : was + ((boost - was) * i) / L);
      if (this.talking) hang = 9;
      else if (hang) hang--;
      if (hang) {
        for (const b of before) send(packVoice(enc, b));
        before = [];
        send(packVoice(enc, y));
      } else {
        before.push(y);
        if (before.length > 2) before.shift();
      }
    }; // the quarter second before the first word goes along, and a second after the last
    this.#node.port.onmessage = ({ data }) => {
      if (!this.live) return;
      const x = rate(data),
        a = new Float32Array(rest.length + x.length);
      a.set(rest);
      a.set(x, rest.length);
      let n = 0;
      for (; n + L <= a.length; n += L) piece(a.subarray(n, n + L));
      rest = a.slice(n);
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
  static #read(k) {
    try {
      return localStorage.getItem(k) || '';
    } catch (e) {
      return '';
    }
  }
  static #keep(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  }
  static device = Mic.#read('knust-mic');
  static ears = Mic.#read('knust-ears'); // '1' earphones, '0' loudspeaker, '' not said yet
  static pick(id) {
    Mic.device = id;
    Mic.#keep('knust-mic', id);
  }
  static wear(on) {
    Mic.ears = on ? '1' : '0';
    Mic.#keep('knust-ears', Mic.ears);
  }
}

/* What friends say, played as it was spoken and without holes: each voice has a short waiting line, longer where the internet is uneven. The guard at the end only works when several people shout at once. */
function voiceBus(AC) {
  if (AC.voices) return AC.voices;
  const c = (AC.voices = AC.createDynamicsCompressor());
  c.threshold.value = -2;
  c.knee.value = 0;
  c.ratio.value = 20;
  c.attack.value = 0.002;
  c.release.value = 0.1;
  c.connect(AC.destination);
  return c;
}
function playVoice(AC, o, b) {
  if (!opusLib) {
    (o.early ||= []).push(b);
    if (o.early.length > 25) o.early.shift();
    if (o.early.length < 2)
      opusReady().then(
        () => {
          const l = o.early;
          o.early = null;
          for (const b of l) playVoice(AC, o, b);
        },
        () => {
          o.early = null;
        }
      );
    return;
  }
  const R = AC.sampleRate,
    now = AC.currentTime;
  o.dec ||= opusLib.decoder();
  o.rate ||= rateChange(V_RATE, R);
  if (!o.gain) {
    o.gain = AC.createGain();
    o.gain.connect(voiceBus(AC));
  }
  let l;
  try {
    l = unpackVoice(o.dec, b);
  } catch (e) {
    return;
  }
  if (!l.length) return;
  let wait = (o.next || 0) - now;
  if (wait > 3 && !o.all) return;
  if (wait > (o.lead || 0.2) + 0.4 && !o.all) l = l.filter(x => rms(x) > 0.004 || (wait -= 0.02) < 0.2); // a long line is caught up in the pauses, never by speeding up the voice
  if (!l.length) return;
  const y = new Float32Array(l.length * V_FRAME);
  l.forEach((x, i) => y.set(x, i * V_FRAME));
  const x = o.rate(y);
  if (!x.length) return;
  if (!(o.next > now)) {
    const gap = now - (o.next || -9);
    o.lead = Math.min(0.8, Math.max(0.16, gap < 0.7 ? (o.lead || 0.16) + 0.1 : (o.lead || 0.16) - 0.03));
    if (gap < 0.7) o.holes = (o.holes || 0) + 1;
    o.next = Math.ceil((now + o.lead) * R) / R;
    for (let i = 0; i < 240; i++) x[i] *= i / 240;
  } // it ran dry: start again a little later, with a longer line if that was in the middle of a word
  const a = AC.createBuffer(1, x.length, R),
    s = AC.createBufferSource();
  a.copyToChannel(x, 0);
  s.buffer = a;
  s.connect(o.gain);
  s.start(o.next);
  o.next = Math.round(o.next * R + x.length) / R;
  o.spoke = performance.now();
  o.heard = (o.heard || 0) + 1;
}
