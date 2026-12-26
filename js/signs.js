/* Signs: a stand in the lobby of the Islamic Centre for visitors, Muslim or not. Ten cards, each with a verse of the Quran, what people have found out since,
   an honest note on how the verse is read, and a question to take home. The verses are the Saheeh International translation and the Uthmani text, unchanged. */
const SIGNS = [
  {
    t: 'Look around you',
    q: '41:53',
    pic: 'field',
    ar: 'سَنُرِيهِمۡ ءَايَٰتِنَا فِي ٱلۡأٓفَاقِ وَفِيٓ أَنفُسِهِمۡ حَتَّىٰ يَتَبَيَّنَ لَهُمۡ أَنَّهُ ٱلۡحَقُّۗ أَوَلَمۡ يَكۡفِ بِرَبِّكَ أَنَّهُۥ عَلَىٰ كُلِّ شَيۡءٖ شَهِيدٌ',
    en: 'We will show them Our signs in the horizons and within themselves until it becomes clear to them that it is the truth. But is it not sufficient concerning your Lord that He is, over all things, a Witness',
    now: 'The Quran often stops and asks the reader to look: at the sky, at rain, at the ground, at a child being born. It calls these things signs. They point to the One who made them.',
    note: 'The Quran is a book of guidance. It is not a science textbook, so each card also says where people read a verse in different ways. Weigh it yourself.',
    ask: 'What would you expect to find in a book, if it came from the One who made all this?'
  },
  {
    t: 'A beginning',
    q: '21:30',
    pic: 'begin',
    ar: 'أَوَلَمۡ يَرَ ٱلَّذِينَ كَفَرُوٓاْ أَنَّ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَ كَانَتَا رَتۡقٗا فَفَتَقۡنَٰهُمَاۖ وَجَعَلۡنَا مِنَ ٱلۡمَآءِ كُلَّ شَيۡءٍ حَيٍّۚ أَفَلَا يُؤۡمِنُونَ',
    en: 'Have those who disbelieved not considered that the heavens and the earth were a joined entity, and We separated them and made from water every living thing? Then will they not believe',
    now: 'Until the last century, many scientists thought the universe had always been there. Then the evidence changed. Scientists now say it was once very hot and dense, and has been spreading out for almost 14 billion years.',
    note: 'Some early commentators explained this verse as sky without rain and earth without plants, until Allah opened both. Others spoke of one mass that was split apart. The verse does not describe the Big Bang in detail.',
    ask: 'If the universe began, what was it that began it?'
  },
  {
    t: 'A sky that grows',
    q: '51:47',
    pic: 'galaxy',
    ar: 'وَٱلسَّمَآءَ بَنَيۡنَٰهَا بِأَيۡيْدٖ وَإِنَّا لَمُوسِعُونَ',
    en: 'And the heaven We constructed with strength, and indeed, We are [its] expander',
    now: 'In 1927 Georges Lemaître worked out that the universe is expanding. In 1929 Edwin Hubble published measurements showing that distant galaxies are moving away from us.',
    note: 'The Arabic word mūsiʿūn can mean “We are expanding it” or “We have vast power”. Older commentaries, such as Ibn Kathir, speak of a sky made wide. Many readers today see the expanding universe in it.',
    ask: 'How would someone in a desert town, fourteen centuries ago, come to choose that word?'
  },
  {
    t: 'Made from water',
    q: '24:45',
    pic: 'water',
    ar: 'وَٱللَّهُ خَلَقَ كُلَّ دَآبَّةٖ مِّن مَّآءٖۖ فَمِنۡهُم مَّن يَمۡشِي عَلَىٰ بَطۡنِهِۦ وَمِنۡهُم مَّن يَمۡشِي عَلَىٰ رِجۡلَيۡنِ وَمِنۡهُم مَّن يَمۡشِي عَلَىٰٓ أَرۡبَعٖۚ يَخۡلُقُ ٱللَّهُ مَا يَشَآءُۚ إِنَّ ٱللَّهَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٞ',
    en: 'Allah has created every [living] creature from water. And of them are those that move on their bellies, and of them are those that walk on two legs, and of them are those that walk on four. Allah creates what He wills. Indeed, Allah is over all things competent',
    now: "Every living thing we have found needs water. More than half of an adult's body is water. When scientists look for life on other worlds, they look for water first.",
    note: 'People long before Islam also saw how much life depends on water, and some Greek thinkers wrote about it. The verse uses water to point to its Maker.',
    ask: 'One simple thing, and so many kinds of life. What does that say to you?'
  },
  {
    t: 'Iron, sent down',
    q: '57:25',
    pic: 'iron',
    ar: 'لَقَدۡ أَرۡسَلۡنَا رُسُلَنَا بِٱلۡبَيِّنَٰتِ وَأَنزَلۡنَا مَعَهُمُ ٱلۡكِتَٰبَ وَٱلۡمِيزَانَ لِيَقُومَ ٱلنَّاسُ بِٱلۡقِسۡطِۖ وَأَنزَلۡنَا ٱلۡحَدِيدَ فِيهِ بَأۡسٞ شَدِيدٞ وَمَنَٰفِعُ لِلنَّاسِ وَلِيَعۡلَمَ ٱللَّهُ مَن يَنصُرُهُۥ وَرُسُلَهُۥ بِٱلۡغَيۡبِۚ إِنَّ ٱللَّهَ قَوِيٌّ عَزِيزٞ',
    en: 'We have already sent Our messengers with clear evidences and sent down with them the Scripture and the balance that the people may maintain [their affairs] in justice. And We sent down iron, wherein is great military might and benefits for the people, and so that Allah may make evident those who support Him and His messengers unseen. Indeed, Allah is Powerful and Exalted in Might',
    now: 'The iron in the Earth, and in your blood, was made inside stars long before there was an Earth. Some of the oldest iron objects we know, beads from Egypt more than 5,000 years old, were made from a meteorite.',
    note: 'The Quran also says that cattle were “sent down” (39:6), so many scholars read the word as “given to you”. Both readings are found among Muslims.',
    ask: 'The iron in your blood is older than the Earth. Who meant it for you?'
  },
  {
    t: 'Darkness in the deep sea',
    q: '24:40',
    pic: 'sea',
    ar: 'أَوۡ كَظُلُمَٰتٖ فِي بَحۡرٖ لُّجِّيّٖ يَغۡشَىٰهُ مَوۡجٞ مِّن فَوۡقِهِۦ مَوۡجٞ مِّن فَوۡقِهِۦ سَحَابٞۚ ظُلُمَٰتُۢ بَعۡضُهَا فَوۡقَ بَعۡضٍ إِذَآ أَخۡرَجَ يَدَهُۥ لَمۡ يَكَدۡ يَرَىٰهَاۗ وَمَن لَّمۡ يَجۡعَلِ ٱللَّهُ لَهُۥ نُورٗا فَمَا لَهُۥ مِن نُّورٍ',
    en: 'Or [they are] like darknesses within an unfathomable sea which is covered by waves, upon which are waves, over which are clouds - darknesses, some of them upon others. When one puts out his hand [therein], he can hardly see it. And he to whom Allah has not granted light - for him there is no light',
    now: 'Little sunlight goes deeper than about 200 metres, and below 1,000 metres there is none. Waves also travel deep inside the sea, between layers of water, where nobody on a beach can see them.',
    note: 'The verse is a picture of a life without faith. It does not say it is teaching about the ocean. The waves in it can also be read as one wave following another.',
    ask: 'Have you ever felt lost in a dark like that? What would light look like for you?'
  },
  {
    t: 'Before you were born',
    q: '23:12-14',
    pic: 'womb',
    ar: 'وَلَقَدۡ خَلَقۡنَا ٱلۡإِنسَٰنَ مِن سُلَٰلَةٖ مِّن طِينٖ ثُمَّ جَعَلۡنَٰهُ نُطۡفَةٗ فِي قَرَارٖ مَّكِينٖ ثُمَّ خَلَقۡنَا ٱلنُّطۡفَةَ عَلَقَةٗ فَخَلَقۡنَا ٱلۡعَلَقَةَ مُضۡغَةٗ فَخَلَقۡنَا ٱلۡمُضۡغَةَ عِظَٰمٗا فَكَسَوۡنَا ٱلۡعِظَٰمَ لَحۡمٗا ثُمَّ أَنشَأۡنَٰهُ خَلۡقًا ءَاخَرَۚ فَتَبَارَكَ ٱللَّهُ أَحۡسَنُ ٱلۡخَٰلِقِينَ',
    en: 'And certainly did We create man from an extract of clay Then We placed him as a sperm-drop in a firm lodging Then We made the sperm-drop into a clinging clot, and We made the clot into a lump [of flesh], and We made [from] the lump, bones, and We covered the bones with flesh; then We developed him into another creation. So blessed is Allah, the best of creators',
    now: 'The verses describe a person growing step by step, from a drop to something that clings to the womb, then a small lump, then bones and flesh. An embryo does attach itself to the wall of the womb and does pass through stages.',
    note: 'People argue about this one. Greek doctors had also written about stages, and in the womb cartilage and muscle form at about the same time, with bone hardening later. The verses are asking you to remember how small you were.',
    ask: 'You did nothing to bring yourself here. Who cared for you when nobody could see you?'
  },
  {
    t: 'Your fingertips',
    q: '75:3-4',
    pic: 'finger',
    ar: 'أَيَحۡسَبُ ٱلۡإِنسَٰنُ أَلَّن نَّجۡمَعَ عِظَامَهُۥ بَلَىٰ قَٰدِرِينَ عَلَىٰٓ أَن نُّسَوِّيَ بَنَانَهُۥ',
    en: 'Does man think that We will not assemble his bones Yes. [We are] Able [even] to proportion his fingertips',
    now: 'In the 1800s people learned that the lines on each finger can be used to tell one person from another. Even identical twins have different prints.',
    note: 'The verse speaks of putting a person together again after death, down to the smallest bones and tips of the fingers. It does not mention prints. Many readers find the choice of fingertips striking.',
    ask: 'If He made you once, in this much detail, is it hard for Him to do it again?'
  },
  {
    t: 'A promise about Rome',
    q: '30:2-4',
    pic: 'rome',
    ar: 'غُلِبَتِ ٱلرُّومُ فِيٓ أَدۡنَى ٱلۡأَرۡضِ وَهُم مِّنۢ بَعۡدِ غَلَبِهِمۡ سَيَغۡلِبُونَ فِي بِضۡعِ سِنِينَۗ لِلَّهِ ٱلۡأَمۡرُ مِن قَبۡلُ وَمِنۢ بَعۡدُۚ وَيَوۡمَئِذٖ يَفۡرَحُ ٱلۡمُؤۡمِنُونَ',
    en: 'The Byzantines have been defeated In the nearest land. But they, after their defeat, will overcome Within three to nine years. To Allah belongs the command before and after. And that day the believers will rejoice',
    now: 'Around the year 614 the Persians had beaten the Romans and taken Jerusalem. The Quran said that the Romans would win within three to nine years. From 622 the emperor Heraclius began to win, and by 628 the war was over in his favour.',
    note: 'Historians still discuss the exact dates. Muslim tradition says that people in Makkah placed bets on this verse while the result was still unknown.',
    ask: 'Would you have dared to say this in public, with the Romans losing?'
  },
  {
    t: 'The choice is yours',
    q: '2:256',
    pic: 'door',
    ar: 'لَآ إِكۡرَاهَ فِي ٱلدِّينِۖ قَد تَّبَيَّنَ ٱلرُّشۡدُ مِنَ ٱلۡغَيِّۚ فَمَن يَكۡفُرۡ بِٱلطَّـٰغُوتِ وَيُؤۡمِنۢ بِٱللَّهِ فَقَدِ ٱسۡتَمۡسَكَ بِٱلۡعُرۡوَةِ ٱلۡوُثۡقَىٰ لَا ٱنفِصَامَ لَهَاۗ وَٱللَّهُ سَمِيعٌ عَلِيمٌ',
    en: 'There shall be no compulsion in [acceptance of] the religion. The right course has become clear from the wrong. So whoever disbelieves in Taghut and believes in Allah has grasped the most trustworthy handhold with no break in it. And Allah is Hearing and Knowing',
    now: 'Nobody can be forced to believe. Muslims believe that there is one God, who made you, knows you and hears you, and that He sent Abraham, Moses, Jesus and Muhammad, peace be upon them, with the same call: worship Him alone.',
    note: 'You need no ceremony to begin looking. Read a page of the Quran. Listen to the talk in the hall. Ask a Muslim you trust. You can also speak to God in your own words tonight, and ask Him to show you what is true.',
    ask: 'Where would you like to go from here?'
  }
];
const SIGN_LINKS = [
  // where the facts on the cards come from
  ['The beginning of the universe, NASA', 'https://spaceplace.nasa.gov/big-bang/'],
  ['How far light goes into the sea, NOAA', 'https://oceanservice.noaa.gov/facts/light_travel.html'],
  ['Where the elements were made, NASA', 'https://science.nasa.gov/image-article/apod-2016-january-25-where-your-elements-came-from/'],
  ['Twins and fingerprints, Live Science', 'https://www.livescience.com/32247-do-identical-twins-have-identical-fingerprints.html'],
  ['Ibn Kathir on 51:47', 'https://quran.com/51:47/tafsirs/en-tafisr-ibn-kathir']
];
const signs = { n: 0, env: null };

