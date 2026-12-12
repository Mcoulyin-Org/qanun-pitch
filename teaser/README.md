# Qanun pitch teaser (30 s)

This is the opening film for the pitch. It's built in Remotion (`remotion/`), 1920×1080, 30 fps, 30.0 s (v3). Its last frame is the empty ground of deck slide 1. The script, storyboard, sound plan and voiceover sheet are in [creative-direction.md](creative-direction.md). Sources and licences are in [assets/SOURCES.md](assets/SOURCES.md).

## Status

| Part | State |
|---|---|
| Acts 1–2 (problem) | Done. The first shot is the real Journal officiel page (JO n° 85, 2022, p. 5), then 7 graded stock shots. |
| Act 3 (logo strike) | Done. The new logo, slide 1 colours, wood knock on the hit. |
| Act 4: Ask | The real UI (dark), with the question being typed and sent. The answer part is still missing: needs `ui/ask.mp4`. |
| Act 4: Verify | The real gazette page, with Art. 8 of Loi 22-23 marked. A check recording (`ui/check.mp4`) replaces it if you want. |
| Act 4: Draft | Dropped in v2. The shared backend refused an automated draft run with "not authorised" (it needs the team's access key). |
| End card + hand-off | Done. Its empty region matches the deck's slide 1 render (mean difference 0.26 of 255). |
| Voiceover | A synthetic voice (Kokoro, `af_heart`) is in `remotion/public/audio/vo.wav`, with the music ducked under it. A real recording replaces it at the same path. Line timings are in `timeline.ts` (`VO`). |
| Music | Mixkit "Silent Descent" (Acts 1–2) and "Opalescent" (Acts 3–4), chosen from loudness profiles only. **Listen and swap if needed** (the alternates are listed in SOURCES.md). |

## Outputs

- `out/v1/qanun-teaser-preview.mp4` and `out/v1/qanun-teaser-preview-script.mp4`: the approved v1 without a voice (kept).
- `out/qanun-teaser-vo.mp4`: v1 plus the synthetic voiceover, −14 LUFS.
- `out/qanun-teaser-vo-script.mp4`: the same with the voice lines burnt in.
- `out/v2/qanun-teaser-v2.mp4` and `out/v2/qanun-teaser-v2-script.mp4`: the current cut. The voice is 10% faster with shorter pauses, there's no Draft beat, the music and effects are lower (ducked 11 dB under the voice), and it runs 25.4 s.
- `out/visual/qanun-teaser-visual.mp4`: the visual-only cut of v3 (composition `QanunTeaserVisual`): no voice, fuller music and effects, 2.39:1 bars over the problem acts that open to full frame when Qanun arrives. −14 LUFS.
- The deck (`../index.html`) plays v3 before slide 1.
- `out/v3/qanun-teaser-v3.mp4` and `out/v3/qanun-teaser-v3-script.mp4`: the current cut. The v1 voice timing (normal speed, original pauses) with v2's quieter mix and no Draft beat. The riser before the cut to silence is shorter (1.6 s) and much quieter.

## Finishing it

1. **Product recordings.** Use 1920×1080 dark theme with fictional demo data only. Drop the files into `remotion/public/ui/` and add each one to `UI_AVAILABLE` in `remotion/src/Teaser.tsx`. Each shot uses the first 2–3 s of its file, so trim the dead time first.
   - `ask.mp4`: the `qa_fr_049` answer appearing, with the Loi 22-23 chip (about 2 s used).
   - `check.mp4` (optional): the d05 findings → a citation → the gazette page (about 1.7 s).
   - `draft.mp4`: the `brief_ar_01` draft scrolling past the article 8 clause (about 2.8 s).

   `tools/record-ui.mjs ask|check|draft <dir>` can record them from a local front end on :5173 against the backend; `tools/frames-to-mp4.sh` turns its frames into an MP4.
2. **Voice.** Save the recording as a 48 kHz WAV aligned to frame 0 at `remotion/public/audio/vo.wav`, and set `VO_AVAILABLE = true` (that also ducks the music under the lines). Retime the lines in `timeline.ts` if needed.
3. **Render.**

   ```bash
   cd remotion && npm ci
   ../tools/cut-shots.sh   # only if public/shots is missing
   npx remotion render QanunTeaser out/raw.mp4 --codec=h264 --crf=16
   ffmpeg -i out/raw.mp4 -t 30 -c:v copy -af "loudnorm=I=-14:TP=-1:LRA=11,volume=-1dB,alimiter=limit=0.89" -ar 48000 -c:a aac -b:a 320k -movflags +faststart ../out/qanun-teaser.mp4
   ```

   `npx remotion studio` previews and edits it live.

**Media isn't committed:** footage, shots, audio and UI recordings are git-ignored (size and licences). Re-download them from `assets/SOURCES.md`.

**Remotion licence:** free for individuals and companies of up to 3 people. Check with the team before treating this as more than a one-off non-commercial pitch film.
