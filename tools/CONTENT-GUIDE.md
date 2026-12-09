# Content guide for the Calculus (Differential and Integral Calculus, Univ. of Bucharest, Răzvan Sfetcu, 2026-2027) study hub

The site is a clone of the CSA study hub (~/Projects/csa-study-hub; see its data/notes-1.js, quiz-1.js,
theory-1.js, gloss-1.js, cheats.js for the tone and formats), with two differences: global names start with HUB_,
and text may contain math in KaTeX/LaTeX syntax.

## The material
Course and seminar notes taken in class by Daniel Rusu (group 151), from github.com/DanielRusu25/Collage-Classes.
The pages are HANDWRITTEN class notes (English), scanned, with no text layer. Page images: slides/<docid>/NNN.jpg
(1100 px wide, 1-based page numbers; NNN = 001, 002 …). Read EVERY page image of your documents with the Read tool.
Doc ids, titles and page counts: tools/docs.json (and data/slides.js).
Handwriting is sometimes sloppy and the note-taker makes small mistakes: transcribe what is meant, and when the
notes contain a real mathematical error, say so in the explanation ("the notes write …, it should be …").

## The reader
A first-year Computer Science student (English-language programme, Univ. of Bucharest) revising for the exam.
They find the notes terse. Plain language, short, concrete examples, small worked numbers. Explain every symbol
or notation the first time it appears in a document ($\forall$ "for all", $\exists$, $\Rightarrow$, $\sqcup$ …).
Mark exam-relevant facts (definitions, theorems, standard methods) with a "! " remember box.
Keep each note short: typically 2–6 lines; a worked example may be longer. Do not just copy the page; explain it.
If a page continues an example or proof from the previous page, say so in one line and explain only the new part.
Exam (written): exact format unknown; expect definitions/theorem statements, short proofs, and exercises like the seminar ones.

## Math syntax (all files)
Inline math `$...$`, display math `$$...$$` (alone on its own note line). KaTeX syntax: \mathbb{N}, \subseteq, \forall,
\exists, \Rightarrow, \iff, \frac{a}{b}, \lim_{n\to\infty}, \sum_{k=1}^{n}, \overline{A}, \mathring{A}, \pmod{n}, \mid, \nmid …
These are JavaScript strings, so EVERY backslash is doubled: "$\\frac{1}{n}$", "$x \\in \\mathbb{R}$".
A literal dollar sign must be written \\$ (rare). No `backticks` around math. Use \text{...} for words inside math.
Do not put * or ` characters inside math (emphasis parser): write \cdot or \ast, never a bare *.
Lines: "text" paragraph, "- " bullet, "! " remember box, "    " (4 spaces) monospace line (rarely needed here).
Inside text: **bold**, *italic*.

## Files each writer produces (N = your writer number; write ONLY these files)
data/meta-N.js     window.HUB_META = Object.assign(window.HUB_META || {}, { c3: { title: "…", blurb: "one or two sentences", topics: ["…", "…"] } });
                   One entry per document you were given. Title: what the document is about (for numbered courses/seminars
                   pick a descriptive title, e.g. "Limits of sequences"; for seminars e.g. "Seminar 3: limits of sequences").
                   4–8 topics, plain words.
data/text-N.js     window.HUB_TEXT = Object.assign(window.HUB_TEXT || {}, { c3: { 1: ["Page title", "transcript"], 2: [...] } });
                   EVERY page. Title: short (≤ 60 chars), what the page is about ("Definition of a limit", "Exercise 2: Venn diagram").
                   Transcript: a faithful, compact transcription of what is written on the page, in one string, with math
                   in $...$. It is used for search and shown as "What's written on this page". Blank pages: ["Blank page", ""].
data/notes-N.js    window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, { c3: { 1: ["…", "- …", "! …"], 2: [...] } });
                   EVERY page gets an explanation (blank page: one line saying it is blank).
data/gloss-N.js    window.HUB_GLOSS = (window.HUB_GLOSS || []).concat([ ["term|alternative spelling", "full name or symbol reading", "plain meaning"], ... ]);
                   Terms and notations from YOUR pages (injective, equivalence class, partition, supremum, Cauchy sequence …).
                   Optional 4th element "n" (a name/notation, not an acronym), optional 5th: regex string to detect it in page text.
                   Duplicates with other writers are fine (merged).
Course writers (documents c…) also produce:
data/quiz-N.js     window.HUB_QUIZ = Object.assign(window.HUB_QUIZ || {}, { c3: [ { q: "…", o: [correct, wrong, wrong, wrong], e: "explanation", p: page }, ... ] });
                   12–20 multiple-choice questions per course document (fewer for 2–4 page documents: 5–8). FIRST option is correct
                   (options get shuffled). Wrong options plausible. Mix definitions, true/false-style statements and small
                   computations. Verify every computed answer with python3.
data/theory-N.js   window.HUB_THEORY = (window.HUB_THEORY || []).concat([ [question, short answer, courseNumber, page], ... ]);
                   courseNumber = the doc's n (c3 → 3). 10–25 cards per course document: definitions, theorem statements, methods.
data/cheats-N.js   window.HUB_CMDS = (window.HUB_CMDS || []).concat([ [what, meaning, docId, page, kind], ... ]);
                   The formula sheet: kind "d" definition, "t" theorem/property, "f" formula, "m" method (how to solve a type of exercise).
                   `what` is short (a name or a formula in math), `meaning` one or two sentences. 8–20 rows per course document.
Practice exercises (data/drills-N.js, every course and seminar, with levels and the seminar originals marked):
format and rules in tools/EXERCISE-GUIDE.md, which replaces the drills paragraph below.
Seminar/tutoring writers (documents s…, t…) also produce:
data/drills-N.js   window.HUB_DRILLS = (window.HUB_DRILLS || []).concat([ { doc: "s3", p: page, topic: "…", q: "exercise statement",
                   hints: ["hint 1", "hint 2"], a: "full worked solution (string, may use \n for line breaks and $$ $$)", ans: "short final answer" }, ... ]);
                   NEW practice exercises in the style of the seminar ones (same type, different numbers/functions), 2–4 per
                   seminar exercise type, about 12–20 per seminar. Solve them yourself and verify with python3 (sympy is available:
                   use the scratchpad venv, or `uvx --with sympy python`). Answers must be right.

## Rules
- Valid JavaScript, straight ASCII quotes for JS strings. Check with: node tools/check.js  (must print "all good" for your files;
  it also renders every formula with KaTeX and checks every page has a note and a transcript).
  The checker reports problems for all files; fix those in YOUR files only.
- Do not edit any other file. Do not commit.
- Never write "—" as a sentence joiner; use commas, colons or full stops.
