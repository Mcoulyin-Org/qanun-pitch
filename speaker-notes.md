# Qanun pitch: speaker notes

## 1. Ask about the law. Get “it depends.”

0:00 – 0:20. “Ask a chatbot a legal question and you get ‘it depends’. Depends on what? The conditions are hidden in one cautious paragraph, with no article and no page. And Algerian law is spread over thousands of Journal officiel issues, in French and in Arabic.”

## 2. qanun

0:20 – 0:35. “Qanun shows you what it depends on. You ask once, and Qanun asks back only the facts that change the answer, each with its article. Every set of answers ends in its own result: an answer, a document check or a draft, every claim pointing to its article and its page in the Journal officiel. Let me show you.”

LIVE DEMO (0:35 – 2:10), then come back to slide 3. The screens on this slide come from « Je veux vendre ma voiture » on the live back-end. Pick the demo question before Sat 10:00 and pre-run its branches.
1. Type the question on the home screen. Answer Qanun’s questions; point at the article chip under each one. “It only asks what changes the answer, and says why.”
2. Click an earlier question and pick the other answer: a second branch appears, the first one stays. “Change one fact, get a new scenario.”
3. Open a conclusion’s citation chip: passage panel, then the gazette page. “One click, and we’re on the page of the Journal officiel where it’s written.”
4. Compare scenarios: the branches side by side, facts, outcome and articles.
5. On a conclusion: Draft for this scenario (pre-run, it takes over a minute). “A document built on the facts we just established.”
6. Switch to ع: the same tree, right to left.
If anything fails: “Here’s the same flow recorded an hour ago.” Play the recording. Never retry live more than once.

## 3. Three design choices

2:10 – 2:30. “Three design choices. One: the only source is the Journal officiel, 2020 to November 2026: 1,236 issues, 179,922 passages, rebuilt by our own scripts. Two: the model never writes a citation. It picks passages, and our code writes the text, article and page from the passage itself, so an invented article number is impossible. The same rule holds in the tree: a question Qanun asks back must cite its article, or it isn’t asked. Three: when the law isn’t in the collection, Qanun says so instead of guessing, and no scenario predicts a chance of winning.”

The chip is a real passage ID: Loi 23-12 (public procurement), article 84, French edition, issue 51 of 2023.

## 4. Measured on our own labelled set, in French and Arabic

2:30 – 2:45. “On our labelled set: the right passage in the top 5 results 94% of the time; citations exactly right 97.6% of the time; every question that should be refused was refused, with 2.4% false refusals. On fictional documents with planted errors, it finds 23 of 29 with the right article.”

Same figures as the README’s Numbers section. If the test-split run lands before Sat 10:00, update both together.

## 5. One command, any model

2:45 – 2:55. “Everything runs with one command. One setting switches the model, hosted or fully local with Ollama, and search stays on the laptop. Our whole run cost zero dinars.”

## 6. The law, with its page.

2:55 – 3:00. “Qanun: the law, with its page. Ask us to open any passage ID.” Leave this slide up for questions. If the jury gives an ID, paste it into the app’s lookup box (home screen, “Ouvrir un passage”).

The traced passage is f2023051.loi-23-12.art84.0: Loi 23-12, article 84, French edition, issue 51 of 2023.
