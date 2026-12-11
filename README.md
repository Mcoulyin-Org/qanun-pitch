# Qanun pitch (DevFest Algiers 2026)

The 3-minute pitch for Qanun: 6 slides, speaker notes and the spoken script.

This is **v2**: one animated HTML deck in the app's own look, with a custom close visual.
The first version (the claude.ai artifact deck) stays on the `v1` branch.

| File | What |
|---|---|
| `index.html` | The deck. Open it in a browser. `→`/`Space` next, `←` back, `f` full screen, `n` speaker notes with a timer (`t` resets it), `e` edit text in place. `index.html#4` opens slide 4. |
| `qanun-pitch.pdf` | The 6 slides, one per page (1920×1080), animations at their end state. Works offline. |
| `qanun-pitch.pptx` | Fallback for a PC without a browser: one full-slide image per slide, speaker notes in the notes pane. Not editable as text. |
| `speaker-notes.md` | What to say on each slide, with timings and the live-demo steps (also in the deck, key `n`). |
| `pitch-script.md` | The full pitch draft: story, script, slide plan, demo run sheet, demo inputs. |
| `visuals/` | The close-slide plate "Provenance Grid": `philosophy.md`, PNG (3840×2160), SVG and its generator. |
| `src/` | Deck source: `deck.template.html`, `build.py` (inlines wordmark, icons, hero SVG into `index.html`), `build-pptx.js`. |
| `assets/fonts/` | Instrument Sans, Instrument Serif, IBM Plex Mono (OFL), used when the Google Fonts can't load. |
| `export/slides/` | The six slide renders used by the PPTX. |

## Rebuild

```bash
python3 src/build.py
python3 -m http.server 8765 --bind 127.0.0.1
```

Then, in another terminal (`?static` turns animations off so every slide renders at its end state):

```bash
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$C" --headless=new --no-pdf-header-footer --virtual-time-budget=6000 --print-to-pdf="$PWD/qanun-pitch.pdf" "http://127.0.0.1:8765/index.html?static"
for i in 1 2 3 4 5 6; do "$C" --headless=new --hide-scrollbars --window-size=1920,1080 --virtual-time-budget=5000 --screenshot="$PWD/export/slides/slide-$i.png" "http://127.0.0.1:8765/index.html?static#$i"; done
```

`node src/build-pptx.js .` rebuilds the PPTX (needs `pptxgenjs`).

Figures on slide 4 match the Numbers section of the qanun-backend README; update both together.
