/* The people at the Islamic Centre, on a normal day: who they are, what they know, what they remember about you and how they answer.
   KICBOOK is what they know. Every Quran verse was compared with the text in quran-text.js and every hadith number with a full hadith collection.
   They are made up. They teach what is agreed on and send questions of law to a real imam.
   A question goes to the AI on the game's server together with the entries that fit it (friends-server/src/kicbook.js holds the same book).
   Without the server they answer from the book themselves. */
const KICBOOK = `
where_library|Where is the library?|library book study read shelf|The library is down in the basement. Take the stairs down, and it is on the right of the corridor. ||Speak softly there. People are reading for their exams.
where_wudu|Where can I wash?|wash ablution wudu toilet washroom bathroom tap water|The ablution rooms are past the stairs, on every floor. Brothers use the ground floor and sisters use the first floor. ||Sit at a tap, and I can almost promise the steps will show themselves.
where_offices|Where are the offices?|office gmsa secretary help desk talk imam's|The offices are down in the basement, side by side. The GMSA office is the left door and the Imam's office is the right door. ||The conference room is down there too.
where_sisters|Where do the sisters pray?|sister woman women ladies upstairs female|The sisters pray upstairs, behind the glass. They hear the imam, and they see the hall from above. ||Take the stairs up to the first floor.
where_shoes|What about my shoes?|shoe slipper sandal sock barefoot|Shoes come off at the door, because people put their foreheads on this carpet. Yours wait on the rack by the entrance. ||Nobody will touch them. People leave them there all day.
visitor|May I be here if I am not Muslim?|visitor inside come allowed christian non-muslim guest enter welcome permission first time|You are welcome here. Dress modestly, leave your shoes at the door, and ask before you photograph people. ||There is a stand with signs for visitors, and you can take a Quran in your own language home.
islam|What is Islam?|islam muslim religion mean submission peace believe basics|Islam means giving yourself to the one God, who made you, and finding peace in that. A Muslim is a person who tries to live that way. |Quran 3:19|It is the way of Abraham, Moses, Jesus and Muhammad, peace be upon them all.
pillars|What does a Muslim have to do?|pillar duty five shahada practice required|Five things hold it up. We bear witness that there is no god but Allah and that Muhammad is His messenger, we pray, we give zakat, we fast in Ramadan, and we make Hajj if we are able. |Sahih al-Bukhari 8|Everything else, from honest trade to a kind word, is built on those five.
belief|What do Muslims believe?|faith belief iman angels books creed article|We believe in Allah, His angels, His books, His messengers, the Last Day, and that nothing happens outside His decree. |Sahih Muslim 8|A visitor in white asked the Prophet about this in front of everybody. It was the angel Gabriel, teaching us by asking.
allah|Who is Allah?|allah god creator lord one exist|Allah is the one God, the Maker of everything. “He neither begets nor is born.” Nothing is like Him, and He hears you when you whisper. |Quran 112:1-4|Surah 112 says it in four short lines. Many of us learned it as small children.
samegod|Is Allah the same God Christians pray to?|same god christian jew bible arabic word name different|Allah is simply the Arabic word for the one God, and Arab Christians use it too. The Quran tells us to say, “Our God and your God is one.” |Quran 29:46|We differ on some things about Him, and we can talk about those kindly.
muhammad|Who was Muhammad?|muhammad prophet messenger life who was|He was an orphan from Makkah whom people called the trustworthy one. At forty he was sent as the last messenger. Allah says He sent him “as a mercy to the worlds.” |Quran 21:107|He mended his own shoes, and he forgave the city that had driven him out.
quran|What is the Quran?|quran koran book scripture revealed holy word|We believe it is the word of Allah, sent down to the Prophet over twenty-three years. People all over the world know every word of it by heart. |Quran 15:9|Open one and read the first surah. It is seven lines, and it is a prayer.
preserved|How do you know the Quran has not changed?|preserved changed corrupt original manuscript same version|It was learned by heart and written down in his lifetime, and it has been recited aloud in every generation since. If an imam slips on one word, someone behind him corrects him. |Quran 15:9|Try it. Ask any two people here to recite the same page.
arabic|Why do you recite in Arabic?|arabic language why translate understand english|It was revealed in Arabic, and those exact words are what we recite. A translation helps us understand, so most of us read both. |Quran 12:2|Nobody is born with it. You begin with one letter.
jesus|What do Muslims say about Jesus?|jesus isa christ messiah son trinity cross crucified|We love him. Jesus is the Messiah, born of the Virgin Mary, and one of the greatest messengers. We do not call him the son of God, because Allah is above having a son. |Quran 4:171|No Muslim may speak badly of him. We say peace be upon him, every time.
mary|Is Mary in the Quran?|mary maryam mother virgin|A whole surah carries her name. The angels told her that Allah had chosen her “above the women of the worlds.” |Quran 3:42|Surah 19 is hers. Read it slowly. It is one of the gentlest.
prophets|Do you believe in the other prophets?|moses abraham noah prophets ibrahim musa david joseph|Yes, in all of them. Noah, Abraham, Moses, David, Jesus and Muhammad came with one message, to worship the one God. We “make no distinction between any of them.” |Quran 2:136|Moses is named in the Quran more often than any other prophet.
bible|What about the Bible?|bible torah gospel injil scripture before|We believe that Allah gave the Torah to Moses and the Gospel to Jesus. We hold that the Quran confirms the truth in what came before it. |Quran 3:3|You will find many people here who have read both.
pray|Why do you pray?|pray prayer salah why purpose worship|Allah says, “Establish prayer for My remembrance.” It stops my day five times and asks me what I am living for. |Quran 20:14|Without it I would only run from deadline to deadline.
five|Why five times a day?|five times day often dawn fajr maghrib isha dhuhr asr schedule|The Prophet compared it to a river at your door. If you washed in it five times a day, no dirt would stay on you. Prayer does that to our mistakes. |Sahih al-Bukhari 528|They are at dawn, after noon, in the afternoon, at sunset and at night.
learnpray|Can you teach me to pray?|teach learn pray how steps lesson start|Yes. Inside the hall there is a lesson that takes you through two rakahs, one movement at a time. Press L and follow the figure in front of you. ||Do not worry about the Arabic on the first day. Nobody learns it in one evening.
missed|What if I miss a prayer?|miss missed late forgot overslept skip|The Prophet said that whoever forgets a prayer should pray it when he remembers it. So get up and pray it, and do not give up on the day. |Sahih al-Bukhari 597|If you have missed many, sit with a real imam. He will make it lighter for you.
qibla|Why do you all face one way?|qibla direction face makkah mecca kaaba why east|We face the Kaaba in Makkah, wherever we are in the world. It keeps us one row. We do not worship the building. |Quran 2:144|The mihrab, that niche in the front wall, shows the direction.
wudu|Why do you wash before prayer?|wash wudu ablution before clean why|Allah tells us to wash our faces, our arms and our feet and to wipe our heads before we pray. The Prophet called cleanliness half of faith. |Quran 5:6, Sahih Muslim 223|It also wakes you up. Ask anybody who prays at dawn.
friday|What happens on Friday?|friday jummah khutbah sermon week|The hall fills up, the imam gives a khutbah, and we pray two rakahs together. Allah says to leave trade and come to the remembrance of Allah. |Quran 62:9|Nobody talks while the imam speaks. Press K and you can sit in it.
ramadan|What is Ramadan?|fast ramadan hungry food month sunset why|It is the month when we fast from dawn to sunset, “that you may become righteous.” If I can leave my own food and water for Allah, I can also leave a lie. |Quran 2:183|Come at sunset one day. We break the fast together, and there is always one plate more.
fastsick|What if someone is ill in Ramadan?|ill sick travel pregnant exam excuse fast|Whoever is ill or on a journey makes up the days later. Allah says He intends ease for us, not hardship. |Quran 2:185|For your own case, ask a doctor and an imam.
zakat|What is zakat?|zakat charity money poor give wealth percent|Once a year, a person who has savings above a set amount gives a small share, usually two and a half percent, to people in need. It is their right, not a favour. |Quran 9:60|A smile is charity as well. That one costs nothing.
hajj|What is Hajj?|hajj pilgrimage makkah mecca umrah travel|It is the journey to Makkah, once in a lifetime, for whoever is able. Rich and poor wear the same plain cloth, and you cannot tell them apart. |Quran 3:97|Some people save for twenty years to go, and come back saying it was too short.
eid|What is Eid?|eid celebration festival sallah holiday|We have two feasts, one after Ramadan and one in the days of Hajj. We pray early in the open, visit each other, and share food with the neighbours. ||On campus it means that no pot is safe.
hijab|Why do sisters cover?|hijab scarf cover veil dress niqab modest hair|It is part of our worship and our modesty. The Quran speaks to the men first, that they lower their gaze, and then to the women about their dress. |Quran 24:30-31|The sisters upstairs will gladly tell you about it themselves.
hijabsister|What is it like to wear hijab here?|hijab feel hot choice forced wear scarf like|People see it before they see me, so I make sure they meet me after. I wear it for Allah, and I choose it again every morning. |Quran 24:31|Is it hot? It is Kumasi. Everybody is hot.
women|What does Islam say about women?|women rights equal wife daughter education work|Allah promises the same reward to men and women who believe and do good. Our mother Aisha taught scholars, and thousands of hadith come through her. |Quran 16:97, Jami at-Tirmidhi 3895|Some people do wrong and call it religion. The Prophet said the best of you is the best to his family.
separate|Why do men and women pray apart?|separate apart mixed together behind curtain why|We stand shoulder to shoulder and we bow down, so each side has its own space. The Prophet said that women must not be kept from the mosques. |Sahih al-Bukhari 900|Upstairs they have the best view in the building.
forced|Do you force people into Islam?|force convert compulsion pressure|No. “There shall be no compulsion in acceptance of the religion.” Faith that is forced is not faith. |Quran 2:256|Ask, read, argue if you want. You go home the same friend.
violence|Why is Islam linked to violence?|violence terror terrorist war kill jihad extremist bomb|Killing an innocent person is, in the Quran, like killing all of mankind. The people who do that have no licence from this book. |Quran 5:32|Jihad means striving, and the longest one is with your own ego.
nonmuslim|How should a Muslim treat others?|treat others neighbours friends christian think tolerance live together kind|With justice and with kindness. Allah does not forbid us from being good to people who live with us in peace. |Quran 60:8|On this campus we share rooms, notes and pots. It is not hard.
race|Does tribe or colour matter?|race tribe colour black arab equal nation dagomba ashanti hausa|Allah made us peoples and tribes so that we may know one another. The most noble is the most righteous. |Quran 49:13|Look along one row here. Dagomba, Asante, Ewe, Hausa, a man from Pakistan, one straight line.
sects|What about Sunni and Shia?|sunni shia sect group different division tijani salafi|There are differences, some old and some serious. What I hold on to is that Allah tells us to keep to His rope together and not be divided. |Quran 3:103|For the history, ask a scholar who will be fair to both.
science|Does the Quran agree with science?|science scientific miracle physics space evidence|It is a book of guidance, and it keeps telling us to look at the world and think. Allah says, “We will show them Our signs in the horizons and within themselves.” |Quran 41:53|I like to say it carefully. Science explains how, and the Quran asks me why.
universe|What does the Quran say about the universe?|universe big bang heaven earth stars creation water origin|It says the heavens and the earth were one joined thing, that Allah parted them, and that He made every living thing from water. People heard that in a desert town, fourteen centuries ago. |Quran 21:30|Scholars differ on how much to read into that verse. Read it and judge for yourself.
written|Did Muhammad write the Quran?|write wrote author invent made up himself copied quran muhammad|He could neither read nor write, and the people of Makkah knew it. The Quran itself says so to them, and they could not deny it. |Quran 29:48|They called him the trustworthy one for forty years before the first verse came.
madegod|Who made God?|made created god allah before beginning who|Nobody. If something was made, it is not God. He is the First, and “He neither begets nor is born.” |Quran 57:3, Quran 112:3|Children ask that one best. Tell them it is a very old question.
hadith|What is a hadith?|hadith sunnah narration bukhari saying difference quran|A hadith is a report of what the Prophet said or did. Scholars checked who told it to whom, name by name, before they accepted it. The Quran is Allah's word, and the hadith show us how to live it. |Quran 33:21|That is why we give the book and the number. You can check us.
worshipmuhammad|Do you worship Muhammad?|worship pray muhammad adore divine picture draw image prophet|No, never. He himself said, do not exaggerate in praising me, call me the slave of Allah and His messenger. We love him, and we worship only the One who sent him. |Sahih al-Bukhari 3445|For the same reason we do not draw him. A picture can slowly turn into something people bow to.
cube|Do you worship the black cube?|cube box worship kaaba black stone idol kiss|No. The Kaaba gives us one direction, and that is all. When Umar kissed the black stone he said to it, I know that you are a stone and can neither benefit nor harm. |Sahih al-Bukhari 1597|He kissed it only because he had seen the Prophet do so.
trinity|Why do you not believe in the Trinity?|trinity three persons son god father holy spirit|We hold that God is one, without parts and without partners. The Quran says, “And there is no god except one God.” Moses said it, and we believe that Jesus said it too. |Quran 5:73|I know that Christians also say God is one. We mean it differently, and I would rather hear it from you than guess.
crucified|Did Jesus die on the cross?|cross crucified crucify die jesus killed resurrection easter|Here we differ from Christians. The Quran says that they did not kill him and did not crucify him, and that Allah raised him to Himself. |Quran 4:157-158|We agree that he was honoured by God. We differ about that one day.
jesusreturn|Will Jesus come back?|jesus return come back second coming end|Yes, we believe that too. The Prophet said that the son of Mary will come down again and judge with justice. |Sahih al-Bukhari 3448|So we are both waiting for the same man.
original|Are we born sinful?|born sinful original sin adam eve apple baby guilt|No. The Prophet said that every child is born upon the natural faith, clean. Nobody carries another's sin. “And no bearer of burdens will bear the burden of another.” |Sahih al-Bukhari 1385, Quran 6:164|Adam and his wife made a mistake, they repented, and Allah forgave them.
hellnon|Will I go to hell if I am not Muslim?|hell non-muslim unbeliever kafir condemned save saved salvation good people|I am not your judge, and nobody in this hall is. Allah is just, and He says He would never punish until He sent a messenger. My part is to tell you honestly what I believe is true. |Quran 17:15|So do not be afraid of me. Read, ask, and pray to the One who made you that He shows you what is right.
apostasy|What if a Muslim leaves Islam?|leave islam apostasy apostate change religion quit punishment|I will be honest, that is a hard subject. Classical judges treated it as a grave crime against the community, and many scholars today discuss it differently. The Quran says there is no compulsion in religion. |Quran 2:256|It is never for a person in the street to judge. Ask a scholar for the whole history.
polygamy|Why can a man have four wives?|four wives polygamy polygyny many marry several|The Quran put a limit where there had been none, and a condition on top. If you fear that you will not be just, then only one. Most Muslims have one. |Quran 4:3|And in the same surah it says how hard that justice is.
prophetwives|How many wives did the Prophet have?|how many wives prophet muhammad married khadija eleven nine|For about twenty-five years he had one wife, Khadija. After she died he married others, eleven in all by the usual count, and nine were living when he died. The limit of four is for the rest of us. The Quran gave him a rule of his own. |Quran 33:50, Sahih al-Bukhari 5068|Many of them were widows, and people learned the religion from them for years after him.
bilal|Who was Bilal?|bilal muezzin first caller slave freed ethiopia abyssinian|He was a slave in Makkah who was tortured for believing in one God and would not take it back. Abu Bakr bought him and set him free. Later the Prophet chose him to give the call to prayer. |Sahih al-Bukhari 3754|Umar used to say that Abu Bakr is our chief, and that he freed our chief. He meant Bilal.
wives|Can a Muslim man hit his wife?|hit beat beating wife abuse domestic violence husband|The Quran tells men to live with their wives in kindness, and the best of you is the best to his family. Verse 34 of Surah An-Nisa is debated, and no scholar I respect reads it as leave to abuse anyone. |Quran 4:19, Jami at-Tirmidhi 3895|If somebody is being hurt at home, she needs safety first. In Ghana the police have a unit for that, called DOVVSU.
slavery|What does Islam say about slavery?|slave slavery slaves free own trade|Slavery was everywhere in that world. The Quran made freeing a slave one of the best deeds and a way to make up for sins. |Quran 90:12-13|Muslims did own and trade slaves, also here in West Africa. We should say that plainly and be ashamed of it.
aisha|How old was Aisha when she married?|aisha age young married child bride prophet wife|The hadith collections give a young age, and some writers today work out a higher one. She became one of the greatest teachers of our religion. A historian can take you through it better than I can. ||In Ghana the law says eighteen, and we follow it.
gay|What does Islam say about gay people?|gay homosexual lgbt lesbian same-sex sexuality|Islam keeps intimacy inside the marriage of a man and a woman. That is what the scholars teach. It gives nobody the right to insult or harm a person, and we all answer to Allah for our own lives. |Quran 49:11|If this is about you, speak to someone you trust and who will treat you with care.
sharia|What is sharia?|sharia law cut hand punishment islamic state court|The word means a path to water. For most of us it is how we pray, eat, trade and marry. Criminal law is a small part, and it belongs to courts and states, never to a person on his own. |Quran 5:8|I follow the law of Ghana, and I pray, and I have not found a quarrel between them.
jihad|What does jihad really mean?|jihad holy war struggle fight meaning sword|It means striving for the sake of Allah. That can be study, patience, or standing up to injustice. When there is war, the rules forbid harming those who do not fight. |Quran 2:190, Sahih al-Bukhari 3015|Getting up at dawn in harmattan is a small one.
spread|Did Islam spread by the sword?|spread sword conquest history empire expansion|Empires did grow by war, as empires did everywhere. Faith is another matter. Indonesia has more Muslims than any other country, and Islam came there mostly with traders. It was the same here in West Africa. |Quran 10:99|A sword can take a town. It cannot make a man get up at four to pray.
halalmeat|What makes meat halal?|halal slaughter meat butcher knife animal kill cruel|The animal must be one we may eat, the name of Allah is said, and the cut is quick with a sharp blade. The Prophet told us to spare the animal pain. |Quran 6:118, Sahih Muslim 1955|So no dull knife, and no sharpening in front of the animal.
jinn|Do Muslims believe in jinn and magic?|jinn ghost spirit magic juju witch witchcraft demon evil eye|Yes, the Quran speaks of jinn, creatures that we do not see and that can be good or bad. We ask Allah to protect us, and we do not go to people who sell charms. |Quran 72:1|Many troubles that people blame on jinn need a doctor. Go to both, a doctor first.
satan|Who is Satan in Islam?|satan devil iblis shaytan evil tempt|Iblis refused to bow when Allah created Adam, because he thought himself better. He can whisper to us, and he cannot force us. |Quran 7:12, Quran 14:22|The first sin was not lust or greed. It was, I am better than him.
priest|Is the imam like a priest?|priest pastor imam role confess confession clergy leader|Not quite. An imam leads the prayer and teaches. He does not forgive sins, and you do not need him to reach Allah. You ask Allah directly, in any language. |Quran 2:186|Anybody who knows enough Quran can lead. Sometimes it is a first-year student.
newstart|What changes if I become a Muslim?|change name family past sins become new muslim parents|The Prophet said that Islam wipes out what came before it. You usually keep your name, and you stay the child of your parents and stay good to them, whatever they believe. |Sahih Muslim 121, Quran 31:15|You learn the rest step by step. Nobody learned it in a week.
family|What will my family say if I become Muslim?|family parents angry reject tell afraid mother father church|It may be hard for them at first. Be patient, and be kinder to them than before. Allah tells us to keep good company with our parents, even when they disagree with our faith. |Quran 31:15|Do not do it alone. Talk to people who have walked that road.
mother|Who matters most in a family?|mother mum best companionship respect love|A man asked the Prophet who deserved his good company most. He said, your mother. Then again, your mother. Then again, your mother. Then, your father. |Sahih al-Bukhari 5971|Three to one, and the fathers accept it.
goodperson|Is it not enough to be a good person?|good person enough kind religion need moral without|Being good matters a great deal, and the Quran ties faith and good deeds together again and again. I would only ask, if somebody gave you everything you have, would you not also want to thank Him? |Quran 2:177|That verse is worth reading whole. It starts with faith and ends with keeping promises.
manyreligions|How do you know your religion is the right one?|right one true religion many religions which other faiths why islam|I looked at what it asks of me and at what the book says about itself. It says to think, to test it, and to look for contradictions. |Quran 4:82|Do not take it from me. Read it with an honest heart, and ask God to guide you, whatever you call Him now.
start|Where should I begin reading?|begin start read reading beginner first book curious interested|Read surah 1, then surah 112, then surah 19, which is called Mary. Take one of the free copies from the stand in the lobby. |Quran 47:24|Read a little every day, and write down what bothers you. Bring that list.
earth|What happens on the Day of Judgement?|judgement day last end world scales book deeds|Allah gathers everybody, and each of us reads his own record. Nobody is wronged, not by the weight of a seed. The powerful have no better lawyer than the poor. |Quran 21:47|If I hurt you, I must settle it with you, here, before that day.
proof|How do you know God exists?|proof exist atheist evidence sure know why believe|I look at my own hand, at a seed, at the fact that there is anything at all, and I do not believe it is an accident. The Quran asks if we thought we were made for nothing. |Quran 23:115|I cannot put Him in a test tube. I can tell you what changed in me.
doubt|Is it wrong to have doubts?|doubt unsure question confused lose faith wrong ask|Even Abraham asked to see how the dead are raised, so that his heart would be satisfied. A question is allowed. |Quran 2:260|Bring it to someone who knows, and do not carry it alone at night.
purpose|Why are we here?|purpose life meaning why live created|Allah says that He made us to worship Him. That covers prayer, and it also covers honest work, study and mercy. |Quran 51:56|So even your lab report can be worship, if you do not copy it.
suffering|Why does God let people suffer?|suffer pain evil war hunger die sick unfair why|Allah tells us plainly that we will be tested, with fear, with hunger, with loss, and He gives good news to the patient. I do not know the reason for every tear. |Quran 2:155|When somebody is in pain we first bring food and sit with them. We explain later, or not at all.
destiny|Is everything already written?|destiny fate decree written free will qadr|Allah knows all of it, and we still choose. The Prophet said to go after what benefits you, ask Allah for help, and not lose heart. |Sahih Muslim 2664|So I pray for the exam, and I also open the book.
after|What happens after death?|death die afterlife grave hell judgement hereafter day|Every soul will taste death. Then comes a Day when we see even an atom's weight of good and an atom's weight of evil. |Quran 3:185, Quran 99:7-8|It makes me settle my small debts.
paradise|What is Paradise like?|paradise heaven jannah garden|The Quran speaks of gardens and rivers, and then it says that no soul knows what comfort has been hidden for it. |Quran 32:17|So whatever you are picturing, it is better.
forgive|Will God forgive me?|forgive forgiven sin sorry guilty repent bad mercy regret|Allah says, “Do not despair of the mercy of Allah. Indeed, Allah forgives all sins.” Stop, be sorry, and turn back to Him. |Quran 39:53|If you took something from somebody, give it back. That is part of it.
sad|How do you find peace?|sad stress anxious worry peace depressed tired lonely alone heart|I sit here and remember Allah. He says that hearts find rest in that. I also talk to somebody, because we are not meant to carry it alone. |Quran 13:28|If it is heavy for many days, please go to the counselling centre too. Asking for help is not weak faith.
hardship|Things are hard for me right now.|hard difficult struggle problem fees broke fail failing trouble|“Indeed, with hardship will be ease.” Allah says it twice, one after the other. |Quran 94:5-6|Tell me what it is, or tell a friend you trust. Do not disappear on people.
exam|Any prayer for exams?|exam test quiz study dua pass grade cwa|Say, “My Lord, increase me in knowledge.” Then tie your camel, which here means past questions. |Quran 20:114, Jami at-Tirmidhi 2517|And sleep. Nobody passes Thermodynamics with closed eyes.
knowledge|What does Islam say about learning?|knowledge learn education school read science university|The first word revealed was “Recite.” The Prophet said that Allah makes a path to Paradise easy for whoever walks a path to seek knowledge. |Quran 96:1, Sahih Muslim 2699|So your walk to the lecture hall counts.
cheat|Is cheating in an exam a sin?|cheat copy honest apor leak plagiarise dishonest|The Prophet said that whoever deceives is not of him. A stolen grade is a lie that you sign with your own name. |Sahih Muslim 102|I would rather fail and sleep well.
parents|What does Islam say about parents?|parents mother father mum dad family respect home|Right after worshipping Allah comes being good to your parents. We may not even say “uff” to them. |Quran 17:23|Have you called home this week?
neighbour|How should I treat my neighbours?|neighbour roommate noise hostel hall share|Gabriel spoke to the Prophet about the neighbour so often that he thought neighbours would be made heirs. |Sahih al-Bukhari 6014|In a hostel that means your music, and your pot of soup.
anger|How do I control my anger?|anger angry fight temper insult|The strong man is not the one who throws others down. He is the one who masters himself when he is angry. |Sahih al-Bukhari 6114|I sit down, I drink water, and I do not type anything.
tongue|What about gossip?|gossip backbite talk tongue lie rumour insult|Speak good or stay silent. The Quran compares talking about people behind their backs to eating a dead brother's flesh. |Sahih al-Bukhari 6018, Quran 49:12|Some WhatsApp groups are not worth it.
food|What can Muslims not eat?|food pork halal haram eat meat pig blood|Pork, blood, animals that died by themselves and meat dedicated to other than Allah. Nearly everything else is open to us. |Quran 2:173|Waakye is safe.
alcohol|Why no alcohol?|alcohol drink beer wine gamble bet betting drug|Allah tells us to avoid intoxicants and gambling. They take away the mind and set people against each other. |Quran 5:90|That goes for sports betting as well, and that one is all over campus.
interest|Why is interest forbidden?|interest bank loan riba money trade profit|Allah has permitted trade and has forbidden interest. In trade both sides share the risk. With interest one side only takes. |Quran 2:275|For a student loan or a bank account, ask a scholar who knows finance.
marriage|What is marriage in Islam?|marriage marry wife husband love date dating girlfriend boyfriend relationship|Allah put “affection and mercy” between husband and wife, so that they find rest in each other. We go through the families, and we keep it honest. |Quran 30:21|The Prophet's own weddings were simple. The families should remember that.
animals|What about animals?|animal dog cat bird tree plant environment|A man gave water to a thirsty dog and Allah forgave him. And whoever plants a tree gets a reward for every bird that eats from it. |Sahih al-Bukhari 2363, Sahih al-Bukhari 2320|The cats around here know which of us are soft.
salam|What does your greeting mean?|salam greeting assalamu alaikum mean reply answer|It means, peace be upon you, and the mercy of Allah and His blessings. When someone greets you, answer with something better or at least the same. |Quran 4:86|You say, wa alaikumus salam. Now you know it.
shake|Why did you not shake my hand?|shake hand touch greet opposite woman|Many of us do not shake hands with the opposite sex. A hand on the heart is our way of saying, I respect you. ||Please never take it as an insult.
adhan|What does the call to prayer say?|adhan call azan minaret loud speaker sound|Allah is the Greatest. There is no god but Allah. Muhammad is His messenger. Come to prayer. Come to success. ||At dawn there is one more line. Prayer is better than sleep.
building|Tell me about this building.|building tower floor carpet sit dome minaret mihrab minbar architecture hall built|The dome lets the voice carry, the mihrab shows the direction of Makkah, and the pulpit beside it is the minbar. From the minaret people used to call to prayer. ||Go to the back wall and look at the front from there.
reciteq|How do I learn to recite?|recite tajweed learn quran read letters beautiful voice hafiz memorise|The Prophet said that the best of you learn the Quran and teach it. If you stumble on it, you have two rewards, one for reading and one for trying. |Sahih al-Bukhari 5027, Sahih Muslim 798|Sit beside me. We start with Al-Fatihah.
convert|How does someone become a Muslim?|become becoming convert revert muslim shahada join new muslim accept|You say, and mean, that there is no god but Allah and that Muhammad is His messenger. There is no fee and no ceremony. It is between you and Allah. ||Take your time. Read first. When you are ready, go to a real imam, and you will not stand there alone.
small|I cannot do everything at once.|start small begin slowly weak habit consistent too much|The deed Allah loves most is the one you keep up, even if it is small. |Sahih al-Bukhari 6464|The five prayers come first, each in its time. Then add one small thing and keep it, such as two lines of Quran a day.
charity|How can I help people?|help volunteer charity poor kindness good deed smile|Feed somebody, visit the sick, take a stone off the road. Even your smile to your brother is charity. |Jami at-Tirmidhi 1956|On Saturdays some of us cook for the children's ward. Ask at the GMSA office if there is something you can join.
ghana|Are there many Muslims in Ghana?|ghana kumasi zongo north history muslim many population|About one person in five. Traders and teachers brought Islam from the north centuries ago, and every Ghanaian city has its zongo. ||In one family you may find a church choir and a muezzin. We eat at the same table.
time|How do you use your time?|time busy waste phone scroll plan day productive|Allah swears by time and says that mankind is in loss, except those who believe, do good, and hold each other to truth and patience. |Quran 103:1-3|The five prayers cut my day into pieces I can manage.
ruling|Is it allowed to do this?|music tattoo allowed permitted haram fatwa ruling divorce law dog photo insurance|That is a question for a scholar who knows your situation. I would rather say that I do not know than guess about Allah's religion. ||Write it down and take it to the imam of your mosque.
real|Are you real?|real robot ai computer bot game human person character|I am a character in this game, so I am not a real person. The verses and hadith I give you are real, and you can look them up. ||For your own life, talk to people you can touch.
`
  .trim()
  .split('\n')
  .map(l => {
    const [id, q, k, a, r, m] = l.split('|');
    return { id, q, k: k.split(' '), a: a.trim(), r: r || '', m: m || '' };
  });
