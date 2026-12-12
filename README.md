# Qanun pitch (DevFest Algiers 2026)

The pitch for Qanun: 8 minutes in all, 5 of talk (opening film included) and 3 of questions. 8 slides, speaker notes and the spoken script.

This is **v2**: one animated HTML deck in the app's own look, with a custom close visual.
The first version (the claude.ai artifact deck) stays on the `v1` branch.

| File | What |
|---|---|
| `index.html` | The deck. Open it in a browser. `→`/`Space` next, `←` back, `f` full screen, `n` speaker notes with a timer (`t` resets it), `e` edit text in place. `index.html#4` opens slide 4. |
| Opening film | `index.html` opens on the 30 s teaser (`teaser/out/v3/qanun-teaser-v3.mp4`). The first `→`, `Space` or click plays it with sound, and when it ends slide 1's entrance plays straight on (the film's last frame is slide 1's ground). `Esc` skips it; `index.html?nointro` or any `#slide` leaves it out. Exports (`?static`, print) never show it. |
| `qanun-pitch.pdf` | The 8 slides, one per page (1920×1080), animations at their end state. Works offline. |
| `qanun-pitch-with-film.pptx` | PowerPoint that opens on the teaser: start the slideshow and the film plays on its own (sound on), then moves to the problem slide at 30 s. A click during the film skips it. Then the 8 slides as images, notes in the notes pane. Works offline (the film is inside the file). Built by `src/build-pptx-film.js`. |
| `qanun-pitch.pptx` | Fallback for a PC without a browser: one full-slide image per slide, speaker notes in the notes pane. Not editable as text. |
| `speaker-notes.md` | What to say on each slide, with timings and the live-demo steps (also in the deck, key `n`). |
| `pitch-script.md` | The full pitch draft: story, script, slide plan, demo run sheet, demo inputs. |
| `visuals/` | The close-slide plate "Provenance Grid": `philosophy.md`, PNG (3840×2160), SVG and its generator. |
| `src/` | Deck source: `deck.template.html`, `build.py` (inlines wordmark and icons into `index.html`), `build-pptx.js`. |
| `assets/fonts/` | Instrument Sans, Instrument Serif, IBM Plex Mono (OFL), used when the Google Fonts can't load. |
| `export/slides/` | The eight slide renders used by the PPTX. |

## Rebuild

```bash
python3 src/build.py
python3 -m http.server 8765 --bind 127.0.0.1
```

Then, in another terminal (`?static` turns animations off so every slide renders at its end state):

```bash
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$C" --headless=new --no-pdf-header-footer --virtual-time-budget=6000 --print-to-pdf="$PWD/qanun-pitch.pdf" "http://127.0.0.1:8765/index.html?static"
for i in 1 2 3 4 5 6 7 8; do "$C" --headless=new --hide-scrollbars --window-size=1920,1080 --virtual-time-budget=5000 --screenshot="$PWD/export/slides/slide-$i.png" "http://127.0.0.1:8765/index.html?static#$i"; done
```

`node src/build-pptx.js .` rebuilds the PPTX (needs `pptxgenjs`).

The PPTX with the film (needs `pptxgenjs` and `jszip`; PowerPoint wants a limited-range video):

```bash
ffmpeg -i teaser/out/v3/qanun-teaser-v3.mp4 -frames:v 1 export/film-cover.png
ffmpeg -i teaser/out/v3/qanun-teaser-v3.mp4 -vf "scale=in_range=full:out_range=tv,format=yuv420p" -c:v libx264 -profile:v high -level 4.1 -crf 18 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart /tmp/film.mp4
node src/build-pptx-film.js . /tmp/film.mp4
```

Figures on slide 6 come from `eval/results/legal/README.md` in qanun-backend and PR #144 (sources in the slide's notes); keep the backend README's Numbers section in step.