// the text writes open tanwin with three signs that the typeface draws wrongly; these are the same signs under their newer codes
const arabic = s => s.replace(/[\u0656\u0657\u065e]/g, c => ({ '\u0656': '\u08f2', '\u0657': '\u08f0', '\u065e': '\u08f1' })[c]);

/* a small drawing for each card */
function signPic(cv, kind) {
  const g = cv.getContext('2d'),
    w = cv.width,
    h = cv.height;
  let seed = 11;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    dot = (x, y, s, c, a = 1) => {
      g.globalAlpha = a;
      g.fillStyle = c;
      g.beginPath();
      g.arc(x, y, s, 0, 7);
      g.fill();
      g.globalAlpha = 1;
    };
  const sky = (...c) => {
      const l = g.createLinearGradient(0, 0, 0, h);
      c.forEach((k, i) => l.addColorStop(i / (c.length - 1), k));
      g.fillStyle = l;
      g.fillRect(0, 0, w, h);
    },
    stars = (n, y1 = h) => {
      for (let i = 0; i < n; i++) dot(r() * w, r() * y1, r() * 1.7 + 0.4, '#fff', 0.3 + r() * 0.7);
    },
    glow = (x, y, s, c) => {
      const l = g.createRadialGradient(x, y, 0, x, y, s);
      l.addColorStop(0, c);
      l.addColorStop(1, 'transparent');
      g.fillStyle = l;
      g.fillRect(0, 0, w, h);
    };
  if (kind === 'field') {
    sky('#0b1838', '#27457a', '#e59a5b');
    stars(150, h * 0.6);
    glow(w * 0.7, h, h * 1.1, 'rgba(255,214,130,.8)');
    g.fillStyle = '#10251a';
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x < w + 8; x += 8) g.lineTo(x, h * 0.8 - Math.sin(x / 150) * 18 - Math.sin(x / 47) * 6);
    g.lineTo(w, h);
    g.fill();
  }
  if (kind === 'begin') {
    sky('#07060f', '#140d24');
    for (let i = 0; i < 700; i++) {
      const a = r() * 6.283,
        d = r() ** 0.6 * w * 0.6;
      dot(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d * 0.62, r() * 1.9 + 0.3, ['#fff', '#ffd9a0', '#9ec2ff'][i % 3], 0.35 + r() * 0.6);
    }
    glow(w / 2, h / 2, h * 0.75, 'rgba(255,240,205,1)');
  }
  if (kind === 'galaxy') {
    sky('#060a18', '#0d1530');
    stars(120);
    for (const [x, y, s, c, t] of [
      [0.5, 0.5, 1.25, '#ffe0a6', 0.4],
      [0.2, 0.3, 0.55, '#a9c8ff', -0.5],
      [0.82, 0.7, 0.6, '#ffc4b0', 0.9],
      [0.76, 0.2, 0.3, '#cfe0ff', 0],
      [0.27, 0.8, 0.35, '#ffe9c4', 1.3]
    ]) {
      for (let i = 0; i < 420; i++) {
        const arm = (i % 2) * Math.PI,
          d = r() ** 0.7,
          a = arm + d * 5 + (r() - 0.5) * 0.6,
          px = Math.cos(a) * d * 88 * s,
          py = Math.sin(a) * d * 40 * s;
        dot(x * w + px * Math.cos(t) - py * Math.sin(t), y * h + px * Math.sin(t) + py * Math.cos(t), r() * 1.5 * s + 0.3, c, 0.7 - d * 0.4);
      }
    }
  }
  if (kind === 'water') {
    sky('#bfe3ee', '#5aa9c4', '#17627f');
    for (let k = 0; k < 7; k++) {
      g.strokeStyle = 'rgba(255,255,255,' + (0.65 - k * 0.08) + ')';
      g.lineWidth = 3;
      g.beginPath();
      g.ellipse(w / 2, h * 0.66, 26 + k * 48, 7 + k * 13, 0, 0, 7);
      g.stroke();
    }
    g.fillStyle = '#f4fcff';
    g.beginPath();
    g.moveTo(w / 2, h * 0.1);
    g.bezierCurveTo(w / 2 + 40, h * 0.32, w / 2 + 30, h * 0.48, w / 2, h * 0.48);
    g.bezierCurveTo(w / 2 - 30, h * 0.48, w / 2 - 40, h * 0.32, w / 2, h * 0.1);
    g.fill();
  }
  if (kind === 'iron') {
    sky('#0a0e1c', '#2a1a1c', '#5a2c1c');
    stars(110, h * 0.8);
    const l = g.createLinearGradient(w * 0.16, h * 0.1, w * 0.62, h * 0.62);
    l.addColorStop(0, 'rgba(255,190,90,0)');
    l.addColorStop(1, 'rgba(255,225,160,1)');
    g.fillStyle = l;
    g.beginPath();
    g.moveTo(w * 0.16, h * 0.08);
    g.lineTo(w * 0.635, h * 0.54);
    g.lineTo(w * 0.605, h * 0.68);
    g.fill();
    glow(w * 0.63, h * 0.62, 90, 'rgba(255,200,120,.9)');
    dot(w * 0.63, h * 0.62, 17, '#4a3a34');
    dot(w * 0.624, h * 0.6, 6, '#7d655a');
  }
  if (kind === 'sea') {
    sky('#3f9fc0', '#125a86', '#062542', '#010812', '#000308');
    for (let k = 0; k < 5; k++) {
      g.strokeStyle = 'rgba(190,235,250,' + (0.55 - k * 0.1) + ')';
      g.lineWidth = 3;
      g.beginPath();
      for (let x = 0; x <= w; x += 6) g.lineTo(x, 14 + k * 30 + Math.sin(x / (60 + k * 22) + k) * (5 + k * 2));
      g.stroke();
    }
  }
  if (kind === 'womb') {
    sky('#3b1216', '#5e2022');
    glow(w / 2, h / 2, h * 0.95, 'rgba(255,170,130,.75)');
    g.strokeStyle = 'rgba(255,225,205,.55)';
    g.lineWidth = 3;
    g.beginPath();
    g.ellipse(w / 2, h / 2, h * 0.62, h * 0.4, 0, 0, 7);
    g.stroke();
    g.fillStyle = g.strokeStyle = '#ffd9c4';
    g.lineCap = 'round';
    g.beginPath();
    g.ellipse(w / 2 - 26, h * 0.4, 33, 29, 0.5, 0, 7);
    g.fill();
    for (const [a, b, c, d] of [
      [38, 0, 16, 0],
      [13, -20, 14, 0],
      [13, -18, 38, 0]
    ]) {
      g.lineWidth = a;
      g.beginPath();
      if (a === 38) {
        g.moveTo(w / 2 + 6, h * 0.4);
        g.quadraticCurveTo(w / 2 + 58, h * 0.5, w / 2 + 14, h * 0.72);
      } else {
        g.moveTo(w / 2 + 14, h * 0.5 + c);
        g.quadraticCurveTo(w / 2 - 10, h * 0.56 + c, w / 2 + b, h * 0.5 + c);
      }
      g.stroke();
    }
  }
  if (kind === 'finger') {
    sky('#efe4cf', '#d9c6a4');
    g.strokeStyle = '#6a4128';
    g.lineWidth = 3.4;
    for (let k = 1; k < 15; k++) {
      g.beginPath();
      for (let a = -0.02; a < 6.3; a += 0.05) {
        const d = k * 9.2 + Math.sin(a * 3 + k * 0.5) * 1.7;
        g.lineTo(w / 2 + Math.cos(a) * d * 0.82 + Math.sin(a) * k * 1.4, h * 0.56 + Math.sin(a) * d * (a > Math.PI ? 1 : 1.25));
      }
      g.stroke();
    }
  }
  if (kind === 'rome') {
    sky('#f3c98b', '#d98b56', '#8a4a36');
    glow(w * 0.5, h * 0.8, h, 'rgba(255,240,200,.8)');
    g.fillStyle = '#4a241d';
    g.fillRect(0, h * 0.88, w, h * 0.12);
    for (let i = 0; i < 9; i++) {
      const x = w * 0.1 + i * w * 0.1;
      if (i === 6) {
        g.fillRect(x - 9, h * 0.62, 18, h * 0.3);
        continue;
      }
      g.fillRect(x - 9, h * 0.32, 18, h * 0.6);
      g.fillRect(x - 14, h * 0.29, 28, 8);
    }
    g.fillRect(w * 0.07, h * 0.2, w * 0.58, h * 0.09);
  }
  if (kind === 'door') {
    sky('#0c2419', '#12382a');
    const x = w / 2,
      a = h * 0.14;
    glow(x, h * 0.6, h * 1.1, 'rgba(255,226,150,.65)');
    g.fillStyle = '#fff3cf';
    g.beginPath();
    g.moveTo(x - 46, h);
    g.lineTo(x - 46, h * 0.46);
    g.quadraticCurveTo(x - 44, h * 0.26, x, a);
    g.quadraticCurveTo(x + 44, h * 0.26, x + 46, h * 0.46);
    g.lineTo(x + 46, h);
    g.fill();
    g.strokeStyle = '#d9b45a';
    g.lineWidth = 6;
    g.stroke();
  }
}
function signsDraw() {
  const c = SIGNS[signs.n],
    $ = q => document.querySelector(q),
    end = signs.n === SIGNS.length - 1;
  $('#sTitle').textContent = c.t;
  signPic($('#sPic'), c.pic);
  $('#sAr').textContent = arabic(c.ar);
  $('#sEn').textContent = '“' + c.en + '”';
  $('#sRef').textContent = 'Quran ' + c.q;
  $('#sNowT').textContent = end ? 'What Muslims believe' : signs.n ? 'What we know now' : 'Why this stand is here';
  $('#sNow').textContent = c.now;
  $('#sNoteT').textContent = end ? 'If you want to look further' : 'Worth knowing';
  $('#sNote').textContent = c.note;
  $('#sAsk').textContent = c.ask;
  $('#sCount').textContent = signs.n + 1 + ' of ' + SIGNS.length;
  $('#sPrev').disabled = !signs.n;
  $('#sNext').hidden = end;
  $('#sMore').hidden = !end;
  if (end) signs.env.done?.();
}
function signsInit(env) {
  // env: { open(sheet), read(booklet), close(), sit(), done() }
  signs.env = env;
  const $ = q => document.querySelector(q),
    go = d => {
      signs.n = Math.max(0, Math.min(SIGNS.length - 1, signs.n + d));
      signsDraw();
      $('#signs').scrollTop = 0;
    };
  $('#sPrev').onclick = () => go(-1);
  $('#sNext').onclick = () => go(1);
  $('#sQuran').onclick = () => env.open('quran');
  $('#sGuide').onclick = () => env.read('islam');
  $('#sSalah').onclick = $('#pRead').onclick = () => env.read('salah');
  $('#sListen').onclick = () => env.close();
  $('#sAgain').onclick = () => go(-99);
  $('#bSigns').onclick = () => env.open('signs');
  addEventListener('keydown', e => {
    if ($('#signs').hidden || !/^Arrow(Left|Right)$/.test(e.code)) return;
    go(e.code === 'ArrowLeft' ? -1 : 1);
    e.preventDefault();
  });
  giftInit();
  $('#sLinks').replaceChildren(
    ...SIGN_LINKS.map(([t, u]) => {
      const a = document.createElement('a');
      a.textContent = t;
      a.href = u;
      a.target = '_blank';
      a.rel = 'noopener';
      return a;
    })
  );
}

