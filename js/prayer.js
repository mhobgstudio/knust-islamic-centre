/* Prayer times for Kumasi, the call to prayer, and a prayer shown step by step. Used by both games.
   Times are worked out from the position of the sun at KNUST (6.6745 N, 1.5716 W; Ghana keeps UTC all year) with the angles of the Muslim World League,
   18 degrees for Fajr and 17 for Isha, and Asr when a shadow is as long as the object plus its noon shadow. A mosque may set its own times. */
const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
const PRAY = { on: null, last: -1, real: -1, day: '', times: null };
function prayerTimes(date) {
  // hours of the day, UTC
  const lat = (6.6745 * Math.PI) / 180,
    lng = -1.5716,
    D = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 12) / 864e5 + 2440587.5 - 2451545,
    r = Math.PI / 180,
    g = (357.529 + 0.98560028 * D) * r,
    q = 280.459 + 0.98564736 * D,
    L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * r,
    e = (23.439 - 0.00000036 * D) * r;
  const dec = Math.asin(Math.sin(e) * Math.sin(L)),
    ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / r / 15;
  let eq = q / 15 - ra;
  eq = ((((eq + 12) % 24) + 24) % 24) - 12;
  const noon = 12 - lng / 15 - eq,
    at = a => Math.acos((-Math.sin(a * r) - Math.sin(lat) * Math.sin(dec)) / (Math.cos(lat) * Math.cos(dec))) / r / 15,
    asr = Math.acos((Math.sin(Math.atan(1 / (1 + Math.tan(Math.abs(lat - dec))))) - Math.sin(lat) * Math.sin(dec)) / (Math.cos(lat) * Math.cos(dec))) / r / 15;
  return { Fajr: noon - at(18), Sunrise: noon - at(0.833), Dhuhr: noon + 1 / 60, Asr: noon + asr, Maghrib: noon + at(0.833), Isha: noon + at(17) };
}
const prayClock = h => {
  const m = Math.round(h * 60),
    H = Math.floor(m / 60) % 24;
  return (H % 12 || 12) + ':' + String(m % 60).padStart(2, '0') + (H < 12 ? ' am' : ' pm');
};
const ADHAN = [
  ['اللهُ أَكْبَر، اللهُ أَكْبَر', 'Allah is the Greatest, Allah is the Greatest'],
  ['أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا الله', 'I bear witness that there is no god but Allah'],
  ['أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ الله', 'I bear witness that Muhammad is the Messenger of Allah'],
  ['حَيَّ عَلَى الصَّلَاة', 'Come to prayer'],
  ['حَيَّ عَلَى الْفَلَاح', 'Come to success'],
  ['اللهُ أَكْبَر، اللهُ أَكْبَر', 'Allah is the Greatest, Allah is the Greatest'],
  ['لَا إِلٰهَ إِلَّا الله', 'There is no god but Allah']
];

