# Handoff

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
2026-12-04 with the user's approval; credit to Daniel Rusu on the home page). Content complete for courses 1-8 and seminars 1-8 (all that exists in the source repo).

- Source: handwritten notes from github.com/DanielRusu25/Collage-Classes (Calculus/). 257 pages, each with a
  transcript (data/text-*.js) and an explanation (data/notes-*.js); KaTeX for math (assets/katex, offline).
- 157 quiz questions, 150 theory flashcards, 115 formula-sheet rows, 232 glossary terms, 97 practice exercises
  with hints and solutions (#/drills), 8 practice tests (exams/bank/test01-08.json) graded by the local Claude
  grader on port 8645 (exams/server.py, "Calculus Tests" shortcut via sh exams/make-shortcut.sh).
- App code (assets/app.js, app.css, math.js, exams.html, exams/server.py, tools/*) is identical to
  ~/Projects/algebra-study-hub; course settings live in data/hub.js and assets/theme.css. Change both repos together.

**Next:** when new notes appear in the Collage-Classes repo (Calculus/Courses/Course 9.pdf …), add them (README.txt).
No real past exams of this course were found online; if the user gets some, translate them into exams/bank/past-*.json.

**Machine-specific:** pdfs/ and .venv exist only on the Mac (gitignored; re-download from the Collage-Classes repo).
exams/results/ is private and synced via `proj data`.
