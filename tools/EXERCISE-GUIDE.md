# Practice exercises (data/drills-N.js)

The Practice page (#/drills) lists exercises grouped by lesson (every course and every seminar), with a
difficulty level, hints that open one at a time, and a full worked solution. Exercises that were actually solved
in a seminar (or tutoring) are highlighted as "From Seminar N".

Read tools/CONTENT-GUIDE.md first (reader, tone, math syntax: JS strings, every backslash doubled, no bare * in math).

## Format
data/drills-N.js:
  window.HUB_DRILLS = (window.HUB_DRILLS || []).concat([
  { id: "c3-1", doc: "c3", p: 4, lvl: 1, topic: "…", q: "statement", hints: ["…", "…"], a: "worked solution", ans: "short answer" },
  { id: "s2-o1", doc: "s2", p: 1, lvl: 2, orig: true, topic: "…", q: "…", hints: [...], a: "…", ans: "…" },
  ... ]);

- id      unique, never reused or renumbered later (saved progress is keyed by it). New exercise: "<doc>-<k>"
          (c3-1, c3-2 …); exercise from the seminar notes: "<doc>-o<k>" (s2-o1 …). Older exercises have ids like "s1:12".
- doc, p  the lesson and the page the exercise belongs to (for courses: the page with the theory it practises;
          for seminar originals: the page where it is solved).
- lvl     1 = easy (one idea, direct use of a definition/formula, a few lines),
          2 = medium (the standard seminar/exam exercise),
          3 = hard (several steps or ideas, a proof, a parameter discussion, a trap; exam's hardest question).
- orig    true ONLY for an exercise that is solved (or set) in the seminar/tutoring notes themselves. Statement as in the
          notes (cleaned up, translated into clear English); solution = the notes' solution, typed out, with missing
          steps filled in and any mistake in the notes corrected (say so in one line: "The notes write … ; it should be …").
          If the notes only state an exercise without solving it, still include it with orig and write the solution yourself.
- topic   a few plain words ("ratio test", "equivalence classes").
- hints   1–3 hints, each a nudge, not the solution.
- a       full worked solution; "\n" separates lines; display math "$$ … $$" alone on a line.
- ans     the short final answer (one line).

## Which course (seminar and tutoring exercises)
The page groups everything by COURSE. Every seminar/tutoring exercise needs an entry in data/drill-lessons.js
(window.HUB_DRILL_LESSON: exercise id → course id, e.g. "s3-o2": "c2"): the course whose definition/theorem/method it
mainly uses. Course exercises are filed under their own doc automatically.

## How many
- Every COURSE lesson: 8–12 new exercises on what that lesson teaches (definitions, theorems, standard computations;
  "prove that …" with short proofs is fine): about 3 easy, 4–5 medium, 2–3 hard. Different from the quiz questions
  (those are multiple choice): these are written exercises.
- Every SEMINAR (and tutoring) lesson: EVERY exercise worked in the notes, with orig: true; plus new ones so the lesson
  has at least 2 of each level. Older new-style exercises for seminars already exist (ids "s1:0" …): give each of them
  a lvl in place (add only the lvl field; do not reorder, delete or change anything else).
- Math must be right: compute and check every answer with python3 (sympy: `uvx --with sympy python`, or brute force).

## Check
node tools/check.js must print "all good" (or only report problems in files that are not yours).