/* longer words, line by line: Arabic, how it sounds, what it means. The opening surah with the second at which each verse begins in snd/quran/ar/001.mp3 (the first line is said before the surah) */
const FATIHA = [
  ['أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', 'Audhu billahi minash shaytanir rajim', 'I seek refuge with Allah from Satan, the accursed', 0, 'said before the surah'],
  ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 'Bismillahir rahmanir rahim', 'In the name of Allah, the Entirely Merciful, the Especially Merciful', 6.4],
  ['الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', 'Alhamdu lillahi rabbil alamin', 'All praise is due to Allah, Lord of the worlds', 12.8],
  ['الرَّحْمَٰنِ الرَّحِيمِ', 'Ar rahmanir rahim', 'The Entirely Merciful, the Especially Merciful', 18.7],
  ['مَالِكِ يَوْمِ الدِّينِ', 'Maliki yawmid din', 'Sovereign of the Day of Recompense', 23],
  ['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', 'Iyyaka nabudu wa iyyaka nastain', 'It is You we worship and You we ask for help', 28.4],
  ['اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', 'Ihdinas siratal mustaqim', 'Guide us to the straight path', 35.1],
  [
    'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    'Siratal ladhina anamta alayhim, ghayril maghdubi alayhim wa lad dallin',
    'The path of those upon whom You have bestowed favor, not of those who have evoked Your anger or of those who are astray',
    40.2
  ]
].map((l, i) => [l[0], l[1], l[2], l[3], i ? 'Quran 1:' + i : l[4]]);
const TASHAHHUD = [
  ['التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ', 'At tahiyyatu lillahi was salawatu wat tayyibat', 'All greetings, prayers and good things are for Allah'],
  [
    'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
    'As salamu alayka ayyuhan nabiyyu wa rahmatullahi wa barakatuh',
    'Peace be upon you, O Prophet, and the mercy of Allah and His blessings'
  ],
  ['السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ', 'As salamu alayna wa ala ibadillahis salihin', 'Peace be upon us and upon the righteous servants of Allah'],
  ['أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللَّهُ', 'Ashhadu an la ilaha illallah', 'I bear witness that there is no god but Allah'],
  ['وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', 'Wa ashhadu anna Muhammadan abduhu wa rasuluh', 'And I bear witness that Muhammad is His servant and Messenger']
].map((l, i) => [...l, i * 5]);
const SALAWAT = [
  ['اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ', 'Allahumma salli ala Muhammad, wa ala ali Muhammad', 'O Allah, send prayers upon Muhammad and the family of Muhammad'],
  ['كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ', 'Kama sallayta ala Ibrahim, wa ala ali Ibrahim', 'as You sent prayers upon Abraham and the family of Abraham'],
  ['إِنَّكَ حَمِيدٌ مَجِيدٌ', 'Innaka hamidun majid', 'You are worthy of praise, full of glory'],
  ['اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ', 'Allahumma barik ala Muhammad, wa ala ali Muhammad', 'O Allah, bless Muhammad and the family of Muhammad'],
  ['كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ', 'Kama barakta ala Ibrahim, wa ala ali Ibrahim', 'as You blessed Abraham and the family of Abraham'],
  ['إِنَّكَ حَمِيدٌ مَجِيدٌ', 'Innaka hamidun majid', 'You are worthy of praise, full of glory']
].map((l, i) => [...l, i * 5]);

