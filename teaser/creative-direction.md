# Qanun teaser: creative direction (Phase 1)

Status: Phase 1, for approval before any footage is downloaded or code written.
Format: 1920×1080, 16:9, 30 fps, 30.0 s (900 frames), H.264 MP4, built in Remotion.

---

## 1. What the film has to do

It opens the 3-minute pitch, and its last frame has to *be* the start of slide 1.

Slide 1 ("An answer you can't check is worth *nothing.*") is a dark slide: ground `#0A110E`, a faint
mint grid (`rgba(56,189,140,.07)`, 48 px), and **every element on it animates in**. So the empty
dark grid is slide 1's first frame. The teaser ends on exactly that ground. When the presenter
presses → the deck's own entrance animations start on the same pixels, and nobody sees a cut.

Slide 1's chatbot illustration asks Yacine's question (« Ma résidence peut-elle être saisie pour
les dettes de mon activité ? »). The teaser's ASK shot uses the same question (`qa_fr_049`), but
this time with its source. So the film quietly answers the slide before the slide asks.

### What the product is (and what we won't claim)

Qanun is a workbench, not a chatbot. It does three things:
- **Ask:** it answers questions.
- **Check:** it reads a contract clause by clause.
- **Draft:** it writes a document from a brief.

It works in French and Arabic, and every claim points to (text, article, Journal Officiel page).
The model picks passages; the code writes the citation.

The film shows only real UI with fictional data (Yacine Merabet, the d05 contract, brief_ar_01).
It uses no numbers: the stats belong to slide 4.

---

## 2. Visual direction

**Two worlds, one colour shift.**

