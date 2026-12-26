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
    .then(u => fetch(u, { cache: 'no-cache' }))
    .then(r => {
      if (!r.ok) throw 0;
      return r.json();
    })
    .then(j => {
      const at = {};
      for (const [f, who] of Object.entries(j)) {
        let o = 0;
        for (const [w, l] of Object.entries(who)) {
          const m = (at[w] ||= { l: new Map() });
          for (let i = 0; i < l.length; i += 2) {
            m.l.set(l[i], [o, l[i + 1], f]);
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
  // the recordings that make up this text; Arabic words in the Arabic voice where it is recorded
  const m = VOX.at?.[who];
  if (!m) return null;
  const l = arSplit(text);
  if (l.some(q => q.ar)) {
    const o = l.map(q => (q.ar ? (m.l.has(q.k) ? [q.k] : null) : voxPlain(m, q.t)));
    if (o.every(Boolean)) return o.flat();
  }
  return voxPlain(m, text);
}
function voxPlain(m, text) {
  // as few pieces as fit, longest first; null if a part is missing
  const p = voxParts(text),
    no = new Set(),
    go = i => {
      if (i >= p.length) return [];
      if (no.has(i)) return null;
      for (let n = Math.min(p.length, i + 6); n > i; n--) {
        const k = voxKey(p.slice(i, n).join(' '));
        if (m.l.has(k)) {
          const r = go(n);
          if (r) return [k, ...r];
        }
      }
      no.add(i);
      return null;
    },
    out = go(0);
  return out?.length ? out : null;
}
function voxPack(f, url) {
  let p = VOX.packs.get(f);
  if (p) {
    VOX.packs.delete(f);
    VOX.packs.set(f, p);
    return p;
  }
  p = url('snd/voices/' + f + '.mp3')
    .then(u => fetch(u, { cache: 'no-cache' }))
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
  const a = VOX.at[who].l.get(k);
  return voxPack(a[2], url)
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

/* The chosen voices, 14 men and 15 women, shared out to everybody: name, pitch, speed. No two people have the same three. Microsoft Edge has these
   voices built in, so there everybody speaks with them; other browsers play the recordings. */
const VOICE_OF =
  't0:Thomas,0.907,0.94 t1:Sonia,0.926,0.98 t2:Andrew,0.9,0.88 t3:Emma,0.988,1.03 t4:Prabhat,0.967,0.93 t5:Christopher,0.907,0.94 t6:Guy,0.946,1.02 t7:Aria,0.92,0.88 t8:Eric,0.967,0.93 t9:Roger,0.907,0.94 t10:Clara,0.988,1.03 t11:Natasha,0.926,0.98 t12:Steffan,0.9,0.88 t13:Michelle,0.988,1.03 t14:Brian,0.967,0.93 t15:Jenny,0.92,0.88 t16:Ryan,0.907,0.94 t17:Libby,0.988,1.03 t18:Liam,0.946,1.02 t19:Ava,0.926,0.98 t20:Thomas,0.907,0.95 t21:Neerja,0.988,1.03 t22:Andrew,0.946,1.02 t23:Sonia,0.988,1.03 t24:Prabhat,0.9,0.88 t25:Emma,0.926,0.98 q0:Thomas,0.914,0.92 q1:Andrew,0.978,1.06 q2:Sonia,0.957,1.0 q3:Prabhat,0.928,0.92 q4:Christopher,0.921,1.0 q5:Emma,0.932,0.92 q6:Guy,0.956,1.03 q7:Eric,0.928,0.98 q8:Roger,0.978,1.1 q9:Steffan,0.921,0.94 q10:Brian,0.925,0.93 q11:Aria,0.97,1.07 q12:Clara,0.988,1.1 q13:Natasha,0.951,0.95 q14:Michelle,0.982,1.1 b0:Sonia,0.945,0.95 b1:Thomas,0.928,0.88 b2:Jenny,1.035,1.08 b3:Guy,0.992,1.0 b4:Ryan,0.992,1.08 b5:Clara,0.939,1.02 b6:Prabhat,0.949,1.08 b7:Libby,0.951,0.94 b8:Ava,0.945,0.94 b9:Neerja,0.939,1.02 abena:Neerja,0.997,1 akos:Aria,0.997,1 clerk:Prabhat,0.964,1 coconut:AndrewMultilingual,0.964,1 dean:Andrew,0.964,1 efua:AvaMultilingual,0.997,1 guide:Ava,0.997,1 kojo:BrianMultilingual,0.964,1 porter:Brian,0.964,1 prof:EmmaMultilingual,0.997,1 seller:Emma,0.997,1 serwaa:Jenny,0.997,1 c0:Michelle,0.997,1 c1:Christopher,0.964,1 c2:Natasha,0.997,1 c3:Eric,0.964,1 d0:Guy,0.964,1 d1:Clara,0.997,1 d2:Roger,0.964,1 d3:Steffan,0.964,1 g0:WilliamMultilingual,0.964,1 g1:Libby,0.997,1 g2:Liam,0.964,1 g3:Ryan,0.964,1 l0:Thomas,0.964,1 l1:Sonia,0.997,1 l2:Prabhat,0.939,1.05 l3:NeerjaExpressive,0.997,1 w0:AndrewMultilingual,0.939,1.05 w1:Natasha,0.976,1.05 w2:Andrew,0.939,1.05 w3:BrianMultilingual,0.939,1.05 w4:Clara,0.976,1.05 w5:Brian,0.939,1.05 s1:Christopher,0.939,1.05 s10:Eric,0.939,1.05 s11:Guy,0.939,1.05 s12:Roger,0.939,1.05 s13:Steffan,0.939,1.05 s14:WilliamMultilingual,0.939,1.05 s15:Neerja,0.976,1.05 s16:Liam,0.939,1.05 s17:Ryan,0.939,1.05 s18:Thomas,0.939,1.05 s19:Aria,0.976,1.05 s2:Prabhat,0.988,0.96 s20:AndrewMultilingual,0.988,0.96 s21:AvaMultilingual,0.976,1.05 s22:Ava,0.976,1.05 s23:EmmaMultilingual,0.976,1.05 s24:Andrew,0.988,0.96 s25:Emma,0.976,1.05 s26:BrianMultilingual,0.988,0.96 s27:Jenny,0.976,1.05 s28:Brian,0.988,0.96 s29:Michelle,0.976,1.05 s3:Christopher,0.988,0.96 s30:Ana,0.945,1.02 s31:Maisie,0.945,1.02 s32:Libby,0.976,1.05 s33:Eric,0.988,0.96 s34:Guy,0.988,0.96 s35:Roger,0.988,0.96 s36:Sonia,0.976,1.05 s37:Steffan,0.988,0.96 s38:WilliamMultilingual,0.988,0.96 s39:Liam,0.988,0.96 s4:Ryan,0.988,0.96 s40:Thomas,0.988,0.96 s41:NeerjaExpressive,0.976,1.05 s42:Prabhat,0.925,0.97 s43:Ana,0.97,0.98 s44:Maisie,0.97,0.98 s45:Neerja,1.022,0.96 s46:Aria,1.022,0.96 s47:AvaMultilingual,1.022,0.96 s48:Ava,1.022,0.96 s49:AndrewMultilingual,0.925,0.97 s5:Andrew,0.925,0.97 s50:EmmaMultilingual,1.022,0.96 s51:Emma,1.022,0.96 s52:BrianMultilingual,0.925,0.97 s53:Brian,0.925,0.97 s54:Christopher,0.925,0.97 s55:Jenny,1.022,0.96 s56:Michelle,1.022,0.96 s57:Eric,0.925,0.97 s58:Guy,0.925,0.97 s59:Roger,0.925,0.97 s6:Natasha,1.022,0.96 s60:Clara,1.022,0.96 s61:Steffan,0.925,0.97 s62:WilliamMultilingual,0.925,0.97 s63:Liam,0.925,0.97 s64:Ryan,0.925,0.97 s7:Libby,1.022,0.96 s8:Sonia,1.022,0.96 s9:Thomas,0.925,0.97 v0:Prabhat,1.006,1.04 v1:NeerjaExpressive,1.022,0.96 v2:AndrewMultilingual,1.006,1.04 v3:Ana,0.957,0.93 v4:Andrew,1.006,1.04 v5:Maisie,0.957,0.93 r0:BrianMultilingual,1.006,1.04 r1:Brian,1.006,1.04 r10:Christopher,1.006,1.04 r11:Eric,1.006,1.04 r12:Guy,1.006,1.04 r13:Roger,1.006,1.04 r14:Steffan,1.006,1.04 r15:WilliamMultilingual,1.006,1.04 r16:Liam,1.006,1.04 r17:Ryan,1.006,1.04 r18:Neerja,0.957,0.97 r19:Aria,0.957,0.97 r2:Thomas,1.006,1.04 r20:AvaMultilingual,0.957,0.97 r21:Ava,0.957,0.97 r22:EmmaMultilingual,0.957,0.97 r23:Emma,0.957,0.97 r24:Jenny,0.957,0.97 r25:Michelle,0.957,0.97 r3:Prabhat,0.953,0.9 r4:AndrewMultilingual,0.953,0.9 r5:Andrew,0.953,0.9 r6:BrianMultilingual,0.953,0.9 r7:Brian,0.953,0.9 r8:Christopher,0.953,0.9 r9:Eric,0.953,0.9 rival:Guy,0.953,0.9 ama:Natasha,0.957,0.97 esi:Clara,0.957,0.97 joe:Roger,0.953,0.9 meF:Libby,0.957,0.97 meM:Steffan,0.953,0.9 pF0:Sonia,0.957,0.97 pF1:NeerjaExpressive,0.957,0.97 pF2:Ana,0.979,1.06 pF3:Maisie,0.979,1.06 pM0:WilliamMultilingual,0.953,0.9 pM1:Liam,0.953,0.9 pM2:Ryan,0.953,0.9 pM3:Thomas,0.953,0.9 yaw:Prabhat,0.978,1.1'
    .split(' ')
    .reduce((o, q) => {
      const [w, l] = q.split(':'),
        [n, p, r] = l.split(',');
      o[w] = { n, p: +p, r: +r };
      return o;
    }, {});
function chosenVoice(who) {
  // this person's voice as the browser offers it, or null
  const c = VOICE_OF[who];
  if (!c || typeof speechSynthesis === 'undefined') return null;
  const l = speechSynthesis.getVoices(),
    has = n => l.find(v => v.name.startsWith('Microsoft ' + n + ' Online'));
  const v =
    c.n === 'NeerjaExpressive'
      ? l.find(v => /^Microsoft Neerja(Expressive)? Online.*Preview/.test(v.name)) || has('NeerjaExpressive') || has('Neerja')
      : has(c.n) || has(c.n.replace('Multilingual', ''));
  return v ? { v, p: c.p, r: c.r } : null;
}

/* Arabic words that people say are written in Latin letters on the screen and spoken by an Arabic voice: Microsoft's 32 Arabic voices, 16 men and 16
   women, live in Microsoft Edge and as recordings elsewhere. Until those recordings exist the person's own voice says them. Longer phrases first. */
const ARABIC = [
  ['wa alaikumus salam wa rahmatullahi wa barakatuh', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ'],
  ['assalamu alaikum wa rahmatullahi wa barakatuh', 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ'],
  ['wa alaikumus salam', 'وَعَلَيْكُمُ السَّلَامُ'],
  ['assalamu alaikum', 'السَّلَامُ عَلَيْكُمْ'],
  ['jazakallahu khairan', 'جَزَاكَ اللَّهُ خَيْرًا'],
  ['subhanallah, alhamdulillah and allahu akbar', 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ'],
  ['subhanallah', 'سُبْحَانَ اللَّهِ'],
  ['alhamdulillah', 'الْحَمْدُ لِلَّهِ'],
  ['allahu akbar', 'اللَّهُ أَكْبَرُ'],
  ['salam', 'سَلَامٌ']
];
const AR_RE = new RegExp('\\b(' + ARABIC.map(a => a[0]).join('|') + ')\\b', 'gi');
function arSplit(text) {
  // the text in pieces: { t } in the person's own voice, { t, ar, k } in the Arabic one
  const l = [];
  let i = 0;
  const own = t => {
    t = t.replace(/^[\s,.!?;:]+/, '').trim();
    if (/[a-z0-9]/i.test(t)) l.push({ t });
  };
  for (const m of text.matchAll(AR_RE)) {
    own(text.slice(i, m.index));
    const a = ARABIC.find(a => a[0] === m[0].toLowerCase());
    l.push({ t: m[0], ar: a[1], k: voxKey('ar ' + a[0]) });
    i = m.index + m[0].length;
  }
  own(text.slice(i));
  return l;
}
const AR_VOICE = {
  m: 'Hamed Shakir Hamdan Ali Ismael Bassel Taim Fahed Rami Omar Jamal Abdullah Moaz Laith Hedi Saleh'.split(' '),
  f: 'Zariyah Salma Fatima Laila Amina Rana Sana Noura Layla Iman Mouna Aysha Amal Amany Reem Maryam'.split(' ')
};
const VOX_F = /^(Neerja|NeerjaExpressive|Natasha|Clara|Libby|Maisie|Sonia|Ana|Aria|AvaMultilingual|Ava|EmmaMultilingual|Emma|Jenny|Michelle)$/;
const AR_OF = (() => {
  const o = {},
    n = { m: 0, f: 0 };
  for (const w of Object.keys(VOICE_OF)) {
    const g = VOX_F.test(VOICE_OF[w].n) ? 'f' : 'm',
      k = n[g]++,
      t = Math.floor(k / 16);
    o[w] = { n: AR_VOICE[g][k % 16], p: [0.97, 1.02, 0.92, 0.99, 0.94, 1.04, 0.9][t % 7], r: [0.96, 0.9, 0.98, 0.93, 1, 0.95, 0.91][t % 7] };
  }
  return o;
})();
function arabicVoice(who) {
  // this person's Arabic voice as the browser offers it, or null
  const c = AR_OF[who];
  if (!c || typeof speechSynthesis === 'undefined') return null;
  const v = speechSynthesis.getVoices().find(v => /^ar/i.test(v.lang) && v.name.startsWith('Microsoft ' + c.n + ' Online'));
  return v ? { v, p: c.p, r: c.r } : null;
}