/* what is said and done; the order of the movements is the hadith in Sahih al-Bukhari 757. Sources stand with each step */
const PRAY_STEPS = [
  {
    t: 'Before you start',
    d: 'You have made wudu. Your clothes and the place are clean. Face the qibla, here the mihrab, and know in your heart which prayer this is.',
    r: 'Quran 2:144, Sahih al-Bukhari 1',
    p: 0,
    s: 9
  },
  {
    t: 'Begin',
    d: 'Raise your hands to your shoulders or ears and say it. From now on, only the prayer.',
    ar: 'اللهُ أَكْبَر',
    la: 'Allahu akbar',
    en: 'Allah is the Greatest',
    r: 'Sahih al-Bukhari 735, 757',
    p: 'up',
    s: 7
  },
  { t: 'Stand and recite al-Fatiha', d: 'Right hand over the left. After it, recite a few verses you know.', r: 'Sahih al-Bukhari 756', p: 8, s: 57, quran: 1, l: FATIHA },
  {
    t: 'Bow',
    d: 'Say Allahu akbar and bow. Hands on your knees, back level. Stay until you are still.',
    ar: 'سُبْحَانَ رَبِّيَ الْعَظِيم',
    la: 'Subhana rabbiyal azim',
    en: 'Glory to my Lord, the Magnificent',
    r: 'Sahih Muslim 772',
    n: 'three times',
    p: 11,
    s: 9
  },
  {
    t: 'Rise',
    d: 'Stand up straight again, until you are still.',
    ar: 'سَمِعَ اللهُ لِمَنْ حَمِدَه، رَبَّنَا وَلَكَ الْحَمْد',
    la: 'Samiallahu liman hamidah. Rabbana wa lakal hamd',
    en: 'Allah hears the one who praises Him. Our Lord, to You is the praise',
    r: 'Sahih al-Bukhari 789',
    p: 0,
    s: 8
  },
  {
    t: 'Prostrate',
    d: 'Say Allahu akbar and go down. Forehead with nose, both hands, both knees and the toes of both feet on the floor.',
    ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
    la: 'Subhana rabbiyal ala',
    en: 'Glory to my Lord, the Most High',
    r: 'Sahih Muslim 772, Sahih al-Bukhari 812',
    n: 'three times',
    p: 6,
    s: 10
  },
  {
    t: 'Sit',
    d: 'Say Allahu akbar, sit up until you are still, and ask for forgiveness.',
    ar: 'رَبِّ اغْفِرْ لِي',
    la: 'Rabbighfir li',
    en: 'My Lord, forgive me',
    r: 'Sunan Ibn Majah 897',
    p: 12,
    s: 7
  },
  {
    t: 'Prostrate again',
    d: 'Say Allahu akbar and go down again, the same as before. That was one rakah.',
    ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
    la: 'Subhana rabbiyal ala',
    en: 'Glory to my Lord, the Most High',
    r: 'Sahih al-Bukhari 757',
    n: 'three times',
    p: 6,
    s: 9
  },
  {
    t: 'Rise for the second rakah',
    d: 'Say it while you stand up. The first rakah is complete.',
    ar: 'اللهُ أَكْبَر',
    la: 'Allahu akbar',
    en: 'Allah is the Greatest',
    r: 'Sahih al-Bukhari 757, 789',
    p: 0,
    s: 6
  },
  { t: 'Second rakah: recite al-Fatiha', d: 'Right hand over the left. After it, a few verses you know.', r: 'Sahih al-Bukhari 756, 757', p: 8, s: 57, quran: 1, l: FATIHA },
  {
    t: 'Bow',
    d: 'Second rakah. Say Allahu akbar and bow. Hands on your knees, back level. Stay until you are still.',
    ar: 'سُبْحَانَ رَبِّيَ الْعَظِيم',
    la: 'Subhana rabbiyal azim',
    en: 'Glory to my Lord, the Magnificent',
    r: 'Sahih Muslim 772',
    n: 'three times',
    p: 11,
    s: 9
  },
  {
    t: 'Rise',
    d: 'Second rakah. Stand up straight again, until you are still.',
    ar: 'سَمِعَ اللهُ لِمَنْ حَمِدَه، رَبَّنَا وَلَكَ الْحَمْد',
    la: 'Samiallahu liman hamidah. Rabbana wa lakal hamd',
    en: 'Allah hears the one who praises Him. Our Lord, to You is the praise',
    r: 'Sahih al-Bukhari 789',
    p: 0,
    s: 8
  },
  {
    t: 'Prostrate',
    d: 'Second rakah, first prostration. Say Allahu akbar and go down. Forehead with nose, both hands, both knees and the toes of both feet on the floor.',
    ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
    la: 'Subhana rabbiyal ala',
    en: 'Glory to my Lord, the Most High',
    r: 'Sahih Muslim 772, Sahih al-Bukhari 812',
    n: 'three times',
    p: 6,
    s: 10
  },
  {
    t: 'Sit',
    d: 'Second rakah. Say Allahu akbar, sit up until you are still, and ask for forgiveness.',
    ar: 'رَبِّ اغْفِرْ لِي',
    la: 'Rabbighfir li',
    en: 'My Lord, forgive me',
    r: 'Sunan Ibn Majah 897',
    p: 12,
    s: 7
  },
  {
    t: 'Prostrate again',
    d: 'Second rakah, second prostration. Say Allahu akbar and go down again.',
    ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
    la: 'Subhana rabbiyal ala',
    en: 'Glory to my Lord, the Most High',
    r: 'Sahih al-Bukhari 757',
    n: 'three times',
    p: 6,
    s: 9
  },
  { t: 'Sit and bear witness', d: 'Say Allahu akbar and sit. This is the tashahhud. The finger of the right hand points.', r: 'Sahih al-Bukhari 831', p: 12, s: 25, l: TASHAHHUD },
  { t: 'Blessings on the Prophet', d: 'Stay sitting. After these words you may ask Allah for what you need.', r: 'Sahih al-Bukhari 3370', p: 12, s: 30, l: SALAWAT },
  {
    t: 'Salam to the right',
    d: 'Turn your face to the right and say it.',
    ar: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ الله',
    la: 'Assalamu alaikum wa rahmatullah',
    en: 'Peace be upon you, and the mercy of Allah',
    r: 'Sunan Abi Dawud 996',
    p: 'right',
    s: 5
  },
  {
    t: 'Salam to the left',
    d: 'Turn your face to the left and say it again. The prayer is complete.',
    ar: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ الله',
    la: 'Assalamu alaikum wa rahmatullah',
    en: 'Peace be upon you, and the mercy of Allah',
    r: 'Sunan Abi Dawud 996',
    p: 'left',
    s: 6
  }
];