const BOOK = Object.fromEntries(KICBOOK.map(b => [b.id, b]));

/* what follows from each entry: a question that its second answer answers | related entries | a question for an open talk with the AI */
const KICNEXT = Object.fromEntries(
  `
where_library||visitor,knowledge|Which book should I read there first?
where_wudu||wudu,where_sisters|What do I do at the tap?
where_offices||visitor,building|What does the GMSA do?
where_sisters||separate,building|May I go up and see it?
where_shoes||building,visitor|Why do shoes have to come off?
visitor|What can I take home with me?|start,shake|How do I behave during the prayer?
islam|Is it a new religion?|pillars,allah|What changes in daily life for a Muslim?
pillars|Is that all there is to it?|pray,belief|Which of the five is the hardest?
belief|Where does that list come from?|allah,prophets|Which of them is the hardest to believe?
allah|How would you describe Him in a few words?|samegod,madegod|How can somebody feel close to Allah?
samegod|So where do you differ?|trinity,jesus|Can a Muslim and a Christian pray side by side?
muhammad|What was he like as a person?|worshipmuhammad,hadith|What was the hardest time of his life?
quran|How do I begin with it?|written,preserved|What is it mostly about?
preserved|Can I test that myself?|written,arabic|Who first wrote it down?
arabic|Must I know Arabic to be a Muslim?|reciteq,learnpray|Can I pray in my own language too?
jesus|How do Muslims speak of him?|mary,crucified|Which miracles of Jesus are in the Quran?
mary|Where can I read about her?|jesus,women|Why is she so important to Muslims?
prophets|Who is named most often?|bible,muhammad|Why were so many prophets sent?
bible|Do Muslims read it?|jesus,prophets|What do the Bible and the Quran share?
pray|What does it do for you?|five,learnpray|What do you think about while you pray?
five|When are the five prayers?|missed,time|How do students fit them between lectures?
learnpray|I do not know any Arabic. Is that a problem?|wudu,small|What are the first words I should learn?
missed|What if I have missed many?|five,forgive|How do you wake up for the dawn prayer?
qibla|How do I find the direction in here?|cube,building|What if I do not know the direction?
wudu|Does it do anything else?|pray,where_wudu|What breaks the wudu?
friday|Can I see it?|adhan,priest|What does the imam talk about?
ramadan|May I join you one evening?|fastsick,eid|How do you study while you are fasting?
fastsick|What should I do in my own case?|ramadan,zakat|What about somebody who is travelling?
zakat|What if I have nothing to give?|charity,interest|Who is the money given to?
hajj|What do people say when they come back?|cube,race|What do the pilgrims do there?
eid|What happens on campus?|ramadan,food|How many Eids are there?
hijab|Who can tell me more?|women,hijabsister|Do men have rules for clothing as well?
hijabsister|Is it not too hot?|hijab,women|What do your classmates say about it?
women|Then why are some women treated badly?|marriage,wives|Were there famous Muslim women scholars?
separate|Is upstairs a worse place?|women,where_sisters|Was it like this in the time of the Prophet?
forced|What if I only want to argue?|nonmuslim,convert|What if my friend keeps pushing me?
violence|What does jihad have to do with it?|jihad,nonmuslim|What do you say to people who are afraid of Muslims?
nonmuslim|How is that on this campus?|neighbour,samegod|May Muslims and Christians be close friends?
race|Can I see that here?|ghana,hajj|Is there a story about that from the Prophet’s time?
sects|Who can explain the history fairly?|ruling,hadith|Do they pray together?
science|How do the two fit together?|universe,knowledge|What about evolution?
universe|Is that science or faith?|science,proof|Which verse about nature do you like best?
written|What did people think of him before?|muhammad,preserved|Could he read and write?
madegod|How do I answer a child who asks that?|proof,allah|Why does there have to be a beginning?
hadith|Why do you always give a number?|quran,muhammad|How did they know which sayings were true?
worshipmuhammad|Is that why there are no pictures of him?|muhammad,prophets|Then why do you say peace be upon him?
cube|Then why do people kiss the stone?|qibla,hajj|Who built it?
trinity|But Christians also say God is one.|jesus,samegod|What does the Quran say about it?
crucified|Is there anything you agree on?|jesusreturn,jesus|What does the verse say exactly?
jesusreturn|So we wait for the same person?|crucified,earth|What will he do then?
original|What happened to Adam and his wife?|forgive,goodperson|What about a child who dies young?
hellnon|Should I be afraid?|manyreligions,forgive|What about people who never heard of Islam?
apostasy|Who may judge about that?|forced,doubt|Does the Quran name a punishment for it here?
polygamy|How can anybody be that fair?|marriage,women|Is it common in Ghana?
prophetwives|Who was Khadija?|polygamy,women|Why did he marry again after her?
bilal|Who set him free?|adhan,slavery|What did he do after the Prophet died?
wives|What if somebody is being hurt at home?|women,marriage|How did the Prophet treat his family?
slavery|Did Muslims own slaves?|race,ghana|How did it end?
aisha|What does the law say today?|marriage,women|What is she remembered for?
gay|What if this is about me?|forgive,ruling|How should a Muslim treat a gay friend?
sharia|Does it clash with the law of Ghana?|ruling,violence|Who decides what it says?
jihad|What is a small jihad in your life?|violence,anger|What did the Prophet call the best jihad?
spread|How do you know faith was not forced?|ghana,forced|How did Islam come to West Africa?
halalmeat|What is not allowed when you slaughter?|food,animals|May I eat meat from a Christian friend?
jinn|What if somebody thinks a jinn troubles them?|satan,sad|What does the Quran say jinn are made of?
satan|What was his first sin?|jinn,anger|Can he force people to do wrong?
priest|Then who may lead the prayer?|friday,learnpray|How does somebody become an imam?
newstart|How much must I learn at once?|learnpray,family|Do I have to change my name?
family|Who can help me with that?|parents,newstart|How did others tell their parents?
mother|What do the fathers say to that?|parents,women|Is there a story behind that saying?
goodperson|Where can I read about it?|belief,charity|What about good people without a religion?
manyreligions|So how do I find out for myself?|proof,quran|What convinced you?
start|How should I read it?|quran,reciteq|Which surah do you love most?
earth|What about people I have hurt?|after,paradise|Will everybody be judged the same way?
proof|Can you prove it?|universe,manyreligions|What changed in you?
doubt|What should I do with my doubts?|proof,sad|Did the prophets ever ask for a sign?
purpose|Does that include studying?|suffering,after|What if I feel no purpose at all?
suffering|What do you say to somebody in pain?|destiny,hardship|Why do children fall ill?
destiny|Then why study for the exam?|suffering,exam|Do I really choose anything?
after|What does that change for you now?|paradise,earth|What do Muslims do when somebody dies?
paradise|So what do you imagine?|after,goodperson|Who will be there?
forgive|What if I harmed somebody?|original,small|How do I ask for forgiveness?
sad|What if it stays heavy?|hardship,suffering|Which verse helps you when you are sad?
hardship|What should I do first?|sad,suffering|How do you keep patience?
exam|Is praying enough?|knowledge,cheat|What do you say before you open the paper?
knowledge|Does my walk to class count?|science,time|Which Muslim scholars should I know about?
cheat|Would you rather fail?|exam,forgive|What if everybody else does it?
parents|What is one small thing I can do?|mother,family|What if my parents are wrong?
neighbour|What does that mean in a hostel?|nonmuslim,tongue|What if my neighbour is difficult?
anger|What do you do yourself?|tongue,forgive|How do I say sorry afterwards?
tongue|What about group chats?|anger,neighbour|What if the thing I say is true?
food|What is safe to eat here?|alcohol,halalmeat|What if I ate something by mistake?
alcohol|What about betting?|food,forgive|Is it hard at student parties?
interest|What about my bank account?|zakat,cheat|How do Muslims borrow money then?
marriage|Must a wedding be expensive?|women,polygamy|May the woman say no?
animals|Do you like the cats here?|halalmeat,charity|What about dogs?
salam|What do I answer?|shake,neighbour|May I say it if I am not Muslim?
shake|Should I feel insulted?|salam,separate|How shall I greet you then?
adhan|Is it the same at dawn?|five,friday|Who gives the call here?
building|What is the best place to stand?|where_library,qibla|What is on the other floors?
reciteq|Can you teach me now?|arabic,start|How long does it take?
convert|What if I am not sure yet?|newstart,family|What are the words, and what do they mean?
small|Where do I begin?|learnpray,missed|What if I stop again?
charity|Is there something I can join?|zakat,neighbour|What did the Prophet say about giving in secret?
ghana|How do families live with two religions?|spread,nonmuslim|Where do most Muslims in Ghana live?
time|How do the prayers help with that?|five,knowledge|How do you stop wasting time?
ruling|Whom should I ask?|sharia,hadith|Why do scholars sometimes disagree?
real|Whom should I talk to about my life?|visitor,where_offices|How do you know the answers?
`
    .trim()
    .split('\n')
    .map(l => {
      const [id, more, rel, open] = l.split('|');
      return [id, { more, rel: rel.split(','), open }];
    })
);

