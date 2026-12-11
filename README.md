# Qanun pitch (DevFest Algiers 2026)

The 3-minute pitch for Qanun: 6 slides, speaker notes and the spoken script.

| File | What |
|---|---|
| `qanun-pitch.pdf` | The 6 slides, one per page (1920×1080). Works offline. |
| `index.html` | The deck as a presentation: open in a browser, `→`/`Space` next, `←` back, `f` full screen, click right/left third to move. Needs internet for the fonts. |
| `speaker-notes.md` | What to say on each slide, with timings and the live-demo steps. |
| `pitch-script.md` | The full pitch draft: story, script, slide plan, demo run sheet, demo inputs. |
| `deck/` | The deck's source (`deck.json`, `deck.css`, one HTML file per slide), as published. |
| `print.html` | The page `qanun-pitch.pdf` is printed from. |

The live, editable deck is at https://claude.ai/artifact/459WGANc3U32ku78ig4CoY (it also exports to
PowerPoint and PDF from its Share menu). This folder is the version of 11 Dec 2026, 21:30.

To rebuild the PDF after changing `deck/`, regenerate `index.html` and `print.html`, then:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer \
  --virtual-time-budget=8000 --print-to-pdf="$PWD/qanun-pitch.pdf" "file://$PWD/print.html"
```

Figures on slide 4 match the Numbers section of the qanun-backend README; update both together.
