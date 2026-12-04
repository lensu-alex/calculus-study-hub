# Writing practice tests (exams/bank/*.json)

exams.html lists every file in exams/bank/; exams/server.py hides the answers and rubrics from the page and gives them
to the Claude grader. Look at ~/Projects/csa-study-hub/exams/bank/exam01.json for a complete example of the format.

{
  "id": "test01",                 // = file name without .json
  "title": "Practice test 1",
  "kind": "practice",             // "past" only for a real past paper
  "focus": "One line: which topics this paper covers.",
  "minutes": 120, "total": 100,   // points add up to total; the grade out of 10 is total/10
  "subjects": [
    { "n": 1, "title": "Short title", "points": 20,
      "parts": [
        { "id": "1a", "points": 6,
          "q": "Question text. Math in $...$ / $$...$$ (KaTeX). In JSON every backslash is doubled: \"$\\\\frac{1}{n}$\".",
          "note": "optional N.B. shown under the question",
          "answer": "Full model solution, step by step, with the final result. \\n for new lines.",
          "rubric": ["2p: key step 1", "2p: key step 2", "2p: correct final result (value)"],
          "refs": ["c3 p5", "s2 p4"] }      // where in the notes: c = course, s = seminar, t = tutoring; p = page
      ] } ] }

Rules
- Model the papers on the seminar exercises and on what the course notes emphasise (definitions, theorem statements,
  short proofs, computations). Use the transcripts and explanations in data/text-*.js and data/notes-*.js and look at
  the page images (slides/<doc>/NNN.jpg) when needed. Every part has refs to the pages it relies on.
- Typical paper: 4-6 subjects, each 1-4 parts; one subject asks for a definition or theorem statement (and maybe a short
  proof), the others are exercises. Vary the papers: together they must cover every course document.
- The student types answers in plain text, so ask for results and key steps, not drawings.
- Solve everything yourself and VERIFY every number with python3 (sympy: `uvx --with sympy python`). A wrong model answer
  is the worst possible bug here.
- Rubric points add up to the part's points; points of the parts add up to the subject, subjects to "total".
- Validate: python3 -c "import json,glob; [json.load(open(f)) for f in glob.glob('exams/bank/*.json')]" and check sums.
- Write only files in exams/bank/. Do not commit.
