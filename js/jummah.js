/* Jummah mode at the Islamic Centre: the hall, the lobby and the sisters' floor full of seated worshippers, and the imam in the pulpit giving the khutbah.
   The sound is a loop, snd/khutbah/1.mp3 to 11.mp3. 1 is the khutbah written for this game, 2 is a recording, 3 to 11 are talks written out from videos.
   The English is a computer voice, the surah in 1 is a real recitation. */
const JUM_TALKS = [
  // seconds, title, [start, part (0: the imam sits down for a moment), Arabic, English, source]
  [
    172.6,
    'The khutbah',
    [
      [0.4, 1, 'إِنَّ الْحَمْدَ لِلَّهِ، نَحْمَدُهُ وَنَسْتَعِينُهُ وَنَسْتَغْفِرُهُ', 'All praise is for Allah. We praise Him, we ask Him for help, and we ask Him to forgive us.', ''],
      [7.0, 1, 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', 'I bear witness that there is no god but Allah, and that Muhammad is His servant and His messenger.', ''],
      [
        13.3,
        1,
        'يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ ٱللَّهَ حَقَّ تُقَاتِهِۦ وَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسۡلِمُونَ',
        '“O you who have believed, fear Allah as He should be feared and do not die except as Muslims [in submission to Him]”',
        'Quran 3:102'
      ],
      [20.7, 1, '', 'Brothers and sisters, this is a campus. Every day here is measured in lectures, deadlines and exams. So today, let us think about time.', ''],
      [30.7, 1, '', 'Listen to a short surah, one that many of us learned as children.', ''],
      [36.3, 1, 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ وَٱلۡعَصۡرِ إِنَّ ٱلۡإِنسَٰنَ لَفِي خُسۡرٍ إِلَّا ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّـٰلِحَٰتِ وَتَوَاصَوۡاْ بِٱلۡحَقِّ وَتَوَاصَوۡاْ بِٱلصَّبۡرِ', 'The imam recites Surah Al-Asr.', 'Quran 103'],
      [
        59.3,
        1,
        'وَٱلۡعَصۡرِ إِنَّ ٱلۡإِنسَٰنَ لَفِي خُسۡرٍ إِلَّا ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّـٰلِحَٰتِ وَتَوَاصَوۡاْ بِٱلۡحَقِّ وَتَوَاصَوۡاْ بِٱلصَّبۡرِ',
        '“By time, indeed, mankind is in loss, except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.”',
        'Quran 103:1-3'
      ],
      [69.6, 1, '', 'Allah swears by time, because an hour that has passed does not come back. No one can borrow it, and no one can buy it.', ''],
      [77.7, 1, '', 'Then He names four things that save us from loss: faith, good deeds, holding each other to the truth, and holding each other to patience.', ''],
      [86.5, 1, '', 'The Prophet, peace be upon him, said: “There are two blessings which many people lose: health, and free time.”', 'Sahih al-Bukhari 6412'],
      [93.7, 1, '', 'So guard your prayers between your classes. Be honest in your studies. Help the student beside you. And call your parents.', ''],
      [101.3, 1, 'أَقُولُ قَوْلِي هَذَا وَأَسْتَغْفِرُ اللَّهَ لِي وَلَكُمْ', 'I say these words of mine, and I ask Allah to forgive me and to forgive you.', ''],
      [106.5, 0, '', 'The imam sits for a moment between the two parts of the khutbah.', ''],
      [113.5, 2, 'الْحَمْدُ لِلَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ', 'All praise is for Allah, and may peace and blessings be upon the Messenger of Allah.', ''],
      [119.7, 2, '', 'Friday is a gift in the middle of our work. We leave our work for the prayer, and after the prayer we return to it with a clean heart.', ''],
      [
        127.4,
        2,
        'فَإِذَا قُضِيَتِ ٱلصَّلَوٰةُ فَٱنتَشِرُواْ فِي ٱلۡأَرۡضِ وَٱبۡتَغُواْ مِن فَضۡلِ ٱللَّهِ وَٱذۡكُرُواْ ٱللَّهَ كَثِيرٗا لَّعَلَّكُمۡ تُفۡلِحُونَ',
        '“And when the prayer has been concluded, disperse within the land and seek from the bounty of Allah, and remember Allah often that you may succeed”',
        'Quran 62:10'
      ],
      [
        137.6,
        2,
        '',
        'O Allah, forgive the believing men and the believing women, the living and the dead. Give us knowledge that benefits. Bless our parents and our teachers, and give peace to Ghana and to every land.',
        ''
      ],
      [
        150.2,
        2,
        'رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي ٱلۡأٓخِرَةِ حَسَنَةٗ وَقِنَا عَذَابَ ٱلنَّارِ',
        '“Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.”',
        'Quran 2:201'
      ],
      [
        157.4,
        2,
        '۞إِنَّ ٱللَّهَ يَأۡمُرُ بِٱلۡعَدۡلِ وَٱلۡإِحۡسَٰنِ وَإِيتَآيِٕ ذِي ٱلۡقُرۡبَىٰ وَيَنۡهَىٰ عَنِ ٱلۡفَحۡشَآءِ وَٱلۡمُنكَرِ وَٱلۡبَغۡيِۚ يَعِظُكُمۡ لَعَلَّكُمۡ تَذَكَّرُونَ',
        '“Indeed, Allah orders justice and good conduct and giving to relatives and forbids immorality and bad conduct and oppression. He admonishes you that perhaps you will be reminded”',
        'Quran 16:90'
      ],
      [168.4, 2, '', 'Remember Allah, and He will remember you.', '']
    ]
  ],
  [89.8, 'Friday khutbahs from many countries', [[0, 1, 'خطبة الجمعة', 'Friday khutbahs from many countries', 'A recording']]],
  [
    93.9,
    'Why believe that Muhammad ﷺ is a prophet?',
    [
      [0.4, 1, '', "You think I'm crazy for believing that Muhammad ﷺ had angels talking to him? You think I'm crazy for him going to heaven?", ''],
      [8.0, 1, '', "Tell me who's crazier, because your explanation for Muhammad ﷺ is, wallahi, a bigger fairy tale than mine.", ''],
      [
        14.7,
        1,
        '',
        "You think a man comes who is an illiterate shepherd, with no formal education, and he's somehow producing a book that's linguistically the most complex book in the Arabic language.",
        ''
      ],
      [25.4, 1, '', "He's coming with scientific observations about things that haven't been confirmed for another thousand years.", ''],
      [31.7, 1, '', 'Embryology, the expansion of the universe, the fact that mountains are constantly moving, the fact that the clouds are heavy.', ''],
      [38.3, 1, '', "And then he's having historical observations of events that haven't happened yet. The Roman Empire is going to win again in three to nine years.", ''],
      [46.7, 1, '', "He's saying that the Arabs will one day build tall skyscrapers. Go to Dubai now.", ''],
      [
        51.9,
        1,
        '',
        "The same man somehow went into his entire city, a man that has no experience in politics, and he says: everything you're believing in is wrong. Your fathers are wrong. I'm speaking for the one God, and I'm His messenger.",
        ''
      ],
      [63.8, 1, '', "He's a shepherd. And after ten years, they eventually all believe him.", ''],
      [67.8, 1, '', 'And then this little desert town takes down the Persian Empire, and brings the Roman Empire to its knees.', ''],
      [73.9, 1, '', "And then, fourteen hundred years later, you have two billion Muslims, one fourth of the world's population, who believe in him.", ''],
      [80.7, 1, '', 'And you believe this is all just a con? You think this is a lucky, illiterate shepherd man?', ''],
      [85.7, 1, '', 'Any explanation for Muhammad ﷺ, other than the fact of him being a prophet, wallahi, is a bigger fairy tale than anything Islam could claim.', '']
    ]
  ],
  [
    98.3,
    '30 life lessons from the Prophet ﷺ',
    [
      [
        0.4,
        1,
        '',
        'The most influential human being to ever set foot in this world, the Prophet Muhammad ﷺ, taught us 30 life lessons that I think every human should hear if they want to elevate their lives.',
        ''
      ],
      [11.7, 1, '', "Smile, it's charity. Start everything with Bismillah. The strong person controls their anger, not their body.", ''],
      [18.8, 1, '', 'Speak good or stay silent. Visit the sick, it softens the heart. Never belittle a good deed, even a smile.', ''],
      [25.6, 1, '', 'Eat less, it clears the heart and the mind. The best of you are those who are best to their families.', ''],
      [30.7, 1, '', 'Cleanliness is half of faith. Lower your gaze, it protects your heart. Pay your debts, it follows you after death.', ''],
      [36.7, 1, '', "Don't envy. It eats your good deeds like fire eats wood. Make things easy for people, not difficult.", ''],
      [42.9, 1, '', 'The most beloved deeds to Allah are the most consistent, even the small ones.', ''],
      [48.0, 1, '', "Tie your camel, and then place your trust in Allah. Don't waste water, even at a flowing river.", ''],
      [53.8, 1, '', 'Whoever believes in Allah and the Last Day, let him speak good or remain silent. Check your intention before every action.', ''],
      [61.0, 1, '', 'The world is a prison for the believer, and paradise for the disbeliever. Seek knowledge from the cradle to the grave.', ''],
      [67.1, 1, '', "Don't cut off those who cut you off. Feed people. It's one of the greatest things that you can do.", ''],
      [72.6, 1, '', "A kind word is sadaqah. Don't laugh too much, it deadens the heart. Always honour your guests.", ''],
      [78.6, 1, '', 'The merciful are shown mercy by the Most Merciful. Make dua. Allah loves to be asked.', ''],
      [84.5, 1, '', "Don't always look above you in the dunya. Sometimes look below you, to truly be grateful for what you have. Your body has a right over you, so rest.", ''],
      [93.1, 1, '', 'And finally, none of you are true believers until you love for your brother what you love for yourself.', '']
    ]
  ],
  [
    94.0,
    '“It’s not eyes that are blind, but hearts”',
    [
      [0.4, 1, '', 'How can you not become Muslim, when Islam has a 100% prophecy accuracy rate?', ''],
      [5.5, 1, '', 'The Prophet Muhammad ﷺ predicted cars, music culture, and the prevalence of sexually transmitted diseases, over 1400 years ago.', ''],
      [
        14.5,
        1,
        '',
        'The Prophet Muhammad ﷺ said people will come to the mosque in conveyances that look like boxes. He was describing cars, 1400 years before Henry Ford was even born.',
        ''
      ],
      [25.4, 1, '', 'But it gets even more specific. He said ﷺ music will be prevalent, and people will have musical instruments on their heads.', ''],
      [33.4, 1, '', 'Look around you. Everyone is wearing AirPods, headphones and earbuds. He literally described your daily commute.', ''],
      [40.9, 1, '', 'The Prophet ﷺ warned there will be an increase in fornication, and diseases will spread that were never known to their predecessors.', ''],
      [
        48.8,
        1,
        '',
        "We're living in an age of hookup culture, and sexually transmitted diseases that didn't exist in his time. Monkeypox, HIV, herpes. Diseases unknown to previous generations, exactly as he predicted.",
        ''
      ],
      [60.6, 1, '', "And here's where it gets uncomfortable. The Prophet ﷺ said people will have relations like donkeys in the road, and no one will stop them.", ''],
      [69.2, 1, '', 'Public indecency has become entertainment, exactly as he foretold.', ''],
      [73.8, 1, '', "And here's the thing that should shake you to your core. Every single prediction has come true with 100% accuracy. Not 90%, not 95%. 100%.", ''],
      [
        84.0,
        1,
        '',
        "So here's my question for you. If Islam can predict your world with perfect accuracy, what does that tell you about its claims regarding the afterlife, the Day of Judgment, and your eternal destiny?",
        ''
      ]
    ]
  ],
  [
    18.9,
    'Do only Muslim women wear hijab?',
    [
      [0.4, 1, '', 'People think the hijab, the head covering, is a Muslim thing.', ''],
      [4.3, 1, '', 'But there is a church in Georgia that very clearly states that women have to have a head covering in order to be able to go inside.', ''],
      [11.5, 1, '', "So when you're looking at head covering, it's not necessarily just a Muslim thing. It's a religious thing, in case you didn't know.", '']
    ]
  ],
  [
    181.3,
    'Evolution and the Creator',
    [
      [0.4, 1, '', 'Do you believe in a higher power, a Creator? From where does this universe come? Some say evolution. Do you believe in that, really?', ''],
      [7.8, 1, '', "I believe 99% of people believe in evolution culturally, but they haven't studied anything to do with evolution.", ''],
      [14.5, 1, '', 'Let me ask you a question. According to the theory of evolution, how did biological life start? How did the single celled organism come about?', ''],
      [23.4, 1, '', "You know what scientists say? They don't know. There's no answer for that question.", ''],
      [
        27.9,
        1,
        '',
        "And you have the biggest propagator for evolution, for instance Richard Dawkins, or his likes. He will say there's something called the theory that maybe aliens came and put life.",
        ''
      ],
      [
        38.0,
        1,
        '',
        "So you believe in aliens, but you don't believe in God, right? Why would he say that, though? Because you cannot explain rationally the change from chemistry to biology.",
        ''
      ],
      [47.0, 1, '', 'A cell is mainly made of what? Protein. Proteins are mainly made of what? Amino acids.', ''],
      [
        53.0,
        1,
        '',
        "You have different types of amino acids, let's say left and right handed amino acids. Amino acids are so unstable that even until today we cannot use amino acids to create a protein.",
        ''
      ],
      [64.8, 1, '', "The smallest cell, the bacterial cell, has millions of proteins. So you're telling me it randomly happens? We cannot even recreate it in the lab.", ''],
      [73.3, 1, '', "And the reason I reject it is because I've studied it. You will add absurdities upon absurdities.", ''],
      [
        79.5,
        1,
        '',
        'How does the cell become a living organism? How does the organism become a living being? How does the living being evolve? Every part of the theory itself requires like an imaginary story.',
        ''
      ],
      [
        89.7,
        1,
        '',
        'Now also, when we talk about evidence, what is the evidence for evolution? For instance, they will tell you vestigial organs. They will say these are organs left from a previous ancestor, and the organ has no use now.',
        ''
      ],
      [
        101.1,
        1,
        '',
        "They will use examples like the pelvis of the whale. But they were wrong. A hundred years ago. The pelvis of the whales is used in mating. They're not useless organs, they are used.",
        ''
      ],
      [110.9, 1, '', "The appendix. We have research showing that it's not a vestigial organ. They still teach you in the university it's a vestigial organ.", ''],
      [118.2, 1, '', "It's built upon a lot of lies and assumptions, and people take it and accept: oh, this must be true. No, it's not.", ''],
      [
        125.2,
        1,
        '',
        "There's something called the Cambrian explosion. This is what I said to you in the beginning. People don't know evolution. They just wholesale believe it.",
        ''
      ],
      [133.3, 1, '', 'In the Cambrian explosion, we found so many fossils of advanced creatures deep within the earth.', ''],
      [
        139.2,
        1,
        '',
        "Because the deeper you go, the earlier back you go in history, so they should be less evolved the deeper you go, right? But we're seeing things like trilobites, very advanced. And this is an issue.",
        ''
      ],
      [148.9, 1, '', 'Even if evolution is true, which it is not, it has nothing to do with God. Evolution does not undermine God.', ''],
      [155.6, 1, '', "Do you know who said that? Richard Dawkins himself. Evolution doesn't undermine God. But look at the sneaky thing. He said: but laymen think it does.", ''],
      [164.2, 1, '', 'So all I have to do is to convince the layman with evolution, and they will leave God. He wants people to leave God.', ''],
      [
        171.2,
        1,
        '',
        'But evolution existing or not, the universe was there before evolution. There must be something that creates the universe. The universe requires an explanation, by default, by definition.',
        ''
      ]
    ]
  ],
  [
    36.9,
    '“For you is your religion, and for us our religion”',
    [
      [0.4, 1, '', "We have never in your life heard of Muslims talking about destroying anyone's belief system. We don't do that.", ''],
      [6.6, 1, '', "You believe what you believe. You believe whatever you want to believe. We don't care. It doesn't make any difference to us.", ''],
      [12.9, 1, '', "There's no Muslim country in the world where they have Christians, except that they have churches for those Christians to go to.", ''],
      [
        19.7,
        1,
        '',
        "As a fact, like I've told you before, there's more churches in the Muslim world per Christian than there are churches per Christian in the West, in your so-called Christian countries.",
        ''
      ],
      [29.5, 1, '', "In fact, there's more churches per Christian in the Muslim world than there's even mosques per Muslim in the Muslim world.", '']
    ]
  ],
  [
    22.4,
    'What the Quran teaches',
    [
      [0.4, 1, '', "Now if we look to the Quran, we'll find that 3% are commands and prohibitions.", ''],
      [5.6, 1, '', '97% of the Quran teaches ethics, the relationship between God and man, the purpose of life, morality.', ''],
      [12.9, 1, '', 'It teaches us how to be self-critical, how to use reason and faith. It teaches many, many major themes.', ''],
      [19.7, 1, '', 'Thank God I read the Quran first.', '']
    ]
  ],
  [
    138.0,
    'Muslims and Jews in history',
    [
      [0.4, 1, '', 'The Prophet Muhammad ﷺ entered Yathrib, and he found a vibrant Jewish community.', ''],
      [6.0, 1, '', 'He said to them: your enemies are our enemies, and we will stand with you no matter what.', ''],
      [
        10.8,
        1,
        '',
        'When Quraysh reached out to the Jews and said to them, betray Muhammad, they said: he treats us with nothing but kindness. What reason do we have to betray him?',
        ''
      ],
      [19.5, 1, '', 'When Umar ibn al-Khattab entered Jerusalem from the Romans, who persecuted the Jews, Umar ibn al-Khattab not only preserved the synagogues.', ''],
      [
        28.3,
        1,
        '',
        'When he was asked to pray in the church, he said: I will not pray, for fear that people might knock it down and turn it into a mosque. And my Lord tells me to respect the People of the Book, Jewish and Christian. And everybody followed.',
        ''
      ],
      [
        40.0,
        1,
        '',
        "When Salahuddin al-Ayyubi entered Jerusalem, after the Europeans had slaughtered 70,000 Christians, Muslims and Jews in Jerusalem, Balian asked him and said: what guarantee do I have you won't do to the Jews what we did to them?",
        ''
      ],
      [52.0, 1, '', 'And Salahuddin said: I am not those men. I am Salahuddin, servant of Allah. Allah would never let me, allow me to do that.', ''],
      [58.8, 1, '', 'When Isabella of Spain toppled Andalusia, she told the Jews: you have three choices. Be baptized, be burned, or go into exile.', ''],
      [
        66.8,
        1,
        '',
        'Sultan Bayezid the Second was so upset about it, he sent ships to bring the Jews to the Ottoman Empire, telling them: this is the custom of our ancestors, of Islam, and what Allah taught me.',
        ''
      ],
      [
        77.0,
        1,
        '',
        'And he told the Spanish king: what a fool you are, depriving your country of the wondrous Jewish talents. Now we get to benefit from them, by giving them the freedom to thrive.',
        ''
      ],
      [
        85.6,
        1,
        '',
        "In Andalusia, the time of Maimonides is considered one of the golden ages of Jewish history. Because when he lived alongside the Muslims, he didn't suffer the antisemitism that Europe showed the Jews, because Allah forbade it.",
        ''
      ],
      [
        98.0,
        1,
        '',
        "And so Maimonides knew that he could explore his theories in freedom. There's no fear of the Muslims. I can go to Jerusalem and back, because I know that they treat me with kindness. They believe in coexistence, just as we do.",
        ''
      ],
      [110.5, 1, '', 'When in Europe antisemitism grew so rife, they hunted Anne Frank in the attic. They said Jews are not human.', ''],
      [
        116.9,
        1,
        '',
        "Dervish Korkut quickly grabbed the Haggadah, hid it in a mosque, and told them: I won't let them erase the Jews. Put it in the masjid. Don't let them erase the Jews.",
        ''
      ],
      [
        125.9,
        1,
        '',
        "And after the Holocaust, Jews looked into their history. Where do I feel safe? They got on a boat, went towards Palestine, and they unfurled a banner to the Muslims: please don't do to us what the Europeans did to us.",
        ''
      ]
    ]
  ],
  [
    16.3,
    'Come back to Allah',
    [
      [0.4, 1, '', 'Come back to Allah. Repent to Allah. He is the One who will never judge you about your past when you come back to Him.', ''],
      [6.5, 1, '', 'Fix what you have done wrong, and move forward, inshallah. And never feel that you are doomed.', ''],
      [11.7, 1, '', 'Everything can be forgiven, and everything can be fixed and renewed, inshallah.', '']
    ]
  ]
];
const JUM_GAP = 2;
const JUM = { on: false, t: 0, k: 0, seats: [], free: [], near: [], meshes: null, env: null, a: null, cue: null, back: 0, pickT: 0 };

/* ---------- light figures for the many rows; those close to you are the full figures ---------- */
function jumBody(sister) {
  const pos = [],
    idx = [],
    slot = [],
    ring = 9;
  const loft = (s, rows, bend) => {
    // rows of [height, half width, half depth, forward, sideways], closed at both ends
    const base = pos.length / 3;
    for (const [y, a, b, z = 0, x = 0] of rows)
      for (let i = 0; i < ring; i++) {
        const t = (i / ring) * 2 * Math.PI,
          c = Math.cos(t),
          n = Math.sin(t);
        pos.push(x + n * a, y, z + c * b);
        slot.push(s);
      }
    for (let r = 0; r < rows.length - 1; r++)
      for (let i = 0; i < ring; i++) {
        const p = base + r * ring + i,
          q = base + r * ring + ((i + 1) % ring);
        idx.push(p, q, p + ring, q, q + ring, p + ring);
      }
    for (const [r, up] of [
      [0, 0],
      [rows.length - 1, 1]
    ]) {
      const [y, , , z = 0, x = 0] = rows[r],
        c = pos.length / 3;
      pos.push(x, y, z);
      slot.push(s);
      for (let i = 0; i < ring; i++) {
        const p = base + r * ring + i,
          q = base + r * ring + ((i + 1) % ring);
        if (up) idx.push(p, q, c);
        else idx.push(q, p, c);
      }
    }
  };
  const limb = (s, pts) => {
    // a tube along points of [x, y, z, radius]
    const base = pos.length / 3,
      n = 6,
      d = new THREE.Vector3(),
      u = new THREE.Vector3(),
      v = new THREE.Vector3();
    pts.forEach((p, k) => {
      const a = pts[Math.max(0, k - 1)],
        b = pts[Math.min(pts.length - 1, k + 1)];
      d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      u.set(0, 0, 1).cross(d);
      if (u.lengthSq() < 0.01) u.set(1, 0, 0);
      u.normalize();
      v.crossVectors(d, u);
      for (let i = 0; i < n; i++) {
        const t = (i / n) * 2 * Math.PI,
          c = Math.cos(t) * p[3],
          e = Math.sin(t) * p[3];
        pos.push(p[0] + u.x * c + v.x * e, p[1] + u.y * c + v.y * e, p[2] + u.z * c + v.z * e);
        slot.push(s);
      }
    });
    for (let r = 0; r < pts.length - 1; r++)
      for (let i = 0; i < n; i++) {
        const p = base + r * n + i,
          q = base + r * n + ((i + 1) % n);
        idx.push(p, q, p + n, q, q + n, p + n);
      }
  };
  loft(1, [
    [0, 0.3, 0.2, 0.12],
    [0.02, 0.41, 0.28, 0.15],
    [0.09, 0.43, 0.29, 0.15],
    [0.16, 0.36, 0.24, 0.11],
    [0.22, 0.22, 0.17, 0.03]
  ]); // folded legs
  if (sister) {
    // abaya and a long khimar falling to the lap
    loft(3, [
      [0.2, 0.29, 0.24, 0.1],
      [0.34, 0.28, 0.22, 0.08],
      [0.52, 0.255, 0.17, 0.06],
      [0.65, 0.2, 0.14, 0.07],
      [0.74, 0.115, 0.115, 0.09],
      [0.84, 0.115, 0.125, 0.085],
      [0.96, 0.118, 0.13, 0.08],
      [1.05, 0.085, 0.095, 0.08],
      [1.09, 0.03, 0.035, 0.08]
    ]);
    loft(2, [
      [0.86, 0.035, 0.03, 0.185],
      [0.9, 0.066, 0.045, 0.178],
      [0.97, 0.07, 0.045, 0.178],
      [1.02, 0.05, 0.035, 0.172]
    ]);
    limb(2, [
      [-0.05, 0.235, 0.36, 0.034],
      [0.05, 0.235, 0.36, 0.034]
    ]);
  } else {
    loft(0, [
      [0.12, 0.2, 0.15, 0],
      [0.3, 0.175, 0.125, 0.015],
      [0.46, 0.19, 0.125, 0.045],
      [0.58, 0.2, 0.118, 0.07],
      [0.65, 0.165, 0.095, 0.08],
      [0.7, 0.1, 0.075, 0.085],
      [0.745, 0.058, 0.058, 0.09]
    ]);
    for (const e of [-1, 1]) {
      limb(0, [
        [0.13 * e, 0.625, 0.07, 0.02],
        [0.19 * e, 0.615, 0.075, 0.05],
        [0.228 * e, 0.565, 0.09, 0.054],
        [0.25 * e, 0.42, 0.15, 0.046],
        [0.21 * e, 0.33, 0.24, 0.042],
        [0.12 * e, 0.27, 0.34, 0.036]
      ]);
      limb(2, [
        [0.13 * e, 0.275, 0.33, 0.03],
        [0.07 * e, 0.25, 0.39, 0.028]
      ]);
    }
    loft(2, [
      [0.7, 0.046, 0.046, 0.088],
      [0.8, 0.047, 0.05, 0.1],
      [0.84, 0.06, 0.075, 0.115],
      [0.9, 0.074, 0.094, 0.115],
      [0.98, 0.078, 0.098, 0.11],
      [1.04, 0.07, 0.088, 0.105]
    ]);
    loft(3, [
      [0.985, 0.081, 0.101, 0.102],
      [1.04, 0.08, 0.099, 0.1],
      [1.075, 0.066, 0.08, 0.1],
      [1.09, 0.03, 0.035, 0.1]
    ]);
    loft(3, [
      [0.87, 0.055, 0.035, 0.045],
      [0.95, 0.079, 0.06, 0.06],
      [1.0, 0.08, 0.07, 0.07]
    ]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('slot', new THREE.Float32BufferAttribute(slot, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const jumTime = { value: 0 };
function jumMesh(list, sister) {
  const n = list.length,
    g = jumBody(sister),
    c = new THREE.Color(),
    col = k => {
      const a = new Float32Array(n * 3);
      list.forEach((s, i) => c.set(s.look[k]).toArray(a, i * 3));
      return new THREE.InstancedBufferAttribute(a, 3);
    };
  for (const [name, k] of [
    ['c0', 'top'],
    ['c1', 'legs'],
    ['c2', 'skin'],
    ['c3', 'head']
  ])
    g.setAttribute(name, col(k));
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.95 });
  mat.onBeforeCompile = s => {
    s.uniforms.uT = jumTime;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float slot; attribute vec3 c0, c1, c2, c3; uniform float uT; varying vec3 vC;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvC = slot < .5 ? c0 : slot < 1.5 ? c1 : slot < 2.5 ? c2 : c3; { float f = float(gl_InstanceID) * 2.4, k = position.y * position.y; transformed.x += sin(uT * .5 + f) * .012 * k; transformed.z += sin(uT * .8 + f * 1.7) * .01 * k; }'
      );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vC;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vC;');
  };
  const m = new THREE.InstancedMesh(g, mat, n);
  m.receiveShadow = true;
  list.forEach((s, i) => {
    s.m = m;
    s.i = i;
    jumShow(s, true);
  });
  m.computeBoundingSphere();
  return m;
}
const jumDir = new THREE.Vector3();
const jumO = new THREE.Object3D();
function jumShow(s, yes) {
  jumO.position.set(s.x, s.y, s.z);
  jumO.rotation.y = s.yaw;
  jumO.scale.setScalar(yes ? s.look.h : 0);
  jumO.updateMatrix();
  s.m.setMatrixAt(s.i, jumO.matrix);
  s.m.instanceMatrix.needsUpdate = true;
}

/* ---------- the rows: brothers on the ground floor, sisters upstairs, all facing the qibla ---------- */
function jumSeats() {
  const K = KIC,
    S = K.S,
    E = places3D.find(b => b.S === S).E,
    books = K.reading || [];
  let seed = 7;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const area = (x0, x1, z0, z1, y, gap, aisle, fem) => {
    const n = Math.floor((x1 - x0) / 0.68),
      l = [];
    for (let z = z1; z >= z0; z -= gap)
      for (let i = 0; i <= n; i++) {
        const x = x0 + (i * (x1 - x0)) / n + (r() - 0.5) * 0.07,
          zz = z + (r() - 0.5) * 0.1;
        if (aisle && x > aisle[0] && x < aisle[1]) continue;
        if (E.sol.some(s => x > s[0] - 0.4 && x < s[1] + 0.4 && zz > s[2] - 0.3 && zz < s[3] + 0.52 && s[4] < y + 1 && s[5] > y + 0.1)) continue;
        if (books.some(q => Math.abs(q[2] - y) < 1 && Math.hypot(q[0] - x, q[1] - zz) < 0.5)) continue;
        const [X, Z] = S.w(x, zz);
        l.push({ x: X, z: Z, y, yaw: S.rot + Math.PI + (r() - 0.5) * 0.22, fem, lx: x, lz: zz });
      }
    return l;
  };
  const y = K.G + 0.02,
    all = [
      ...area(-9.95, 4.6, -13.75, -0.95, y, 1.16, [0.45, 1.55]),
      ...area(-9.95, 7.9, 1.35, 4.35, y, 1.2, [0.2, 3.7]),
      ...area(-9.9, 10.6, 6.2, 12.2, y, 1.2, [1.1, 3.2]),
      ...area(-9.95, 9.2, -2.5, 4.3, K.F2 + 0.014, 1.16, [0.6, 1.6], true)
    ];
  const thobe = [0xf1ede2, 0xf1ede2, 0xf6f3ea, 0xe4dcc8, 0xb9c4cc, 0x8d8470, 0x3b4a66, 0x2c3038, 0x7a4b36, 0x4e6a52],
    shirt = [0x40607f, 0xf4f1ea, 0x7d6a52, 0x7c3a34, 0x47664f, 0x4a4f58, 0xb89a5e, 0x4c3f58, 0x9fb7c9, 0x24262c, 0xe9e4d6],
    cap = [0xf6f3ea, 0xf6f3ea, 0x17120f, 0xb08a4a, 0x7a2b22, 0x24503a];
  const of = l => l[Math.floor(r() * l.length)];
  for (const s of all) {
    const skin = of(SKIN),
      k = r();
    if (s.fem) {
      const c = of(KIC_ROBE),
        h = of([...KIC_SCARF, 0xb9a58c, 0x17181d, 0xc9c2b4]);
      s.look = { top: c, legs: c, skin, head: h, h: 0.9 + r() * 0.06, robe: 'abaya' };
    } else if (k < 0.68) {
      const c = of(thobe);
      s.look = { top: c, legs: c, skin, head: of(cap), h: 0.95 + r() * 0.08, robe: 'thobe' };
    } else s.look = { top: of(shirt), legs: of([0x24262c, 0x33405a, 0x4a4238, 0x6a6458]), skin, head: r() < 0.4 ? of(cap) : 0x17120f, h: 0.95 + r() * 0.08, robe: 0 };
  }
  JUM.free = [];
  JUM.seats = all.filter(s => {
    if (r() > 0.07) return true;
    JUM.free.push(s);
    return false;
  });
}
function jumBuild(scene) {
  jumSeats();
  const S = KIC.S,
    low = JUM.seats.filter(s => !s.fem),
    up = JUM.seats.filter(s => s.fem),
    g = new THREE.Group();
  g.add(jumMesh(low.filter(s => s.lz < 0)), jumMesh(low.filter(s => s.lz > 0)), jumMesh(up, true));
  // straw mats under the rows outside the carpeted hall
  const rows = new Map();
  for (const s of [...low, ...JUM.free].filter(s => !s.fem && s.lz > 0)) {
    const k = Math.round((s.lz - 1.35) / 0.6),
      a = rows.get(k) || rows.set(k, []).get(k);
    a.push(s);
  }
  const mats = [],
    mat = new THREE.MeshStandardMaterial({ color: 0x8a2f2a, roughness: 1 }),
    box = (a, b, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.8, 0.012, 1.05), mat),
        [X, Z] = S.w((a + b) / 2, z);
      m.position.set(X, KIC.G + 0.012, Z);
      m.rotation.y = S.rot;
      m.receiveShadow = true;
      mats.push(m);
    };
  for (const l of rows.values()) {
    l.sort((a, b) => a.lx - b.lx);
    let a = 0;
    const z = l.reduce((t, s) => t + s.lz, 0) / l.length + 0.02;
    l.forEach((s, i) => {
      if (i === l.length - 1 || l[i + 1].lx - s.lx > 1.6) {
        box(l[a].lx, s.lx, z);
        a = i + 1;
      }
    });
  }
  // the imam's microphone
  const M0 = KIC.minbar,
    dark = new THREE.MeshStandardMaterial({ color: 0x17181b, roughness: 0.5 }),
    pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.05, 8), dark),
    arm = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.34, 8).rotateX(-1.1), dark),
    head = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 8), dark),
    mic = new THREE.Group();
  pole.scale.y = 1.7;
  pole.position.y = 0.9;
  arm.position.set(0, 1.86, -0.14);
  head.position.set(0, 1.94, -0.3);
  mic.add(pole, arm, head);
  {
    const [X, Z] = S.w(M0.x + 0.24, M0.z + 0.94);
    mic.position.set(X, KIC.G + 0.02, Z);
    mic.rotation.y = S.rot;
  }
  g.add(...mats, mic);
  scene.add(g);
  JUM.meshes = g;
}