/* ---------- the Quran as a free book: Arabic with the visitor's language under each verse ---------- */
const GIFT_AT = 'https://mhobgstudio.github.io/knust-islamic-centre/';
const GIFTS = [
  // code, name, name in English, file, translator, size in MB
  ['en', 'English', 'English', 'quran-arabic-english.pdf', 'Saheeh International', 9],
  ['fr', 'Français', 'French', 'quran-arabic-french.pdf', 'Muhammad Hamidullah', 9],
  ['es', 'Español', 'Spanish', 'quran-arabic-spanish.pdf', 'Julio Cortés', 9],
  ['pt', 'Português', 'Portuguese', 'quran-arabic-portuguese.pdf', 'Samir El-Hayek', 9],
  ['id', 'Bahasa Indonesia', 'Indonesian', 'quran-arabic-indonesian.pdf', 'Indonesian Ministry of Religious Affairs', 9],
  ['ur', 'اردو', 'Urdu', 'quran-arabic-urdu.pdf', 'Fateh Muhammad Jalandhry', 17],
  ['hi', 'हिन्दी', 'Hindi', 'quran-arabic-hindi.pdf', 'Muhammad Farooq Khan and Muhammad Ahmed', 13],
  ['bn', 'বাংলা', 'Bengali', 'quran-arabic-bengali.pdf', 'Muhiuddin Khan', 12],
  ['zh', '中文', 'Chinese', 'quran-arabic-chinese.pdf', 'Ma Jian', 10]
];
const gift = { l: 'en', busy: false };
const SALAH_PDF = ['salah', '', 'the prayer booklet', 'my-prayer-guide.pdf', 'Tenfold Initiative', 2.6];
const GUIDE_PDF = ['guide', '', 'the guide to Islam', 'understanding-islam.pdf', 'I. A. Ibrahim', 4.9];
const giftUrl = g =>
  (location.hostname === 'mhobgstudio.github.io' || typeof VISIT !== 'undefined' ? '' : GIFT_AT) +
  (g === SALAH_PDF ? 'books/salah/' : g === GUIDE_PDF ? 'books/guide/' : 'books/quran/') +
  g[3];
