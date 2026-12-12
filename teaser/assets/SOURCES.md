# Teaser assets: sources and licences

Every third-party file used in the teaser, where it came from and under which licence. The media
files themselves are git-ignored (`remotion/public/footage`, `shots`, `audio`); re-download them from
these links. Licences were read on each asset's own page on **2026-12-11/12**.

## Licences in use

- **Pexels License**: https://www.pexels.com/license/. Free to use and modify, no attribution required. Don't sell unaltered copies, and don't show identifiable people in a bad light or imply endorsement.
- **Mixkit Stock Video Free License**: https://mixkit.co/license/. Free for commercial and personal projects, no attribution. Only clips marked with this licence are used. Mixkit's *Restricted License* clips (most of its "contract" and "paperwork" results) were rejected.
- **Mixkit Stock Music Free License**: https://mixkit.co/license/. The licence named in each track's own metadata.
- **Mixkit Sound Effects Free License**: https://mixkit.co/license/. That page lists one licence per item type, and sound effects have only this Free licence (no Restricted variant, unlike stock video).
- **Fonts**: Instrument Sans, Instrument Serif and IBM Plex Mono, all SIL Open Font License, copied from `qanun-pitch/assets/fonts/`.
- **Qanun logo and UI**: the team's own work.

## Footage (Acts 1–2)

| Shot | File | Source | Author | Licence | In → used |
|---|---|---|---|---|---|
| 1 Macro text | `mixkit-21588.mp4` | https://mixkit.co/free-stock-video/sheets-of-a-book-leafed-through-close-up-21588/ | Mixkit | Mixkit Stock Video Free | 3.0 s, 2.4 s |
| 2 Pen over a contract | `pexels-8061568.mp4` | https://www.pexels.com/video/man-reading-a-document-8061568/ | Pavel (as shown on Pexels) | Pexels | 1.0 s, 2.5 s |
| 3 Screen in glasses | `mixkit-221.mp4` | https://mixkit.co/free-stock-video/reflection-of-a-screen-in-glasses-221/ | Mixkit | Mixkit Stock Video Free | 4.0 s, 2.1 s |
| 4 Desk under paper (overhead) | `pexels-30117916.mp4` | https://www.pexels.com/video/overhead-view-of-woman-studying-papers-30117916/ | utopia | Pexels | 2.0 s, 2.0 s |
| 5 Scattered papers | `pexels-30117914.mp4` | https://www.pexels.com/video/vintage-desk-with-typewriter-and-papers-30117914/ | utopia | Pexels | 1.0 s, 1.8 s |
| 6 Magnifier on dense text | `mixkit-13807.mp4` | https://mixkit.co/free-stock-video/hand-of-a-person-using-a-magnifying-glass-to-read-13807/ | Mixkit | Mixkit Stock Video Free | 1.0 s, 1.6 s |
| 7 Highlighter on a contract | `pexels-7841607.mp4` | https://www.pexels.com/video/person-reviewing-a-contract-7841607/ | RDNE (as shown on Pexels) | Pexels | 2.0 s, 1.2 s |
| 8 Hand to the face | `mixkit-39841.mp4` | https://mixkit.co/free-stock-video/young-man-working-in-an-office-overtime-39841/ | Mixkit | Mixkit Stock Video Free | 8.4 s at 0.8×, 1.2 s |

The following were downloaded as alternates but are not used: `mixkit-4723`, `pexels-7841616`. All the footage is graded in `remotion/public/shots/` by `tools/cut-shots.sh`.

**Content check:**
- Shot 1 is a printed novel in Spanish, not a legal text. It is held at razor-thin focus, so the words don't read as anything specific.
- The person in shot 8 is shown thinking, not failing.
- No document in any shot shows a real name or ID.

## Music

| Use | File | Track | Artist | Licence | Section |
|---|---|---|---|---|---|
| Acts 1–2 bed (cut dead at 14.8 s) | `mixkit-614.mp3` | Silent Descent | Eugenio Mininni | Mixkit Stock Music Free | from 0:36 |
| Acts 3–4 (from the strike to the end) | `mixkit-593.mp3` | Opalescent | Eugenio Mininni | Mixkit Stock Music Free | from 0:56 |

These alternates were downloaded and are also Free-licensed:
- 188 Echoes
- 565 Fallen (Asper)
- 890 Unforgiven
- 168 Staring at the Night Sky
- 175 Digital Clouds
- 160 Minimal Emotion
- 634 Your Breath
- 587 Discover

Track pages: https://mixkit.co/free-stock-music/ (search the title).

## Sound effects (Mixkit Sound Effects Free License)

| Cue | File | Mixkit title |
|---|---|---|
| Room tone, Acts 1–2 | `mixkit-447.wav` | Office ambience |
| Page turns | `mixkit-1104.wav`, `mixkit-1105.wav` | Page turn single, Big paper page turn |
| Papers | `mixkit-2379.wav` | Papers being moved or wrinkling |
| Typing | `mixkit-2532.wav` | Slow typing on a keyboard |
| Riser | `mixkit-645.wav` | Cinematic synth riser |
| Gavel strike | `mixkit-2182.wav` + `mixkit-2299.wav` | Wood hard hit + Short bass hit |
| UI ticks | `mixkit-2568.wav`, `mixkit-3124.wav` | Cool interface click tone, Modern technology select |
| Air on the end card | `mixkit-1489.wav` | Air woosh |

## Voiceover (synthetic, temporary)

- `audio/vo.wav` is the 7 script lines read by **Kokoro-82M** (https://huggingface.co/hexgrad/Kokoro-82M, Apache-2.0), voice `af_heart`, speed 1.0, run locally (no paid API). "Qanun" is spelled "Kanoon" for the voice so it's said *ka-NOON*.
- An alternate male voice (`am_michael`) is in `audio/vo/vo-michael.wav`.
- `tools/vo/gen.py` generates the lines and `tools/vo/place.py` places them on the timeline.
- A real recording replaces it at the same path.

## Product footage (Act 4)

All of it is real Qanun UI with fictional demo data only (Yacine Merabet, `d05_ar_auto_entrepreneur.docx`, `brief_ar_01`).
- `ui/ask-typing.mp4`: recorded from the local front end (main @ 6301463) by `tools/record-ui.mjs`.
- `ui/ask.mp4`, `ui/check.mp4` and `ui/draft.mp4` are still to come (see `../README.md`).