| | Acts 1–2: the problem | Acts 3–4: Qanun |
|---|---|---|
| Light | Low-key practicals, desk lamps, window light at dusk | Even, controlled, screen-lit |
| Grade | Desaturated, green-teal shadows, warm amber highlights (`#D9A441`, the amber slide 1 uses for "nothing") | The brand: `#0A110E` ground, mint `#2FB886`, cedar `#0E5A43`, off-white `#EBF3EF` |
| Lens | Shallow depth of field, macro, handheld-slow drift | Locked or one slow dolly, UI sharp edge to edge |
| Motion | Slow push-ins, slight slow motion (0.8×) on the tension shot | Precise eases (the deck's `cubic-bezier(.16,1,.3,1)`) |

**Grain and frame.** A light 35 mm grain, at 3 % opacity, runs over the footage only, never the UI. The problem acts get a soft vignette; the solution acts get none.

**Typography:** at most 5 on-screen words before the tagline.
- Instrument Sans for labels.
- Instrument Serif italic for the one stressed word in the tagline.
- IBM Plex Mono for the small `ASK · CHECK · DRAFT` markers. These are the same fonts as the deck, already in `qanun-pitch/assets/fonts/`.

**Product shots.** Real screen recordings sit in a minimal dark device frame, with no browser chrome, floating on the brand ground. Each shot has one slow push (102 → 106 %) and one highlighted moment: a citation chip lighting up, a finding appearing, a placeholder being filled.

**Logo:** the gavel-strike reveal from `mcoulyin-backend/brand/motion/`, rebuilt for the new mark (`Quanun_logo 1.svg`, outlined gavel head and handle), and recoloured to slide 1's palette:
- Gavel and dot in mint `#2FB886`.
- Letters in `#EBF3EF`.
- Ground `#0A110E`.

No 3D, no glow, no particles.

**Avoid:** AI brains, robots, holograms, glowing particles, stock "handshake" shots, gavels in real footage (the logo owns the gavel), the scales of justice, and anything that reads as a courtroom drama.

---

## 3. Voiceover

**Language: English.** The deck and speaker notes are in English, so I've assumed the film is too; tell me if you want French or Arabic. The script below is adapted from your draft to fit 30.0 s, with pauses.

### Final script (≈ 58 words, ≈ 22 s spoken)

> Every day, legal decisions shape businesses… and lives.
> But understanding the law isn't always simple.
> Information is scattered. Documents are complex.
> And finding an answer isn't enough. You need to trust it.
> *(silence)*
> Introducing Qanun.
> Understand. Verify. Create.
> The Algerian Legal Workbench. Powered by AI, grounded in the Journal Officiel.

**Changes from your draft:**
- "Official legislation" becomes "the Journal Officiel", which is what it literally is and what the slides say. Swap back if you prefer.
- "powered by AI and grounded in" becomes "Powered by AI, grounded in", which is shorter and gives two equal beats.

### Production sheet

| # | In | Out | Line | Delivery |
|---|---|---|---|---|
| 1 | 0:00.8 | 0:04.2 | "Every day, legal decisions shape businesses… **and lives.**" | Low, unhurried, close to the mic. A 0.4 s beat after "businesses", then land "and lives" softer, not louder. |
| 2 | 0:04.9 | 0:07.6 | "But understanding the law isn't always **simple**." | Slight lift on "But". "simple" falls off: understatement, not complaint. |
| 3 | 0:09.0 | 0:12.2 | "Information is **scattered**. Documents are **complex**." | Two clipped statements, each landing on a cut (9.0 and 10.8). 0.3 s gap between them. |
| 4 | 0:12.6 | 0:14.8 | "And finding an answer isn't enough. You need to **trust** it." | Quicker, building. Stress "trust". Stop dead; the music cuts with you. |
| – | 0:14.8 | 0:16.0 | *(silence)* | Don't breathe audibly into the gap. |
| 5 | 0:16.3 | 0:17.6 | "Introducing **Qanun**." | Calm, confident, a half-smile. Say it as in the product: *ka-NOON*. Lands right after the gavel hit. |
| 6 | 0:19.4 | 0:22.6 | "Understand. Verify. Create." | Three equal beats, 0.6 s apart, each on a cut. Not a slogan voice: plain, almost quiet. |
| 7 | 0:23.4 | 0:27.6 | "The Algerian Legal Workbench. Powered by AI, grounded in the **Journal Officiel**." | Warm, settled, slowest line. "Journal Officiel" in French pronunciation. |
| – | 0:27.6 | 0:30.0 | *(no voice)* | Tagline on screen, then the hand-off to slide 1. |

**Recording notes:**
- Record in a small furnished room or a wardrobe, 15–20 cm from the mic, at 48 kHz / 24-bit WAV.
- Record 3 full takes, and also each line alone 2–3 times.
- Leave 2 s of room tone at the start.
- Send the files raw, unprocessed. I'll cut, de-breath, EQ and fit the lines to the frame grid.
- Until your recording arrives, the edit runs on silent timing markers at these timestamps (no synthetic voice).

---

## 4. Storyboard and shot list (second by second)

Frames at 30 fps. "SF" = stock footage, "UI" = real product recording, "MG" = motion graphic.

### Act 1: The problem (0:00–0:09)

| Shot | Time | Frames | Type | Picture | Camera | Sound |
|---|---|---|---|---|---|---|
| 1 | 0:00.0–0:02.4 | 0–72 | SF | Black, fading up on an extreme macro of printed legal text, a line of small serif type sliding through razor-thin focus. | Slow lateral drift + focus pull | Room tone, a low air note, one paper rustle |
| 2 | 0:02.4–0:04.9 | 72–147 | SF | Hands of a small-business owner at a desk turning a contract page, pen hovering and not signing. Lamp-lit, face out of frame. | Medium close, slow push-in | Page turn, distant street |
| 3 | 0:04.9–0:07.0 | 147–210 | SF | Over the shoulder: a person reading a long document at night, a laptop glow behind. | Locked, shallow depth of field, rack focus from paper to screen | Clock-like pulse begins (music bed, very low) |
| 4 | 0:07.0–0:09.0 | 210–270 | SF | Top-down: a desk covered with paper, folders and sticky notes. | Very slow rotate and push from above | Rustle; the pulse doubles |

### Act 2: The challenge (0:09–0:15)

| Shot | Time | Frames | Type | Picture | Camera | Sound |
|---|---|---|---|---|---|---|
| 5 | 0:09.0–0:10.8 | 270–324 | SF | "Information is scattered": a laptop screen with many tabs, a fast scroll through search results. | Close, slight handheld | Trackpad clicks, keys |
| 6 | 0:10.8–0:12.4 | 324–372 | SF | "Documents are complex": a thumb riffling a thick document. | Macro, shallow | Riffle, sharp |
| 7 | 0:12.4–0:13.6 | 372–408 | SF | A highlighter dragging across a paragraph, then stopping half-way. | Macro, follows the nib | Marker squeak; riser starts |
| 8 | 0:13.6–0:14.8 | 408–444 | SF | "You need to trust it": the reader leans back, hand to the forehead, eyes on the page. Neutral, not distress. | 0.8× slow motion, slight push | Riser peaks… |
| – | 0:14.8–0:15.4 | 444–462 | — | **Hard cut to black.** | — | **…everything cuts to silence** |

### Act 3: The turning point (0:15–0:19)

| Shot | Time | Frames | Type | Picture | Camera | Sound |
|---|---|---|---|---|---|---|
| 9 | 0:15.4–0:19.0 | 462–570 | MG | The dark grid ground fades up. The gavel swings and strikes; the ن slides out and the letters rise, as in the brand reveal. The gavel hit is at **0:16.0** (frame 480). The logo settles at centre and holds. | Locked | One deep, dry wooden knock + a soft sub-boom on the hit. A clean pad note starts under "Introducing Qanun". |

### Act 4: The solution (0:19–0:30)

| Shot | Time | Frames | Type | Picture | Camera | Sound |
|---|---|---|---|---|---|---|
| 10 | 0:19.0–0:20.9 | 570–627 | UI | **Ask** (on "Understand"): Yacine's question being sent, then the answer appearing with its citation chip (Loi 22-23, art. 8). The logo shrinks to the corner as the frame slides in. Marker `ASK` bottom-left. | Push 102→106 % | Soft keyboard ticks, one UI tick when the answer lands; music pulse returns, lighter |
| 11 | 0:20.9–0:22.6 | 627–678 | UI | **Check** + verify (on "Verify"): the Arabic contract check, one finding highlighted, its citation clicked, and the panel opening on the Journal Officiel page. Marker `CHECK`. | Push toward the citation | Two UI ticks; a quiet "page" whoosh |
| 12 | 0:22.6–0:25.4 | 678–762 | UI | **Draft** (on "Create"): the drafted contract scrolling, the article 8 clause and a placeholder in view. Marker `DRAFT`. | Slow vertical drift | Music opens up |
| 13 | 0:25.4–0:28.0 | 762–840 | MG | The UI frame fades and the logo returns centre (static end state). The tagline types in under it: *Making Algerian law accessible, actionable and* ***verifiable****.* ("verifiable" in Instrument Serif italic, mint). | Locked | Music resolves on a sustained chord |
| 14 | 0:28.0–0:30.0 | 840–900 | MG | **Hand-off:** the logo and tagline fade and lift 12 px out (0.6 s, deck easing). The grid stays. By frame 899 the frame is **pixel-identical to slide 1 before its animations**. | Locked | Chord decays to silence by 29.6 s; last 0.4 s silent so the cut into the live room is clean |

### Act 4 alternative, if the product recordings can't be ready

Use the deck's own slide 2 / hero visuals (`visuals/hero-provenance`) as stills with slow pushes. This is weaker, so only use it as a fallback.

---

## 5. Footage plan

**Priority: Pexels and Mixkit, then Pixabay.**

**Selection rules:**
- 4K or 1080p, 24–30 fps, no watermark.
- Real light: no studio white, no fake-smile stock.
- Hands, backs and over-the-shoulder shots over faces. Where a face is visible, the context is neutral (reading, thinking), never "failure" or distress.
- Prefer scenes without readable real names or ID numbers on documents. If any are readable, blur them in the edit.

| Shot | Queries | Search links |
|---|---|---|
| 1 Macro text | legal paperwork macro, printed text close up, document macro focus | [Pexels](https://www.pexels.com/search/videos/document%20macro/) · [Mixkit](https://mixkit.co/free-stock-video/paper/) · [Pixabay](https://pixabay.com/videos/search/printed%20text/) |
| 2 Contract hands | business owner reviewing contract, signing contract hands, pen paper desk lamp | [Pexels](https://www.pexels.com/search/videos/reviewing%20contract/) · [Mixkit](https://mixkit.co/free-stock-video/contract/) · [Pixabay](https://pixabay.com/videos/search/contract/) |
| 3 Night reading | professional working late office, reading documents night, laptop dark office | [Pexels](https://www.pexels.com/search/videos/working%20late%20office/) · [Mixkit](https://mixkit.co/free-stock-video/office/) |
| 4 Cluttered desk | desk covered with documents top view, paperwork desk overhead | [Pexels](https://www.pexels.com/search/videos/paperwork%20desk/) · [Pixabay](https://pixabay.com/videos/search/paperwork/) |
| 5 Tabs / search | searching documents computer, typing on laptop dark office, scrolling browser | [Pexels](https://www.pexels.com/search/videos/typing%20laptop%20dark/) · [Mixkit](https://mixkit.co/free-stock-video/laptop/) |
| 6 Riffling pages | flipping pages book close up, thick document pages | [Pexels](https://www.pexels.com/search/videos/flipping%20pages/) · [Mixkit](https://mixkit.co/free-stock-video/book/) |
| 7 Highlighter | highlighter text close up, marker highlighting document | [Pexels](https://www.pexels.com/search/videos/highlighter/) · [Pixabay](https://pixabay.com/videos/search/highlighter/) |
| 8 Lean back | person thinking at desk, tired office worker reading, lawyer working on documents | [Pexels](https://www.pexels.com/search/videos/lawyer%20working/) · [Mixkit](https://mixkit.co/free-stock-video/business/) |

For each shot, Phase 2 picks 2–3 candidates and records them in `teaser/assets/SOURCES.md`, with:
- the exact clip URL,
- the author,
- the licence and the date the licence was checked,
- the in/out points used.

**Licences** (checked on each asset page at download time, not assumed):
- **Pexels:** the Pexels License. Free use, no attribution needed. Don't sell unaltered copies. Don't portray identifiable people in an offensive or misleading way.
- **Mixkit:** only clips marked with the *Mixkit Stock Video Free License*; sound effects under the *Mixkit Sound Effects Free License*; music under the *Mixkit Stock Music Free License*. Some Mixkit items are under other terms, so each one is checked.
- **Pixabay:** the Pixabay Content License. Free use, no attribution needed. No standalone redistribution, and no depictions that imply endorsement.

---

## 6. Sound design and mix

| Time | Layer | Source (searched in Phase 2) |
|---|---|---|
| 0:00–0:09 | Room tone, paper rustle, page turn, distant traffic, a slow pulse at about 70 BPM, very low | Mixkit SFX: "paper", "page turn", "room tone"; Pixabay SFX |
| 0:09–0:14.8 | Trackpad and keys, riffle, marker squeak; the pulse doubles; a tension riser | Mixkit SFX "keyboard", "riser" |
| 0:14.8–0:16.0 | **Silence** (true digital silence for 0.6 s, then air) | — |
| 0:16.0 | Gavel hit: a dry wooden knock layered with a soft sub-boom. A knock, not a courtroom bang. | Mixkit SFX "wood knock" / "impact" |
| 0:16.3–0:28 | A clean, minimal electronic score: a pad + a light pulse, opening on "Create" | Mixkit Free Music / Pixabay Music (ambient, cinematic, minimal tech) |
| 0:19–0:25 | UI ticks, 3–4 total, −20 dB under the music | Mixkit SFX "click", "interface" |
| 0:25–0:29.6 | The score resolves on a sustained chord and decays to silence by 29.6 s | — |

**Mix targets:**
- Voice on top at −14 LUFS integrated for the whole film (a loud room with a projector).
- Music ducked by 8–10 dB under the voice.
- SFX never above the voice.
- True peak −1 dBTP.
- Stereo AAC 320 kbps in the MP4.

---

## 7. Build plan (Phases 2–5, after approval)

- **Remotion project:** `qanun-pitch/teaser/` (a new Remotion project, since none exists in the repo). The 14 Remotion skills are already installed locally, so the plugin install step isn't needed.
- **Composition:** `QanunTeaser`, 1920×1080, 30 fps, 900 frames.
- **Structure:** one component per act, all timings in one `timeline.ts`. That way, when your voice recording arrives, every cut moves by editing numbers in one file.
- **Logo:** the brand reveal is ported to a Remotion component driven by `useCurrentFrame()`, with the same easing as `brand/motion`.
- **End frame:** the last frame is checked against a headless screenshot of the deck's slide 1 at t = 0. The pixel difference must be ~0 before calling the transition done.
- **Outputs:** `teaser/out/qanun-teaser.mp4` (H.264, yuv420p, AAC) plus `teaser/SCRIPT.md` and `teaser/assets/SOURCES.md`.
- **Repo hygiene:** footage and music files are git-ignored (size and licence reasons); `SOURCES.md` keeps every link so the assets can be re-fetched. The pitch repo is private.
- **Remotion licence note:** Remotion is free for individuals and companies of up to 3 people. Since this is a 4-person hackathon team's non-commercial pitch, that is worth a one-line check with the team; otherwise the plain-ffmpeg + HTML pipeline from the logo animation is a fallback.

## 8. What I need from you

1. **Approval** of the direction, script and storyboard (or edits).
2. **Pitch language** for the voiceover. English is assumed, from the deck.
3. **Product recordings**, which make the film authentic. Each is about 5–8 s, 1920×1080 or larger, dark or light theme (your choice; dark matches slide 1), with fictional data only:
   - **Ask:** `qa_fr_049` sent → answer with the Loi 22-23 citation chip.
   - **Check:** the d05 Arabic contract findings → click a citation → the Journal Officiel page in the side panel.
   - **Draft:** the `brief_ar_01` draft scrolling past the article 8 clause and a placeholder.

   I can try to capture these myself from a local front end + API in Phase 2 if the backend and LLM keys are running on this machine.
4. **Your voice recording** (any time before the final mix; the edit doesn't wait for it).