/* two more figures: 11 bowing, 12 sitting on the left foot between the prostrations. Called by poseRig */
function prayPose(R, y, pose, t) {
  const b = Math.sin(t * 1.1) * 0.006;
  R.root.position.y = y;
  R.hip.position.x = 0;
  if (pose === 11) {
    R.hip.position.set(0, 0.92, -0.12);
    R.hip.rotation.set(0, 0, 0);
    R.torso.rotation.set(1.46 + b, 0, 0);
    R.head.rotation.set(0.12, 0, 0);
    for (const [k, n] of [
      ['L', 1],
      ['R', -1]
    ]) {
      R['th' + k].rotation.set(0.12, 0, 0.07 * n);
      R['sh' + k].rotation.set(0.02, 0, 0);
      R['ua' + k].rotation.set(-0.98, 0, 0.1 * n);
      R['fa' + k].rotation.set(0.06, 0, 0);
    }
    return;
  }
  R.hip.position.set(0, 0.3, -0.16);
  R.hip.rotation.set(0, 0, 0);
  R.torso.rotation.set(0.06 + b, 0, 0);
  R.head.rotation.set(0.38, R.turn || 0, 0);
  for (const [k, n] of [
    ['L', 1],
    ['R', -1]
  ]) {
    R['th' + k].rotation.set(-1.42, 0, 0.13 * n);
    R['sh' + k].rotation.set(2.72, 0, 0);
    R['ua' + k].rotation.set(-0.42, 0, 0.1 * n);
    R['fa' + k].rotation.set(-0.72, 0, -0.12 * n);
  }
}
function prayCard(c) {
  const o = PRAY.on;
  let u = PRAY.ui;
  document.body.classList.toggle('praying', !!o);
  if (!o) {
    if (u) u.hidden = true;
    return;
  }
  if (!u) {
    u = PRAY.ui = document.createElement('div');
    u.id = 'pray';
    u.setAttribute('role', 'status');
    u.style.cssText =
      'position:absolute;left:16px;top:calc(84px + env(safe-area-inset-top));width:min(340px,60vw);box-sizing:border-box;background:rgba(8,40,26,.92);color:#fff;border-radius:12px;padding:12px 16px;text-shadow:none;z-index:3;pointer-events:none;font-size:15px;line-height:1.4';
    document.querySelector('#hud').append(u);
  }
  const s = PRAY_STEPS[o.st],
    mk = (t, x, k) => {
      const n = document.createElement(t);
      n.textContent = x;
      if (k) n.style.cssText = k;
      return n;
    },
    l = [
      mk('div', 'Prayer of two rakahs, step ' + (o.st + 1) + ' of ' + PRAY_STEPS.length, 'font-size:13px;color:#ffd97a'),
      mk('b', s.t, 'display:block;font-size:20px;margin:1px 0 3px')
    ];
  const q = s.l ? s.l[o.ln || 0] : [s.ar, s.la, s.en];
  if (s.l) l.push(mk('div', (q[4] ? q[4] + ', ' : '') + 'line ' + ((o.ln || 0) + 1) + ' of ' + s.l.length, 'font-size:13px;opacity:.85'));
  if (q[0]) {
    const a = mk('p', q[0], 'margin:4px 0 2px;font-size:23px;line-height:1.8;text-align:right');
    a.lang = 'ar';
    a.dir = 'rtl';
    l.push(a, mk('div', q[1] + (s.n ? ', ' + s.n : ''), 'font-weight:750;color:#ffd97a'), mk('div', q[2], 'margin-bottom:5px'));
  }
  l.push(mk('div', s.d), mk('div', s.r, 'font-size:12.5px;opacity:.8;margin-top:4px'));
  if (o.st === PRAY_STEPS.length - 1) l.push(mk('div', 'Small details differ between the schools. An imam can show you.', 'font-size:12.5px;margin-top:4px'));
  u.replaceChildren(...l);
  u.hidden = false;
}
function prayBegin(c) {
  const P = c.P;
  PRAY.on = { st: 0, t: 0 };
  P.v = 0;
  P.sitting = false;
  P.yaw = c.qibla();
  c.look.yaw = P.yaw + Math.PI * 0.72;
  c.look.d = 3.6;
  c.look.pitch = 0.22;
  prayStep(c, 0);
}
function prayStep(c, k) {
  const o = PRAY.on;
  if (!o) return;
  if (k >= PRAY_STEPS.length) return prayEnd(c, 1);
  o.st = Math.max(0, k);
  o.t = o.ln = 0;
  const s = PRAY_STEPS[o.st];
  if (PRAY.au) {
    PRAY.au.pause();
    PRAY.au = null;
  }
  if (s.quran && c.save.sound) {
    PRAY.au = new Audio(c.fatiha);
    PRAY.au.volume = 0.7;
    PRAY.au.play().catch(() => {});
  }
  prayCard(c);
}
function prayEnd(c, done) {
  PRAY.on = null;
  if (PRAY.au) {
    PRAY.au.pause();
    PRAY.au = null;
  }
  prayCard(c);
  c.look.d = 5;
  if (done) {
    c.save.prayed = 1;
    c.store();
    c.toast('That is the prayer', 'Two rakahs, as in Fajr. Dhuhr, Asr and Isha have four, Maghrib has three.', 7);
  }
}
function prayActs(c, acts) {
  // true while the lesson runs
  if (PRAY.on) {
    acts.push(['E', 'Next step', () => PRAY.on && prayStep(c, PRAY.on.st + 1)], ['X', 'Stop', () => prayEnd(c)]);
    if (PRAY.on.st) acts.push(['Q', 'Step back', () => PRAY.on && prayStep(c, PRAY.on.st - 1)]);
    return true;
  }
  if (c.canPray()) acts.push(['L', 'Learn how to pray', () => prayBegin(c)]);
  return false;
}
function prayFigure(c, R) {
  // the player's own figure while the lesson runs; returns the pose number
  const o = PRAY.on,
    s = PRAY_STEPS[o.st];
  R.turn = 0;
  return typeof s.p === 'number' ? s.p : s.p === 'right' || s.p === 'left' ? 12 : 0;
}
function prayAfter(c, R) {
  const o = PRAY.on,
    s = PRAY_STEPS[o.st];
  if (s.p === 'up') {
    const k = Math.min(1, o.t / 1.2) * (o.t > 4.5 ? Math.max(0, 1 - (o.t - 4.5)) : 1);
    for (const [q, n] of [
      ['L', 1],
      ['R', -1]
    ]) {
      R['ua' + q].rotation.set(-0.55 * k, 0, 0.75 * n * k);
      R['fa' + q].rotation.set(-2.35 * k, 0, 0);
    }
  }
  if (s.p === 'right' || s.p === 'left') R.head.rotation.set(0.1, Math.min(1, o.t / 0.8) * (s.p === 'right' ? -1.05 : 1.05), 0);
  if (s.p === 12 && /witness/.test(s.t)) R.faR.rotation.x = -0.8;
}
function prayTick(c, dt) {
  const o = PRAY.on;
  if (o) {
    const P = c.P;
    if (P.v > 0.8 || P.car || c.hush()) prayEnd(c);
    else {
      o.t += dt;
      P.yaw = c.qibla();
      const s = PRAY_STEPS[o.st],
        a = PRAY.au,
        on = a && !a.error && a.currentTime > 0; // with sound the recitation itself is the clock, and the step lasts until its end
      if (s.l) {
        const t = on ? a.currentTime + 0.15 : o.t,
          n = Math.max(
            0,
            s.l.findLastIndex(q => q[3] <= t)
          );
        if (n !== o.ln) {
          o.ln = n;
          prayCard(c);
        }
      }
      if (on ? a.ended : o.t > s.s) prayStep(c, o.st + 1);
    }
  }
  if (!c.playing()) return;
  const d = new Date(),
    k = d.toISOString().slice(0, 10);
  if (k !== PRAY.day) {
    PRAY.day = k;
    PRAY.times = prayerTimes(d);
    PRAY.real = -1;
  }
  const now = d.getUTCHours() + d.getUTCMinutes() / 60,
    h = c.hour(),
    upto = v => PRAYERS.reduce((n, p, i) => (v >= PRAY.times[p] ? i : n), -1),
    a = upto(now),
    b = upto(h);
  if (PRAY.real < 0) PRAY.real = a + 10;
  else if (PRAY.real !== a + 10) {
    PRAY.real = a + 10;
    if (a >= 0) return call(c, PRAYERS[a], 1);
  }
  if (PRAY.last !== b) {
    const first = PRAY.last === -1 && !PRAY.seen;
    PRAY.seen = 1;
    PRAY.last = b;
    if (!first && b >= 0 && c.kicFar() < 170 && !c.hush()) call(c, PRAYERS[b], 0);
  }
}
function call(c, name, real) {
  // the words of the call one after the other; the recording too, where there is one
  c.toast('It is time for ' + name, real ? 'Now, in Kumasi.' : 'By the clock of the game.', 6);
  if (c.kicFar() > 170 || PRAY.on) return;
  const l = [...ADHAN];
  if (name === 'Fajr') l.splice(5, 0, ['الصَّلَاةُ خَيْرٌ مِنَ النَّوْم', 'Prayer is better than sleep']);
  let u = document.querySelector('#adhan');
  if (!u) {
    u = document.createElement('div');
    u.id = 'adhan';
    u.setAttribute('role', 'status');
    u.style.cssText =
      'position:absolute;left:50%;top:30%;transform:translateX(-50%);width:min(560px,90vw);text-align:center;background:rgba(8,40,26,.82);border-radius:14px;padding:12px 20px;text-shadow:none;color:#fff;pointer-events:none';
    document.querySelector('#hud').append(u);
  }
  PRAY.voice ||= new Audio('snd/adhan.mp3');
  if (c.save.sound) {
    PRAY.voice.currentTime = 0;
    PRAY.voice.volume = 0.7;
    PRAY.voice.play().catch(() => {});
  } // silent until there is a recording under that name
  let i = 0;
  clearInterval(PRAY.calls);
  const next = () => {
    if (i >= l.length || !c.playing()) {
      u.hidden = true;
      clearInterval(PRAY.calls);
      return;
    }
    const a = document.createElement('p'),
      e = document.createElement('p');
    a.lang = 'ar';
    a.dir = 'rtl';
    a.style.cssText = 'margin:0;font-size:30px;line-height:1.7';
    e.style.cssText = 'margin:0;font-size:17px';
    [a.textContent, e.textContent] = l[i++];
    u.replaceChildren(a, e);
    u.hidden = false;
  };
  next();
  PRAY.calls = setInterval(next, 4200);
}
function prayOpen(c) {
  const d = new Date(),
    t = prayerTimes(d),
    now = d.getUTCHours() + d.getUTCMinutes() / 60;
  let n = PRAYERS.find(p => t[p] > now),
    left = n ? t[n] - now : 24 - now + prayerTimes(new Date(+d + 864e5)).Fajr;
  n ||= 'Fajr';
  const m = Math.round(left * 60);
  c.close();
  c.talk(
    'Prayer times in Kumasi, ' + d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }),
    PRAYERS.map(p => p + ' ' + prayClock(t[p])).join(', ') +
      '. Sunrise ' +
      prayClock(t.Sunrise) +
      '. Next is ' +
      n +
      ', in ' +
      (m > 59 ? Math.floor(m / 60) + ' h ' : '') +
      (m % 60) +
      ' min. Worked out from the sun (Muslim World League angles). The mosque’s own notice comes first.',
    [
      ['Learn how to pray', () => c.lesson()],
      ['Read the prayer booklet', () => c.booklet()],
      ['Close', null]
    ]
  );
}