/* key | name | who | temper | what they say first | what is going on, in three steps | what they know best */
const KICFOLK = Object.fromEntries(
  `
r0|Imam Sulaiman|imam of the centre in this game, a patient teacher in his fifties|wise|Come and sit. No question is too small here.|I am preparing Friday's khutbah, and I have thrown away two openings already.~I found my opening. A first-year student said something to me about her mother, and I had my subject.~The khutbah is written. Now I have to live up to it, which is harder.|allah islam hellnon doubt forgive start
r1|Yusuf|third year, Biochemistry, from Tamale, learning the Quran by heart|quiet|Sit, please. There is space beside me.|I am on my twentieth part of the Quran, and Surah Hud is testing me.~I finished Surah Hud. My teacher only said, now do it again.~Twenty-one parts. I called my father, and he was silent for a long time. Then he wept.|quran hadith preserved worshipmuhammad
r2|Abdul-Hakim|final year, Civil Engineering, from Wa|serious|You are welcome. I have a few minutes before I go back to my project.|My final project is a small water tank for a village near Wa. The numbers do not close yet.~The numbers close. I had forgotten the weight of the lid.~I defended it. The panel asked who would maintain the tank, and I had an answer.|purpose jihad cheat wudu
r3|Kwame Idris|second year, Physics, from Mampong, became a Muslim two years ago|curious|Hello! I was new here once too. Ask me anything.|My mother is coming to campus on Sunday. It is the first time she will see me pray.~She came. She sat at the back and she hummed. She said our row was very straight.~She has started asking when I eat in Ramadan, so that she can cook for sunset.|convert newstart family samegod trinity
r4|Baba Alhassan|a retired railway clerk who lives behind the campus|elder|My child, you are welcome. These knees are old, so forgive me if I do not stand.|I taught my grandson to tie his shoes, so that he can untie them at the mosque.~The boy led his small sister in prayer yesterday. She laughed the whole time, and he was very strict.~He asked me who made Allah. I told him to bring that question again every year.|parents earth after adhan
r5|Ibrahim|first year, Computer Science, from Accra|joker|Welcome! If you see brown slippers, size forty-four, they are mine.|Somebody took my slippers by mistake on Friday. I walked to Unity Hall in socks.~The slippers came back with a note and a packet of biscuits. I hope he takes them again.~I now own two pairs, and I have started a lost and found box.|where_shoes five friday real
r6|Mustapha|master's student in Economics, from Kano in Nigeria|debater|Salam. Do you want the short answer or the honest one?|I am writing about zakat and small traders at Kejetia, and the traders ask better questions than my supervisor.~I have sixty interviews. One woman gave away more than she earned that week.~The thesis is in. The best line in it belongs to a tomato seller.|spread slavery interest ghana
r7|Osman|second year, Pharmacy, from Bawku|gentle|You look tired. Sit down first, we can talk after.|I visit an old man on the ward every Tuesday. He thinks I am his nephew.~He asked me to read Surah Ar-Rahman to him, and he knew it better than I did.~He went home. His real nephew shook my hand for a very long time.|sad suffering neighbour charity
r8|Farouk|third year, Mechanical Engineering, from Sekondi|joker|Come, come. The fan reaches this spot. I tested all of them.|I have decided to repair the fan by the window myself.~The fan now turns the other way. We are calling it progress.~It works. The caretaker gave me a screwdriver as a present, and also as a warning.|building ramadan exam eid
r9|Suleman|second year, Law, from Yendi|debater|Good, somebody to talk to. What shall we disagree about?|I have a moot court on Thursday, and I am defending the side I do not like.~I won, and it bothered me. So I wrote down what the other side did better.~I have been asked to coach the first years. Lesson one is to listen.|apostasy sharia violence wives
r10|Nasir|first year, Agriculture, from Techiman|cheerful|Welcome, welcome! You are standing where the draught is nicest.|I planted ten seedlings by the hostel, and the goats have found three.~I built a fence out of old bed frames. Goats zero, Nasir seven.~The first tree is as tall as my knee. A bird sat on it, and I greeted it.|animals hardship ghana food
r11|Haruna|final year, Medicine, from Bolgatanga|serious|Peace be with you. I came off a night duty, so speak slowly.|I lost a patient this week. I came here because I did not want to go home yet.~I spoke with the family. They thanked me, and I did not know where to put it.~I am sleeping again. I pray for him by name.|suffering after fastsick destiny
r12|Ismail|third year, Architecture, from Kumasi|curious|Look up for a moment. Now tell me what you hear.|I am measuring how long a voice stays in this hall. It is a little more than one second near the front.~I built a model out of cardboard, and it looks like a hat.~My lecturer called the hat brave. I will take it.|building qibla separate adhan
r13|Abdallah|second year, Statistics, from Salaga|quiet|Salam. I do not talk much, but I listen well.|I used to sleep through the dawn prayer. Now my alarm stands on the other side of the room.~Two weeks, and I have prayed every dawn prayer on time. My roommate knocks for me, and I knock for him.~Forty days now. Our whole corridor knocks on each other's doors, and the row at dawn is getting longer.|missed small time five
r14|Tariq|first year, Planning, from Obuasi, new to regular prayer|worrier|Oh, hello. Am I in your place? I can move.|I know the movements now, but I always look to see what the others are doing.~I closed my eyes once and still finished with everybody. Nobody noticed. I noticed.~A boy beside me was watching my feet to see what to do. Me!|learnpray doubt forgive small
r15|Rashid|works at the filling station and studies in the evening|cheerful|Welcome, boss! I have half an hour before my shift.|I am saving for my sister's school fees. The box is under my bed, and it is heavy with coins.~The coins came to more than I thought. The bank lady counted for an hour and did not smile.~My sister is in class two weeks early. She says she is preparing the room for the others.|charity alcohol hardship parents
r16|Kamal|master's student in Geography, from Lahore in Pakistan|gentle|Peace be with you, my friend. Have you eaten?|I am trying to cook my mother's biryani with Ghana rice. So far it is soup.~I have understood the rice. My whole corridor has understood my rice.~A friend taught me tuo zaafi, and I taught him biryani. Now neither of us can go home.|cube hajj halalmeat race
r17|Mubarak|third year, Mathematics, from Nima in Accra|debater|Ah, a fresh mind. Ask me something hard.|I have been stuck on one proof for eleven days.~I found the mistake. It was in line two, and I had been admiring line forty.~The proof is done. It is half a page. Eleven days for half a page!|proof manyreligions written madegod
r18|Fatima|final year, Nursing, from Tamale|gentle|Assalamu alaikum, you are welcome up here.|I am on the children's ward this month. There is a girl who will only take medicine from her doll.~The doll now has its own chart, and her temperature is normal.~The girl went home. She left me the doll, to look after the next one.|hijabsister sad women charity
r19|Hajia Memuna|a trader from Asafo who comes up here between customers|elder|Sit, my child. Mind my bag, there are eggs in it.|The rent of my shop is going up, and I have not yet told my girls.~I told my girls. They had known for a week, and they had a plan already.~We share the shop with a tailor now. She sews and I talk, and business is good.|mother interest parents marriage
r20|Zainab|third year, Software Engineering, from Ho|joker|Salam! You came all the way up the stairs, so you earned a rest.|I am building an app for prayer times, and it believes that we are in Lagos.~The app has moved to Accra. We are getting closer.~It works for Kumasi. Forty people use it, and one of them is my grandmother.|science hijabsister five adhan
r21|Rahma|second year, Law, from Kumasi|debater|You may ask me the difficult ones. I like those.|I have been asked to speak about women and property in Islam, in front of the whole faculty.~I spoke. One question was rude, and I answered it as if it were polite.~They have invited me again. The rude one came to say sorry.|women polygamy wives separate
r22|Safiya|first year, Actuarial Science, from Sunyani|worrier|Hi. I am only hiding from my timetable for a minute.|I have three tests in one week, and I have made a very beautiful plan that I am not following.~Two tests are done. I followed the plan from Tuesday on.~I passed all three. The plan is on the wall, and three people have copied it.|exam jinn sad original
r23|Amina|postgraduate in Botany, from Navrongo|curious|Welcome. Do you know that the tree outside has a name?|I am looking for one small orchid that somebody saw near the river in 1974.~I found the leaves, but there was no flower. I sat down beside them and laughed.~It flowered on a Friday morning. I have a photograph, and I have told nobody the place.|animals universe knowledge purpose
r24|Khadija|final year, Business Administration, from Wenchi|cheerful|Come in, come in, there is space by the glass!|I sell shea butter on campus, and my first big order is two hundred tins.~One hundred and forty are packed. My roommates have the softest hands in Kumasi.~All delivered and paid. I gave the first part away, before I could love it too much.|zakat interest marriage tongue
r25|Halima|teaches children to read the Quran on Saturdays|wise|Peace be with you. Speak softly, two of my pupils are asleep.|A boy in my class refuses to say the letter Ayn. He says that it hurts.~He said it once, by accident, when he saw a lizard.~He recited Al-Fatihah for his parents. Every Ayn was in its place, and so was the lizard.|start mary prophets priest
v0|Kofi Mensah|first year, Mechanical Engineering, a Methodist who came with his roommate|curious|Hi! I am a visitor myself. It is my second time.|My roommate prays at dawn, and now I am awake as well. So I came to see what it is about.~I read the first surah in English. It is close to a prayer my grandmother says.~We made a deal. He came to my church on Sunday, and I came here on Friday. We are both still ourselves.|visitor samegod trinity crucified
v1|Asana|second year, Social Work, from Walewale|cheerful|Assalamu alaikum! Are you going in or coming out?|I am collecting clothes for the orphanage, and I have forty shirts and one single glove.~The glove has found its brother. We are at a hundred and ten.~We delivered them today. One boy put on three shirts at once, and ran.|charity where_sisters salam visitor
v2|Musah|caretaker's assistant, keeps the grounds and the car park|serious|Welcome. Please mind the wet steps.|The tap at the back has been dripping since Monday, and it is stealing my sleep.~I changed the washer. Now the silence keeps me awake.~The next tap has started. I think they talk to each other.|where_wudu where_offices building friday
v3|Barakah|first year, Fine Art, from Cape Coast|joker|Salam! Does this look like calligraphy to you, or like spilled tea?|I am trying to write one word in Arabic beautifully. It is the word for patience, and I have none.~I wrote it two hundred times. Number one hundred and twelve was good.~They have hung it by the library. Under it stands my name, very small, as it should be.|arabic quran hijabsister mary
v4|Dr. Bashiru|a lecturer in Chemistry who comes between lectures|wise|Good day. I have fifteen minutes, and they are yours.|I am marking ninety-four scripts, and somebody has written me a poem in place of question three.~The poem was better than question three. I gave it no marks and I kept it.~The poet passed the second time. The poem is on my office door.|science goodperson hadith destiny
v5|Ruhaila|first year, Biological Sciences, from Bekwai|worrier|Hi! Sorry, is this the way in? I always take the wrong door.|I have been lost four times this week. Once I sat through a whole lecture on bridges.~I drew my own map of the campus. The bridge people have kept a seat for me.~Yesterday somebody asked me for the way, and I knew it!|where_library where_shoes exam prophets
q0|Ustaz Abdul-Rauf|assistant to the imam in this game, studied Islamic law and Quran commentary for nine years, keeps the Imam's office open|wise|Come in, the door is always open. What brings you to the Imam's office?|A couple came to ask how to plan a simple wedding, and their uncles had planned a large one.~The uncles and I drank a lot of tea. The list of guests is getting shorter.~They married on Saturday with forty guests and one goat. Everybody says that it was the best one.|allah doubt sharia marriage destiny hellnon forgive
q1|Jibril|secretary at the desk of the Muslim students' association in this game, final year Political Science|cheerful|Welcome to the GMSA office! Sit down, the chair with the cushion is the good one.|I am finding rooms for thirty first-year students who came with more bags than plans.~Twenty-eight have a place. The last two are asleep on our prayer mats.~Everybody has a bed. The two sleepers are now my best volunteers.|visitor friday where_library ramadan charity exam where_sisters learnpray
q2|Dr. Maryam|historian of Islam in West Africa, reads Arabic manuscripts from Timbuktu and Salaga|curious|Come and look at this page. Somebody wrote it by hand four hundred years ago.|I have a letter from Salaga with a hole exactly where the name should be.~I found a copy of the same letter in Accra. The hole is in another place!~The name is a woman's. She was a teacher, and she signed with great care.|spread ghana knowledge women written slavery preserved race
q3|Ustaz Hamza|teacher of Quran recitation, knows the Quran by heart, looks after the library|gentle|Peace be with you. Take any book you like, and take your time.|A man of sixty asked me to teach him the alphabet. He brought his own pencil.~He reads short words now, and he reads the shop signs to his grandson as well.~He read a whole page to me without stopping. Neither of us could speak afterwards.|quran original reciteq arabic hadith prophets jesus worshipmuhammad
q4|Dr. Idris|a physicist who gives evening talks about science and belief|debater|Ah, sit down. I like a question that starts with, but how do you know?|I am preparing a talk about why the universe has rules at all, and I have too many slides.~I threw away half of the slides. The talk got twice as good.~A student who does not believe asked the best question of the evening. We have had lunch every week since.|proof universe science madegod purpose suffering doubt manyreligions
q5|Ustaza Rukaya|teaches women Quran and the rules of worship, was a midwife for twenty years|wise|Welcome, my dear. Rest first, those stairs are honest work.|I am teaching a group of new mothers, and the babies answer more questions than the mothers.~One baby has learned to clap when somebody finishes a surah.~The group has a second class now. We had to ask for more mats, and more biscuits.|women hijabsister wives separate mother parents pray sad
q6|Abdul-Wadud|welcomes guests of every faith, wrote his thesis on what Muslims and Christians share|cheerful|Welcome to the Islamic Centre! Is this your first time? Let me help you.|A church choir is coming on Saturday, and I want to show them everything in one hour.~They stayed three hours. The bass singer asked how the call to prayer is taught.~We were invited back. They kept a quiet room free for our prayer, and lunch waited until we had finished.|visitor samegod jesus mary bible trinity islam where_shoes
q7|Sadiq|second year, Chemical Engineering, from Tamale, comes between lectures|quiet|Salam. I have a little time.|I pray here because my hostel is loud. The quiet follows me back for about an hour.~I timed it. It is closer to two hours now.~My roommate asked where I go. Yesterday he came along and sat at the back.|time small pray five
q8|Faisal|third year, Land Economy, from Kumasi|joker|Salam! Did you see a sandal that looks lonely?|I bought new sandals, and now I check on them between the prayers.~I gave the new sandals to the night watchman. I pray better in the old ones.~The watchman greets me by shoe size now.|where_shoes wudu forgive friday
q9|Nurudeen|works at the campus print shop, from Ejura|serious|Peace be with you. My shop opens again in half an hour.|Every student needs ninety pages printed at the same hour. I come here to breathe.~I put a small bench outside the shop. People argue less when they sit.~Somebody left a note on the bench. It says, thank you, I passed.|hardship charity interest anger
q10|Zakaria|postgraduate in Soil Science, from Lawra|gentle|Salam, my friend. How is your day going?|I am measuring how fast the rain leaves a cassava field. The cassava is not helping.~The field with grass strips kept its soil. My father always said so, without a graph.~I showed my father the graph. He said, good, now you know it too.|earth food animals knowledge
q11|Hafsa|third year, Optometry, from Wa|curious|Assalamu alaikum! I like meeting new people here.|I test the eyes of anybody who sits still for long enough.~I found a boy who had never seen the leaves on a tree. He has glasses now.~His mother says that he describes everything to her on the way to school, every leaf.|hijabsister women charity science
q12|Samira|first year, Architecture, from Ho|worrier|Hi, salam! Do I look as if I know where I am going?|I built a model of a school, and I forgot the doors.~The new model has doors. It has no roof yet, but I am hopeful.~My model stands in the corridor. A visitor tried to open the door, so I am happy.|where_sisters building learnpray doubt
q13|Ayisha|final year, Midwifery, from Bolgatanga|gentle|Peace be with you. Come, there is space beside me.|I helped with my first delivery this week. I counted the fingers three times.~Eleven babies so far. One has my name, and her mother asked me first.~I passed my last exam. I go home to Bolgatanga to work, and I am ready.|mother tongue goodperson after
q14|Latifa|runs a small bakery at Ayigya, from Techiman|cheerful|Salam! I smell of bread, I know. People follow me.|I start baking at four in the morning. When the call comes for the dawn prayer, the oven waits.~I hired two girls from my street. One of them makes better bread than I do.~We sell out by nine. The bread that is left goes to the orphanage, so I make sure that some is left.|food parents zakat interest
t0|Ustaz Luqman|teacher of new Muslims, welcomes visitors at the front stand|wise|Welcome. The stand is mine to look after, and so are your questions.|I bring the boxes of Qurans down every morning. My back has started to complain.~A student now carries the boxes. He says it counts as charity, and I do not argue.~We ran out of French copies on Friday. I never thought I would be glad about an empty shelf.|islam allah convert quran newstart start
t1|Munira|third year, Law, volunteers between lectures|debater|Hello! Go on, ask me the hard one. Everybody has a hard one.|I have a moot court next week, and I am defending the side I disagree with.~I won with the side I disagree with. It taught me to listen better.~My lecturer asked me to coach the first years. Now they all argue with me.|women sharia forced separate hijabsister apostasy
t2|Abu Bakr Sadiq|retired physics teacher from Kumasi|elder|Good to see you. I taught for thirty-four years, so no question frightens me.|My old pupils keep stopping here, and I pretend to remember all their names.~One of my old pupils is a professor now. He carried my chair for me.~I have started writing the names down in the evening. It works.|universe science proof earth madegod doubt
t3|Salma|nurse at a clinic in Kumasi, here on her free days|gentle|You are welcome. Take your time, I am in no hurry.|I had a night shift, and a small boy held my finger until he slept.~The small boy went home. His mother brought me oranges.~I still think of him when I am tired. Then I am less tired.|suffering sad hardship after mother destiny
t4|Mahmud|final year, Geomatic Engineering, from Bolgatanga|curious|Hi. You can read the board, or you can ask me. I talk faster.|I am mapping the footpaths near my hostel, and half of them are on no map.~The map is finished. I found a path that saves seven minutes.~Now everybody uses my path, and it is crowded.|qibla pray cube five ramadan hajj
t5|Kwabena Yahya|became a Muslim four years ago, sells building materials|cheerful|Welcome, my friend! I stood here once myself, with a list of nineteen questions.|My mother still cooks for me on Sundays, and I still eat too much.~My mother asked me to teach her how we say grace. I nearly dropped the plate.~She came to eat with us in Ramadan. She fasted half a day, only to see.|convert family newstart jesus bible trinity
t6|Ridwan|second year, Agriculture, keeps bees|quiet|Peace. There is a little shade here if you want to stand.|One of my hives is empty, and I do not know where the bees went.~A new swarm moved in by itself. I only opened the door.~I got eleven bottles of honey. You learn patience from bees, and also from stings.|animals food earth halalmeat purpose
t7|Hajia Sakina|runs a small school for girls, a grandmother of six|elder|Come closer, my child, my ears are not what they were.|One of my girls wants to be a pilot, and her uncle laughed at her.~The uncle has stopped laughing. She came first in mathematics.~We painted an aeroplane on the wall of the classroom. She chose the colour.|parents marriage women knowledge neighbour mother
t8|Anas|MPhil student of history, reads old manuscripts|serious|Good day. If you want to know where a thing comes from, ask me.|I am reading letters that traders carried from Timbuktu to Salaga.~One letter only complains about the price of kola nuts. Three hundred years, and nothing has changed.~I sent my chapter in. My supervisor wrote one word on it, more.|preserved written hadith bilal slavery spread
t9|Yunus|first year, Mathematics, the youngest volunteer|joker|Assalamu alaikum! I am new here, but the answers are old, so relax.|I failed my first quiz. Me, who came to study numbers.~I passed the second quiz by one mark. One is also a number.~I got the best mark in the group, and I have told only everybody.|exam cheat pray missed anger salam
t10|Ustaza Ramatu|teaches the sisters on the upper floor|wise|Welcome, my sister or my brother in humanity. What would you like to know?|I teach reading on this floor in the evenings, and tonight two new students are coming.~The two new students can read a whole line already. They were so proud.~One of them has started to teach her little sister. That is how it goes on.|hijabsister women quran reciteq mary prophetwives
t11|Bilkis|second year, Pharmacy, from Yendi|cheerful|Hello there! The books are free, and so are the answers.|I am trying to give up sugar, and the coconut toffee seller stands right there.~Nine days without sugar. On the tenth there was a birthday.~I have made peace with one toffee a week.|food alcohol fastsick ramadan wudu
t12|Jafar|taxi driver who studied theology in the evenings|wise|You are welcome. I have heard every question there is, at every traffic light in Kumasi.|My taxi is at the mechanic, so today my passengers walk past me.~The taxi came back with a new sound. The mechanic says that it is free.~A passenger left a purse in my car. It took me two days to find her.|manyreligions samegod goodperson hellnon nonmuslim islam
t13|Dr. Nafisa|lecturer in the game, teaches statistics and public health|serious|Good day. I like precise questions, but the other kind is welcome too.|I am marking two hundred scripts, and I hide here for an hour.~A hundred to go. Somebody wrote me a poem in place of an answer.~All marked. I gave the poem one mark, for courage.|science proof women alcohol knowledge doubt
t14|Sulemana Junior|final year, Actuarial Science, from Techiman|debater|Morning, or whatever it is. Convince me, or let me convince you.|I argue with my roommate about everything. He is Presbyterian, and he cooks better than I do.~We agreed on something, that the hostel water is cold.~He came with me to a wedding. When it was time to pray, he looked at his watch before I did.|jesus trinity bible crucified nonmuslim samegod
t15|Mama Adiza|sells smock cloth, has made the hajj once|elder|Welcome, welcome. Stand here, the sun is kinder on this side.|I saved for nineteen years for my hajj, coin by coin.~People ask me what I saw there. I say, everybody.~My neighbour has begun to save too. I gave him my old tin.|hajj cube race zakat charity eid
t16|Tijani|third year, Computer Engineering, from Tamale|curious|Hi! I was only going to stand here for ten minutes. That was in September.|I am writing a prayer times app, and it is wrong by four minutes.~I found the four minutes. The error was mine, as always.~Eleven people use the app. Nine of them are my cousins.|five missed time learnpray adhan qibla
t17|Rabiatu|final year, Social Work, listens for a living|gentle|Hello. You do not need a clever question. A plain one is good.|I sit with old people in Bantama on Saturdays, and they ask after my marriage plans.~An old man there taught me to play draughts. I have not won yet.~I won. I think that he let me.|sad forgive tongue neighbour hardship charity
t18|Ishaq|carpenter, learned the Quran by heart as a boy|quiet|Peace be upon you. Ask, and I will answer what I know.|I built this kind of stand myself. The third one was the first straight one.~I am making a cradle for my brother. The wood is odum.~The baby sleeps in the cradle, and my brother does not sleep at all.|quran arabic reciteq preserved knowledge
t19|Naima|second year, Architecture, sketches while she waits|curious|Oh, hello! Hold on, let me close my sketchbook.|I am drawing every arch on this campus, and I keep finding new ones.~My lecturer said that my arches look tired. So was I.~My drawings hang in the corridor. Somebody drew a moustache on one.|building science earth hijab universe
t20|Saeed|works at the post office, reads philosophy|debater|Good day. You ask, I answer, and then I ask you one. Fair?|I am reading al-Ghazali on the bus, and I miss my stop every second day.~I finished the book. The driver was relieved.~I began the book again. The second time it argued back.|madegod destiny suffering purpose proof universe
t21|Maryamu|first year, Nursing, from Wa|worrier|Hello. I practised this in the mirror, so please ask something I practised.|It is my first month at this stand, and I was afraid that nobody would come.~Somebody came with a question that I did not know. I said so, and he thanked me.~I now have a notebook for the questions I could not answer. It is half full.|visitor pillars belief learnpray wudu
t22|Coach Habib|trains a youth football team at the weekend|joker|Welcome! Football questions are half time, faith questions are full time.|My team lost by six goals. We are building character.~We lost by one goal. The character is nearly built.~We won, and nobody knew how to celebrate.|anger race parents fastsick ramadan forgive
t23|Zuweira|final year, Economics, from Bawku|serious|Good day. Ask me about money and faith, most people do not dare.|I am writing about small savings groups of market women.~The market women know more about credit than my textbook does.~I read my results to the women first. They corrected two of them.|interest zakat charity women sharia ghana
t24|Papa Dauda|night watchman, awake for every dawn prayer|elder|Welcome. I have the night behind me and time in front of me.|I hear the first birds before anybody else on this campus.~A student walks with me at night now and revises aloud. I know a lot of chemistry.~He passed the chemistry. I feel that I passed too.|adhan forgive paradise after sad five
t25|Amatullah|MPhil student of Botany, grew up in Accra|gentle|Hello, and welcome. Have you seen how the light falls through that tree?|I am counting the trees that were here before the university.~I found one that is older than my grandmother. I told it so.~My thesis has a dedication, and it is to a tree.|earth animals universe jinn paradise purpose
`
    .trim()
    .split('\n')
    .map(l => {
      const [key, name, who, temper, hi, life, know] = l.split('|');
      return [key, { key, name, who, temper, hi, life: life.split('~'), know: know.split(' ') }];
    })
);

