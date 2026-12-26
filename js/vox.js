/* A voice of their own for everybody. Each person's lines were spoken beforehand (snd/voices: Microsoft's neural voices, played exactly as they were recorded, and
   for the people whose packs begin with k the open Kokoro voice model; the list of what each one can say is snd/voices/at.json). A line is put together from whole recorded sentences. Text that was never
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
  g.gain.value = (VOX.at[who].l.get(keys[0])[2][0] === 'k' ? 1.7 : 1) * vol;
  /* the Kokoro recordings are quieter */ g.connect(out);
  let at = AC.currentTime + 0.03;
  const l = bufs.map(b => {
    const s = AC.createBufferSource();
    s.buffer = b;
    s.connect(g);
    s.start(at);
    at += b.duration + 0.06;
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

/* The voice for what was never recorded, such as answers to typed questions, where the browser has Microsoft's voices (Edge): name, pitch, speed.
   The pitch is always 1: a changed pitch, strong packing and resampling all made people sound like robots. */
const VOICE_OF =
  't0:Roger,1,0.94 t1:Ava,1,0.98 t2:BrianMultilingual,1,0.92 t3:Emma,1,1.03 t4:Roger,1,0.93 t5:BrianMultilingual,1,0.94 t6:Roger,1,1.02 t7:Emma,1,0.92 t8:BrianMultilingual,1,0.93 t9:Roger,1,0.94 t10:Jenny,1,1.03 t11:Natasha,1,0.98 t12:Roger,1,0.92 t13:Michelle,1,1.03 t14:BrianMultilingual,1,0.93 t15:Jenny,1,0.92 t16:Roger,1,0.94 t17:Michelle,1,1.03 t18:BrianMultilingual,1,1.02 t19:Ava,1,0.98 t20:Roger,1,0.95 t21:Natasha,1,1.03 t22:BrianMultilingual,1,1.02 t23:AvaMultilingual,1,1.03 t24:Roger,1,0.92 t25:Emma,1,0.98 q0:BrianMultilingual,1,0.92 q1:Roger,1,1.06 q2:EmmaMultilingual,1,1 q3:BrianMultilingual,1,0.92 q4:Roger,1,1 q5:Emma,1,0.92 q6:BrianMultilingual,1,1.03 q7:Roger,1,0.98 q8:Roger,1,1.06 q9:BrianMultilingual,1,0.94 q10:Roger,1,0.93 q11:Ava,1,1.06 q12:Emma,1,1.06 q13:Natasha,1,0.95 q14:Michelle,1,1.06 b0:Jenny,1,0.95 b1:BrianMultilingual,1,0.92 b2:Jenny,1,1.06 b3:Roger,1,1 b4:BrianMultilingual,1,1.06 b5:Michelle,1,1.02 b6:Roger,1,1.06 b7:Natasha,1,0.94 b8:Ava,1,0.94 b9:AvaMultilingual,1,1.02 abena:EmmaMultilingual,1,1 akos:Ava,1,1 clerk:BrianMultilingual,1,1 coconut:Roger,1,1 dean:BrianMultilingual,1,1 efua:AvaMultilingual,1,1 guide:Ava,1,1 kojo:BrianMultilingual,1,1 porter:Roger,1,1 prof:EmmaMultilingual,1,1 seller:Emma,1,1 serwaa:Jenny,1,1 c0:Michelle,1,1 c1:BrianMultilingual,1,1 c2:Natasha,1,1 c3:Roger,1,1 d0:BrianMultilingual,1,1 d1:Emma,1,1 d2:Roger,1,1 d3:Roger,1,1 g0:BrianMultilingual,1,1 g1:Jenny,1,1 g2:Roger,1,1 g3:BrianMultilingual,1,1 l0:Roger,1,1 l1:Michelle,1,1 l2:Roger,1,1.05 l3:Natasha,1,1 w0:BrianMultilingual,1,1.05 w1:Natasha,1,1.05 w2:Roger,1,1.05 w3:BrianMultilingual,1,1.05 w4:Ava,1,1.05 w5:BrianMultilingual,1,1.05 s1:Roger,1,1.05 s10:BrianMultilingual,1,1.05 s11:Roger,1,1.05 s12:Roger,1,1.05 s13:BrianMultilingual,1,1.05 s14:Roger,1,1.05 s15:Michelle,1,1.05 s16:BrianMultilingual,1,1.05 s17:Roger,1,1.05 s18:BrianMultilingual,1,1.05 s19:AvaMultilingual,1,1.05 s2:Roger,1,0.96 s20:Roger,1,0.96 s21:AvaMultilingual,1,1.05 s22:Ava,1,1.05 s23:EmmaMultilingual,1,1.05 s24:BrianMultilingual,1,0.96 s25:Emma,1,1.05 s26:BrianMultilingual,1,0.96 s27:Jenny,1,1.05 s28:Roger,1,0.96 s29:Michelle,1,1.05 s3:BrianMultilingual,1,0.96 s30:Ava,1,1.02 s31:Michelle,1,1.02 s32:EmmaMultilingual,1,1.05 s33:Roger,1,0.96 s34:BrianMultilingual,1,0.96 s35:Roger,1,0.96 s36:Ava,1,1.05 s37:Roger,1,0.96 s38:BrianMultilingual,1,0.96 s39:Roger,1,0.96 s4:BrianMultilingual,1,0.96 s40:Roger,1,0.96 s41:Ava,1,1.05 s42:BrianMultilingual,1,0.97 s43:Michelle,1,0.98 s44:Ava,1,0.98 s45:Michelle,1,0.96 s46:Emma,1,0.96 s47:AvaMultilingual,1,0.96 s48:Ava,1,0.96 s49:Roger,1,0.97 s5:BrianMultilingual,1,0.97 s50:EmmaMultilingual,1,0.96 s51:Emma,1,0.96 s52:BrianMultilingual,1,0.97 s53:Roger,1,0.97 s54:BrianMultilingual,1,0.97 s55:Jenny,1,0.96 s56:Michelle,1,0.96 s57:Roger,1,0.97 s58:BrianMultilingual,1,0.97 s59:Roger,1,0.97 s6:Natasha,1,0.96 s60:Emma,1,0.96 s61:Roger,1,0.97 s62:BrianMultilingual,1,0.97 s63:Roger,1,0.97 s64:BrianMultilingual,1,0.97 s7:Jenny,1,0.96 s8:Michelle,1,0.96 s9:Roger,1,0.97 v0:BrianMultilingual,1,1.04 v1:Natasha,1,0.96 v2:Roger,1,1.04 v3:Emma,1,0.93 v4:BrianMultilingual,1,1.04 v5:Natasha,1,0.93 r0:BrianMultilingual,1,1.04 r1:Roger,1,1.04 r10:BrianMultilingual,1,1.04 r11:Roger,1,1.04 r12:BrianMultilingual,1,1.04 r13:Roger,1,1.04 r14:Roger,1,1.04 r15:BrianMultilingual,1,1.04 r16:Roger,1,1.04 r17:BrianMultilingual,1,1.04 r18:Emma,1,0.97 r19:Natasha,1,0.97 r2:Roger,1,1.04 r20:AvaMultilingual,1,0.97 r21:Ava,1,0.97 r22:EmmaMultilingual,1,0.97 r23:Emma,1,0.97 r24:Jenny,1,0.97 r25:Michelle,1,0.97 r3:BrianMultilingual,1,0.92 r4:Roger,1,0.92 r5:BrianMultilingual,1,0.92 r6:BrianMultilingual,1,0.92 r7:Roger,1,0.92 r8:BrianMultilingual,1,0.92 r9:Roger,1,0.92 rival:BrianMultilingual,1,0.92 ama:Natasha,1,0.97 esi:Natasha,1,0.97 joe:Roger,1,0.92 meF:AvaMultilingual,1,0.97 meM:Roger,1,0.92 pF0:EmmaMultilingual,1,0.97 pF1:Emma,1,0.97 pF2:Natasha,1,1.06 pF3:Jenny,1,1.06 pM0:BrianMultilingual,1,0.92 pM1:Roger,1,0.92 pM2:BrianMultilingual,1,0.92 pM3:Roger,1,0.92 yaw:BrianMultilingual,1,1.06'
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
    o[w] = { n: AR_VOICE[g][k % 16], p: 1, r: [0.96, 0.9, 0.98, 0.93, 1, 0.95, 0.91][t % 7] };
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
