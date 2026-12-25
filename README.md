# KNUST Islamic Centre

![The front of the Islamic Centre in the game](preview.jpg)

A 3D walk through the Islamic Centre (central mosque) of KNUST in Kumasi, Ghana. It runs in a browser on a computer or a phone, with nothing to install.

You arrive on the drive and are free to go anywhere: the forecourt, the lobby, the prayer hall, the sisters' floor, the ablution rooms with their mirrors, the basement library and conference room, and the grounds. When you arrive it is Friday: the hall is full and the imam gives the khutbah. A button changes to a normal day, when reciters sit on the carpet and their voices carry outside. Nine small things to do lead you round the building. You can sit down, open the Quran in Arabic and English with recitation, and read the guide that stands on the shelf.

Visitors who are new to Islam can start at the Signs stand in the lobby: ten cards, each with a verse of the Quran, what people have found out since, a note on how the verse is read, and a question.

Up to twelve friends can meet in a room. Open the Menu, choose Make a room and send the link. You see each other walk and sit, and you can type or talk.

This is a fan-made, unofficial project. The building follows photographs and videos of the real one. Furniture in the basement rooms, the inside of the washrooms and some room depths are estimated.

## Controls

| Key | Action |
| --- | --- |
| W A S D, mouse | Walk, look around |
| Shift, Space | Walk faster, jump |
| E | Use what is near: racks, taps, books, greetings |
| X | Sit down or stand up |
| K | Jummah or a normal day |
| Enter, B | Chat with friends, microphone |
| V | First person view |
| T, G | Skip 3 hours, change the weather |
| O | Menu |

On a phone, use the stick and the buttons, and drag to look.

## Run it on your computer

There is no build step. Serve the folder and open the address it prints:

```
python3 -m http.server 8000
```

## Files

| File | What is in it |
| --- | --- |
| `js/place.js` | The grounds: size, roads, lamps, benches, turf |
| `js/scenery.js` | Materials, trees, collision and the building kit |
| `js/centre.js` | The Islamic Centre itself, inside and outside |
| `js/people.js` | People and how they move |
| `js/quran.js`, `js/quran-text.js` | Surah list and the text of the Quran |
| `js/jummah.js` | Jummah: the worshippers, the imam and the khutbah |
| `js/signs.js` | The Signs stand and its cards |
| `js/friends.js`, `voice-worklet.js` | Rooms and voice for friends |
| `js/game.js` | Sky, weather, sound, readers, the visit and the controls |

GitHub Pages serves the `main` branch as it is, so every push to `main` puts the new version online: https://mhobgstudio.github.io/knust-islamic-centre/

## Credits

- Quran text (Uthmani) and Saheeh International translation: [quran-json](https://github.com/risan/quran-json) 3.1.2, CC BY 4.0, unchanged
- Arabic type: Amiri Quran, SIL Open Font License. Other type: Archivo, SIL Open Font License
- *A Brief Illustrated Guide to Understanding Islam*, second edition, by I. A. Ibrahim. Copyright 1997, 1996 I. A. Abu-Harb. Shown whole and unchanged, as the book permits. Website: www.islam-guide.com
- 3D drawing: [three.js](https://threejs.org), MIT licence
- Walking motion: mocap.cs.cmu.edu, created with funding from NSF EIA-0196217
- Road positions are approximate and were traced from maps
- Jummah: the first sound in the loop is a recording of khutbahs from many countries, the second a recording of the Last Sermon in English (from alquranfm, by its file name). The khutbah and talks after it were written for the game and are read by a computer voice, Piper "northern_english_male", trained on the OpenSLR 83 recordings, CC BY-SA 4.0. The subjects come from videos that circulate on social media; the claims in them were checked and corrected first. Verses are from quran-json, the Arabic of the hadith from [hadith-api](https://github.com/fawazahmed0/hadith-api)
- The recitations belong to their reciters and publishers
