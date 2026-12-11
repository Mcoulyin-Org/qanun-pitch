# Qanun pitch: speaker notes

## 1. An answer you can’t check is worth nothing.

0:00 – 0:20. “In Algeria, the law is published in the Journal officiel: thousands of issues, in French and in Arabic. When you need an answer, a general chatbot gives you a confident sentence and no source. For law, an answer you can’t check is worth nothing.”

## 2. qanun

0:20 – 0:35. “Qanun answers questions, checks documents and drafts them, in French and Arabic. Every claim it makes points to a text, an article, and the exact page of the Journal officiel it comes from. Let me show you with Yacine, a photographer in Tlemcen.”

LIVE DEMO (0:35 – 2:10), then come back to slide 3.
1. Ask qa_fr_049 live. Click the citation chip: side panel, then the gazette page. “One click, and we’re on the page of the Journal officiel where it’s written.”
2. Switch to ع. Open the check of d05_ar_auto_entrepreneur.docx from history (~80 s to run, so pre-run). Open one finding’s citation and show the French twin. “Same article, both editions, side by side.”
3. Open the draft of brief_ar_01 from history (~85 s, pre-run). “It fills in what he gave, cites the obligations, and leaves placeholders, never invented names or amounts.”
If anything fails: “Here’s the same flow recorded an hour ago.” Play the recording. Never retry live more than once.

## 3. Three design choices

2:10 – 2:30. “Three design choices. One: the only source is the Journal officiel, 2020 to November 2026: 1,236 issues, 179,922 passages, rebuilt by our own scripts. Two: the model never writes a citation. It picks passages, and our code writes the text, article and page from the passage itself, so an invented article number is impossible. Three: when the law isn’t in the collection, Qanun says so instead of guessing.”

The chip is a real passage ID: Loi 23-12 (public procurement), article 84, French edition, issue 51 of 2023.

## 4. Measured on our own labelled set, in French and Arabic

2:30 – 2:45. “On our labelled set: the right passage in the top 5 results 94% of the time; citations exactly right 97.6% of the time; every question that should be refused was refused, with 2.4% false refusals. On fictional documents with planted errors, it finds 23 of 29 with the right article.”

Same figures as the README’s Numbers section. If the test-split run lands before Sat 10:00, update both together.

## 5. One command, any model

2:45 – 2:55. “Everything runs with one command. One setting switches the model, hosted or fully local with Ollama, and search stays on the laptop. Our whole run cost zero dinars.”

## 6. The law, with its page.

2:55 – 3:00. “Qanun: the law, with its page. Ask us to open any passage ID.” Leave this slide up for questions. If the jury gives an ID, paste it into the app’s lookup box (home screen, “Ouvrir un passage”).
