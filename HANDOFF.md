# Handoff

**2026-12-25 (Teams materials):** the professor's own files from Teams (Class Materials) are in: exam model with official solutions + the four 2026 papers
(`exams/bank/sfetcu-*`, field `prof`), 10 new exams like them (`model-01..10`, field `style`), exercise lists 1-5 as 105 practice exercises (`data/drills-15/16.js`,
field `from`; own section `#/lists`, "Exercise lists" in the menu, not mixed into `#/drills`), Course 12 (Jordan measure, multiple integrals, Fubini), Seminars 11 and 12. exams.html shows these first. Documents with `"typed": true` in
tools/docs.json have no scans on the site on purpose (the originals are behind the university login; local copies in `pdfs/`); drawings are `figs/*.svg` (`@fig` in decks).
Polar coordinates (needed in the February 2026 paper) are not in the notes yet; the exam answers explain them. Not added: group 152's Seminar 13.

**2026-12-25 (evening):** one Desktop shortcut, "Exam Prep", opens the front page with all hubs at http://localhost:8640 and Claude corrects exams in each of them (server: `../lensu-alex.github.io/local/`, shortcut: `sh ../lensu-alex.github.io/local/make-shortcut.sh`, once per laptop). `exams/start.sh` now opens that server; the per-hub shortcut and script are gone. This hub's `exams/server.py` still does its own grading logic. Every page links back to "All subjects".

**2026-12-25:** the public exam page is self-check only (model answers and rubrics, no mention of Claude). Claude grading works when the page is opened through the local server / Desktop shortcut.

**2026-12-16 (evening):** (1) New notes from Collage-Classes commit 4459261: Course 9 (chain rule, higher partials, Taylor in R^p), Course 10 (local extrema, implicit functions, Lagrange multipliers), Course 11 (constrained extrema, Riemann integral, improper integrals, Gamma/Beta), Seminar 9 (series of functions, power/Taylor series), Seminar 10 (continuity and differentiability in R^2). Full content sets writers 7-10 (deck/text/notes/quiz/theory/cheats/gloss/drills), drill-lessons entries for s9/s10. (2) 16 more REAL past papers: past-2024-v01..v29 (January 2024, Series 13, 16 variants, from github.com/mateiungureanu/FMI-INFO-2023-2026 "examene ilias", official barem). v01 and v02 Subject 4a are misprinted in the original (divergent integral); answers note it and solve the intended version. Older past papers now point extrema refs to c10 p4-5 and Beta to c11 p28-29. Double integrals are still not in the notes. Total 24 past papers + 8 practice tests.

**2026-12-16:** 8 REAL past papers added to exams/bank (kind "past", shown under "Real past papers, translated"): past-2025-131/133/134 + past-2025-model (Jan 2025, seria 13, from github.com/tudororor/FMI-UNIBUC-LICENTA-INFO-GRUPA-34-2024-2027) and past-2022-v1..v4 (Feb 2022, from github.com/ionutdd/FMI-Unibuc). Translated, marks x10 (90 + 10 oficiu), worked solutions checked with sympy, rubrics from the official barem. They include double integrals and extrema in R^2 (Hessian), not yet in the notes (courses stop at partial derivatives); those parts have no refs.

**2026-12-10:** practice exercises no longer show the method (field `topic`) next to the title; it is now the first hint ("Method: …"), before the written hints. Code in assets/app.js (hintsOf), same in both hubs.

**Later 2026-12-09:** exercises are grouped by COURSE: each seminar exercise is filed under the course it practises
(data/drill-lessons.js, HUB_DRILL_LESSON id → course; check.js requires an entry for every seminar exercise).
Seminars 1-2 → c1/c2, 3-4 → c2 (+L'Hôpital c6, metrics c4), 5-6 → c4, 7 → c6, 8 → c7.

**Earlier 2026-12-09:** Practice page (#/drills) reworked: 244 exercises for EVERY course and seminar, grouped by
lesson, each with a level (Easy/Medium/Hard, filterable); the 56 exercises actually solved in the seminars are typed out
with their solutions and highlighted "From Seminar N" (field orig). Format: tools/EXERCISE-GUIDE.md (explicit ids; old
drills got frozen ids "s1:0"… so saved progress survives). New files data/drills-11..14.js. check.js now validates drills
and skips exams/bank/index.json. Source repo checked 2026-12-09: no new Calculus notes (still courses 1-8, seminars 1-8).

**Last change (2026-12-05):** exams.html also works without the local server (GitHub Pages): it reads `exams/bank/index.json` + the papers, you take a paper and mark yourself against the model answer and rubric (scores in localStorage). Run `python3 exams/make-index.py` after adding or removing a paper in exams/bank/.

**State (2026-12-04):** Calculus study hub built from the CSA/TTCS hubs, for Răzvan Sfetcu's Differential and
Integral Calculus. Public repo, live on GitHub Pages: https://lensu-alex.github.io/calculus-study-hub/ (published
2026-12-04 with the user's approval; credit to Daniel Rusu on the home page). Content complete for courses 1-11 and seminars 1-10 (all that exists in the source repo as of 2026-12-16).

- Source: handwritten notes from github.com/DanielRusu25/Collage-Classes (Calculus/). 257 pages, each with a
  transcript (data/text-*.js) and an explanation (data/notes-*.js); KaTeX for math (assets/katex, offline).
- 157 quiz questions, 150 theory flashcards, 115 formula-sheet rows, 232 glossary terms, 97 practice exercises
  with hints and solutions (#/drills), 8 practice tests (exams/bank/test01-08.json) graded by the local Claude
  grader on port 8645 (exams/server.py).
- App code (assets/app.js, app.css, math.js, exams.html, exams/server.py, tools/*) is identical to
  ~/Projects/algebra-study-hub; course settings live in data/hub.js and assets/theme.css. Change both repos together.

**Next:** when new notes appear in the Collage-Classes repo (Calculus/Courses/Course 12.pdf …), add them (README.txt).
More past papers: translate into exams/bank/past-*.json (EXAM-GUIDE.md), then exams/make-index.py.

**Machine-specific:** pdfs/ and .venv exist only on the Mac (gitignored; re-download from the Collage-Classes repo).
exams/results/ is private and synced via `proj data`.