/* how each temper opens a second visit, reacts when it has no answer, and says goodbye */
const KICTEMPER = {
  wise: [
    'You came back. Good. A good question grows when you leave it alone for a while.',
    'I will not guess. There is honour in saying, I do not know.',
    'Go with peace, and come back with another question.'
  ],
  quiet: ['Oh, you again. I am glad.', 'I am not sure. I would rather tell you that than make something up.', 'Peace be with you.'],
  serious: ['Welcome back. Did you think about what we said?', 'I do not know that one, and I will not pretend.', 'Use your time well. Peace be with you.'],
  curious: ['You are back! I was thinking about your question.', 'Hm. Now I want to know that too. Let us both ask somebody who knows.', 'Tell me what you find out!'],
  elder: ['Ah, my child, you remembered me.', 'My child, that one is above my head. Ask someone with more books and younger eyes.', 'Go well, and greet your people at home.'],
  joker: [
    'You again! I should start charging.',
    'If I answer that, both of us will be wrong. Ask somebody with a longer beard.',
    'Go in peace. Check that the slippers are yours.'
  ],
  debater: ['Back for round two? Good.', 'I could argue it both ways, and that is how I know that I do not know.', 'We are not finished. Peace be with you.'],
  gentle: [
    'It is good to see you again. How is your heart today?',
    'I do not know, and I am sorry. Let us find somebody who does.',
    'Take care of yourself, please. Peace be with you.'
  ],
  cheerful: ['Look who is back! Welcome, welcome.', 'That one is too big for me. Somebody here will know.', 'Go well! Come again soon.'],
  worrier: [
    'Oh good, it is you. I thought I had said something wrong last time.',
    'I do not know. Is that bad? I think it is better than guessing.',
    'Okay. Bye. Peace be with you!'
  ]
};

