# Qanun pitch: speaker notes

5 minutes of talk (the 30 s opening film included), then 3 minutes of questions from the jury.

## 1. Ask about the law. Get “it depends.”

0:30 – 0:50 (the opening film plays 0:00 – 0:30). “Ask a chatbot a legal question and you get ‘it depends’. Depends on what? The conditions are hidden in one cautious paragraph, never asked, with no article and no page. And Algerian law is spread over thousands of Journal officiel issues, in French and in Arabic.”

## 2. Anyone who has to act on Algerian law

0:50 – 1:10. “Who is it for? Anyone who has to act on Algerian law: citizens and employees who want to know their rights, entrepreneurs and small businesses with no lawyer on staff, and professionals, lawyers, notaries, HR, accountants, who need the article and the page, fast. The Journal officiel is the only authoritative source: 1,236 issues since 2020 in our collection, in two languages, with texts amending each other.”

## 3. qanun

1:10 – 1:25. “Qanun shows you what it depends on. You ask once, and Qanun asks back only the facts that change the answer, each with its article. Every set of answers ends in its own result: an answer, a document check or a draft, every claim pointing to its article and its page in the Journal officiel. Let me show you.”

LIVE DEMO (1:25 – 3:00), then come back to slide 4. The screens on this slide come from « Je veux vendre ma voiture » on the live back-end. Pick the demo question before Sat 10:00 and pre-run its branches.
1. Type the question on the home screen. Answer Qanun’s questions; point at the article chip under each one. “It only asks what changes the answer, and says why.”
2. Click an earlier question and pick the other answer: a second branch appears, the first one stays. “Change one fact, get a new scenario.”
3. Open a conclusion’s citation chip: passage panel, then the gazette page. “One click, and we’re on the page of the Journal officiel where it’s written.”
4. Compare scenarios: the branches side by side, facts, outcome and articles.
5. On a conclusion: Draft for this scenario (pre-run, it takes over a minute). “A document built on the facts we just established.”
6. Switch to ع: the same tree, right to left.
If anything fails: “Here’s the same flow recorded an hour ago.” Play the recording. Never retry live more than once.

## 4. Three design choices

3:00 – 3:20. “Three design choices. One: the only source is the Journal officiel, 2020 to November 2026: 1,236 issues, 179,922 passages, rebuilt by our own scripts. Two: the model never writes a citation. It picks passages, and our code writes the text, article and page from the passage itself, so an invented article number is impossible. The same rule holds in the tree: a question Qanun asks back must cite its article, or it isn’t asked. Three: when the law isn’t in the collection, Qanun says so instead of guessing, and no scenario predicts a chance of winning.”

The chip is a real passage ID: Loi 23-12 (public procurement), article 84, French edition, issue 51 of 2023.

## 5. From the gazette to a cited answer

3:20 – 3:50. “How does it work? Once, offline, our scripts download every French and Arabic issue of the Journal officiel since 2020, read the PDFs, with OCR when needed, split them article by article and index 179,922 passages, each with its article, page and link. Then for every request, Qanun asks back the facts it needs, searches the index, runs the agent for the task, answer, check or draft, and verifies every claim against its passage before showing it. The citations are written by our code, never by the model.”

## 6. Measured on 180 labelled questions, in French and Arabic

3:50 – 4:15. “We measured it on 180 labelled questions, half French, half Arabic. 98% of citations are exactly right. On fictional documents with 29 planted defects, it finds 28 with the expected article. The right passage is in the top 5 results 94% of the time, every question that should be refused is refused, and false refusals are under 1%.”

Sources (eval/results/legal/README.md): citation exact match 0.982, refusal recall 1.00, false refusals 0.009 (run dev147, 133 dev questions of the 180-label set); 28/29 defects with gold + alternate articles stating the same rule (PR #144, main @ 77f35a3, scored on saved answers); Hit@5 0.94 on the 60-question retrieval set. Update the backend README's Numbers section to match.

## 7. One command, any model

4:15 – 4:35. “Everything runs with one command. One setting switches the model, hosted or fully local with Ollama, and search stays on the laptop. Our whole run cost zero dinars.”

## 8. The law, with its page.

4:35 – 4:50. “Qanun: the law, with its page. It’s live, you can try it now. And ask us to open any passage ID.” Leave this slide up for questions. If the jury gives an ID, paste it into the app’s lookup box (home screen, “Ouvrir un passage”).

The page is the real Journal officiel n° 85 of 2022, page 5. The traced passage is f2022085.loi-22-23.art8.0: Loi 22-23 (auto-entrepreneur status), article 8, French edition. Same page as the opening film.
