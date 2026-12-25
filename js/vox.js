/* A voice of their own for everybody. Each person's lines were spoken beforehand by a voice nobody else has (snd/voices, made with the open Kokoro
   voice model; the list of what each one can say is snd/voices/at.json). A line is put together from whole recorded sentences. Text that was never
   recorded, such as what friends type, falls back to the device's own voice of the same gender. */
const VOX = { at: null, wait: null, packs: new Map(), heard: new Map(), on: new Set() };
const voxKey = t => {
  let h = 2166136261;
  for (const c of t.toLowerCase().replace(/[^a-z0-9]+/g, '')) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h >>> 0).toString(36);
};
const voxParts = t => (t.match(/[^.!?]+[.!?]*["”]?\s*/g) || [t]).map(s => s.trim()).filter(s => /[a-z0-9]/i.test(s));
function voxLoad(url) {
  // the list of recordings, fetched once
  return (VOX.wait ||= url('snd/voices/at.json')
    .then(u => fetch(u))
    .then(r => {
      if (!r.ok) throw 0;
      return r.json();
    })
    .then(j => {
      const at = {};
      for (const [f, who] of Object.entries(j)) {
        let o = 0;
        for (const [w, l] of Object.entries(who)) {
          const m = (at[w] = { f, l: new Map() });
          for (let i = 0; i < l.length; i += 2) {
            m.l.set(l[i], [o, l[i + 1]]);
            o += l[i + 1];
          }
        }
      }
      return (VOX.at = at);
    })
    .catch(() => {
      VOX.wait = null;
      return null;
    }));
}
function voxFind(who, text) {
  // the recordings that make up this text, longest pieces first; null if a part is missing
  const m = VOX.at?.[who];
  if (!m) return null;
  const p = voxParts(text),
    out = [];
  let i = 0;
  while (i < p.length) {
    let n = Math.min(p.length, i + 6),
      k = null;
    for (; n > i; n--) if (m.l.has((k = voxKey(p.slice(i, n).join(' '))))) break;
    if (n === i) return null;
    out.push(k);
    i = n;
  }
  return out.length ? out : null;
}
function voxPack(f, url) {
  let p = VOX.packs.get(f);
  if (p) {
    VOX.packs.delete(f);
    VOX.packs.set(f, p);
    return p;
  }
  p = url('snd/voices/' + f + '.mp3')
    .then(u => fetch(u))
    .then(r => {
      if (!r.ok) throw 0;
      return r.arrayBuffer();
    })
    .catch(() => {
      VOX.packs.delete(f);
      return null;
    });
  VOX.packs.set(f, p);
  if (VOX.packs.size > 8) VOX.packs.delete(VOX.packs.keys().next().value);
  return p;
}
function voxBuf(AC, who, k, url) {
  const id = who + k;
  if (VOX.heard.has(id)) return Promise.resolve(VOX.heard.get(id));
  const m = VOX.at[who],
    a = m.l.get(k);
  return voxPack(m.f, url)
    .then(b => b && AC.decodeAudioData(b.slice(a[0], a[0] + a[1])))
    .then(b => {
      if (b) {
        VOX.heard.set(id, b);
        if (VOX.heard.size > 60) VOX.heard.delete(VOX.heard.keys().next().value);
      }
      return b || null;
    })
    .catch(() => null);
}

/* says the text in this person's voice. Resolves true when it has been spoken or was cut short, false if nothing could be said. alive() says if it is still wanted. */
async function voxSay(AC, out, who, text, vol, url, alive) {
  if (!AC || !(await voxLoad(url))) return false;
  const keys = voxFind(who, text);
  if (!keys || !alive()) return !!keys;
  const bufs = await Promise.all(keys.map(k => voxBuf(AC, who, k, url)));
  if (bufs.some(b => !b)) return false;
  if (!alive()) return true;
  const g = AC.createGain();
  g.gain.value = 1.25 * vol;
  g.connect(out);
  let at = AC.currentTime + 0.03;
  const l = bufs.map(b => {
    const s = AC.createBufferSource();
    s.buffer = b;
    s.connect(g);
    s.start(at);
    at += b.duration + 0.12;
    return s;
  });
  return new Promise(ok => {
    const o = {
        stop() {
          clearTimeout(tm);
          for (const s of l)
            try {
              s.stop();
            } catch (e) {}
          g.disconnect();
          VOX.on.delete(o);
          ok(true);
        }
      },
      tm = setTimeout(() => o.stop(), (at - AC.currentTime) * 1000 + 60);
    VOX.on.add(o);
  });
}
function voxQuiet() {
  for (const o of [...VOX.on]) o.stop();
}
