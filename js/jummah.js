/* Jummah at the Islamic Centre: the hall, the lobby and the sisters' floor full of seated worshippers, and the imam in the pulpit giving the khutbah.
   This is the usual state of the centre; the button on screen changes to a normal day with the reciters.
   The sound is a loop, snd/khutbah/k1.mp3 to k12.mp3. k1 is a recording of khutbahs from many countries, k2 a recording of the Last Sermon in English, k3 a khutbah written for this game, k4 to k12 are talks on
   subjects taken from videos, written as khutbahs after checking each claim. Verses and hadith show with their Arabic text and their number.
   The English is a computer voice (VoxCPM2, a voice made up for the game), the surah in k3 is a real recitation. */
const JUM_TALKS = [
  // seconds, title, [start, part (0: the imam sits down for a moment), Arabic, English, source]
  [
    89.8,
    'Friday khutbahs from many countries',
    [
      // the country of each imam as the recording's own video shows it; the last number is the flag in tex/imam_flags.webp (from flag-icons, MIT)
      [0, 1, 'إِنَّ الْحَمْدَ لِلَّهِ', 'All praise is due to Allah.', 'South Korea', 0],
      [1.57, 1, 'نَحْمَدُهُ وَنَسْتَعِينُهُ وَنَسْتَغْفِرُهُ', 'We praise Him, we seek His help, and we ask His forgiveness.', 'India', 1],
      [4.6, 1, 'وَنَعُوذُ بِاللَّهِ مِنْ شُرُورِ أَنْفُسِنَا وَسَيِّئَاتِ أَعْمَالِنَا', 'We seek refuge in Allah from the evil within us and from our bad deeds.', 'Albania', 2],
      [9.63, 1, 'مَنْ يَهْدِهِ اللَّهُ فَلَا مُضِلَّ لَهُ', 'Whomever Allah guides, none can lead astray,', 'New Zealand', 3],
      [12.73, 1, 'وَمَنْ يُضْلِلْ فَلَا هَادِيَ لَهُ', 'and whomever He leaves astray, none can guide.', 'Saudi Arabia', 4],
      [14.87, 1, 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ', 'I bear witness that there is no god but Allah alone, with no partner,', 'Mali', 5],
      [20.2, 1, 'وَأَشْهَدُ أَنَّ سَيِّدَنَا وَنَبِيَّنَا وَرَسُولَنَا وَحَبِيبَ قُلُوبِنَا', 'and I bear witness that our master, our prophet, our messenger and the beloved of our hearts,', 'Tunisia', 6],
      [25.13, 1, 'مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ', 'Muhammad, is the servant of Allah and His messenger.', 'Nigeria', 7],
      [27.83, 1, 'أَدَّى الْأَمَانَةَ وَبَلَّغَ الرِّسَالَةَ وَنَصَحَ لِلْأُمَّةِ', 'He fulfilled the trust, delivered the message, and counselled the ummah.', 'Germany', 8],
      [33.5, 1, 'وَتَرَكَنَا عَلَى الْمَحَجَّةِ الْبَيْضَاءِ لَيْلُهَا كَنَهَارِهَا', 'He left us on a clear white path, its night like its day.', 'Kuwait', 9],
      [39.17, 1, 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ', 'O you who believe, fear Allah as He should be feared, (Quran 3:102)', 'Russia', 10],
      [43.93, 1, 'وَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ مُسْلِمُونَ', 'and do not die except as Muslims. (Quran 3:102)', 'United States', 11],
      [47.4, 1, 'يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ مِنْ نَفْسٍ وَاحِدَةٍ', 'O mankind, fear your Lord, who created you from one soul, (Quran 4:1)', 'Colombia', 12],
      [52, 1, 'وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيرًا وَنِسَاءً', 'and created from it its mate, and from them both spread many men and women. (Quran 4:1)', 'Somalia', 13],
      [56.8, 1, 'وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ', 'Fear Allah, through whom you ask one another, and revere the ties of kinship. (Quran 4:1)', 'Egypt', 14],
      [60.7, 1, 'إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا', 'Indeed, Allah is ever watchful over you. (Quran 4:1)', 'Ethiopia', 15],
      [64.23, 1, 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَقُولُوا قَوْلًا سَدِيدًا', 'O you who believe, fear Allah and speak words straight and true, (Quran 33:70)', 'England', 16],
      [68.5, 1, 'يُصْلِحْ لَكُمْ أَعْمَالَكُمْ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ', 'He will set right your deeds and forgive you your sins. (Quran 33:71)', 'Brazil', 17],
      [72.47, 1, 'وَمَنْ يُطِعِ اللَّهَ وَرَسُولَهُ فَقَدْ فَازَ فَوْزًا عَظِيمًا', 'Whoever obeys Allah and His Messenger has won a great victory. (Quran 33:71)', 'Japan', 18],
      [76.3, 1, 'أَمَّا بَعْدُ، فَإِنَّ خَيْرَ الْكَلَامِ كَلَامُ اللَّهِ وَخَيْرَ الْهَدْيِ هَدْيُ مُحَمَّدٍ ﷺ', 'Now then, the best of speech is the Book of Allah, and the best guidance is the guidance of Muhammad ﷺ.', 'Morocco', 19],
      [82.13, 1, 'وَشَرَّ الْأُمُورِ مُحْدَثَاتُهَا وَكُلَّ مُحْدَثَةٍ بِدْعَةٌ وَكُلَّ بِدْعَةٍ ضَلَالَةٌ', 'and the worst of affairs are those newly invented; every innovation in the religion is a misguidance.', 'Bosnia and Herzegovina', 20]
    ]
  ],
  [141.5, 'The Last Sermon of the Prophet ﷺ', [[0, 1, 'خطبة الوداع', 'The Last Sermon of the Prophet ﷺ, in English', 'A recording']]],
  [
    183.96,
    'The khutbah',
    [
      [0.4, 1, 'إِنَّ الْحَمْدَ لِلَّهِ، نَحْمَدُهُ وَنَسْتَعِينُهُ وَنَسْتَغْفِرُهُ', 'All praise is for Allah. We praise Him, we ask Him for help, and we ask Him to forgive us.', ''],
      [8.29, 1, 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', 'I bear witness that there is no god but Allah, and that Muhammad is His servant and His messenger.', ''],
      [
        14.32,
        1,
        'يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ ٱللَّهَ حَقَّ تُقَاتِهِۦ وَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسۡلِمُونَ',
        '“O you who have believed, fear Allah as He should be feared and do not die except as Muslims [in submission to Him]”',
        'Quran 3:102'
      ],
      [23.43, 1, '', 'Brothers and sisters, this is a campus. Every day here is measured in lectures, deadlines and exams. So today, let us think about time.', ''],
      [33.89, 1, '', 'Listen to a short surah, one that many of us learned as children.', ''],
      [38.95, 1, 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ وَٱلۡعَصۡرِ إِنَّ ٱلۡإِنسَٰنَ لَفِي خُسۡرٍ إِلَّا ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّـٰلِحَٰتِ وَتَوَاصَوۡاْ بِٱلۡحَقِّ وَتَوَاصَوۡاْ بِٱلصَّبۡرِ', 'Surah Al-Asr: “By time, indeed mankind is in loss, except those who believe and do righteous deeds and urge one another to truth and to patience.”', 'Quran 103'],
      [
        62.05,
        1,
        'وَٱلۡعَصۡرِ إِنَّ ٱلۡإِنسَٰنَ لَفِي خُسۡرٍ إِلَّا ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّـٰلِحَٰتِ وَتَوَاصَوۡاْ بِٱلۡحَقِّ وَتَوَاصَوۡاْ بِٱلصَّبۡرِ',
        '“By time, indeed, mankind is in loss, except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.”',
        'Quran 103:1-3'
      ],
      [74.45, 1, '', 'Allah swears by time, because an hour that has passed does not come back. No one can borrow it, and no one can buy it.', ''],
      [83.06, 1, '', 'Then He names four things that save us from loss: faith, good deeds, holding each other to the truth, and holding each other to patience.', ''],
      [
        92.02,
        1,
        'نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ، الصِّحَّةُ وَالْفَرَاغُ',
        'The Prophet, peace be upon him, said: “There are two blessings which many people lose: health, and free time.”',
        'Sahih al-Bukhari 6412'
      ],
      [100.47, 1, '', 'So guard your prayers between your classes. Be honest in your studies. Help the student beside you. And call your parents.', ''],
      [108.91, 1, 'أَقُولُ قَوْلِي هَذَا وَأَسْتَغْفِرُ اللَّهَ لِي وَلَكُمْ', 'I say these words of mine, and I ask Allah to forgive me and to forgive you.', ''],
      [115.87, 0, '', 'The imam sits for a moment between the two parts of the khutbah.', ''],
      [122.87, 2, 'الْحَمْدُ لِلَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ', 'All praise is for Allah, and may peace and blessings be upon the Messenger of Allah.', ''],
      [128.77, 2, '', 'Friday is a gift in the middle of our work. We leave our work for the prayer, and after the prayer we return to it with a clean heart.', ''],
      [
        136.74,
        2,
        'فَإِذَا قُضِيَتِ ٱلصَّلَوٰةُ فَٱنتَشِرُواْ فِي ٱلۡأَرۡضِ وَٱبۡتَغُواْ مِن فَضۡلِ ٱللَّهِ وَٱذۡكُرُواْ ٱللَّهَ كَثِيرٗا لَّعَلَّكُمۡ تُفۡلِحُونَ',
        '“And when the prayer has been concluded, disperse within the land and seek from the bounty of Allah, and remember Allah often that you may succeed”',
        'Quran 62:10'
      ],
      [
        146.6,
        2,
        '',
        'O Allah, forgive the believing men and the believing women, the living and the dead. Give us knowledge that benefits. Bless our parents and our teachers, and give peace to Ghana and to every land.',
        ''
      ],
      [
        159.7,
        2,
        'رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي ٱلۡأٓخِرَةِ حَسَنَةٗ وَقِنَا عَذَابَ ٱلنَّارِ',
        '“Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.”',
        'Quran 2:201'
      ],
      [
        166.97,
        2,
        'إِنَّ ٱللَّهَ يَأۡمُرُ بِٱلۡعَدۡلِ وَٱلۡإِحۡسَٰنِ وَإِيتَآيِٕ ذِي ٱلۡقُرۡبَىٰ وَيَنۡهَىٰ عَنِ ٱلۡفَحۡشَآءِ وَٱلۡمُنكَرِ وَٱلۡبَغۡيِۚ يَعِظُكُمۡ لَعَلَّكُمۡ تَذَكَّرُونَ',
        '“Indeed, Allah orders justice and good conduct and giving to relatives and forbids immorality and bad conduct and oppression. He admonishes you that perhaps you will be reminded”',
        'Quran 16:90'
      ],
      [180.38, 2, '', 'Remember Allah, and He will remember you.', '']
    ]
  ],
  [
    86.42,
    'The Messenger of Allah ﷺ',
    [
      [0.4, 1, '', 'All praise is for Allah, who did not leave us without guidance. O servants of Allah, fear Allah, and know the one He sent to you.', ''],
      [11.01, 1, 'أَلَمۡ يَجِدۡكَ يَتِيمٗا فَـَٔاوَىٰ', 'He grew up an orphan. “Did He not find you an orphan and give you refuge?”', 'Quran 93:6'],
      [16.72, 1, 'مَا بَعَثَ اللَّهُ نَبِيًّا إِلاَّ رَعَى الْغَنَمَ', 'He tended sheep for the people of Makkah, as the prophets before him had done.', 'Sahih al-Bukhari 2262'],
      [
        22.07,
        1,
        'وَمَا كُنتَ تَتۡلُواْ مِن قَبۡلِهِۦ مِن كِتَٰبٖ وَلَا تَخُطُّهُۥ بِيَمِينِكَۖ',
        'He could neither read nor write. Allah says: “And you did not recite before it any scripture, nor did you inscribe one with your right hand.”',
        'Quran 29:48'
      ],
      [31.37, 1, '', 'Then the Book came down upon his heart, and the masters of Arabic could not bring one surah like it.', 'Quran 2:23'],
      [
        37.05,
        1,
        'وَهُم مِّنۢ بَعۡدِ غَلَبِهِمۡ سَيَغۡلِبُونَ فِي بِضۡعِ سِنِينَۗ',
        'When Rome was beaten, the Book declared: “But they, after their defeat, will overcome, within three to nine years.” And it came to pass.',
        'Quran 30:3-4'
      ],
      [
        46.09,
        1,
        'الْحُفَاةَ الْعُرَاةَ الْعَالَةَ رِعَاءَ الشَّاءِ يَتَطَاوَلُونَ فِي الْبُنْيَانِ',
        'He told us that barefoot, needy shepherds would compete in raising tall buildings, and our eyes have seen it.',
        'Sahih Muslim 8'
      ],
      [53.68, 1, '', 'They offered him wealth and leadership, and he turned away. They drove him from his home. And when Allah returned him to Makkah in victory, he forgave.', ''],
      [
        64.06,
        1,
        'تُوُفِّيَ رَسُولُ اللَّهِ صلى الله عليه وسلم وَدِرْعُهُ مَرْهُونَةٌ عِنْدَ يَهُودِيٍّ بِثَلاَثِينَ صَاعًا مِنْ شَعِيرٍ',
        'He left this world with his armour held as a pledge for some barley. Is this the life of a man who lied for gain?',
        'Sahih al-Bukhari 2916'
      ],
      [72.35, 1, 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٖ', 'Allah says of him: “And indeed, you are of a great moral character.”', 'Quran 68:4'],
      [77.86, 1, '', 'So love him, follow him, and send your blessings upon him. O Allah, send peace and blessings upon our Prophet Muhammad.', '']
    ]
  ],
  [
    80.09,
    'Return to Allah',
    [
      [0.4, 1, '', 'All praise is for Allah, who accepts repentance from His servants. O you who have carried a sin for many years, this is for you.', ''],
      [
        10.88,
        1,
        'يَٰعِبَادِيَ ٱلَّذِينَ أَسۡرَفُواْ عَلَىٰٓ أَنفُسِهِمۡ لَا تَقۡنَطُواْ مِن رَّحۡمَةِ ٱللَّهِۚ إِنَّ ٱللَّهَ يَغۡفِرُ ٱلذُّنُوبَ جَمِيعًاۚ',
        '“O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins.”',
        'Quran 39:53'
      ],
      [
        19.24,
        1,
        'يَا ابْنَ آدَمَ لَوْ بَلَغَتْ ذُنُوبُكَ عَنَانَ السَّمَاءِ ثُمَّ اسْتَغْفَرْتَنِي غَفَرْتُ لَكَ',
        'In a sacred hadith Allah says: “O son of Adam, if your sins were to reach the clouds of the sky, and then you asked Me for forgiveness, I would forgive you.”',
        'Jami at-Tirmidhi 3540'
      ],
      [
        30.48,
        1,
        'لَلَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ حِينَ يَتُوبُ إِلَيْهِ مِنْ أَحَدِكُمْ كَانَ عَلَى رَاحِلَتِهِ بِأَرْضِ فَلاَةٍ',
        'And He is more pleased with your repentance than a man lost in the desert who finds his camel again, with his food and his water upon it.',
        'Sahih Muslim 2747'
      ],
      [40.12, 1, '', 'So leave the sin. Regret it. Resolve that you will not go back. And if you wronged someone, return what is theirs.', ''],
      [49.91, 1, 'فَأُوْلَـٰٓئِكَ يُبَدِّلُ ٱللَّهُ سَيِّـَٔاتِهِمۡ حَسَنَٰتٖۗ', 'Whoever repents, believes and does good, “for them Allah will replace their evil deeds with good.”', 'Quran 25:70'],
      [
        57.62,
        1,
        'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌۖ أُجِيبُ دَعۡوَةَ ٱلدَّاعِ إِذَا دَعَانِۖ',
        'And if you are not yet a Muslim, and something in your heart has been asking, He is near. Speak to Him tonight in your own words. Say: O Allah, if this is the truth, guide me to it.',
        'Quran 2:186'
      ],
      [69.41, 1, '', 'O Allah, accept our repentance, forgive our dead, guide our youth, and give peace to Ghana and to every land.', '']
    ]
  ],
  [
    91.32,
    'Where did we come from?',
    [
      [0.4, 1, '', 'All praise is for Allah, who created the heavens and the earth, and made the darkness and the light.', 'Quran 6:1'],
      [6.75, 1, '', 'O people of learning, your books tell you how things work. Today the Quran asks you a question that comes before all of them.', ''],
      [
        15.92,
        1,
        'أَمۡ خُلِقُواْ مِنۡ غَيۡرِ شَيۡءٍ أَمۡ هُمُ ٱلۡخَٰلِقُونَ أَمۡ خَلَقُواْ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۚ',
        '“Or were they created by nothing, or were they the creators of themselves? Or did they create the heavens and the earth?”',
        'Quran 52:35-36'
      ],
      [23.52, 1, '', 'Nothing cannot make something. And no one was there to make himself. So who made you?', ''],
      [
        29.25,
        1,
        'كَانَ اللَّهُ وَلَمْ يَكُنْ شَىْءٌ غَيْرُهُ',
        'The people of Yemen came to the Prophet ﷺ and asked about the beginning. He said: “There was Allah, and there was nothing other than Him.”',
        'Sahih al-Bukhari 3191'
      ],
      [
        42.65,
        1,
        '',
        'Science tells us that this universe was once hot and dense, and that it has been spreading out for almost fourteen billion years. It still searches for how the first life began.',
        'NASA'
      ],
      [53.53, 1, '', 'We are not afraid of that search. Whatever they discover, they discover in the kingdom of Allah.', ''],
      [
        59.55,
        1,
        'خَلَقَهُۥ مِن تُرَابٖ ثُمَّ قَالَ لَهُۥ كُن فَيَكُونُ',
        'You will hear many things about how living creatures came to be, and Muslims of knowledge have discussed them. But of our father Adam, Allah says: “He created him from dust; then He said to him, Be, and he was.”',
        'Quran 3:59'
      ],
      [74.95, 1, 'وَجَعَلۡنَا مِنَ ٱلۡمَآءِ كُلَّ شَيۡءٍ حَيٍّۚ أَفَلَا يُؤۡمِنُونَ', '“And We made from water every living thing. Then will they not believe?”', 'Quran 21:30'],
      [80.67, 1, '', 'So study, and let your study bring you to your knees. Go out tonight, look at the sky, and say: Our Lord, You did not create this aimlessly.', 'Quran 3:191']
    ]
  ],
  [
    90.02,
    'Counsel from the Prophet ﷺ',
    [
      [
        0.4,
        1,
        'فَإِنَّ خَيْرَ الْحَدِيثِ كِتَابُ اللَّهِ وَخَيْرُ الْهُدَى هُدَى مُحَمَّدٍ',
        'All praise is for Allah. The best speech is the Book of Allah, and the best guidance is the guidance of Muhammad ﷺ.',
        'Sahih Muslim 867'
      ],
      [10.19, 1, 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ', 'Begin with your intention, for he said: “Actions are only by intentions.”', 'Sahih al-Bukhari 1'],
      [15.75, 1, 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ', 'Smile at your brother, for it is charity.', 'Jami at-Tirmidhi 1956'],
      [
        19.59,
        1,
        'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
        '“The strong man is not the one who throws others down. The strong man is the one who masters himself in anger.”',
        'Sahih al-Bukhari 6114'
      ],
      [27.03, 1, 'فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ', 'Whoever believes in Allah and the Last Day, let him speak good, or be silent.', 'Sahih al-Bukhari 6018'],
      [32.61, 1, 'أَطْعِمُوا الْجَائِعَ، وَعُودُوا الْمَرِيضَ', 'Feed the hungry, and visit the sick.', 'Sahih al-Bukhari 5649'],
      [
        35.3,
        1,
        'وَلاَ تَحَاسَدُوا، وَلاَ تَدَابَرُوا، وَلاَ تَبَاغَضُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا',
        'Do not envy one another, and do not hate one another. Be servants of Allah, as brothers.',
        'Sahih al-Bukhari 6064'
      ],
      [43.02, 1, 'خَيْرُكُمْ خَيْرُكُمْ لأَهْلِهِ', '“The best of you is the best to his family.”', 'Jami at-Tirmidhi 3895'],
      [46.05, 1, 'نَفْسُ الْمُؤْمِنِ مُعَلَّقَةٌ بِدَيْنِهِ حَتَّى يُقْضَى عَنْهُ', 'Pay what you owe, for the soul of a believer hangs by his debt until it is paid.', 'Jami at-Tirmidhi 1078'],
      [52.19, 1, 'وَكُلُواْ وَٱشۡرَبُواْ وَلَا تُسۡرِفُوٓاْۚ', 'Eat and drink, but be not excessive.', 'Quran 7:31'],
      [55.52, 1, 'اعْقِلْهَا وَتَوَكَّلْ', 'Tie your camel, and trust in Allah.', 'Jami at-Tirmidhi 2517'],
      [
        58.55,
        1,
        'وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',
        'O students, whoever walks a path to seek knowledge, Allah makes easy for him a path to Paradise.',
        'Sahih Muslim 2699'
      ],
      [65.98, 1, 'أَحَبَّ الأَعْمَالِ أَدْوَمُهَا إِلَى اللَّهِ، وَإِنْ قَلَّ', 'And the deed Allah loves most is the one you keep up, even if it is small.', 'Sahih al-Bukhari 6464'],
      [73.5, 1, 'ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ', 'Show mercy to those on earth, and He who is above the heavens will show mercy to you.', 'Jami at-Tirmidhi 1924'],
      [79.36, 1, 'لا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ', 'And none of you truly believes until he loves for his brother what he loves for himself.', 'Sahih al-Bukhari 13'],
      [84.69, 1, '', 'O Allah, make us of those who hear the word and follow the best of it.', '']
    ]
  ],
  [
    82.34,
    'The hearts that do not see',
    [
      [0.4, 1, '', 'All praise is for Allah. O you who believe, hear the warning of your Lord, and let your hearts be awake.', ''],
      [
        8.62,
        1,
        'فَإِنَّهَا لَا تَعۡمَى ٱلۡأَبۡصَٰرُ وَلَٰكِن تَعۡمَى ٱلۡقُلُوبُ ٱلَّتِي فِي ٱلصُّدُورِ',
        '“For indeed, it is not eyes that are blinded, but blinded are the hearts which are within the breasts.”',
        'Quran 22:46'
      ],
      [15.14, 1, '', 'The Messenger of Allah ﷺ told his companions of days they would not live to see. Listen, and ask whether we are living in them.', ''],
      [
        28.27,
        1,
        'لَمْ تَظْهَرِ الْفَاحِشَةُ فِي قَوْمٍ قَطُّ حَتَّى يُعْلِنُوا بِهَا إِلاَّ فَشَا فِيهِمُ الطَّاعُونُ وَالأَوْجَاعُ الَّتِي لَمْ تَكُنْ مَضَتْ فِي أَسْلاَفِهِمُ الَّذِينَ مَضَوْا',
        'He said that when a people commit indecency in the open, sicknesses spread among them that their forefathers never knew.',
        'Sunan Ibn Majah 4019'
      ],
      [
        35.92,
        1,
        'إِذَا ضُيِّعَتِ الأَمَانَةُ فَانْتَظِرِ السَّاعَةَ',
        'He said: “When trust is lost, then wait for the Hour.” They asked how it is lost. He said: “When authority is given to those who do not deserve it.”',
        'Sahih al-Bukhari 6496'
      ],
      [
        47.22,
        1,
        'يَأْتِي عَلَى النَّاسِ زَمَانٌ، لاَ يُبَالِي الْمَرْءُ مَا أَخَذَ مِنْهُ أَمِنَ الْحَلاَلِ أَمْ مِنَ الْحَرَامِ',
        'He said that a time will come when a man will not care whether what he takes is lawful or forbidden.',
        'Sahih al-Bukhari 2059'
      ],
      [54.29, 1, '', 'My brothers and sisters, he did not say these things to fill us with fear. He said them so that we would turn back before it is too late.', ''],
      [63.45, 1, '', 'So ask yourself tonight. Is my food halal? Do I keep my trust? Do I guard my eyes when nobody sees me but Allah?', ''],
      [71.97, 1, 'وَلۡتَنظُرۡ نَفۡسٞ مَّا قَدَّمَتۡ لِغَدٖۖ', '“And let every soul look to what it has put forth for tomorrow.”', 'Quran 59:18'],
      [76.11, 1, '', 'O Allah, do not let our hearts go blind after You have shown us the light.', '']
    ]
  ],
  [
    68.52,
    'There is no compulsion in religion',
    [
      [
        0.4,
        1,
        '',
        'All praise is for Allah, the Lord of all the worlds. O servants of Allah, there are people of other faiths who live beside you, and Allah will ask you about them.',
        ''
      ],
      [11.61, 1, 'لَآ إِكۡرَاهَ فِي ٱلدِّينِۖ', '“There shall be no compulsion in the religion.”', 'Quran 2:256'],
      [14.57, 1, 'لَكُمۡ دِينُكُمۡ وَلِيَ دِينِ', '“For you is your religion, and for me is my religion.”', 'Quran 109:6'],
      [
        18.48,
        1,
        'لَّهُدِّمَتۡ صَوَٰمِعُ وَبِيَعٞ وَصَلَوَٰتٞ وَمَسَٰجِدُ يُذۡكَرُ فِيهَا ٱسۡمُ ٱللَّهِ كَثِيرٗاۗ',
        'In one verse Allah names monasteries, churches, synagogues and mosques, as places where His name is mentioned much.',
        'Quran 22:40'
      ],
      [
        26.61,
        1,
        'إِنَّ ٱللَّهَ يُحِبُّ ٱلۡمُقۡسِطِينَ',
        'He does not forbid you from being good and just to those who live with you in peace. “Indeed, Allah loves those who act justly.”',
        'Quran 60:8'
      ],
      [
        36.45,
        1,
        'مَنْ قَتَلَ مُعَاهَدًا لَمْ يَرَحْ رَائِحَةَ الْجَنَّةِ',
        'And hear this warning. The Messenger of Allah ﷺ said that whoever kills a person who has a treaty will not smell the fragrance of Paradise.',
        'Sahih al-Bukhari 3166'
      ],
      [47.33, 1, '', 'Where Muslims have failed in this, they failed the command of their own Lord.', ''],
      [
        52.54,
        1,
        'ٱدۡعُ إِلَىٰ سَبِيلِ رَبِّكَ بِٱلۡحِكۡمَةِ وَٱلۡمَوۡعِظَةِ ٱلۡحَسَنَةِۖ',
        'So invite to the way of your Lord with wisdom and good instruction. Your duty is to invite. The hearts belong to Allah.',
        'Quran 16:125'
      ],
      [62.03, 1, '', 'And if you are our guest today, you are honoured here. Sit with us, ask us, and be at peace.', '']
    ]
  ],
  [
    63.53,
    'The guidance of the Quran',
    [
      [0.4, 1, '', 'All praise is for Allah, who sent down the Book to His servant. O servants of Allah, how is it between you and the Quran?', ''],
      [10.52, 1, 'إِنَّ هَٰذَا ٱلۡقُرۡءَانَ يَهۡدِي لِلَّتِي هِيَ أَقۡوَمُ', '“Indeed, this Quran guides to that which is most suitable.”', 'Quran 17:9'],
      [
        15.42,
        1,
        '',
        'Some people think it is only a list of rules. The scholars counted about five hundred verses of rulings, among more than six thousand.',
        'As-Suyuti, Al-Itqan'
      ],
      [
        23.18,
        1,
        '',
        'In the rest your Lord tells you who He is. He tells you of Noah and Abraham, of Moses and Jesus. He speaks of your mother and your father, of the orphan, and of the Day you will meet Him.',
        ''
      ],
      [35.55, 1, 'أَفَلَا يَتَدَبَّرُونَ ٱلۡقُرۡءَانَۚ', "And He asks you to think. “Then do they not reflect upon the Qur'an?”", 'Quran 4:82'],
      [40.01, 1, 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ', 'The Messenger of Allah ﷺ said: “The best of you are those who learn the Quran and teach it.”', 'Sahih al-Bukhari 5027'],
      [
        47.34,
        1,
        '',
        'So do not leave it on the shelf to gather dust. One page a day, with its meaning. And if you have never opened it, there is a copy in this hall. Open it today.',
        ''
      ],
      [58.69, 1, '', 'O Allah, make the Quran the spring of our hearts.', '']
    ]
  ],
  [
    61.66,
    'Modesty',
    [
      [0.4, 1, '', 'All praise is for Allah, who clothed the children of Adam and honoured them.', ''],
      [7.22, 1, 'الْحَيَاءَ مِنَ الإِيمَانِ', 'The Messenger of Allah ﷺ said: “Modesty is part of faith.”', 'Sahih al-Bukhari 24'],
      [
        14.17,
        1,
        'قُل لِّلۡمُؤۡمِنِينَ يَغُضُّواْ مِنۡ أَبۡصَٰرِهِمۡ وَيَحۡفَظُواْ فُرُوجَهُمۡۚ',
        'Allah spoke to the men first: “Tell the believing men to reduce some of their vision and guard their private parts.”',
        'Quran 24:30'
      ],
      [21.48, 1, 'وَلۡيَضۡرِبۡنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّۖ', 'Then He told the believing women to guard their eyes too, and to draw their headcovers over their chests.', 'Quran 24:31'],
      [
        28.62,
        1,
        '',
        'Do not think this began with us. The book of the Christians asks a woman to cover her head in prayer, and in many churches of Georgia she is still asked to do so today.',
        '1 Corinthians 11:5-6'
      ],
      [
        41.34,
        1,
        '',
        "So, my brothers, begin with your own eyes before you speak about your sister's scarf. And my sisters, when you cover, you follow a path that believing women walked before you, and you do it for Allah.",
        ''
      ],
      [54.78, 1, '', 'O Allah, make faith beautiful in our hearts, and adorn us with modesty.', '']
    ]
  ],
  [
    113.11,
    'Justice in our history',
    [
      [
        0.4,
        1,
        'وَلَا يَجۡرِمَنَّكُمۡ شَنَـَٔانُ قَوۡمٍ عَلَىٰٓ أَلَّا تَعۡدِلُواْۚ ٱعۡدِلُواْ هُوَ أَقۡرَبُ لِلتَّقۡوَىٰۖ',
        'All praise is for Allah, who commands justice. He says: “Do not let the hatred of a people prevent you from being just. Be just; that is nearer to righteousness.”',
        'Quran 5:8'
      ],
      [13.62, 1, '', 'Hear how those before us lived by this verse, and where some fell short of it.', ''],
      [
        18.64,
        1,
        'مَرَّتْ بِهِ جَنَازَةٌ فَقَامَ فَقِيلَ لَهُ إِنَّهَا جَنَازَةُ يَهُودِيٍّ. فَقَالَ أَلَيْسَتْ نَفْسًا',
        'A funeral passed the Prophet ﷺ, and he stood. They said: it is the funeral of a Jew. He said: “Is it not a soul?”',
        'Sahih al-Bukhari 1312'
      ],
      [
        29.34,
        1,
        '',
        'In Madinah he made a covenant with the Jewish tribes, each to help the other. Some of them later broke it, and there was war. We do not hide that. But he began with a covenant.',
        'Ibn Ishaq, As-Sirah'
      ],
      [
        40.36,
        1,
        '',
        'Umar entered Jerusalem, and Christian historians write that he would not pray inside their great church, so that no one after him would take it from them. And the Jews, whom Rome had kept out, could live there again.',
        'Eutychius; Cairo Geniza'
      ],
      [
        55.37,
        1,
        '',
        'When Salahuddin took Jerusalem in 1187, there was no massacre like the one of 1099. People left for a ransom, though thousands who could not pay were taken as captives. And he let the Jews return.',
        ''
      ],
      [
        71.29,
        1,
        '',
        'Maimonides, the great scholar of the Jews, had fled from harsh Muslim rulers in Spain. In Egypt he found safety, and he became a physician at the court of Salahuddin.',
        ''
      ],
      [83.72, 1, '', 'In 1492 Spain told its Jews to be baptised or leave, and Sultan Bayezid opened his lands to them.', ''],
      [
        92.24,
        1,
        '',
        'In 1942 a Muslim librarian in Sarajevo, Derviš Korkut, kept a sacred book of the Jews safe from the Nazis, and with his wife he sheltered a Jewish girl in their home.',
        'Yad Vashem'
      ],
      [104.86, 1, '', 'So when you are angry, remember the verse. Justice is not a gift for our friends. It is a debt we owe to Allah.', '']
    ]
  ]
];
const JUM_GAP = 2;
const JUM = { on: false, want: true, t: 0, k: 0, seats: [], free: [], near: [], meshes: null, env: null, a: null, cue: null, back: 0, pickT: 0 };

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
  const face = new Float32Array(n * 2);
  list.forEach((s, i) => {
    face[i * 2] = s.turn;
    face[i * 2 + 1] = s.up;
  });
  g.setAttribute('face', new THREE.InstancedBufferAttribute(face, 2));
  const neck = sister ? ['.62', '.84'] : ['.72', '.82'],
    mat = new THREE.MeshStandardMaterial({ roughness: 0.95 });
  mat.onBeforeCompile = s => {
    s.uniforms.uT = jumTime;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float slot; attribute vec3 c0, c1, c2, c3; attribute vec2 face; uniform float uT; varying vec3 vC;\nvec3 turnHead(vec3 p, float w) { float a = face.x * w, e = -face.y * w, c = cos(a), s = sin(a), d = cos(e), t = sin(e); p = vec3(p.x, p.y * d - p.z * t, p.y * t + p.z * d); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nfloat hw = smoothstep(' + neck[0] + ', ' + neck[1] + ', position.y); objectNormal = turnHead(objectNormal, hw);')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvC = slot < .5 ? c0 : slot < 1.5 ? c1 : slot < 2.5 ? c2 : c3; { float f = float(gl_InstanceID) * 2.4, k = position.y * position.y; transformed.x += sin(uT * .5 + f) * .012 * k; transformed.z += sin(uT * .8 + f * 1.7) * .01 * k; vec3 o = vec3(0., ' + neck[1] + ', .095); transformed = o + turnHead(transformed - o, hw); }'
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
/* Everybody listens with the face to the imam. The body turns part of the way, so that the knees of a full row do not meet, and the head does the rest. */
function jumFace(s) {
  const S = KIC.S,
    m = KIC.minbar,
    dx = m.x + 0.6 - s.lx,
    dz = m.z + 0.42 - s.lz,
    a = Math.atan2(-dx, -dz),
    b = Math.max(-0.72, Math.min(0.72, a * 0.62));
  s.yaw = S.rot + Math.PI + b + (s.yaw - S.rot - Math.PI) * 0.25;
  s.turn = a - (s.yaw - S.rot - Math.PI);
  s.up = Math.max(-0.35, Math.min(0.22, Math.atan2(KIC.G + 1.85 - s.y - 0.95, Math.hypot(dx, dz))));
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
    hall = places3D.find(b => b.S === S),
    E = (hall.E || openUp(hall), hall.E),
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
        if ((K.signs || []).some(q => Math.abs(q[2] - y) < 1 && Math.hypot(q[0] + q[3] * 0.7 - x, q[1] + q[4] * 0.7 - zz) < 1.1)) continue;
        if (books.some(q => Math.abs(q[2] - y) < 1 && Math.hypot(q[0] - x, q[1] - zz) < 0.5)) continue;
        const [X, Z] = S.w(x, zz);
        l.push({ x: X, z: Z, y, yaw: S.rot + Math.PI + (r() - 0.5) * 0.22, fem, lx: x, lz: zz });
      }
    return l;
  };
  const y = K.G + 0.02,
    all = [
      ...area(-9.95, 4.6, -13.75, -0.95, y, 1.16, [-3.25, -2.15]),
      ...area(-9.95, 7.9, 1.35, 4.35, y, 1.2, [-5, -0.4]),
      ...area(-9.9, 10.6, 6.2, 12.2, y, 1.2, [1.1, 3.2]),
      ...area(-9.95, 9.2, -2.5, 4.3, K.F2 + 0.014, 1.16, [0.6, 1.6], true)
    ];
  const thobe = [0xf1ede2, 0xf1ede2, 0xf6f3ea, 0xe4dcc8, 0xb9c4cc, 0x8d8470, 0x3b4a66, 0x2c3038, 0x7a4b36, 0x4e6a52],
    shirt = [0x40607f, 0xf4f1ea, 0x7d6a52, 0x7c3a34, 0x47664f, 0x4a4f58, 0xb89a5e, 0x4c3f58, 0x9fb7c9, 0x24262c, 0xe9e4d6],
    cap = [0xf6f3ea, 0xf6f3ea, 0x17120f, 0xb08a4a, 0x7a2b22, 0x24503a];
  const of = l => l[Math.floor(r() * l.length)];
  const wear = s => {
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
  };
  all.forEach(wear);
  all.forEach(jumFace);
  JUM.free = [];
  JUM.seats = all.filter(s => {
    if (r() > 0.07) return true;
    JUM.free.push(s);
    return false;
  });
  // a few people also pray in the corridors. Short rows on their own mats along the outer side, a way through left free beside them
  const hard = s =>
    solids.some(b => {
      if (b.y0 > s.y + 1 || b.h < s.y + 0.1) return false;
      const dx = s.x - b.x,
        dz = s.z - b.z;
      return Math.abs(dx * b.c - dz * b.s) < b.hw + 0.34 && Math.abs(dx * b.s + dz * b.c) < b.hd + 0.5;
    });
  const cor = [
    ...area(-12.75, -11.95, -6.3, -1.1, y, 1.3),
    ...area(8.9, 10.4, -5.6, -0.5, y, 1.3),
    ...area(-12.75, -11.95, -6.3, -1.1, K.F2 + 0.014, 1.3, null, true),
    ...area(12.4, 13.9, -3.2, 0.8, K.F2 + 0.014, 1.3, null, true)
  ].filter(s => !hard(s) && !(s.y < 2 && s.lx > -12.4 && s.lx < 0 && s.lz < -2) && r() > 0.2);
  for (const s of cor) {
    s.cor = 1;
    wear(s);
    jumFace(s);
    (r() > 0.1 ? JUM.seats : JUM.free).push(s);
  }
}
function jumMats(g) {
  // a mat of one's own for everyone in the corridors: border, field and a pointed arch towards the qibla
  const l = [...JUM.seats, ...JUM.free].filter(s => s.cor),
    c = new THREE.Color(),
    arch = new THREE.Shape();
  arch.moveTo(-0.2, -0.42);
  arch.lineTo(0.2, -0.42);
  arch.lineTo(0.2, 0.16);
  arch.quadraticCurveTo(0.18, 0.32, 0, 0.42);
  arch.quadraticCurveTo(-0.18, 0.32, -0.2, 0.16);
  arch.closePath();
  const parts = [
      [new THREE.BoxGeometry(0.66, 0.01, 1.16), 0, 0],
      [new THREE.PlaneGeometry(0.56, 1.04).rotateX(-Math.PI / 2), 0.006, 1],
      [new THREE.ShapeGeometry(arch, 6).rotateX(-Math.PI / 2).rotateY(Math.PI), 0.007, 2]
    ],
    C = [
      [0x7a2b22, 0xb98a4a, 0x7a2b22],
      [0x1f4a3a, 0xcdbb8a, 0x2c6a52],
      [0x27365c, 0xb7a06a, 0x3a4f80],
      [0x5a2540, 0xc9a58a, 0x7c3a58]
    ];
  for (const [q, h, k] of parts) {
    const m = new THREE.InstancedMesh(q, new THREE.MeshStandardMaterial({ roughness: 1 }), l.length);
    l.forEach((s, i) => {
      jumO.position.set(s.x - Math.sin(KIC.S.rot) * 0.22, s.y + h, s.z - Math.cos(KIC.S.rot) * 0.22);
      jumO.rotation.y = KIC.S.rot + Math.PI;
      jumO.scale.setScalar(1);
      jumO.updateMatrix();
      m.setMatrixAt(i, jumO.matrix);
      m.setColorAt(i, c.set(C[(i * 5 + (i >> 2)) % 4][k]));
    });
    m.receiveShadow = true;
    m.computeBoundingSphere();
    g.add(m);
  }
}
function jumBuild(scene) {
  jumSeats();
  const S = KIC.S,
    low = JUM.seats.filter(s => !s.fem),
    up = JUM.seats.filter(s => s.fem),
    g = new THREE.Group();
  g.add(jumMesh(low.filter(s => s.lz < 0)), jumMesh(low.filter(s => s.lz > 0)), jumMesh(up, true));
  jumMats(g);
  // straw mats under the rows outside the carpeted hall
  const rows = new Map();
  for (const s of [...low, ...JUM.free].filter(s => !s.fem && !s.cor && s.lz > 0)) {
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
function jumToggle(on = !JUM.on, own = true) {
  // own: the player chose it; otherwise it starts on arrival and stops on leaving

  const e = JUM.env;
  if (own) JUM.want = on;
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
      shoe: SKIN[1],
      hair: 0xf6f3ea,
      bag: 0,
      hasBag: false,
      robe: 'thobe',
      robeC: 0xf6f3ea,
      scarfC: 0xf6f3ea
    });
    if (own || !e.greeted)
      ((e.greeted = 1),
        e.toast(
          'Jummah',
          e.fem() ? 'The masjid is full. The sisters sit upstairs, behind the glass.' : 'The masjid is full and the imam is giving the khutbah. Take a free place.',
          6
        ));
  } else {
    if (JUM.bisht) JUM.bisht.G0.visible = false;
    for (const s of JUM.near) if (s) jumShow(s, true);
    JUM.near = [];
    e.setHour(JUM.back);
    e.standUp();
    e.redress();
    jumSound(0);
    if (own) e.toast('A normal day', 'The reciters are back on the carpet.', 3);
  }
  jumUi();
}
function jumUi() {
  const b = document.querySelector('#bJum'),
    show = JUM.on || JUM.env.here();
  if (b.hidden === show) b.hidden = !show;
  const t = JUM.on ? 'Normal day ' : 'Jummah ';
  if (b.firstChild.textContent !== t) b.firstChild.textContent = t;
  if (!JUM.on) {
    document.querySelector('#khutbah').hidden = true;
    document.body.classList.remove('jummah');
  }
}
function jumInit(env) {
  JUM.env = env;
  JUM.el = jumPlayer();
  JUM.want = true;
  /* every new start begins with Jummah */ document.querySelector('#bJum').onclick = () => {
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
const jumFile = k => JUM.env.url('snd/khutbah/k' + (k + 1) + '.mp3');
const jumKept = {};
function jumLoad(k) {
  return (jumKept[k] ||= jumFile(k)
    .then(u => fetch(u))
    .then(r => {
      if (!r.ok) throw r.status;
      return r.blob();
    })
    .then(b => URL.createObjectURL(b))
    .catch(() => {
      delete jumKept[k];
      return jumFile(k);
    }));
}
function jumPlayer() {
  // one player for all recordings: a browser that lets the first one sound also lets the others
  const a = new Audio();
  a.preload = 'auto';
  a.tok = 0;
  a.onerror = () => {
    if (JUM.a && !a.hold) jumFail(a);
  };
  const go = () => {
    for (const t of ['pointerup', 'keydown']) removeEventListener(t, go, true);
    if (JUM.a) return;
    a.src = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';
    a.play().catch(() => {});
  };
  for (const t of ['pointerup', 'keydown']) addEventListener(t, go, true);
  return a;
}
function jumPut(a, plain, again = 0) {
  const k = JUM.k,
    tok = ++a.tok;
  a.hold = 1;
  a.bad = a.shut = 0;
  a.plain = plain;
  a.again = again;
  JUM.stuck = 0;
  (plain ? jumFile(k) : jumLoad(k))
    .then(u => {
      if (tok === a.tok) a.src = u;
    })
    .catch(() => {})
    .finally(() => {
      if (tok === a.tok) a.hold = 0;
    });
  return a;
}
function jumFail(a) {
  if (!a.again) return jumPut(a, !a.plain, 1);
  a.tok++;
  a.hold = 0;
  a.bad = 1;
  JUM.miss = (JUM.miss || 0) + 1;
  if (JUM.miss < 4) JUM.t = JUM_TALKS[JUM.k][0] + JUM_GAP;
}
function jumSound(dt) {
  // also runs while a menu is open
  const now = performance.now();
  if (dt) dt = Math.min(1, (now - (JUM.clock || now)) / 1000);
  JUM.clock = now; // the real clock: game time runs slower on a slow computer and made the pauses long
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
    over = a && !a.hold && a.ended,
    want = e.sound() && JUM.t < len && !over;
  if (want && !a) a = JUM.a = jumPut(JUM.el, !jumKept[JUM.k]);
  if (a && !a.bad) {
    a.volume = jumHear() * (e.reading() ? 0.12 : 0.95);
    if (!want) {
      if (!a.paused && !a.hold) a.pause();
    } else if (a.paused && !a.hold) {
      const tok = a.tok,
        free = () => {
          if (tok === a.tok) a.hold = 0;
        };
      a.hold = 1;
      a.play().then(
        () => {
          a.shut = 0;
          free();
        },
        x => {
          if (tok === a.tok) a.shut = x?.name === 'NotAllowedError';
          setTimeout(free, 1000);
        }
      );
    }
  }
  if (over && JUM.t < len) JUM.t = len;
  else if (want && !a.bad) {
    // the recording is the clock; with the sound off time runs on by itself
    if (!a.paused && !a.hold && a.currentTime > 0.05 && a.currentTime !== JUM.last) {
      JUM.t = Math.min(a.currentTime, len - 0.01);
      JUM.stuck = JUM.miss = 0;
      if (JUM.t > 4) jumLoad((JUM.k + 1) % JUM_TALKS.length);
    } else if (!a.shut && (JUM.stuck = (JUM.stuck || 0) + dt) > 8) jumFail(a);
    JUM.last = a.currentTime;
  } else JUM.t += dt;
  const c = jumCue(),
    show = jumHear() > 0.15 && JUM.t < len && !!c,
    id = show ? c : null;
  if (id === JUM.cue) return;
  JUM.cue = id;
  const box = document.querySelector('#khutbah');
  box.hidden = !show;
  document.body.classList.toggle('jummah', show);
  if (show)
    (box.children[2].classList.toggle('ref', !!c[4]),
      [arabic(c[2]), c[3], c[4] || JUM_TALKS[JUM.k][1]].forEach((f, i) => {
        box.children[i].textContent = f;
        box.children[i].hidden = !f;
      }));
  if (show) {
    let f = box.querySelector('.flag');
    if (!f) {
      f = document.createElement('div');
      f.className = 'flag';
      f.style.cssText = 'width:72px;height:54px;margin:2px auto 7px;border-radius:5px;background-size:700% 300%;box-shadow:0 0 0 1px rgba(255,255,255,.35)';
      box.append(f);
      box.style.display = 'grid';
      f.style.order = -1;
      JUM.env.url('tex/imam_flags.webp').then(u => {
        f.style.backgroundImage = 'url(' + u + ')';
      });
    }
    f.hidden = c[5] === undefined;
    box.style.display = f.hidden ? '' : 'grid';
    f.style.display = f.hidden ? 'none' : '';
    if (!f.hidden) {
      f.style.backgroundPosition = ((c[5] % 7) / 6) * 100 + '% ' + (Math.floor(c[5] / 7) / 2) * 100 + '%';
      f.setAttribute('role', 'img');
      f.setAttribute('aria-label', 'Flag of ' + c[4]);
      box.children[2].style.justifySelf = 'center';
    }
  } else box.style.display = '';
}
const jumCue = () => JUM_TALKS[JUM.k][2].findLast(c => c[0] <= JUM.t + 0.05);

/* the imam's bisht: an open black cloak over the thobe, wide gold embroidery down both edges, round the neck and at the cuffs. It follows the bones of his figure. */
function jumBisht(R, sit) {
  if (!JUM.bisht) {
    const P2 = Math.PI * 2,
      gold = document.createElement('canvas');
    gold.width = 64;
    gold.height = 128;
    {
      const g = gold.getContext('2d');
      g.fillStyle = '#b98a2c';
      g.fillRect(0, 0, 64, 128);
      g.strokeStyle = '#ffe08a';
      g.lineWidth = 3;
      for (const x of [4, 60]) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, 128);
        g.stroke();
      }
      for (let y = 0; y < 128; y += 32) {
        g.beginPath();
        g.moveTo(32, y);
        g.lineTo(50, y + 16);
        g.lineTo(32, y + 32);
        g.lineTo(14, y + 16);
        g.closePath();
        g.stroke();
        g.fillStyle = '#f7d06c';
        g.beginPath();
        g.arc(32, y + 16, 5, 0, P2);
        g.fill();
        g.fillStyle = '#7d5714';
        for (const x of [12, 52]) {
          g.beginPath();
          g.arc(x, y, 3, 0, P2);
          g.fill();
        }
      }
      g.strokeStyle = 'rgba(90,60,12,.5)';
      g.lineWidth = 1;
      for (let y = 0; y < 128; y += 4) {
        g.beginPath();
        g.moveTo(8, y);
        g.lineTo(56, y);
        g.stroke();
      }
    }
    const tx = new THREE.CanvasTexture(gold);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    tx.anisotropy = 4;
    const black = new THREE.MeshStandardMaterial({ color: 0x0d0d10, roughness: 0.82, side: THREE.DoubleSide }),
      au = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.42, metalness: 0.35, emissive: 0x3a2806, side: THREE.DoubleSide });
    const sheet = (rows, C, at) => {
      const p = [],
        u = [],
        ix = [];
      rows.forEach((r, j) => {
        for (let i = 0; i <= C; i++) {
          const q = at(r, i / C);
          p.push(q[0], q[1], q[2]);
          u.push(q[3], q[4]);
        }
      });
      for (let j = 0; j < rows.length - 1; j++)
        for (let i = 0; i < C; i++) {
          const a = j * (C + 1) + i,
            c = a + C + 1;
          ix.push(a, c, a + 1, a + 1, c, c + 1);
        }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
      g.setIndex(ix);
      g.computeVertexNormals();
      return g;
    };
    const on = (r, a, o = 0) => {
      const c = Math.cos(a);
      return [Math.sin(a) * (r[1] + o), r[0], c * ((c > 0 ? r[2] : r[3]) + o)];
    }; // rows: height, half width, front, back, half angle of the opening
    const top = [
        [0.625, 0.078, 0.08, 0.095, 0.95],
        [0.6, 0.1, 0.096, 0.115, 0.8],
        [0.565, 0.158, 0.13, 0.14, 0.62],
        [0.525, 0.212, 0.16, 0.168, 0.5],
        [0.47, 0.232, 0.19, 0.182, 0.44],
        [0.38, 0.232, 0.2, 0.18, 0.41],
        [0.25, 0.23, 0.196, 0.178, 0.4],
        [0.1, 0.232, 0.196, 0.185, 0.4],
        [-0.06, 0.252, 0.206, 0.205, 0.39]
      ],
      low = [
        [-0.06, 0.252, 0.206, 0.205, 0.39],
        [-0.25, 0.275, 0.222, 0.228, 0.39],
        [-0.5, 0.3, 0.24, 0.25, 0.39],
        [-0.75, 0.318, 0.255, 0.268, 0.39],
        [-0.86, 0.325, 0.26, 0.275, 0.39]
      ],
      G0 = new THREE.Group(),
      L = [];
    const put = (g, m, bone, k) => {
        const q = new THREE.Mesh(g, m);
        q.matrixAutoUpdate = false;
        q.frustumCulled = false;
        q.castShadow = true;
        G0.add(q);
        L.push([q, bone, k]);
      },
      W = 0.068;
    for (const [rows, k] of [
      [top, 0],
      [low, 1]
    ]) {
      put(
        sheet(rows, 40, (r, t) => [...on(r, r[4] + t * (P2 - 2 * r[4])), t, 0]),
        black,
        'torso',
        k
      );
      for (const s of [1, -1])
        put(
          sheet(rows, 5, (r, t) => [...on(r, s * (r[4] - 0.012 + (t * W) / (r[1] * 0.55 + r[2] * 0.45)), 0.007), t, r[0] / W / 2]),
          au,
          'torso',
          k
        );
    }
    put(
      sheet(top.slice(0, 2), 30, (r, t) => [...on(r, r[4] + t * (P2 - 2 * r[4]), 0.007), r[0] > 0.61 ? 0 : 1, t * 5]),
      au,
      'torso',
      0
    ); // round the neck
    const tube = (rows, m, bone) =>
      put(
        sheet(rows, 20, (r, t) => [Math.sin(t * P2) * r[1], r[0], Math.cos(t * P2) * r[1], m === au ? (r[0] - rows[0][0]) / (rows[rows.length - 1][0] - rows[0][0]) : 0, t * 6]),
        m,
        bone,
        0
      );
    for (const s of ['L', 'R']) {
      tube(
        [
          [0.062, 0.012],
          [0.05, 0.06],
          [0.02, 0.092],
          [-0.05, 0.103],
          [-0.18, 0.106],
          [-0.31, 0.108]
        ],
        black,
        'ua' + s
      );
      tube(
        [
          [0.055, 0.07],
          [0.02, 0.102],
          [-0.08, 0.112],
          [-0.17, 0.126],
          [-0.225, 0.136]
        ],
        black,
        'fa' + s
      );
      tube(
        [
          [-0.168, 0.131],
          [-0.226, 0.141]
        ],
        au,
        'fa' + s
      );
    }
    crowd.mesh.parent.add(G0);
    JUM.bisht = { G0, L };
  }
  const { G0, L } = JUM.bisht;
  G0.visible = R.root.position.y > -20;
  for (const [m, b, k] of L) {
    m.visible = !(k && sit);
    m.matrix.copy(R[b].matrixWorld);
    m.matrixWorldNeedsUpdate = true;
  }
}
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
    commitRig(e.rec);
    return jumBisht(R, true);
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
  jumBisht(R, false);
}
function jumTick(dt) {
  const e = JUM.env;
  jumUi();
  if (!JUM.on) {
    if (JUM.want && e.here()) jumToggle(true, false);
    return;
  }
  const { P, cam } = e;
  if (Math.hypot(P.x - KIC.S.x, P.z - KIC.S.z) > 75) return jumToggle(false, false);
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
      const R = rigs[e.rec + 1 + i];
      poseRig(R, s.x, s.y, s.z, s.yaw, 0, 0, 5);
      R.torso.rotation.y = s.turn * 0.25;
      R.head.rotation.order = 'YXZ';
      R.head.rotation.set(-s.up - 0.1, s.turn * 0.75 + Math.sin(jumTime.value * 0.31 + i) * 0.03, 0);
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
  // the nearest free place on this floor, facing the imam; otherwise where you stand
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
  const m = KIC.S.w(KIC.minbar.x + 0.6, KIC.minbar.z + 0.42);
  P.yaw = Math.atan2(m[0] - P.x, m[1] - P.z);
  P.sitting = true;
  P.v = 0;
  return true;
}
