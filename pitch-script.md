# Pitch draft (P4)

Status: first draft, Fri 11 Dec. Not committed. To rehearse Sat 10:00.

**Format is still unknown.** The 30 "Final deliverables" points have no spec yet (PRD Q2). Until the
organisers say otherwise, the PRD's default holds: **slides + a 2-minute screen recording**, ready
to present live. This draft assumes a **3-minute talk with a live demo**, and the recording as a
backup if the network or the API fails.

What the jury scores in the presentation (PRD §1.1):

| Criterion | Pts | Where the pitch earns it |
|---|---|---|
| Final deliverables | 30 | Slides, recording, this script |
| French and Arabic | 15 | Demo switches to Arabic mid-flow; RTL; FR↔AR twin article |
| Interface and proof | 15 | Citation → passage → gazette page in 1 click; open a passage ID live |
| Innovation | 10 | Twin article, amendment trail, citations that can't be invented |

The technical points (answers, agentic workflow, collection, method) are scored on the run, but the
pitch should still name the numbers so the jury hears them once.

---

## The story

One fictional user carries the whole demo: **Yacine Merabet, a photographer in Tlemcen who works
as an auto-entrepreneur** (he is the person in test brief `brief_ar_01`). He meets the law three
times, and each time Qanun does one of its three jobs:

1. He has a **question**: can his home, where his business is registered, be seized for business debts?
2. A client sends him a **contract to sign**: is it legal?
3. He needs **his own contract** for a wedding planner: draft it.

This lets us show all three flows without three unrelated examples, and Arabic comes in naturally
(the contract he receives is in Arabic).

**One article ties the three together: Loi 22-23, art. 8** (an auto-entrepreneur's home can't be
seized for business debts). The question's answer rests on it, the check catches a clause that
breaks it, and the draft writes it in as a protection. Point this out once, at the end of demo 3.

---

## Spoken script (~3 min)

Timings are cumulative. Lines in quotes are said aloud; the rest is what happens on screen.

**0:00 — The problem (slide 1)**
"In Algeria, the law is published in the Journal Officiel: thousands of issues, in French and in
Arabic. When you need an answer, a general chatbot gives you a confident sentence and no source.
For law, an answer you can't check is worth nothing."

**0:20 — What Qanun is (slide 2)**
"Qanun answers questions, checks documents and drafts them, in French and Arabic. Every claim it
makes points to a text, an article, and the exact page of the Journal Officiel it comes from. Let
me show you with Yacine, a photographer in Tlemcen."

**0:35 — Demo 1: a question (live)**
Ask `qa_fr_049`: « La résidence qui sert de domicile à l'activité de l'auto-entrepreneur peut-elle être saisie pour les dettes liées à cette activité ? »
"The answer comes with its citation, Loi 22-23, and the agent's steps are visible as it works."
Click the citation chip → side panel → gazette page.
"One click, and we're on the page of the Journal Officiel where it's written."

**1:05 — Demo 2: checking a contract (pre-run, Arabic)**
Switch to ع. Open the check of `d05_ar_auto_entrepreneur.docx` from history (it takes ~80 s, too
long to run on stage). Optional: drop the file in live first, let the jury watch the steps stream
for ~10 s, then open the finished copy.
"A client sends Yacine this contract, in Arabic. Qanun reads it clause by clause and finds what's
missing or non-compliant, each finding with its article and a proposed fix."
Open one finding's citation → show the **French twin** of the same article.
"Same article, both editions, side by side."

**1:45 — Demo 3: drafting (pre-run, Arabic)**
Open the draft of `brief_ar_01` from history (~85 s to generate).
"And when he needs his own contract, Qanun drafts it from a short brief. It fills in what he gave,
cites the obligations of the auto-entrepreneur law, and leaves placeholders, never invented names
or amounts, for anything he didn't give. And notice article 8 again: the clause the check caught
is now written in as his protection."

