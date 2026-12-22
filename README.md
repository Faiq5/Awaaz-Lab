[README.md](https://github.com/user-attachments/files/36736085/README.md)

# Awaaz Lab

A free, mobile-first English pronunciation trainer for speakers of Urdu, Punjabi, Saraiki and Pashto,
built for university students in Pakistan.

**Open the app:** (add your link here)

**Teachers:** start with the [teacher's guide](README-Teachers.md).

## Features

- **44 sounds of British English (RP)**, each with moving mouth pictures from two angles, audio,
  example words, a mother-tongue "bridge" word and a voice recorder
- **2 word-stress lessons**
- **Blind Ear:** a timed listening quiz
- **Pair Game:** two players, one phone, three levels
- **Sentence Practice:** 18 lines for stress and rising or falling tone
- **Teacher tools:** projector mode and homework links
- Advice and priorities that change with the learner's mother tongue
- No login and no server; progress is saved in the browser; most features work offline after the first visit

## Run it

The whole app is `index.html` (plain HTML, CSS and JavaScript). There is nothing to install or build.

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
- **On your computer:** run `python3 -m http.server` in this folder and open `http://localhost:8000`.

The microphone, offline mode and share links need `https://` (or `localhost`).
After changing any file, raise `VERSION` in `sw.js` so that phones pick up the update.

| File | What it is |
|---|---|
| `index.html` | the app |
| `sw.js`, `manifest.json`, `icon-*.png` | offline use and "Add to Home screen" |
| `audio/README.txt` | names for your own recordings |

## Notes on the content

- The word pairs for the Pair Game are in `index.html` (search for `const PAIRS`). The grouping into levels
  is a first judgment: how hard a pair is depends on the mother tongue.
- Sentence Practice marks the usual neutral stress; speakers shift it to change the meaning. Phone voices
  are not reliable for stress: record a line and save it as `audio/sentences/<id>.opus`.

## Before using it with students
1. **Check the language content.** The L1 alerts, priorities and bridge words are a first draft based on
   small studies and general phonetics. Ask a lecturer or native speakers to check them, especially Saraiki and Pashto.
2. **Check the mouth pictures.** They are simplified teaching drawings, not measured anatomy.
3. **Add recordings** (see `audio/README.txt`). Until then the app uses the phone's English voice or a rough synth cue.
   For a word under "Words", add `"audio": "audio/words/ten.opus"` to that example.
4. **Replace the reference sketches.** The grey waveforms are hand-drawn or generated from the spelling of the sound. Run `makePeaks('audio/target/<id>.opus')`
   in the browser console, paste the result into the card and add `"peaksMeasured": true`.

## Limits
- The waveform compares loudness and length only. It cannot tell whether a vowel or tongue position is right.
- Teacher → Import changes the deck on that device only. A share link carries card IDs and the note, not card content.
- /t/, /d/ and /r/: the demo audio cannot show the difference, so those cards offer only the correct word
  and the drill skips their ear test. Record these first, then remove `weakDemo` from the three cards.
- The pictures show one common British way of making each sound. Speakers differ, especially for /r/.
- A missing recording shows as a 404 line in the browser console. Set `TRY_AUDIO_FILES = false` in
  `index.html` to skip the lookup.

## Optional card fields
`track`, `catLabel`, `note`, `phonetic`, `weakDemo`, `refDurationMs`, `peaksMeasured`, `mouth`, `contrast`, `examples[].say`, `examples[].audio`, `tts`, `demo`, `l1.*.bridgeNote`, and in `quizPairs`:
`targetIpa`, `distractorIpa`, `extraOptions`, `synthOnly`, `targetAudio`, `distractorAudio`.

## Studies consulted
Most are small studies. Priorities they do not cover are estimates.
- Pashto /f/: https://journals.au.edu.pk/ojserevna/index.php/erevna/article/download/273/122/480
- Pashto vowel difficulty: https://journals.au.edu.pk/ojserevna/index.php/erevna/article/download/281/131/496
- Punjabi and Saraiki problem sounds: https://ojs.plhr.org.pk/journal/article/download/930/816
- Punjabi /z/: https://www.etasr.com/index.php/ETASR/article/view/5295
- Pakistani English vowels before r: https://tehqeeqat.org/downloadpdf/29837
- Saraiki rolled r: https://pro.unibz.it/library/bupress/publications/fulltext/9788860461025_03.pdf
- /ŋ/: https://doaj.org/article/49ded54e271844bc8ee97d412a07b778
- Central vowels, Punjabi and Urdu listeners: https://kar.kent.ac.uk/80850
- Regional comparison (3 speakers per language): https://journals.au.edu.pk/ojserevna/index.php/erevna/article/download/266/117/470
- Pashto vowels: https://journals.au.edu.pk/ojserevna/index.php/erevna/article/view/281
- Pashto long vowels: https://ideas.repec.org/a/aui/lassij/v4y2020i2p215-229id202.html
- Pashto θ/ð: https://ccsenet.org/journal/index.php/ijel/article/view/67943
- Punjabi /ɛ/ vs /æ/: https://ccsenet.org/journal/index.php/ijel/article/view/68697
- Aspiration, Pashto vs Punjabi: https://ojs.sjesr.org.pk/index.php/ojs/article/download/1016/433
- Aspiration in Pakistani learners: https://doaj.org/article/cf63381fc0be47388ff27032112a2733
- Diphthongs, same four mother tongues (2026): https://www.mdpi.com/2226-471X/11/7/133
- Saraiki diphthongs: https://tehqeeqat.org/downloadpdf/12608
- /v/ and /w/ in Hindi speakers: https://core.ac.uk/download/395050457.pdf
- Saraiki-speaking teachers' consonants (/v w t d/): https://www.numl.edu.pk/journals/subjects/156636684413.1))))NUML%20Journal%20of%20Critical%20Inquiry%20Vol%2013.pdf
