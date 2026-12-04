# Typed slides (data/deck-N.js)

The student must NEVER have to read the handwriting. For every handwritten page we show a clean typeset slide with
the same content: what a lecturer's slide would look like. (The explanation next to it, data/notes-*.js, already
exists; the slide is the CONTENT itself, not an explanation.)

Inputs per page: the image slides/<doc>/NNN.jpg (read it!), its transcript data/text-*.js (HUB_TEXT) and its
explanation data/notes-*.js (HUB_NOTES; they point out the note-taker's mistakes). Doc list: tools/docs.json.

## Output
data/deck-N.js:
  window.HUB_DECK = Object.assign(window.HUB_DECK || {}, { c3: { 1: ["# Title", "line", ...], 2: [...] } });
EVERY page of your documents gets an entry. A blank page: ["# (blank page)"].

## Line format (one JS string per line)
  "# Title"            first line of every slide: short, informative ("Equivalence classes", "Exercise 2: limits")
  "## Subheading"
  "text"               paragraph
  "- item"             bullet;   "-- item"  sub-bullet
  "1. item"            numbered item (any number)
  "$$ ... $$"          display formula, alone on its line (use \begin{aligned} ... \end{aligned} for chains of = / ⇔,
                       \begin{cases} for piecewise, \begin{array} for tables)
  "[def] Name: text"   Definition box          "[thm] Name: text"  Theorem / Proposition / Property box
  "[ex] text"          Example box             "[proof] text"      Proof block (ends with $\blacksquare$ if the notes have one)
  "[rem] text"         Remark / Note box       "[sol] text"        Solution block (seminar exercises)
  "| text"             continues the box opened just above; may itself be "| - bullet", "| 1. item", "| $$ ... $$"
  "@scan 0.20 0.45"    shows the strip of the ORIGINAL page image between 20% and 45% of its height. ONLY for drawings
                       that text cannot replace (Venn diagrams, graphs of functions, Hasse diagrams, arrow diagrams,
                       number lines with marks, sketches of sets in the plane). Estimate the fractions from the image;
                       include the whole drawing with a little margin. Optionally add a caption line after it.
  "~ text"             small grey footnote, used for corrections: "~ Corrected: the notes write $A=\emptyset$, meant $A\neq\emptyset$."

Inside text: math in $...$ (KaTeX), **bold**, *italic*. JS strings: every backslash doubled ("$\\frac{1}{n}$").
Never a bare * inside math (use \cdot, \ast). No "—" as a sentence joiner.

## Rules
- Faithful and COMPLETE: every definition, statement, step of a proof or computation, example and remark on the page,
  in the page's order. Do not summarise away steps; do not add new material (the explanation does that).
- Make it readable: proper structure (boxes for definitions/theorems, numbered steps), proper math notation,
  full words where the notes abbreviate ("s.t." → "such that", "Def" → definition box, "i.e."/"e.g." are fine).
- Correct the note-taker's slips in the slide itself (write the right formula) and add a "~ Corrected: …" footnote
  for anything beyond a trivial typo. The explanations (HUB_NOTES) list the known slips.
- A computation or proof that continues from the previous page: start with "# <same topic> (continued)".
- Romanian text in the notes: translate to English.
- Check: node tools/check.js  (validates every deck line's math with KaTeX and that every page has a slide; fix
  problems in YOUR file only). Do not edit other files, do not commit.
