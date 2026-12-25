# KNUST Islamic Centre

![The front of the Islamic Centre in the game](preview.jpg)

A 3D walk through the Islamic Centre (central mosque) of KNUST in Kumasi, Ghana. It runs in a browser on a computer or a phone, with nothing to install.

You arrive on the drive and are free to go anywhere: the forecourt, the lobby, the prayer hall, the sisters' floor, the ablution rooms with their mirrors, the basement library and conference room, and the grounds. Reciters sit on the carpet and their voices carry outside. Eight small things to do lead you round the building. You can sit down, open the Quran in Arabic and English with recitation, and read the guide that stands on the shelf.

This is a fan-made, unofficial project. The building follows photographs and videos of the real one. Furniture in the basement rooms, the inside of the washrooms and some room depths are estimated.

## Controls

| Key | Action |
| --- | --- |
| W A S D, mouse | Walk, look around |
| Shift, Space | Walk faster, jump |
| E | Use what is near: racks, taps, books, greetings |
| X | Sit down or stand up |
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
| `js/jummah.js` | Jummah mode: the worshippers, the imam and the khutbah |
| `js/game.js` | Sky, weather, sound, readers, the visit and the controls |

GitHub Pages serves the `main` branch as it is, so every push to `main` puts the new version online: https://mhobgstudio.github.io/knust-islamic-centre/

## Credits

- Quran text (Uthmani) and Saheeh International translation: [quran-json](https://github.com/risan/quran-json) 3.1.2, CC BY 4.0, unchanged
- Arabic type: Amiri Quran, SIL Open Font License. Other type: Archivo, SIL Open Font License
- *A Brief Illustrated Guide to Understanding Islam*, second edition, by I. A. Ibrahim. Copyright 1997, 1996 I. A. Abu-Harb. Shown whole and unchanged, as the book permits. Website: www.islam-guide.com
- 3D drawing: [three.js](https://threejs.org), MIT licence
- Walking motion: mocap.cs.cmu.edu, created with funding from NSF EIA-0196217
- Road positions are approximate and were traced from maps
- Jummah mode: the khutbah and talks are read by a computer voice, Piper "northern_english_male", trained on the OpenSLR 83 recordings, CC BY-SA 4.0. The first khutbah was written for the game from Quran 3:102, 103, 62:10, 2:201 and 16:90 and Sahih al-Bukhari 6412. The other talks were written out, lightly shortened, from videos that circulate on social media; the words belong to their speakers. One track is a recording
- The recitations belong to their reciters and publishers