function giftDraw() {
  const $ = q => document.querySelector(q),
    g = GIFTS.find(g => g[0] === gift.l),
    a = $('#gGet');
  $('#gLang').value = gift.l;
  a.href = giftUrl(g);
  a.download = g[3];
  a.textContent = 'Download in Arabic and ' + g[2];
  $('#gWho').textContent = 'PDF, ' + g[5] + ' MB. Translation: ' + g[4] + '.';
}
async function giftGet(e, g, name, at) {
  // on another address the browser would only open the file, so fetch it first and then save it
  const say = t => (document.querySelector(at).textContent = t);
  if (e.currentTarget.href.startsWith(location.origin)) return say('Your ' + name + ' is downloading. Look in your downloads.');
  if (!/(^|\.)knust-open-world\.pages\.dev$|^localhost$|^127\./.test(location.hostname)) return say('The ' + name + ' opens in a new tab. Save it from there.');
  e.preventDefault();
  if (gift.busy) return;
  gift.busy = true;
  say('Getting your ' + name + '.');
  try {
    const r = await fetch(giftUrl(g));
    if (!r.ok) throw 0;
    const all = +r.headers.get('content-length') || g[5] * 1048576,
      rd = r.body.getReader(),
      parts = [];
    let n = 0;
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      parts.push(value);
      n += value.length;
      say('Getting your ' + name + ': ' + Math.min(99, Math.floor((n / all) * 100)) + '%');
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(parts, { type: 'application/pdf' }));
    a.download = g[3];
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    say('Saved in your downloads as ' + g[3] + '.');
  } catch {
    say('The download stopped. Check your connection and try again.');
  }
  gift.busy = false;
}
function giftInit() {
  const $ = q => document.querySelector(q),
    my = (navigator.languages || [navigator.language || 'en']).map(l => l.slice(0, 2).toLowerCase()).find(l => GIFTS.some(g => g[0] === l));
  if (my) gift.l = my;
  $('#gLang').replaceChildren(
    ...GIFTS.map(g => {
      const o = document.createElement('option');
      o.value = g[0];
      o.textContent = g[1] === g[2] ? g[1] : g[1] + ' (' + g[2] + ')';
      return o;
    })
  );
  $('#gLang').onchange = e => {
    gift.l = e.target.value;
    $('#gSay').textContent = '';
    giftDraw();
  };
  $('#gGet').onclick = e =>
    giftGet(
      e,
      GIFTS.find(g => g[0] === gift.l),
      'Quran',
      '#gSay'
    );
  for (const [id, g, name, say] of [
    ['#pGet', SALAH_PDF, 'booklet', '#pSay'],
    ['#iGet', GUIDE_PDF, 'guide', '#iSay']
  ]) {
    const a = $(id);
    a.href = giftUrl(g);
    a.download = g[3];
    a.onclick = e => giftGet(e, g, name, say);
  }
  $('#qRead').onclick = () => signs.env.open('quran');
  $('#iRead').onclick = () => signs.env.read('islam');
  for (const b of document.querySelectorAll('.allbooks')) b.onclick = () => signs.env.open('gift'); // every book of the shelf can be read here, and each one leads back to the shelf
  $('#sGift').onclick = $('#bGift').onclick = () => signs.env.open('gift');
  $('#gSigns').onclick = () => signs.env.open('signs');
  giftDraw();
  const c = $('#gCov'),
    g = c.getContext('2d');
  g.fillStyle = '#14532f';
  g.fillRect(0, 0, 180, 278);
  g.strokeStyle = '#d9b45a';
  g.lineWidth = 3;
  g.strokeRect(11, 11, 158, 256);
  g.lineWidth = 1;
  g.strokeRect(17, 17, 146, 244);
  g.beginPath();
  g.ellipse(90, 139, 58, 82, 0, 0, 7);
  g.stroke();
  g.fillStyle = '#ecc96f';
  g.textAlign = 'center';
  const words = () => {
    g.font = "34px 'Amiri Quran',Amiri,serif";
    g.fillText('القرآن', 90, 132);
    g.fillText('الكريم', 90, 178);
  };
  document.fonts?.load("34px 'Amiri Quran'", 'القرآن').then(words, words) ?? words(); // the cover on the shelf
}

