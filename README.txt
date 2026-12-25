Calculus Study Hub
===================

Study site for Calculus (Differential and Integral Calculus, Răzvan Sfetcu), University of Bucharest, group 151, 2026-2027.
Live: https://lensu-alex.github.io/calculus-study-hub/   Locally: open index.html (or any static server). Progress is kept in the browser; the Flashcards page saves/loads a
progress file to move it between devices.

Source: the handwritten course and seminar notes taken in class by Daniel Rusu (group 151),
github.com/DanielRusu25/Collage-Classes (and 151fmi.com). Every page is typed out (data/text-*.js) and explained
(data/notes-*.js). Mistakes in the notes are pointed out in the explanations.

Pages
  index.html   notes viewer: each handwritten page as a typed slide (data/deck-*.js, format in tools/DECK-GUIDE.md;
               "Original" shows the scan) + explanation, practice exercises, quizzes,
               flashcards, formula sheet, glossary, search. Math is rendered with KaTeX (assets/katex, offline).
  exams.html   practice tests, graded by Claude Code on your laptop (see below).

Folders
  pdfs/          the original PDFs (gitignored; the viewer's Original PDF button links to GitHub)
  slides/ thumbs/ every page as an image (tools/build.py)
  data/          hub.js (course settings), slides.js (generated), meta-N (titles), text-N (transcripts),
                 notes-N (explanations), quiz-N, theory-N (flashcards), cheats-N (formula sheet), gloss-N,
                 drills-N (practice exercises, format in tools/EXERCISE-GUIDE.md). Formats: tools/CONTENT-GUIDE.md
  exams/bank/    practice tests as JSON (tools/EXAM-GUIDE.md)
  tools/         build.py, check.js (validates all data + renders every formula), scripts.py (script tags + ?v=)

Adding new notes (e.g. "Course 12" appears in the Collage-Classes repo)
  1. Download the PDF into pdfs/, add an entry to tools/docs.json.
  2. python3 -m venv .venv && .venv/bin/pip install pymupdf && .venv/bin/python tools/build.py .
  3. Write deck (typed slide, tools/DECK-GUIDE.md)/meta/text/notes/quiz/theory/cheats/gloss (and drills for seminars) for it following
     tools/CONTENT-GUIDE.md, in a new data/*-N.js set; node tools/check.js must print "all good".
  4. python3 tools/scripts.py   (adds the script tags and bumps ?v= for cache busting)

Practice tests (exams.html)
  Start:    python3 exams/server.py --open        (http://localhost:8645/exams.html)
  No server: exams.html reads exams/bank/index.json and lets you mark yourself (python3 exams/make-index.py after changing the bank)
  Shortcut: sh ../lensu-alex.github.io/local/make-shortcut.sh   once per laptop: one "Study Hubs" shortcut for all hubs
  Needs python3 and Claude Code (`claude`, logged in). Attempts + grades go to exams/results/ (gitignored,
  synced between laptops with proj data pull / push). Ports: TTCS 8642, CSA 8643, Algebra 8644, Calculus 8645.