/* ---------- switching it on and off ---------- */
function jumToggle(on = !JUM.on) {
  const e = JUM.env;
  if (on === JUM.on) return;
  if (on && !JUM.meshes) jumBuild(e.scene);
  JUM.on = on;
  JUM.meshes.visible = on;
  for (let i = 0; i < e.n; i++) e.hide(e.rec + i);
  if (on) {
    JUM.t = JUM.k = 0;
    JUM.cue = null;
    if (JUM.a) {
      JUM.a.pause();
      JUM.a = null;
    }
    JUM.back = e.hour();
    e.setHour(13.05);
    e.quiet();
    e.standUp();
    JUM.near = Array.from({ length: e.n - 1 }, () => null);
    JUM.pickT = 0;
    dress(e.rec, {
      fem: false,
      hs: 0,
      face: 1,
      cut: 0,
      h: 1.02,
      skin: SKIN[1],
      shirt: 0xf6f3ea,
      legs: 0xf6f3ea,
      shoe: 0x2a221c,
      hair: 0xf6f3ea,
      bag: 0,
      hasBag: false,
      robe: 'thobe',
      robeC: 0xf6f3ea,
      scarfC: 0xf6f3ea
    });
    e.toast('Jummah', e.fem() ? 'The masjid is full. The sisters sit upstairs, behind the glass.' : 'The masjid is full and the imam is giving the khutbah. Take a free place.', 6);
  } else {
    for (const s of JUM.near) if (s) jumShow(s, true);
    JUM.near = [];
    e.setHour(JUM.back);
    e.standUp();
    e.redress();
    jumSound(0);
    e.toast('Jummah has ended', 'The reciters are back on the carpet.', 3);
  }
  jumUi();
}
function jumUi() {
  const b = document.querySelector('#bJum'),
    show = JUM.on || JUM.env.here();
  if (b.hidden === show) b.hidden = !show;
  if (b.getAttribute('aria-pressed') !== String(JUM.on)) {
    b.setAttribute('aria-pressed', JUM.on);
    b.firstChild.textContent = JUM.on ? 'End Jummah ' : 'Jummah mode ';
  }
  if (!JUM.on) {
    document.querySelector('#khutbah').hidden = true;
    document.body.classList.remove('jummah');
  }
}
function jumInit(env) {
  JUM.env = env;
  document.querySelector('#bJum').onclick = () => {
    env.audio();
    jumToggle();
    env.focus();
  };
  addEventListener('keydown', e => {
    if (e.code === 'KeyK' && !e.repeat && !e.ctrlKey && !e.metaKey && env.ready() && !/INPUT|SELECT/.test(e.target.tagName) && (JUM.on || env.here())) {
      env.audio();
      jumToggle();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && JUM.a) JUM.a.pause();
  });
  jumUi();
}
const jumHear = () => {
  const e = JUM.env,
    d = Math.hypot(e.P.x - KIC.S.x, e.P.z - KIC.S.z);
  return Math.min(1, Math.max(0, (62 - d) / 40));
};