**2:10 — Why you can trust it (slide 3)**
"Three design choices. One: the only source is the Journal Officiel, 2020 to November 2026: 1,236
issues, 179,922 passages, rebuilt by our own scripts. Two: the model never writes a citation. It
picks passages, and our code writes the text, article and page from the passage itself, so an
invented article number is impossible. Three: when the law isn't in the collection, Qanun says so
instead of guessing."

**2:30 — Numbers (slide 4)**
"On our labelled test set: the right passage in the top 5 results 94% of the time; citations exact
97.6% of the time; every question that should be refused was refused, with 2.4% false refusals. On
fictional documents with planted errors, it finds 23 of 29 with the right article."

**2:45 — Open and swappable (slide 5)**
"Everything runs with one command. One setting switches the model, hosted or fully local with
Ollama, and search stays on the laptop. Our whole run cost zero dinars."

**2:55 — Close**
"Qanun: the law, with its page. Ask us to open any passage ID."

---

## Slides (5)

1. **The problem.** A JO page next to a chatbot answer with no source. One line: "An answer you can't check is worth nothing."
2. **Qanun.** Logo, the line "Ask, check, draft. Every claim to its article and its page." Three icons for the three flows.
3. **Why you can trust it.** Three points: one source (1,236 issues, 179,922 passages); citations written by code, not the model; it refuses instead of guessing.
4. **Numbers.** Hit@5 0.94 · citation exact match 0.976 · refusal recall 1.00 · false refusals 0.024 · check 23/29. One line on the eval set (FR + AR, labelled by the team).
5. **One command, any model.** `./run tasks.json answers.json` and `LLM_MODEL=…`, hosted or Ollama. "$0 for our runs."

Slides stay light: the demo is the proof.

---

## Demo run sheet (for Sat 10:00)

Before going on stage:
- [ ] API restarted with #67 (P2) and reachable; `.env.local` at `VITE_API_MOCK=0`.
- [ ] Light theme, French, browser zoom so the jury can read; history cleared except the pre-run draft.
- [ ] Check of `d05_ar_auto_entrepreneur.docx` and draft of `brief_ar_01` already run, in history.
- [ ] `d05_ar_auto_entrepreneur.docx` on the desktop, for the optional live drop.
- [ ] One passage ID from the answers copied, for "open any passage ID".
- [ ] Backup: the 2-min screen recording, offline, on the laptop.

If something fails live: say "here's the same flow recorded an hour ago" and play the recording.
Never retry live more than once.

---

## Demo inputs, checked on the shared API (Fri 11 Dec, ~20:10)

| Input | Time | Result against its labels |
|---|---|---|
| `qa_fr_049` question (FR) | 9 s, 3 LLM calls | Right: "Non", Loi 22-23 art. 8 (the gold article), FR and AR passages both cited. Safe to run live |
| `doc_ar_01` check (`d05`, AR) | 79 s, 6 calls | 3/3 planted defects found with the right article (art. 11, 8, 13), each with the clause quoted and a fix. Plus 4 compliant points (art. 7, 9, 10) |
| `brief_ar_01` draft (AR) | 85 s, 7 calls | 5/5 expected obligations (art. 7–11), all 7 sections including a disputes clause, no invented data. Minor: Tlemcen, which the brief gives, is left inside a placeholder; the closing "to complete" list misses 3 of the placeholders |

Raw results: `/private/tmp/claude-501/s/281624890588/scratchpad/demorun/results.json` (scratchpad, not kept).
Re-run all three on the morning of the demo: the model can vary between runs.

## Still to check before this is final

- **Backup inputs:** if a re-run gives a weak result, swap in another item about the
  auto-entrepreneur law (`qa_fr_047`, `qa_fr_048`) rather than change the story.
- **Numbers:** the test-split numbers come Saturday (P3). Replace the dev numbers on slide 4 if
  they're ready, and say which split they're from.
- **Draft rating:** 4/8 drafts usable is still unconfirmed (issue #78), so it isn't in the script.
- **Language of the talk:** written in English for the team; decide whether we present in French,
  Arabic, or both.
- **Who speaks:** one voice for the talk, one hand on the laptop.