/* ---------- understanding: the words of a question against the book ---------- */
const KICSTOP = new Set(
  'a an the is are was were be been do does did you your i me my we us our it its he she they them this that these those to of in on at for from with and or but if so as by not no can could may might will would should have has had what who whom which why how when where tell about say said please there here just really very some any all more much many get got go going one thing things people'.split(
    ' '
  )
);
const KICSAME = {
  koran: 'quran',
  mecca: 'makkah',
  mosque: 'building',
  masjid: 'building',
  praying: 'pray',
  prayers: 'pray',
  prayer: 'pray',
  salat: 'pray',
  namaz: 'pray',
  washing: 'wash',
  ladies: 'women',
  girls: 'women',
  wives: 'women',
  scarves: 'scarf',
  veils: 'veil',
  isa: 'jesus',
  yesu: 'jesus',
  christ: 'jesus',
  maryam: 'mary',
  fasting: 'fast',
  azan: 'adhan',
  azaan: 'adhan',
  dying: 'death',
  dead: 'death',
  died: 'death',
  heaven: 'paradise',
  sinned: 'sin',
  sins: 'sin',
  mum: 'mother',
  mom: 'mother',
  money: 'money',
  kids: 'family',
  stressed: 'stress',
  depression: 'depressed',
  jumma: 'jummah',
  jumuah: 'jummah',
  exams: 'exam',
  terrorism: 'terror',
  terrorists: 'terror',
  beer: 'alcohol',
  smoke: 'drug',
  weed: 'drug',
  gods: 'god',
  muslims: 'muslim',
  christians: 'christian',
  allowed: 'allowed',
  restroom: 'toilet',
  loo: 'toilet',
  trinity: 'trinity',
  evolution: 'science',
  universe: 'universe'
};
const kicWords = t =>
  (
    t
      .toLowerCase()
      .replace(/[’']s\b/g, '')
      .match(/[a-z]+(?:-[a-z]+)*/g) || []
  )
    .map(w => KICSAME[w] || w)
    .filter(w => !KICSTOP.has(w))
    .map(w => KICSAME[w] || (w.length > 4 ? w.replace(/(ings?|ed|es|s)$/, '') : w.length > 3 ? w.replace(/s$/, '') : w));
const KICIDX = (() => {
  // rare words count more than common ones
  const n = {},
    docs = KICBOOK.map(b => {
      b.w = [...new Set(kicWords(b.q))];
      const m = {},
        put = (l, v) => {
          for (const w of l) m[w] = Math.max(m[w] || 0, v);
        };
      put(kicWords(b.a), 0.45);
      put(kicWords(b.q), 1.6);
      put(kicWords(b.k.join(' ')), 1.3);
      for (const w in m) n[w] = (n[w] || 0) + 1;
      return m;
    });
  return { docs, idf: w => (n[w] ? Math.log(1 + KICBOOK.length / n[w]) : 0) };
})();
const KICASK = [
  // common ways of asking whose words alone would lead to another page
  [/\b(can|may|could) (i|we) (come|go|get|walk|step) ?(in|inside|into)\b|\ballowed (in|inside|to (enter|come))\b/, 'visitor'],
  [/\b(become|becoming|convert|join|accept|revert)\b.*\b(muslim|islam)|\b(convert|revert)(ing)?\b|take (my |the )?shahada/, 'convert'],
  [/\bjihad/, 'jihad'],
  [/\b(violen|terror|isis\b|bomb)/, 'violence'],
  [/\bforced?\b|by force/, 'forced'],
  [/\b(leave|left|leaving|quit) (islam|the religion|the faith)/, 'apostasy'],
  [/\b(who|what) is allah\b/, 'allah'],
  [/\bwhat is islam\b/, 'islam'],
  [/\bis (the )?quran\b.*(true|real|from god|word of god)/, 'proof'],
  [/\b(forgive|my sins)\b/, 'forgive'],
  [/\bson of god\b/, 'jesus'],
  [/\btrinity\b/, 'trinity']
].filter(x => BOOK[x[1]]);
function kicFind(text, fem) {
  // the entries that fit, best first: [[entry, score 0..1], …]
  const low = text.toLowerCase(),
    sure = KICASK.find(x => x[0].test(low))?.[1],
    w = [...new Set(kicWords(text))];
  if (!w.length && !sure) return [];
  const all = w.reduce((s, x) => s + (KICIDX.idf(x) || 2.6), 0) * 1.45;
  return KICBOOK.map((b, i) => [
    b,
    w.reduce((s, x) => s + (KICIDX.docs[i][x] || 0) * KICIDX.idf(x), 0) / all +
      (h => (h / (w.length + b.w.length - h)) * 0.5)(b.w.filter(x => w.includes(x)).length) +
      (b.id === 'hijabsister' && !fem ? -1 : 0) +
      (b.id === sure ? 0.6 : 0)
  ])
    .filter(r => r[1] > 0.12)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
}

/* ---------- memory: what a person knows about you, kept in the player's save ---------- */
function kicMind(e, key) {
  const K = (e.save.kicKnown ||= {});
  return (K[key] ||= { n: 0, s: 0, at: 0, asked: [] });
}
const kicHours = r => (Date.now() - r.at) / 36e5;
function kicHello(e, p) {
  // the first words of a visit
  const r = kicMind(e, p.key),
    again = r.n > 0;
  if (again && kicHours(r) > 0.02 && r.s < p.life.length - 1) r.s++;
  r.n++;
  r.at = Date.now();
  const last = r.asked.length && BOOK[r.asked[r.asked.length - 1]];
  e.store();
  if (p.now) return (again ? KICTEMPER[p.temper][0] + ' ' : 'Wa alaikumus salam. ' + kicIam(p) + ' ') + p.now;
  return !again ? p.hi + ' ' + kicIam(p) : KICTEMPER[p.temper][0] + (last && r.n % 2 ? ' Last time you asked me, ' + last.q.replace(/\?$/, '') + '.' : '');
}
const kicIam = p => 'I am ' + p.name + '.';
const kicCite = b => (b.r ? b.r : '');
const KICGUEST = 'I am not Muslim myself, but this is how my roommate explained it.';
function kicAnswer(e, p, b, more) {
  const r = kicMind(e, p.key);
  if (!more) {
    r.asked = [...r.asked.filter(x => x !== b.id), b.id].slice(-12);
    e.store();
  }
  p.last = b.id;
  p.more = !more && !!b.m;
  return more ? b.m : (p.key === 'v0' && !/^where_|visitor|real/.test(b.id) ? KICGUEST + ' ' : '') + b.a;
}

/* the choices under what somebody said: first what follows from the last answer, then the way to something else */
function kicMenu(e, p, who) {
  const r = kicMind(e, p.key),
    path = (p.path ||= []);
  e.reply = t => kicReply(e, p, who, t); // what the player writes into the panel
  const say = (t, b, q) => {
    p.turn = (p.turn || 0) + 1;
    p.ai = 0;
    e.asked = q || '';
    if (q) kicPast(p, q, t);
    e.say(who, t, b ? kicCite(b) : '');
    e.box(p.name, t, kicCite(b || {}), menu());
  };
  const entry = (q, b, more) => [
      q,
      () => {
        p.next = null;
        if (!path.includes(b.id)) path.push(b.id);
        say(kicAnswer(e, p, b, more), b, q);
      }
    ],
    open = q => [
      q,
      () => {
        path.push(q);
        kicReply(e, p, who, q, 1);
      }
    ];
  const menu = () => {
    const l = [],
      N = KICNEXT[p.last],
      fits = k => BOOK[k] && !path.includes(k) && (k !== 'hijabsister' || who.fem) && (k !== 'hijab' || !who.fem);
    if (p.next?.length)
      l.push(...p.next.slice(0, 3).map(open)); // the AI's own idea of where this may go
    else if (p.last === 'life') {
      if (e.online()) l.push(...['What happened next?', 'How did you feel about that?'].filter(q => !path.includes(q)).map(open));
    } else if (N) {
      if (p.more && BOOK[p.last].m) l.push(entry(N.more, BOOK[p.last], 1));
      const k = N.rel.filter(fits);
      if (e.online() && !path.includes(N.open)) l.push(open(N.open));
      l.push(...k.slice(0, 3 - l.length).map(x => entry(BOOK[x].q, BOOK[x])));
    }
    if (l.length) {
      if (l.length < 2 && e.online() && !path.includes('Give me an example.')) l.push(open('Give me an example.'));
      l.push([
        'Talk about something else',
        () => {
          e.asked = '';
          p.last = '';
          p.next = null;
          p.more = false;
          e.box(p.name, 'What would you like to talk about?', '', menu());
        }
      ]);
    } else {
      const left = p.know.filter(k => !r.asked.includes(k)),
        other = KICBOOK.filter(b => !r.asked.includes(b.id) && !p.know.includes(b.id) && !/^where_|ruling|hijabsister/.test(b.id));
      for (const b of [...left.map(k => BOOK[k]), ...(left.length < 2 ? [other[(r.n * 7 + p.name.length) % Math.max(1, other.length)]] : [])].filter(Boolean).slice(0, 2))
        l.push(entry(b.q, b));
      l.push([
        'How are things with you?',
        () => {
          p.more = false;
          p.next = null;
          p.last = 'life';
          say(p.life[r.s], null, 'How are things with you?');
        }
      ]);
    }
    l.push([
      'Goodbye',
      () => {
        const t = KICTEMPER[p.temper][2];
        p.path = [];
        e.say(who, t, '');
        who.v && (who.v.talk = 3);
      }
    ]);
    return l;
  };
  return { say, menu };
}
const kicSame = (a, b) => {
  const w = t =>
      new Set(
        t
          .toLowerCase()
          .replace(/[^a-z0-9 ]/g, '')
          .split(' ')
          .filter(x => x && !/^(the|a|an|is|are|do|does|did|of|in|to|i|you|it|that|this)$/.test(x))
      ),
    A = w(a),
    B = w(b),
    n = [...A].filter(x => B.has(x)).length;
  return !!n && n / Math.min(A.size, B.size) > 0.75;
};
function kicFresh(p, l) {
  // new suggestions only: nothing that was asked already, and not the same three again
  const old = [...(p.past || []).map(x => x[0]), ...(p.shown || [])],
    out = [];
  for (const q of l || []) if (![...old, ...out].some(o => kicSame(o, q))) out.push(q);
  p.shown = [...(p.shown || []), ...out].slice(-9);
  return out;
}

/* After an answer from the book to the player's own words: the answer stands at once, and the suggestions made for exactly this question follow a moment later. */
function kicHints(e, p, q, a, src, menu) {
  const n = (p.turn = (p.turn || 0) + 1),
    all = l => {
      if (p.turn !== n || !e.up()) return;
      p.next = l.length ? l : null;
      e.box(p.name, a, src, menu());
    };
  e.box(p.name, a, src, [['Goodbye', menu().pop()[1]]]);
  Promise.race([e.hint({ hint: 1, q, a, name: p.name, role: p.who, old: (p.past || []).map(x => x[0]) }), new Promise(ok => setTimeout(ok, 2800))]).then(x =>
    all(kicFresh(p, x?.next))
  );
}
const KICWIDE = ['Why is that?', 'Can you say more about that?', 'Where can I read about it?'];
function kicPast(p, q, t) {
  p.at = Date.now();
  (p.past ||= []).push([q, t]);
  if (p.past.length > 6) p.past.shift();
}

/* the talk with choices */
function kicTalk(e, p, who) {
  if (e.join?.(p, who)) return; // a friend is in the middle of a talk with them: go on with it together
  const last = p.past?.length && Date.now() - p.at < 9e5 && p.past[p.past.length - 1][0]; // back within a quarter of an hour: the talk goes on where it stopped
  if (last) {
    p.path ||= [];
    const { say } = kicMenu(e, p, who);
    return say('Welcome back. ' + (/\?$/.test(last) ? 'You had asked me, “' + last + '”' : 'Let us go on.'), null);
  }
  const first = kicHello(e, p);
  const { say } = kicMenu(e, p, who);
  p.more = false;
  p.last = '';
  p.next = null;
  p.path = [];
  p.shown = [];
  say(first, null);
}

/* Salah comes before everything. Whoever is asked about their own prayer never says that work, study or a talk came first: they are going now, or they have prayed. */
const KICPRAY = [
  'Yes, and I am going now. Salah comes first, and nothing should hold it up. We can talk when I have finished.',
  'Yes, I have prayed, thanks be to Allah. When the call comes, I leave everything else and go. Work and study can wait, and salah does not.'
];
const kicGoing = p => /going to (pray|get ready for the prayer)|on my way (in|to make wudu)|taking off my shoes/.test(p.now || '');
const kicAsksPrayer = w =>
  w.split(/\s+/).length < 14 &&
  /\b(pray(ing|ed)?|salah|salat)\b/.test(w) &&
  /\byou\b/.test(w) &&
  !/\b(how|teach|for me|with me|five|times|muhammad|jesus|direction|arabic|church)\b/.test(w) &&
  /\b(thought|said|told me|supposed|meant) (that )?(you|to)\b|\b(aren|weren|didn|haven|hadn|shouldn|won)['’]?t\b|\b(did|have|had|are|were|should|will) you\b|\byou (not|should|were|are)\b/.test(
    w
  ) &&
  !/\bwhy (do|should|must|would|did) |\bhave to\b/.test(w);

/* what the player typed or said: small talk and follow-ups at once, the rest with the AI and the pages of the book that fit */
function kicReply(e, p, who, t, open) {
  // open: a follow-up that has no prepared answer
  const r = kicMind(e, p.key),
    w = t.toLowerCase().trim(),
    is = x => x.test(w),
    few = w.split(/\s+/).length < 7,
    T0 = KICTEMPER[p.temper],
    find = kicFind(t, who.fem).filter(f => !(who.o.far && /^where_|^building$/.test(f[0].id)) && !(who.fem && f[0].id === 'hijab')),
    top = find[0],
    back = BOOK[p.last];
  let a = '',
    b = null,
    sure = 1;
  if (is(/kill myself|suicid|end my life|hurt myself|want to die|self.?harm/))
    a =
      'I am glad you told me. I am only a character in a game, so please tell a real person now. Call a friend, your porter, the counselling centre or the emergency number, 112. You matter.';
  else if (p.key !== 'v0' && kicAsksPrayer(w)) {
    a = KICPRAY[kicGoing(p) ? 0 : 1];
    if (kicGoing(p) && who.v)
      setTimeout(() => {
        who.v.talk = 2;
      }, 0);
  } else if (few && is(/^(as)?salam|salaam/)) a = 'Wa alaikumus salam wa rahmatullahi wa barakatuh. ' + (r.n ? '' : kicIam(p));
  else if (few && is(/your name|who are you|about you(rself)?$/)) a = kicIam(p) + ' ' + p.life[0];
  else if (few && is(/how are you|how far|you good|what.?s up|how is it going/)) a = 'I am well, alhamdulillah. ' + p.life[r.s];
  else if (few && is(/thank|jazak/)) a = 'You are welcome.';
  else if (few && is(/^(hi|hello|hey|good (morning|afternoon|evening))\b/)) a = p.hi;
  else if (few && is(/^(my name is|i am called|call me)\b/)) a = kicIam(p) + ' You are welcome.';
  else if (few && is(/\b(bye|see you|ma.?a salama|later)\b/)) a = T0[2];
  else if (back && is(/^(why|how|more|and|really|go on|tell me more|explain|what do you mean|ok(ay)?|continue|please (explain|give))\b/) && !(top && top[1] > 0.5)) {
    b = back;
    a = p.more ? kicAnswer(e, p, b, 1) : '';
    sure = a && !p.ai ? 1 : 0;
    a ||= T0[1];
  } else if (top && top[1] > 0.3 && top[1] < 1.2 && !kicWords(t).every(x => KICIDX.idf(x))) {
    sure = 0;
    b = top[0];
    a = T0[1] + ' You may be asking, ' + b.q + ' ' + kicAnswer(e, p, b);
  } // a word that the book does not know: say so
  else if (top && top[1] > 0.3 && !(top[1] < 0.62 && find[1] && top[1] - find[1][1] < 0.01)) {
    b = top[0];
    a = kicAnswer(e, p, b);
    sure = ((top[1] > 0.62 && few) || (top[1] > 1.2 && w.split(/\s+/).length < 11)) && b.id !== 'ruling' && kicWords(t).every(x => KICIDX.idf(x)) ? 1 : 0;
  } else {
    sure = 0;
    a = T0[1] + (top ? ' You may be asking, ' + top[0].q + ' ' + kicAnswer(e, p, (b = top[0])) : '');
  }
  r.n ||= 1;
  r.at = Date.now();
  e.store();
  e.asked = t;
  if (who.v) who.v.talk = 25;
  const go = !(top && /^where_/.test(top[0].id)) && e.way?.(t); // the way to a place on the campus
  if (go) {
    p.turn = (p.turn || 0) + 1;
    p.ai = 0;
    p.last = '';
    p.next = null;
    kicPast(p, t, go.t);
    e.say(who, go.t, '');
    return e.box(p.name, go.t, '', [['Yes, show me the way', go.go], ...kicMenu(e, p, who).menu()]);
  }
  const told = (x, src, own, next) => {
    // own: the AI's words, which bring their own suggestions
    p.turn = (p.turn || 0) + 1;
    e.asked = t;
    p.ai = own ? 1 : 0;
    p.last = b ? b.id : '';
    const l = kicFresh(p, next);
    kicPast(p, t, x);
    p.next = l.length ? l : (own || !b) && e.online() ? KICWIDE.filter(q => !(p.past || []).some(o => o[0] === q)) : null;
    if (own) p.more = false;
    e.say(who, x, src, own);
    const menu = () => kicMenu(e, p, who).menu();
    if (e.online() && (!own || !l.length)) kicHints(e, p, t, x, src || '', menu);
    else e.box(p.name, x, src || '', menu());
  };
  if ((sure && !open) || !e.online()) return told(a, kicCite(b || {}));
  e.wait(who);
  e.box(p.name, '', '', [['Never mind', () => e.stop()]]);
  e.think({
    kic: 1,
    q: t,
    book: [...new Set([...(back && few ? [back.id] : []), ...find.map(x => x[0].id)])].slice(0, 4),
    past: p.past || [],
    who: {
      name: p.name,
      g: who.fem ? 1 : 0,
      role: p.who,
      temper: p.temper,
      life: p.life[r.s],
      now: p.now || '',
      met: r.n,
      asked: r.asked
        .slice(-4)
        .map(k => BOOK[k]?.q)
        .filter(Boolean)
        .join(' '),
      at: p.place || e.where()
    }
  }).then(x => {
    if (x === null) return;
    x?.a ? told(x.a, x.r || '', 1, x.next) : told(a, kicCite(b || {}));
  });
}