/* ---------- the khutbah: sound, title and the imam ---------- */
function jumSound(dt) {
  // also runs while a menu is open
  const e = JUM.env;
  let a = JUM.a;
  if (!JUM.on) {
    if (a && !a.paused) a.pause();
    return;
  }
  if (document.hidden) return;
  if (JUM.t > JUM_TALKS[JUM.k][0] + JUM_GAP) {
    if (a) a.pause();
    a = JUM.a = null;
    JUM.k = (JUM.k + 1) % JUM_TALKS.length;
    JUM.t = 0;
  }
  const len = JUM_TALKS[JUM.k][0],
    want = e.sound() && JUM.t < len && !a?.ended;
  if (want && !a) {
    const n = (a = JUM.a = new Audio());
    n.preload = 'auto';
    n.hold = 1;
    e.url('snd/khutbah/' + (JUM.k + 1) + '.mp3')
      .then(u => {
        n.src = u;
        n.hold = 0;
      })
      .catch(() => {});
    n.onerror = () => (n.bad = 1);
  }
  if (a) {
    a.volume = jumHear() * (e.reading() ? 0.12 : 0.95);
    if (!want) {
      if (!a.paused) a.pause();
    } else if (a.paused && !a.hold) {
      a.hold = 1;
      a.play().then(
        () => (a.hold = 0),
        () => setTimeout(() => (a.hold = 0), 1500)
      );
    }
  }
  if (a?.ended && JUM.t < len) JUM.t = len;
  else if (want && !a.bad) {
    if (!a.paused && !a.hold) JUM.t = Math.min(a.currentTime, len - 0.01);
  } else JUM.t += dt; // the recording is the clock; with the sound off time runs on by itself
  const c = jumCue(),
    show = jumHear() > 0.15 && JUM.t < len && !!c,
    id = show ? c : null;
  if (id === JUM.cue) return;
  JUM.cue = id;
  const box = document.querySelector('#khutbah');
  box.hidden = !show;
  document.body.classList.toggle('jummah', show);
  if (show)
    [c[2], c[3], c[4] || JUM_TALKS[JUM.k][1]].forEach((f, i) => {
      box.children[i].textContent = f;
      box.children[i].hidden = !f;
    });
}
const jumCue = () => JUM_TALKS[JUM.k][2].findLast(c => c[0] <= JUM.t + 0.05);
function jumImam() {
  const e = JUM.env,
    R = rigs[e.rec],
    M0 = KIC.minbar,
    S = KIC.S,
    t = jumTime.value,
    c = jumCue(),
    over = JUM.t - JUM_TALKS[JUM.k][0];
  if (c && !c[1]) {
    const [x, z] = S.w(M0.x + 0.575, M0.z + 0.36);
    poseRig(R, x, KIC.G + 0.32, z, S.rot, 0, 0, 1);
    R.uaL.rotation.set(-0.6, 0, 0.1);
    R.uaR.rotation.set(-0.6, 0, -0.1);
    R.head.rotation.set(0.12, Math.sin(t * 0.31) * 0.2, 0);
    return commitRig(e.rec);
  }
  // he stands inside the pulpit, its front hiding his legs
  const [x, z] = S.w(M0.x + 0.6, M0.z + 0.42),
    go = over >= 0 ? 0 : 1,
    say = (Math.sin(t * 0.37) * 0.5 + 0.5) * go;
  poseRig(R, x, KIC.G + 0.24, z, S.rot + Math.sin(t * 0.23) * 0.16, 0, 0);
  R.head.rotation.set(0.1 + Math.sin(t * 1.9) * 0.025 * go, Math.sin(t * 0.31) * 0.32, 0);
  if (c && over < 0 && /^O Allah|^“Our Lord/.test(c[3]))
    for (const [s, n] of [
      ['L', 1],
      ['R', -1]
    ]) {
      R['ua' + s].rotation.set(-0.55, 0, 0.16 * n);
      R['fa' + s].rotation.set(-1.45, 0, -0.28 * n);
    } // hands raised in dua
  else {
    R.uaL.rotation.set(-0.42, 0, 0.14);
    R.faL.rotation.set(-0.85, 0, -0.12);
    R.uaR.rotation.set(-0.35 - say * 0.5, 0, -0.2 - say * 0.15);
    R.faR.rotation.set(-0.95 - Math.sin(t * 2.3) * 0.16 * say - say * 0.25, 0, 0.1);
  }
  commitRig(e.rec);
}
function jumTick(dt) {
  const e = JUM.env;
  jumUi();
  if (!JUM.on) return;
  const { P, cam } = e;
  if (Math.hypot(P.x - KIC.S.x, P.z - KIC.S.z) > 75) return jumToggle(false);
  jumTime.value += dt;
  e.setHour(13.05);
  jumImam();
  // the closest worshippers, seen or beside you, become full figures
  if ((JUM.pickT -= dt) < 0) {
    JUM.pickT = 0.25;
    const c = cam.position,
      best = [],
      look = cam.getWorldDirection(jumDir);
    for (const s of JUM.seats) {
      const d = Math.hypot(s.x - c.x, s.z - c.z) + Math.abs(s.y + 1.2 - c.y) * 2;
      s.d = d + ((s.x - c.x) * look.x + (s.z - c.z) * look.z < -0.2 ? 5 : 0) - (JUM.near.includes(s) ? 0.5 : 0);
      if (s.d < 11) best.push(s);
    }
    best.sort((a, b) => a.d - b.d);
    best.length = Math.min(best.length, JUM.near.length);
    const keep = new Set(best);
    JUM.near.forEach((s, i) => {
      if (s && !keep.has(s)) {
        jumShow(s, true);
        JUM.near[i] = null;
        e.hide(e.rec + 1 + i);
      } else if (s) keep.delete(s);
    });
    for (const s of keep) {
      const i = JUM.near.indexOf(null),
        L = s.look;
      JUM.near[i] = s;
      jumShow(s, false);
      dress(e.rec + 1 + i, {
        fem: !!s.fem,
        hs: s.fem ? 1 : 0,
        sk: false,
        face: s.fem ? 0 : s.i % 2,
        cut: 0,
        h: L.h,
        skin: L.skin,
        shirt: L.top,
        legs: L.legs,
        shoe: L.skin,
        hair: L.head,
        bag: 0,
        hasBag: false,
        robe: L.robe,
        robeC: L.top,
        scarfC: L.head
      });
    }
  }
  JUM.near.forEach((s, i) => {
    if (s) {
      poseRig(rigs[e.rec + 1 + i], s.x, s.y, s.z, s.yaw, 0, 0, 5);
      commitRig(e.rec + 1 + i);
    }
  });
  // people are solid enough to walk around, soft enough not to trap you
  if (!P.sitting && !P.car) {
    let hit = 0;
    for (const s of JUM.seats) {
      if (Math.abs(s.y - P.y) > 1) continue;
      const fx = s.x + Math.sin(s.yaw) * 0.1,
        fz = s.z + Math.cos(s.yaw) * 0.1,
        dx = P.x - fx,
        dz = P.z - fz,
        d = Math.hypot(dx, dz);
      if (d < 0.5 && d > 0.001) {
        const k = ((0.5 - d) / d) * Math.min(1, dt * 12);
        P.x += dx * k;
        P.z += dz * k;
        hit = 1;
      }
    }
    if (hit) e.resolve();
  }
}
function jumSit() {
  // the nearest free place on this floor, facing the qibla; otherwise where you stand
  const { P } = JUM.env,
    fem = !!JUM.env.fem();
  if (fem !== P.y > KIC.F2 - 1 && KIC.S) {
    JUM.env.toast(fem ? 'The sisters sit upstairs' : 'The brothers sit downstairs', fem ? 'Take the stairs to the first floor.' : 'Find a place in the hall or the lobby.', 4);
    return false;
  }
  let b = null,
    d = 4;
  for (const s of JUM.free) {
    const e = Math.hypot(s.x - P.x, s.z - P.z);
    if (Math.abs(s.y - P.y) < 1 && e < d) {
      d = e;
      b = s;
    }
  }
  if (b) {
    P.x = b.x;
    P.z = b.z;
  }
  P.yaw = KIC.S.rot + Math.PI;
  P.sitting = true;
  P.v = 0;
  return true;
}