/* what a player can do beside a stand; p: place in the centre's own frame, y: height of the feet */
function signsActs(acts, p, y, open) {
  const w = KIC.S.w(p[0], p[1]);
  if (
    !(KIC.signs || []).some(s => Math.abs(y - s[2]) < 1 && Math.hypot(p[0] - s[0] - s[3] * 0.4, p[1] - s[1] - s[4] * 0.4) < 1.8) &&
    !(KIC.far || []).some(s => Math.abs(y - s[2]) < 1 && Math.hypot(w[0] - s[0], w[1] - s[1]) < 1.8)
  )
    return false;
  const who = standNear(1.9);
  acts.push(
    ...(who
      ? [
          ['E', 'Talk to ' + who.name, who.meet],
          ['Q', 'Read the signs', () => open('signs')],
          ['F', 'Islamic books', () => open('gift')]
        ]
      : [
          ['E', 'Read the signs', () => open('signs')],
          ['Q', 'Islamic books', () => open('gift')]
        ])
  );
  return true;
}

/* a stand: a tall printed board on two feet, with a small table beside it: free Qurans, and over them a shelf with the guide to Islam and the prayer booklet, covers to both sides. f: the way it faces (0 front, 1 south, -1 north); both: printed on the back too */
function signsStand(S, bx, G, x, z, f = 0, both = false) {
  (KIC.posts ||= []).push({ S, x, z, y: G, f, far: S !== KIC.S });
  if (S === KIC.S) (KIC.signs ||= []).push([x, z, G, f, f ? 0 : 1]);
  else (KIC.far ||= []).push([...S.w(x + f * 0.4, z + (f ? 0 : 0.4)), G]);
  const k = paintSign('kSigns', 420, 960, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h);
    l.addColorStop(0, '#081028');
    l.addColorStop(0.62, '#1d3a5c');
    l.addColorStop(1, '#0f4a2f');
    g.fillStyle = l;
    g.fillRect(0, 0, w, h);
    let s = 5;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 170; i++) {
      g.fillStyle = 'rgba(255,255,255,' + (0.25 + r() * 0.7) + ')';
      g.beginPath();
      g.arc(r() * w, r() * h * 0.7, r() * 2.2 + 0.4, 0, 7);
      g.fill();
    }
    g.fillStyle = '#ffd23c';
    g.font = '900 104px Archivo,Arial';
    g.fillText('Signs', w / 2, 150);
    g.fillStyle = '#fff';
    g.font = '700 34px Archivo,Arial';
    ['Look at the sky.', 'Look at the sea.', 'Look at yourself.'].forEach((t, i) => g.fillText(t, w / 2, 300 + i * 56));
    g.font = '600 27px Archivo,Arial';
    g.fillStyle = '#ffe9a8';
    ['“We will show them Our signs', 'in the horizons and', 'within themselves”'].forEach((t, i) => g.fillText(t, w / 2, 560 + i * 40));
    g.font = '600 22px Archivo,Arial';
    g.fillText('Quran 41:53', w / 2, 690);
    g.fillStyle = '#fff';
    g.font = '800 30px Archivo,Arial';
    g.fillText('First time in a mosque?', w / 2, 786);
    g.fillText('You are welcome here.', w / 2, 828);
    g.fillStyle = '#ffd23c';
    g.fillText('Read or take a free book.', w / 2, 890);
  });
  const at = (u, d) => (f ? [x + f * d, z - f * u] : [x + u, z + d]),
    box = (m, u0, u1, y0, y1, d0, d1, hard) => {
      const a = at(u0, d0),
        b = at(u1, d1);
      bx(m, Math.min(a[0], b[0]), Math.max(a[0], b[0]), G + y0, G + y1, Math.min(a[1], b[1]), Math.max(a[1], b[1]), hard);
    };
  box('kFrame', -0.45, 0.45, 0.1, 2.12, -0.02, 0.02, true);
  for (const e of [-1, 1]) box('kFrame', e * 0.36 - 0.03, e * 0.36 + 0.03, 0, 0.1, -0.2, 0.24);
  for (const e of both ? [1, -1] : [1]) {
    const q = at(0, 0.024 * e);
    S.put(k, new THREE.PlaneGeometry(0.86, 1.966), q[0], G + 1.11, q[1], (f * Math.PI) / 2 + (e < 0 ? Math.PI : 0));
  }
  box('kWood', 0.52, 1.16, 0.72, 0.76, -0.2, 0.24, true);
  for (const u of [0.55, 1.09]) for (const d of [-0.17, 0.17]) box('kWood', u, u + 0.04, 0, 0.72, d, d + 0.04);
  for (const [u, n, m] of [
    [0.57, 5, 'green'],
    [0.87, 3, 'kDoorR']
  ])
    for (let i = 0; i < n; i++) {
      const o = (((i * 7) % 3) - 1) * 0.008,
        y = 0.76 + i * 0.045;
      box(m, u + o, u + 0.22 + o, y, y + 0.042, -0.13, 0.18);
      box('white', u + o + 0.008, u + 0.224 + o, y + 0.007, y + 0.035, -0.124, 0.174);
    }
  box('kWood', 0.54, 1.14, 1.12, 1.14, -0.08, 0.12);
  for (const u of [0.54, 1.115]) box('kWood', u, u + 0.025, 0.76, 1.12, 0, 0.04);
  for (const e of [1, -1])
    for (const [u, m] of [
      [0.7, 'kicGuide'],
      [0.98, 'kicSalah']
    ]) {
      const lean = g => g.rotateX(-0.12).rotateY((f * Math.PI) / 2 + (e < 0 ? Math.PI : 0)),
        q = at(u, 0.02 + 0.045 * e);
      S.put('kCream', lean(new THREE.BoxGeometry(0.18, 0.278, 0.016)), q[0], G + 1.279, q[1]);
      S.put(m, lean(new THREE.PlaneGeometry(0.18, 0.278).translate(0, 0, 0.0095)), q[0], G + 1.279, q[1]);
    }
}
